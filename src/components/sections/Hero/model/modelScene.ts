import * as T from "three";
import { RectAreaLightUniformsLib } from "three/addons/lights/RectAreaLightUniformsLib.js";
import {
  ACESFilmicToneMapping,
  Box3,
  DirectionalLight,
  Group,
  HemisphereLight,
  Mesh,
  OrthographicCamera,
  PMREMGenerator,
  Scene,
  SRGBColorSpace,
  Texture,
  Vector3,
  WebGLRenderer,
  type Object3D,
  type Material,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

import type { Theme } from "@/lib/theme/theme";

import { createBladeEntry, entryDuration } from "./bladeEntry";
import { modelPaths } from "./heroModelPaths";
import { invalidateModelBuffer, loadSwordBuffer } from "./modelAssetCache";

export { entryDuration, modelPaths };

export function releaseModel(root: Object3D) {
  const geometries = new Set<Mesh["geometry"]>();
  const materials = new Set<Material>();
  const textures = new Set<Texture>();
  root.traverse((object) => {
    if (!(object instanceof Mesh)) return;
    geometries.add(object.geometry);
    for (const material of Array.isArray(object.material)
      ? object.material
      : [object.material]) {
      materials.add(material);
      for (const value of Object.values(material)) {
        if (value instanceof Texture) textures.add(value);
      }
    }
  });
  for (const texture of textures) {
    // ImageBitmap is not freed when Texture.dispose() frees the GPU handle.
    const data = texture.source.data;
    texture.dispose();
    if (typeof ImageBitmap !== "undefined" && data instanceof ImageBitmap) {
      data.close();
    }
  }
  for (const material of materials) material.dispose();
  for (const geometry of geometries) geometry.dispose();
}

export async function readModel(theme: Theme, signal: AbortSignal) {
  // Shared buffer fetch ignores `signal` so theme thrash cannot cancel bytes
  // that should land in the session cache. Presentation still honors abort.
  const data = await loadSwordBuffer(theme);
  signal.throwIfAborted();
  const gltf = await new GLTFLoader()
    .parseAsync(data, "")
    .catch((error: unknown) => {
      invalidateModelBuffer(theme, data);
      throw error;
    });
  if (signal.aborted) {
    releaseModel(gltf.scene);
    signal.throwIfAborted();
  }

  const cold = theme === "vergil";
  const root = new Group(),
    inner = new Group();
  root.name = theme;
  root.add(inner);
  inner.add(gltf.scene);
  if (cold) gltf.scene.rotation.z = Math.PI / 2;
  else gltf.scene.rotation.x += Math.PI / 2;
  root.rotation.z = (-(cold ? 23.04 : 27.9) * Math.PI) / 180;
  root.updateMatrixWorld(true);
  const bounds = new Box3().setFromObject(root, true);
  // Reference bounds before the V2 curvature correction, to keep the approved pivot.
  if (cold) {
    bounds.min.set(-12.39955943, -3.19534909, -5.7623105);
    bounds.max.set(-5.23333411, 10.52709856, -4.44628441);
  }
  if (bounds.isEmpty()) {
    releaseModel(root);
    throw Error("Empty model");
  }
  inner.position
    .copy(root.worldToLocal(bounds.getCenter(new Vector3())))
    .negate();
  root.scale.setScalar(2 / bounds.getSize(new Vector3()).y / 1.025);
  return root;
}

function configure(root: Group, renderer: WebGLRenderer) {
  const k = root.name === "dante" ? "d" : "m";
  const mats = new Set<T.MeshStandardMaterial>();
  root.traverseVisible((o) => {
    if (o instanceof Mesh)
      for (const m of [o.material].flat())
        if (m instanceof T.MeshStandardMaterial) mats.add(m);
  });
  const lift = { value: k === "d" ? 0.43 : 0.03 },
    white = { value: k === "d" ? 0.76 : 0.96 },
    detailGain = { value: 1 },
    temper = { value: 0.92 },
    cool = { value: 0.47 };
  for (const m of mats) {
    m.metalness *= k === "d" ? 0.67 : 1;
    m.roughness = Math.min(1, m.roughness * (k === "d" ? 1.2 : 0.87));
    if (k === "d")
      for (const map of [m.map, m.normalMap])
        if (map)
          map.anisotropy = Math.min(
            4,
            renderer.capabilities.getMaxAnisotropy(),
          );
  }
  for (const m of mats)
    m.onBeforeCompile = (shader) => {
      if (k === "d") {
        shader.uniforms.detailGain = detailGain;
        shader.fragmentShader =
          "uniform float detailGain;\n" +
          shader.fragmentShader
            .replace(
              "#include <map_fragment>",
              T.ShaderChunk.map_fragment.replace(
                "texture2D( map, vMapUv );",
                `texture2D( map, vMapUv, -.38*detailGain );
 if(detailGain>0.0){
 vec3 low=texture2D(map,vMapUv,1.1).rgb;
 vec3 weights=vec3(.2126,.7152,.0722);
 float fineLuma=dot(sampledDiffuseColor.rgb,weights);
 float localDelta=(fineLuma-dot(low,weights))/(.025+fineLuma+dot(low,weights));
 sampledDiffuseColor.rgb*=1.0+detailGain*clamp(.69*localDelta,-.29,.31);
 }`,
              ),
            )
            .replace(
              "#include <normal_fragment_maps>",
              T.ShaderChunk.normal_fragment_maps.replaceAll(
                "texture2D( normalMap, vNormalMapUv )",
                "texture2D( normalMap, vNormalMapUv, -.17*detailGain )",
              ),
            );

        shader.uniforms.temper = temper;
        shader.uniforms.cool = cool;
        shader.vertexShader =
          "varying float along;varying float across;\n" +
          shader.vertexShader.replace(
            "#include <begin_vertex>",
            "#include <begin_vertex>\nalong=position.z;across=position.x;",
          );
        shader.fragmentShader =
          "varying float along;varying float across;uniform float temper,cool;\n" +
          shader.fragmentShader.replace(
            "#include <tonemapping_fragment>",
            `
 float blade=smoothstep(.12,.33,along);
 float energy=dot(gl_FragColor.rgb,vec3(.2126,.7152,.0722));
 float ridge=(1.-smoothstep(.035,.15,energy))*smoothstep(.003,.02,energy);
 gl_FragColor.rgb*=1.+detailGain*ridge*.45;
 float polished=blade*smoothstep(.02,.32,energy);
 gl_FragColor.rgb*=mix(vec3(1.),vec3(.52,.87,.94),cool*polished);
 gl_FragColor.rgb/=1.+polished*temper*temper*(2.6+energy*1.1)*mix(.56,1.58,smoothstep(-.07,.07,across))*(.74+.65*smoothstep(.35,1.55,along)+2.8*smoothstep(1.3,1.61,along));
 #include <tonemapping_fragment>`,
          );
      }
      shader.uniforms.lift = lift;
      shader.uniforms.white = white;
      shader.fragmentShader =
        "uniform float lift; uniform float white;\n" +
        shader.fragmentShader.replace(
          "#include <colorspace_fragment>",
          "#include <colorspace_fragment>\ngl_FragColor.rgb=white*pow(max(gl_FragColor.rgb,vec3(0.0)),vec3(1.0-lift));",
        );
    };
}
function makeStudio(pm: PMREMGenerator) {
  const set = new T.Scene();
  set.background = new T.Color().setRGB(0.32, 0.35, 0.4);
  const panel = (
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    power: number,
    r: number,
    g: number,
    b: number,
    angle: number,
  ) => {
    const card = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({
        side: T.DoubleSide,
        color: new T.Color().setRGB(r * power, g * power, b * power),
      }),
    );
    card.position.set(x, y, z);
    card.lookAt(0, 0, 0);
    card.rotateZ(angle);
    set.add(card);
  };
  panel(-2.8, 2.4, 3.8, 1.3, 7, 5, 0.84, 0.93, 1, 0.14);
  panel(3.6, 0.2, 1.7, 0.65, 8, 7, 0.58, 0.78, 1, -0.23);
  panel(-0.9, 3.3, -2.6, 6, 2.4, 2.5, 1, 0.94, 0.85, 0.2);
  panel(0, -3, 0.8, 8, 1.5, 1.35, 0.69, 0.81, 1, 0.1);
  panel(-3, -1, -1, 1, 6, 2, 0.82, 0.92, 1, 0.15);
  panel(0, 4, 0, 8, 4, 1.7, 0.86, 0.93, 1, 0);
  const tex = pm.fromScene(set, 0.015);
  set.children.forEach((o) => {
    if (o instanceof Mesh) {
      o.geometry.dispose();
      o.material.dispose();
    }
  });
  return tex;
}

