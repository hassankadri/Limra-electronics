import * as T from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// A continuous curved face, rolled rim and tapered tail. Weld the bevel seams
// before calculating normals so highlights travel around the entire silhouette.
function sculpt(path: T.Shape, edge: number, depth: number, dome = 0) {
  const raw = new T.ExtrudeGeometry(path, {
    depth, bevelSize: edge, bevelThickness: edge * 1.32, bevelSegments: 10, curveSegments: 17,
  });
  raw.deleteAttribute("normal");
  raw.deleteAttribute("uv");
  const geometry = mergeVertices(raw);
  raw.dispose();
  const vertices = geometry.attributes.position;
  for (let i = 0; i < vertices.count; i++) {
    const x = vertices.getX(i), y = vertices.getY(i);
    const z = vertices.getZ(i) - depth / 2;
    vertices.setZ(i, z * (1 + dome * (1.6 - x * x * .52 - y * y)));
  }
  geometry.computeVertexNormals();
  return geometry;
}

function balloon() {
  const p = new T.Shape();
  p.moveTo(-.62, .94);
  p.bezierCurveTo(-1.22, .91, -1.46, .5, -1.45, -.04);
  p.bezierCurveTo(-1.44, -.51, -1.24, -.8, -.98, -.87);
  p.bezierCurveTo(-.84, -.91, -.9, -1.09, -.92, -1.25);
  p.bezierCurveTo(-.94, -1.37, -.61, -1.11, -.43, -.99);
  p.bezierCurveTo(-.3, -.9, .28, -.99, .67, -.91);
  p.bezierCurveTo(1.23, -.84, 1.46, -.48, 1.45, .06);
  p.bezierCurveTo(1.44, .62, 1.17, .91, .63, .94);
  p.quadraticCurveTo(0, .975, -.62, .94);
  return sculpt(p, .139, .22, .08);
}

function hook() {
  const p = new T.Shape();
  p.moveTo(-.415,.295);
  p.bezierCurveTo(-.393,.765,.413,.8,.419,.314);
  p.bezierCurveTo(.421,.017,.08,.018,.08,-.173);
  p.bezierCurveTo(.08,-.24,-.085,-.24,-.085,-.17);
  p.bezierCurveTo(-.085,.128,.237,.099,.237,.316);
  p.bezierCurveTo(.237,.565,-.212,.574,-.236,.295);
  p.bezierCurveTo(-.245,.21,-.42,.226,-.415,.295);
  return sculpt(p,.027,.068);
}

function tick() {
  const p = new T.Shape();
  p.moveTo(-.62,.025);
  p.quadraticCurveTo(-.55,.106,-.475,.036);
  p.lineTo(-.185,-.23);
  p.lineTo(.454,.402);
  p.bezierCurveTo(.558,.506,.718,.355,.616,.246);
  p.lineTo(-.096,-.475);
  p.quadraticCurveTo(-.181,-.558,-.267,-.48);
  p.lineTo(-.62,-.138);
  p.quadraticCurveTo(-.697,-.063,-.62,.025);
  return sculpt(p,.035,.055);
}

// View-space studio lighting. Evaluate the strip lights and tinted internal
// reflection analytically, avoiding a second render pass or an HDR download.
function crystal(tint: number) {
  return new T.ShaderMaterial({
    transparent: true,
    uniforms: { tint: { value: tint } },
    vertexShader: `
      varying vec3 N, P, V;
      void main() {
        vec4 v = modelViewMatrix * vec4(position,1.);
        V = -v.xyz;
        P = position;
        N = normalMatrix * (normal + vec3(position.xy * vec2(.14,.21),0.) * max(normal.z,0.));
        gl_Position = projectionMatrix * v;
      }`,
    fragmentShader: `
      varying vec3 N, P, V;
      uniform float tint;
      float band(float x, float size) {
        return 1. - smoothstep(0.,size,abs(x));
      }
      float stroke(vec2 p,vec2 a,vec2 b) {
        vec2 v=b-a;
        return length(p-a-v*clamp(dot(p-a,v)/dot(v,v),0.,1.));
      }
      void main() {
        vec3 n=normalize(N), eye=normalize(V);
        vec3 r=reflect(-eye,n);
        float f=clamp(dot(n,eye),0.,1.);
        float edge=1.-f;
        float y=P.y+.15*P.x;
        float sky=smoothstep(-1.3,1.25,y);
        float wash=band(y+.37, .72);
        vec3 ice=mix(vec3(.67,.78,.985),vec3(.965,.987,1.),sky);
        ice+=vec3(.064,.046,.01)*wash;
        vec3 blue=mix(vec3(.002,.16,.74),vec3(.12,.72,1.),sky);
        blue+=vec3(.23,.13,.04)*band(P.x+.64,.93)*sky;
        blue+=vec3(.01,.21,.15)*pow(abs(P.x)*.66,4.) + vec3(0.,.15,.15)*band(P.y+.84,.21);
        vec3 c=mix(ice,blue,tint);
        float slope=r.x+.44*r.y;
        float soft=band(slope+.47,.55)*smoothstep(-.86,.86,r.y+.47);
        c+=vec3(.135,.14,.18)*soft;
        float flare=band(length((P.xy-vec2(-.64,.72))*vec2(.65,1.)),.44);
        c+=vec3(.5,.47,.4)*flare;
        if (tint>.9) {
          vec2 p=P.xy*vec2(-1.,1.);
          float d=min(stroke(p,vec2(-.54,-.04),vec2(-.185,-.358)),stroke(p,vec2(-.185,-.358),vec2(.54,.33)));
          c+=vec3(.64,.67,.76)*band(d,.43);
        } else if (tint>.4) {
          float d=length(vec2(abs(abs(P.x)-.27)-.27,P.y));
          c+=vec3(.74,.79,.88)*band(d,.36);
        }
        float glint=band(r.y-.72+r.x*.16,.081)+band(slope+.91,.055)+band(slope-.83,.046);
        float facet=sin(17.*f+2.*r.x-1.3*r.y)*.5+.5;
        vec3 rim=mix(vec3(.16,.29,.53),vec3(.012,.15,.66),tint);
        rim=mix(rim,vec3(.57,.86,1.),facet*.8+.15);
        rim*=.63+.37*smoothstep(-1.,.45,r.y);
        c=mix(c,rim,smoothstep(.19,.46,edge));
        c+=vec3(.27,.41,.56)*band(f-.765,.075);
        c=mix(c,vec3(.95,.994,1.),.72*band(f-.33,.14));
        c=mix(c,vec3(.9,.985,1.),smoothstep(.75,1.,edge));
        c=mix(c,vec3(1.),clamp((glint*.84+band(r.y-.915,.085)*.98)*mix(.22,1.,smoothstep(.03,.23,edge)),0.,1.));
        if (tint>.1 && tint<.4) {
          c=c*vec3(.48,.62,.86) + vec3(.39,.46,.55)*band(slope-.47,.225);
        }
        gl_FragColor=vec4(c,mix(.68+.3*tint,1.,smoothstep(.04,.38,edge)));
      }`,
  });
}

