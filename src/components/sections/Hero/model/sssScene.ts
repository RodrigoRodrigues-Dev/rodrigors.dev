import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export function createSSS(renderer: T.WebGLRenderer, data: ArrayBuffer) {
  return new GLTFLoader().parseAsync(data, "").then((gltf) => {
    const scene = new T.Scene(),
      cam = new T.OrthographicCamera(-1.04, 1.04, 1.04, -1.04, 0.1, 15);
    cam.position.z = 6;
    const pm = new T.PMREMGenerator(renderer),
      room = new RoomEnvironment();
    const env = pm.fromScene(room, 0.025);
    room.dispose();
    scene.environment = env.texture;
    scene.environmentIntensity = 1.12;
    const light = (x: number, y: number, z: number, a: number) => {
      const l = new T.DirectionalLight(0xffffff, a);
      l.position.set(x, y, z);
      scene.add(l);
      return l;
    };
    light(-3, 5, 5, 2.2);
    light(4, -3, 1, 2);
    const edge = light(4, 2, 0, 2.5);
    const m = gltf.scene;
    m.rotation.set(0.12, -0.21, 0);
    scene.add(m);
    const accent = { value: new T.Color("#ff866e") };
    m.traverse((o) => {
      if (
        !(o instanceof T.Mesh) ||
        !(o.material instanceof T.MeshStandardMaterial)
      )
        return;
      o.material.onBeforeCompile = (shader) => {
        shader.uniforms.accent = accent;
        shader.fragmentShader =
          "uniform vec3 accent;\n" +
          shader.fragmentShader.replace(
            "#include <opaque_fragment>",
            `
float u= -vViewPosition.y + vViewPosition.x*.48 + normal.x*.64 - normal.y*.52;
float v=sin(7.6*u+0.6);
float band=smoothstep(-.86,.36,v);
float strip=exp(-pow(abs(v+.51)*7.,2.));
float rim=1.-smoothstep(.76,.98,abs(normal.z));
vec3 chrome=vec3(.09+.76*band+.31*strip);
outgoingLight=mix(outgoingLight*.36+chrome*.71,outgoingLight*(.72+band*.6)+accent*.19*strip,rim);
#include <opaque_fragment>`,
          );
      };
    });
    const glints: T.Mesh<T.PlaneGeometry, T.ShaderMaterial>[] = [];
    for (const [x, y, z, size] of [
      [-0.614, 0.31, -0.06, 0.86],
      [0.45, 0.4, 0.166, 0.27],
      [0.228, -0.541, 0.166, 0.4],
      [-0.417, 0.655, -0.06, 0.21],
    ]) {
      const mat = new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        depthTest: false,
        uniforms: { strength: { value: 1 }, accent },
        vertexShader: `varying vec2 q;void main(){q=uv*2.-1.;vec4 p=modelViewMatrix*vec4(0.,0.,0.,1.);p.xy+=position.xy;gl_Position=projectionMatrix*p;}`,
        fragmentShader: `varying vec2 q;uniform vec3 accent;uniform float strength;void main(){
float d=length(q);vec2 a=abs(mat2(.707,.707,-.707,.707)*q);
float rays=exp(-min(a.x,a.y)*77.)*pow(max(0.,1.-d),2.);
float glow=exp(-d*4.7)*.91+exp(-d*d*136.)+rays;
gl_FragColor=vec4(mix(vec3(1.),accent,.21*smoothstep(.08,.4,d)),clamp(glow*strength,0.,1.)*(1.-smoothstep(.82,1.,d)));}`,
      });
      const star = new T.Mesh(new T.PlaneGeometry(size, size), mat);
      star.position.set(x, y, z);
      star.renderOrder = 5;
      m.add(star);
      glints.push(star);
    }

    const n = 192,
      target = new T.WebGLRenderTarget(n, n, {
        samples: 4,
        colorSpace: T.SRGBColorSpace,
      });
    const pixels = new Uint8Array(n * n * 4);
    let disposed = false;
    let busy = false,
      revision = 0,
      last = -Infinity,
      previous = false;
    const image = new ImageData(n, n);
    function invalidate() {
      revision++;
      last = -Infinity;
    }
    function tick(
      canvas: HTMLCanvasElement,
      cold: boolean,
      seconds: number,
      onError: (e: unknown) => void,
      onPaint?: () => void,
      turn = 0,
    ) {
      if (disposed) return;
      if (previous !== cold) {
        previous = cold;
        invalidate();
      }
      if (busy) return false;
      if (seconds >= last && seconds - last < 1 / 30 - 0.001) return true;
      last = seconds;
      busy = true;
      const version = revision;
      draw(canvas, cold, seconds, version, turn)
        .then((ok) => {
          if (ok && !disposed && revision === version) onPaint?.();
        })
        .catch((e) => {
          if (!disposed && version === revision) onError(e);
        })
        .finally(() => {
          busy = false;
        });
      return true;
    }
    async function draw(
      canvas: HTMLCanvasElement,
      cold: boolean,
      t: number,
      version: number,
      turn: number,
    ) {
      const wave = Math.sin(t * 0.94);
      m.rotation.set(
        0.145 + 0.052 * Math.sin(t * 0.94 + 0.7),
        -0.314 + 0.112 * wave + turn,
        -0.046 + 0.025 * Math.sin(t * 0.94 - 0.5),
      );
      m.position.y = 0.041 * Math.sin(t * 1.22);
      edge.position.set(4, 2 + 0.65 * wave, 0.7 * wave);
      let read: Promise<unknown>;
      if (disposed) throw new Error("SSS disposed");
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("SSS canvas unavailable");
      edge.color.set(cold ? "#87ccff" : "#ff694a");
      accent.value.copy(edge.color);
      for (const star of glints)
        star.material.uniforms.strength.value =
          Math.max(0, Math.cos(m.rotation.y) * Math.cos(m.rotation.x)) ** 6;
      const old = renderer.getRenderTarget(),
        tone = renderer.toneMapping,
        clear = renderer.getClearColor(new T.Color()),
        alpha = renderer.getClearAlpha(),
        auto = renderer.autoClear;
      try {
        renderer.setRenderTarget(target);
        renderer.setClearColor(0, 0);
        renderer.autoClear = true;
        renderer.toneMapping = T.NoToneMapping;
        renderer.render(scene, cam);
        read = renderer.readRenderTargetPixelsAsync(target, 0, 0, n, n, pixels);
      } finally {
        renderer.setRenderTarget(old);
        renderer.toneMapping = tone;
        renderer.setClearColor(clear, alpha);
        renderer.autoClear = auto;
      }
      await read;
      if (disposed || revision !== version || !canvas.isConnected) return;
      for (let y = 0; y < n; y++)
        for (let x = 0; x < n; x++) {
          const i = 4 * (y * n + x),
            j = 4 * ((n - y - 1) * n + x),
            a = pixels[i + 3];
          image.data[j + 3] = a;
          if (a)
            for (let k = 0; k < 3; k++)
              image.data[j + k] = (pixels[i + k] * 255) / a;
        }
      if (canvas.width !== n) canvas.width = n;
      if (canvas.height !== n) canvas.height = n;
      ctx.putImageData(image, 0, 0);
      return true;
    }
    function dispose() {
      if (disposed) return;
      disposed = true;
      const res = new Set<T.BufferGeometry | T.Material>();
      m.traverse((o) => {
        if (o instanceof T.Mesh) {
          res.add(o.geometry);
          for (const mat of [o.material].flat()) res.add(mat);
        }
      });
      for (const item of res) item.dispose();
      target.dispose();
      env.dispose();
      pm.dispose();
      scene.clear();
    }
    return { tick, invalidate, dispose };
  });
}
