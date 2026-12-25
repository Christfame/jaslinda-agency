"use client";
import { useEffect, useRef } from "react";

/**
 * Interactive monochrome "intelligence" form (white/grey by default; this
 * is an abstract orb, never a letterform): a noise-displaced icosahedron with a
 * fresnel shader that leans toward the pointer. three.js is loaded lazily,
 * rendering pauses off-screen, and reduced-motion users get a still frame.
 */
export default function Orb({ colorA = "#FFFFFF", colorB = "#737373", className = "" }: { colorA?: string; colorB?: string; className?: string }) {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    (async () => {
      const THREE = await import("three");
      if (disposed || !host.current) return;
      const el = host.current;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
      el.appendChild(renderer.domElement);
      renderer.domElement.style.cssText = "width:100%;height:100%;display:block";
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
      camera.position.z = 6;

      const uniforms = {
        uTime: { value: 0 },
        uA: { value: new THREE.Color(colorA) },
        uB: { value: new THREE.Color(colorB) },
        uPointer: { value: new THREE.Vector2() },
      };
      const noise = `
        vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}
        vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}
        float snoise(vec3 v){const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
        vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
        i=mod289(i);vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
        float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);
        vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
        vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
        vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
        vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
        vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;
        return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}`;
      const mat = new THREE.ShaderMaterial({
        uniforms,
        vertexShader: `${noise}
          uniform float uTime; uniform vec2 uPointer; varying vec3 vN; varying vec3 vV; varying float vD;
          void main(){ vec3 p=position; float d=snoise(p*1.2+vec3(uTime*.25))*.32 + snoise(p*3.+uTime*.4)*.06;
            d += dot(normalize(p.xy+1e-4), uPointer)*.12; vD=d; p+=normal*d;
            vec4 mv=modelViewMatrix*vec4(p,1.); vV=-mv.xyz; vN=normalMatrix*normal; gl_Position=projectionMatrix*mv; }`,
        fragmentShader: `uniform vec3 uA; uniform vec3 uB; varying vec3 vN; varying vec3 vV; varying float vD;
          void main(){ float f=pow(1.-max(dot(normalize(vN),normalize(vV)),0.),2.2);
            vec3 c=mix(uB*.35,uA,smoothstep(-.25,.35,vD)); c+=f*uA*1.1; float lines=smoothstep(.96,1.,fract(vD*14.)); c+=lines*.15;
            gl_FragColor=vec4(c, .95); }`,
        transparent: true,
      });
      const mesh = new THREE.Mesh(new THREE.IcosahedronGeometry(1.35, 64), mat);
      scene.add(mesh);
      const wire = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(2.1, 1)), new THREE.LineBasicMaterial({ color: colorA, transparent: true, opacity: 0.18 }));
      scene.add(wire);

      const size = () => { const { clientWidth: w, clientHeight: h } = el; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); };
      size();
      const ro = new ResizeObserver(size); ro.observe(el);
      const target = new THREE.Vector2();
      const onMove = (e: PointerEvent) => { const r = el.getBoundingClientRect(); target.set(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1)); };
      window.addEventListener("pointermove", onMove);
      let visible = true;
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { rootMargin: "100px" });
      io.observe(el);
      const clock = new THREE.Clock();
      let raf = 0;
      const loop = () => {
        raf = requestAnimationFrame(loop);
        if (!visible || document.hidden) return;
        const t = clock.getElapsedTime();
        uniforms.uTime.value = t;
        uniforms.uPointer.value.lerp(target, 0.05);
        mesh.rotation.y = t * 0.12 + uniforms.uPointer.value.x * 0.4;
        mesh.rotation.x = uniforms.uPointer.value.y * 0.3;
        wire.rotation.y = -t * 0.05; wire.rotation.z = t * 0.03;
        renderer.render(scene, camera);
      };
      if (reduced) { uniforms.uTime.value = 2; renderer.render(scene, camera); } else loop();
      cleanup = () => {
        cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener("pointermove", onMove);
        mesh.geometry.dispose(); mat.dispose(); wire.geometry.dispose(); renderer.dispose(); renderer.domElement.remove();
      };
    })();
    return () => { disposed = true; cleanup(); };
  }, [colorA, colorB]);

  return <div ref={host} className={className} aria-hidden />;
}
