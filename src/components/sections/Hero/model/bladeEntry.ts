import * as T from "three";
const V = T.Vector3;

export const entryDuration = { dante: 850, vergil: 282 } as const;
export function createBladeEntry(scene: T.Scene) {
  const p = { t: 1 };
  function pose(t: number, c: boolean) {
    if (!c) {
      const age = Math.max(0, (t - 0.45) / 0.55);
      const ring = Math.sin(age * 17) * Math.exp(-age * 5) * (1 - age);
      return {
        angle: -0.043 * ring,
        roll: -12 * (1 - T.MathUtils.smoothstep(t, 0.15, 0.45)) + 7 * ring,
        shift: 0,
      };
    }

    const u = Math.max(0, 1 - t);
    return {
      shift: (120 / 356) * u ** 3,
      angle: 0.035 * u ** 3 + 0.67 * u ** 2.5,
      roll: 24 * u ** 3,
    };
  }
  function spine(root: T.Group, c: boolean) {
    root.updateMatrixWorld(true);
    const inv = root.matrixWorld.clone().invert(),
      v = new V(),
      points: T.Vector3[] = [];
    let lo = Infinity,
      hi = -Infinity;
    root.traverse((o) => {
      if (!(o instanceof T.Mesh)) return;
      const a = o.geometry.attributes.position,
        mat = inv.clone().multiply(o.matrixWorld);
      for (let i = 0; i < a.count; i++) {
        v.fromBufferAttribute(a, i).applyMatrix4(mat);
        points.push(v.clone());
        lo = Math.min(lo, v.y);
        hi = Math.max(hi, v.y);
      }
    });
    return Array.from({ length: 41 }, (_, i) => {
      const y = T.MathUtils.lerp(lo, hi, ((c ? 0.68 : 0.665) * i) / 40);
      let min = Infinity,
        max = -Infinity;
      for (const a of points)
        if (Math.abs(a.y - y) < (hi - lo) * 0.025) {
          min = Math.min(min, a.x);
          max = Math.max(max, a.x);
        }
      return new V(Number.isFinite(min) ? (min + max) / 2 : 0, y, 0);
    });
  }
  const curves = new WeakMap<T.Group, T.Vector3[]>();
  let curve: T.Vector3[],
    mesh: T.Mesh<T.BufferGeometry, T.ShaderMaterial> | undefined,
    geo: T.BufferGeometry,
    mat: T.ShaderMaterial,
    sparks: T.Points<T.BufferGeometry, T.PointsMaterial> | undefined;
  const N = 40,
    M = 40;
  function setup() {
    geo = new T.BufferGeometry();
    const uv = [],
      idx = [];
    for (let j = 0; j <= M; j++)
      for (let i = 0; i <= N; i++) {
        uv.push(i / N, j / M);
        const k = j * (N + 1) + i;
        if (j < M && i < N)
          idx.push(k, k + 1, k + N + 1, k + 1, k + N + 2, k + N + 1);
      }
    geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    geo.setIndex(idx);
    geo.setAttribute(
      "position",
      new T.BufferAttribute(new Float32Array((3 * uv.length) / 2), 3),
    );
    mat = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.NormalBlending,
      forceSinglePass: true,
      uniforms: {
        cold: { value: 0 },
        power: { value: 0 },
        style: { value: 1 },
        time: { value: 0 },
      },
      vertexShader:
        "varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: `varying vec2 q;uniform float cold,power,style,time;
 void main(){
 float x=q.x,y=q.y;
 float f=1.-smoothstep(.64,1.,x);
 float h=sin(x*36.+y*9.+time*6.)*.5+.5;
 float a=pow(1.-y,1.9)*f;
 float seam=exp(-abs(x-.018)*145.);
 float core=exp(-x*24.);
 float threads=pow(.5+.5*cos(83.*x+sin(y*5.)*.65),22.)*.22;
 float jag=pow(.5+.5*cos(x*174.+h*3.+y*3.),10.);
 float l=(.18+.45*core+threads*style*.53+.17*h+step(1.5,style)*(.21*jag+.27*core))*a;
 vec3 tint=mix(vec3(1.,.12,.028),vec3(.10,.52,1.),cold);
 vec3 hot=mix(vec3(1.,.69,.31),vec3(.68,.97,1.),cold);
 vec3 color=tint*l+hot*(seam*1.8+core*.41+exp(-y*26.)*.68)*a;
 if(style>1.5)color+=hot*(exp(-abs(x-.11)*320.)+exp(-abs(x-.28)*260.)*.52)*a;
 float peak=max(.001,max(color.r,color.b));gl_FragColor=vec4(color/peak,clamp(peak*power*1.45,0.,.97)*smoothstep(0.,.013,x));}`,
    });
    mesh = new T.Mesh(geo, mat);
    mesh.frustumCulled = false;
    scene.add(mesh);
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.BufferAttribute(new Float32Array(180), 3));
    sparks = new T.Points(
      g,
      new T.PointsMaterial({
        size: 0.012,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
    );
    sparks.frustumCulled = false;
    scene.add(sparks);
  }
  const copy = new T.Object3D(),
    v = new V();

  const idleQ = new T.Quaternion(),
    idleP = new V();
  // Soft light confined to the entry pass. Transparent fringes fit the flight camera.
  const halo = new T.Mesh(
    new T.PlaneGeometry(2.0, 3.0),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { tint: { value: new T.Vector3() }, strength: { value: 0 } },
      vertexShader: `varying vec2 pt;void main(){pt=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 pt;uniform vec3 tint;uniform float strength;void main(){float d=length(pt);gl_FragColor=vec4(tint,strength*(1.-smoothstep(.0,1.,d)));}`,
    }),
  );
  halo.position.z = -0.55;
  halo.rotation.z = -0.43;
  halo.renderOrder = -3;
  halo.visible = false;
  scene.add(halo);
  function reset() {
    halo.visible = false;
    if (mesh) mesh.visible = false;
    if (sparks) sparks.visible = false;
    if (flash) flash.visible = false;
    if (shards) shards.visible = false;
  }
  function apply(model: T.Group, progress: number) {
    reset();
    if (progress >= 1) return;
    const c = model.name === "vergil",
      t = (p.t = Math.max(0, progress));
    let path = curves.get(model);
    if (!path) {
      path = spine(model, c);
      curves.set(model, path);
    }
    curve = path;
    halo.visible = true;
    halo.material.uniforms.tint.value.set(
      c ? 0.19 : 1,
      c ? 0.54 : 0.26,
      c ? 1 : 0.09,
    );
    halo.material.uniforms.strength.value =
      (c ? 0 : 0.15) *
      T.MathUtils.smoothstep(t, 0, 0.18) *
      (1 - T.MathUtils.smoothstep(t, 0.5, 1));
    idleQ.copy(model.quaternion);
    idleP.copy(model.position);
    const a = pose(t, c);
    model.position.set(a.shift * 0.45, a.shift, 0);
    model.rotation.set(
      0,
      ((c ? -12 : -8) * Math.PI) / 180,
      (-(c ? 23 : 30) * Math.PI) / 180 - a.angle,
      "ZXY",
    );
    model.rotateY(
      (((c ? 4.8 : 3.7) * 0.75 * Math.sin(0.45) + a.roll) * Math.PI) / 180,
    );
    if (!c) plunge(model);
    else yamato(model, t);
    const mix = T.MathUtils.smoothstep(t, c ? 0.82 : 0.86, 1);
    model.quaternion.slerp(idleQ, mix);
    model.position.lerp(idleP, mix);
    if (flash) flash.material.uniforms.opacity.value = 1 - mix;
  }
  function yamato(model: T.Group, t: number) {
    if (!mesh || !sparks) setup();
    if (!mesh || !sparks) return;
    const c = true,
      life = 0.65 * 0.86,
      intensity =
        1.34 *
        Math.min(1, t * 15) *
        (1 - T.MathUtils.smoothstep(t, 0.32, 0.94));
    mesh.visible = sparks.visible = intensity > 0;
    if (!mesh.visible) return;
    const u = mat.uniforms;
    u.style.value = 2;
    u.power.value = intensity;
    u.time.value = t;
    u.cold.value = 1;
    const pos = geo.attributes.position;
    function sample(s: number) {
      const a = pose(s, c);
      copy.position.set(a.shift * 0.45, a.shift, 0);
      copy.scale.copy(model.scale);
      copy.rotation.set(
        0,
        ((c ? -12 : -8) * Math.PI) / 180,
        (-(c ? 23 : 30) * Math.PI) / 180 - a.angle,
        "ZXY",
      );
      copy.rotateY(
        (((c ? 4.8 : 3.7) * 0.75 * Math.sin(0.45) + a.roll) * Math.PI) / 180,
      );
      copy.updateMatrix();
    }
    for (let j = 0; j <= M; j++) {
      sample(t - (Math.min(t, life) * j) / M);
      for (let i = 0; i <= N; i++) {
        v.copy(curve[i]).applyMatrix4(copy.matrix);
        pos.setXYZ(j * (N + 1) + i, v.x, v.y, v.z - 0.19);
      }
    }
    pos.needsUpdate = true;
    const pts = sparks.geometry.attributes.position;
    sparks.geometry.setDrawRange(0, 56);
    sparks.material.color.set(c ? 0x85eaff : 0xff923f);
    sparks.material.opacity = intensity * 0.78;
    for (let i = 0; i < 56; i++) {
      const age = (i * 0.618 + t * 1.2) % 1;
      sample(Math.max(0, t - age * life));
      v.copy(curve[(i * 17) % 23]).applyMatrix4(copy.matrix);
      pts.setXYZ(
        i,
        v.x + Math.sin(i * 7) * age * 0.11,
        v.y + Math.cos(i * 8) * age * 0.12,
        v.z - 0.15,
      );
    }
    pts.needsUpdate = true;
  }
  let flash: T.Mesh<T.PlaneGeometry, T.ShaderMaterial> | undefined,
    shards: T.LineSegments<T.BufferGeometry, T.LineBasicMaterial> | undefined;
  function plunge(model: T.Group) {
    if (!flash) {
      const material = new T.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        uniforms: { age: { value: 0 }, opacity: { value: 1 } },
        vertexShader: `varying vec2 pt;void main(){pt=(uv-.5)*2.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
        fragmentShader: `varying vec2 pt;uniform float age;uniform float opacity;
 void main(){
 vec2 q=pt;float d=length(q);
 float heat=exp(-age*5.);
 float hot=exp(-length(q*vec2(6.,15.)))*heat*3.;
 float beam=exp(-abs(q.y)*170.-abs(q.x)*4.)*heat*2.;
 float hole=exp(-length(q*vec2(8.,65.)));
 float ring=exp(-abs(length(q*vec2(1.,4.8))-.67*(1.-exp(-age*9.)))*64.)*heat;
 float a=hot+beam+ring*.65;
 vec3 col=mix(vec3(.05,.015,.012),mix(vec3(1.,.22,.03),vec3(1.,.94,.65),smoothstep(.45,1.8,a)),smoothstep(.01,.22,a));
 gl_FragColor=vec4(col,opacity*min(1.,a+.85*hole)*(1.-smoothstep(.75,1.,d)));}`,
      });
      flash = new T.Mesh(new T.PlaneGeometry(1.68, 1.68), material);
      flash.renderOrder = 4;
      scene.add(flash);
      const g = new T.BufferGeometry();
      g.setAttribute(
        "position",
        new T.BufferAttribute(new Float32Array(6 * 96), 3),
      );
      g.setAttribute(
        "color",
        new T.BufferAttribute(new Float32Array(6 * 96), 3),
      );
      shards = new T.LineSegments(
        g,
        new T.LineBasicMaterial({
          transparent: true,
          vertexColors: true,
          toneMapped: false,
          depthWrite: false,
        }),
      );
      shards.frustumCulled = false;
      shards.renderOrder = 5;
      scene.add(shards);
    }
    if (!flash || !shards) return;
    const age = (p.t - 0.45) / 0.55;
    const anchor = curve[0]
      .clone()
      .multiply(model.scale)
      .applyEuler(new T.Euler(0, (-8 * Math.PI) / 180, -Math.PI / 6, "ZXY"));
    const tip = curve[0]
      .clone()
      .multiply(model.scale)
      .applyQuaternion(model.quaternion);
    model.position.copy(anchor).sub(tip);
    const lift =
      age < 0
        ? 0.32 *
          (0.54 +
            0.16 * T.MathUtils.smoothstep(p.t, 0, 0.15) -
            0.7 * Math.pow(Math.max(0, (p.t - 0.15) / 0.3), 2.35))
        : 0;
    model.position.x += lift * 0.53;
    model.position.y += lift * 0.865;
    flash.position.set(anchor.x, anchor.y, 0.23);
    flash.visible = age >= 0;
    flash.material.uniforms.age.value = age;
    shards.visible = age >= 0 && age < 1;
    if (!shards.visible) return;
    shards.material.opacity = 1 - T.MathUtils.smoothstep(age, 0.18, 0.98);
    const { position, color } = shards.geometry.attributes;
    for (let i = 0; i < 96; i++) {
      const u = (i * 0.61803) % 1,
        w = (i * 0.35591) % 1,
        k = (i * 0.75487) % 1;
      const vx = (i % 2 ? -1 : 1) * (0.22 + u * 0.98),
        vy = 0.18 + w * 1.48;
      for (let j = 0; j < 2; j++) {
        const t = Math.max(0, age - k * 0.075 - j * (0.016 + 0.05 * u));
        const height = vy * t - 1.72 * t * t;
        if (height <= 0) {
          position.setXYZ(i * 2 + j, 2, 2, 2);
          if (j === 0) {
            position.setXYZ(i * 2 + 1, 2, 2, 2);
            break;
          }
          position.setXYZ(i * 2 + j, anchor.x, anchor.y, 0.25);
        }
        position.setXYZ(
          i * 2 + j,
          anchor.x + vx * t,
          anchor.y + Math.max(0, height),
          0.25,
        );
        color.setXYZ(
          i * 2 + j,
          j ? 0.48 : 1,
          height > 0 ? (j ? 0.025 : 0.12 + 0.52 * k) : 0,
          height > 0 ? 0.025 : 0,
        );
      }
    }
    position.needsUpdate = true;
    color.needsUpdate = true;
  }

  function dispose() {
    for (const obj of [mesh, sparks, flash, shards, halo]) {
      if (!obj) continue;
      obj.removeFromParent();
      obj.material.dispose();
      obj.geometry.dispose();
    }
  }
  return { apply, reset, dispose };
}