export function createGlass(canvas: HTMLCanvasElement, small: boolean) {
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" });
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(small ? 18 : 24, small ? 1.28 : 1.57, .1, 25);
  camera.position.z = 10;
  const shell = balloon();
  const white = new T.MeshPhysicalMaterial({ color: 0xf6ffff, roughness: .17, clearcoat: 1 });
  const sapphire = crystal(.35);
  const light = new T.DirectionalLight(0xffffff, 3.2);
  light.position.set(-3, 6, 4);
  const fill = new T.DirectionalLight(0x8ddaff, 2.2);
  fill.position.set(3, -1, 3);
  scene.add(new T.HemisphereLight(0xffffff,0x819be1,1.45),light,fill);
  function bubble(tint: number) {
    const group = new T.Group();
    const glass = new T.Mesh(shell, crystal(tint));
    if (tint === 1) glass.scale.x = -1;
    group.add(glass);
    scene.add(group);
    return group;
  }
  const back = bubble(small ? .42 : 0);
  const front = small ? null : bubble(1);
  const marks: T.Mesh[] = [];
  function mark(group: T.Group, geometry: T.BufferGeometry, material: T.Material, x: number, y: number) {
    const mesh = new T.Mesh(geometry,material);
    mesh.renderOrder = 1;
    mesh.position.set(x,y,.378);
    group.add(mesh);
    marks.push(mesh);
  }
  const dot = new T.SphereGeometry(.145,32,20);
  if (front) {
    mark(back,hook(),sapphire,0,-.02);
    mark(back,dot,sapphire,0,-.514);
    mark(front,tick(),white,0,.01);
  } else {
    for (const x of [-.54,0,.54]) mark(back,dot,white,x,0);
  }
  return {
    resize(w: number) {
      const width = Math.round(w * Math.min(1.65,Math.max(1.25,devicePixelRatio)));
      renderer.setSize(width, Math.round(width / camera.aspect), false);
    },
    draw(time: number, x: number, y: number, scroll: number) {
      const hover = Math.sin(time*1.22);
      back.position.set(small ? 0 : -1.13 - scroll*.25,
        (small ? .16 : .57) + hover*.066 - scroll*.36,0);
      back.rotation.set(-.135 + y*.19 + scroll*.12,.43 + x*.29 + hover*.052,.188 + x*.044);
      if (front) {
        front.scale.setScalar(.89);
        front.position.set(1.21 + scroll*.33, -.43 + .067*Math.sin(time*1.42+2) + scroll*.42, .94);
        front.rotation.set(.11+y*.22,-.37+x*.32-.064*hover,.1-x*.052-scroll*.13);
      } else {
        marks.forEach((m,i) => {
          const lift=Math.pow(Math.max(0,Math.sin(time*3.4-i*.79)),4);
          m.position.y = .115*lift;
          m.scale.setScalar(1+lift*.13);
        });
      }
      renderer.render(scene,camera);
    },
    dispose() {
      scene.traverse(o => {
        if (o instanceof T.Mesh) {
          o.material.dispose();
          o.geometry.dispose();
        }
      });
      renderer.dispose();
    },
  };
}