export function createModelScene(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.outputColorSpace = SRGBColorSpace;
  const scene = new Scene(),
    camera = new OrthographicCamera(-1, 1, 1, -1, 0.01, 100);
  camera.position.z = 6;
  const pm = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const legacy = pm.fromScene(room, 0.04);
  room.dispose();
  let studio: ReturnType<typeof makeStudio> | undefined;
  RectAreaLightUniformsLib.init();
  const strip = new T.RectAreaLight(0xe4f4ff, 0, 0.24, 1.55);
  const ambient = new HemisphereLight(0xffffff, 0x323039),
    key = new DirectionalLight(),
    rim = new DirectionalLight(),
    accent = new DirectionalLight();
  key.position.set(-3, 4, 5);
  rim.position.set(3, 0, -4);
  accent.position.set(4, 1, 1);
  scene.add(ambient, key, rim, accent, strip);
  const entry = createBladeEntry(scene);
  let model: Group | undefined,
    cold = false,
    phase = 0,
    x = 0,
    y = 0,
    tx = 0,
    ty = 0,
    prev = 0;
  const cache = new Map<Theme, Group>();
  function clear() {
    if (model) {
      scene.remove(model);

      model = undefined;
    }
    for (const item of cache.values()) releaseModel(item);
    cache.clear();
  }
  /** Keep a fully parsed model without presenting it (survives flight abort). */
  function retain(next: Group) {
    const theme = next.name as Theme;
    const existing = cache.get(theme);
    if (existing) {
      if (existing !== next) releaseModel(next);
      return;
    }
    cache.set(theme, next);
    configure(next, renderer);
  }
  function setModel(next: Group) {
    if (model) scene.remove(model);
    model = next;
    cold = next.name === "vergil";
    if (!cache.has(next.name as Theme)) {
      cache.set(next.name as Theme, next);
      configure(next, renderer);
    } else if (cache.get(next.name as Theme) !== next) {
      // Prefer the retained instance; drop a duplicate parse.
      releaseModel(next);
      next = cache.get(next.name as Theme)!;
      model = next;
    }
    if (cold) studio ??= makeStudio(pm);
    scene.environment = cold ? studio!.texture : legacy.texture;
    scene.environmentIntensity = cold ? 0.82 : 1.65;
    renderer.toneMappingExposure = cold ? 1.02 : 1.06;
    ambient.intensity = cold ? 0.82 : 2.1;
    key.intensity = cold ? 1.65 : 2.4;
    key.color.set(cold ? 0xfff7e9 : 0xfff4e7);
    rim.intensity = cold ? 2.5 : 3;
    strip.intensity = cold ? 11 : 0;
    accent.color.set(cold ? 0x559cff : 0xff4535);
    accent.intensity = cold ? 0.75 : 1.4;
    rim.color.set(0xcbdcf5).lerp(accent.color, cold ? 0.15 : 0.28);
    phase = x = y = tx = ty = prev = 0;
    scene.add(next);
  }
  function aim(horizontal: number, vertical: number) {
    tx = horizontal;
    ty = vertical;
  }
  function render(
    width: number,
    height: number,
    flight?: { shift: number; angle: number; roll: number },
    still = false,
    entryU?: number,
  ) {
    if (!model || !width || !height) return false;
    const now = performance.now(),
      dt = still || !prev ? 0 : Math.min(0.06, (now - prev) / 1000);
    if (still) phase = 0;
    else phase += dt;
    prev = still ? 0 : now;
    const gain = 1 - Math.exp(-dt * (cold ? 9 : 6));
    x += (tx - x) * gain;
    y += (ty - y) * gain;
    const a = phase * (cold ? 1.01 : 0.78),
      wave = Math.sin(a),
      twist = 0.75 * Math.sin(a * 0.81 + 0.45) + 0.25 * Math.sin(a * 1.62);
    // The camera sees a larger area only during the blade trajectory.

    const roll = (cold ? 4.8 : 3.7) * twist + x + (flight?.roll ?? 0),
      light = Math.sin(a * 0.9) * 0.045 + roll * 0.003,
      rad = Math.PI / 180;
    const angle = cold ? 23 : 30;
    const shift = flight?.shift ?? 0;
    model.position.set(shift * 0.45, (cold ? 0.025 : 0.017) * wave + shift, 0);
    model.rotation.set(
      (1.6 * Math.sin(a * 0.87) + y) * rad,
      (cold ? -12 : -8) * rad,
      (-angle + (cold ? 0.6 : 1.1) * wave) * rad - (flight?.angle ?? 0),
      "ZXY",
    );
    model.rotateY(roll * rad);
    scene.environmentRotation.y = light;
    strip.position.set(-0.58 + light * 1.8, -0.32, 1.35);
    strip.lookAt(0, 0, 0);
    strip.rotateZ(-angle * rad + 0.16);
    const striking = entryU !== undefined && entryU < 1 && !still;
    if (striking) entry.apply(model, entryU);
    else entry.reset();
    const ratio = width / height;
    camera.top = flight || striking ? 1.7 : 1.1;
    camera.bottom = -camera.top;
    camera.right = camera.top * ratio;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (renderer.getPixelRatio() !== dpr) renderer.setPixelRatio(dpr);
    if (
      canvas.width !== Math.floor(width * dpr) ||
      canvas.height !== Math.floor(height * dpr)
    )
      renderer.setSize(width, height, false);
    renderer.render(scene, camera);
    return true;
  }
  function resetEntry() {
    entry.reset();
  }
  function dispose(loseContext = true) {
    entry.dispose();
    clear();
    studio?.dispose();
    legacy.dispose();
    pm.dispose();
    renderer.dispose();
    if (loseContext) renderer.forceContextLoss();
  }

  function contextLost() {
    return renderer.getContext().isContextLost();
  }
  return {
    setModel,
    retain,
    aim,
    render,
    resetEntry,
    clear,
    dispose,
    cached: (theme: Theme) => cache.get(theme),
    contextLost,
    renderer,
  };
}
