// Uniformes compartidos y parches de sombreado comunes a todos los materiales (niebla, luz del cielo, sombras lejanas, lluvia)
import * as THREE from 'three';
export const U = {
  tSky: { value: null as THREE.Data3DTexture | null }, tNoise: { value: null as THREE.Texture | null }, uSun: { value: new THREE.Vector3(0, 1, 0) }, uSunC: { value: new THREE.Color(1, 1, 1) }, uFogC: { value: new THREE.Color(.5, .5, .5) }, uFogD: { value: 0.006 }, uFogG: { value: 1 },
  uFar: { value: null as THREE.Texture | null }, uFarM: { value: new THREE.Matrix4() }, uFarOn: { value: 0 }, uNearM: { value: new THREE.Matrix4() }, uWet: { value: 0 }, uTime: { value: 0 }, uAmbMin: { value: 0.03 }, uBnc: { value: new THREE.Color(0, 0, 0) }, uRyC: { value: new THREE.Color(0, 0, 0) }, uRyD: { value: new THREE.Vector3(0, 1, 0) }, uWind: { value: 1 }, /** 1 en la isla, y altura del mar */ uIsla: { value: 0 }, uMar: { value: -.65 }, uMip: { value: 0 }, uNH: { value: 0 }, uHa: { value: Array.from({ length: 12 }, () => new THREE.Vector4()) }, uHb: { value: Array.from({ length: 12 }, () => new THREE.Vector4()) },
};
export const PARS = /* glsl */`
uniform highp sampler3D tSky; uniform sampler2D tNoise; uniform vec3 uSun; uniform vec3 uSunC; uniform vec3 uFogC; uniform float uFogD; uniform float uFogG; uniform highp sampler2D uFar; uniform mat4 uFarM; uniform mat4 uNearM; uniform float uFarOn; uniform float uWet; uniform float uMip; uniform float uTime; uniform float uAmbMin; uniform vec3 uBnc; uniform vec3 uRyC; uniform vec3 uRyD; uniform float uIsla;
varying vec3 vWP; varying vec3 vWN;
vec2 skyAt(vec3 p){ vec3 q=vec3(p.x+400.,p.y+14.,p.z+400.)/vec3(800.,90.,800.); if(q.y>.985) return vec2(1.); return textureLod(tSky,q.xyz,0.).rg; }
float lluviaAt(vec3 p){ return uWet>.002?skyAt(p).g*uWet:0.; }
float farSh(){ if(uFarOn<.5) return 1.; vec4 n=uNearM*vec4(vWP,1.); vec3 a=abs(n.xyz*2.-1.); float w=smoothstep(.86,.98,max(a.x,a.y)); if(w<=0.) return 1.; vec4 c=uFarM*vec4(vWP+vWN*.9,1.); if(c.x<0.||c.y<0.||c.x>1.||c.y>1.||c.z>1.) return 1.; float s=0.; vec2 t=vec2(1./2048.); for(int i=0;i<4;i++){ vec2 o=vec2(float(i&1),float(i>>1))-.5; s+=step(c.z-.0012,textureLod(uFar,c.xy+o*t,0.).r); } return mix(1.,s*.25,w); }
`;
/** Nivel de sombreado: 0 sencillo (Baja), 1 completo. ns = muestras de sombra */
export const MODE = { lit: 1, ns: 5 }; THREE.ShaderChunk.lights_pars_begin = THREE.ShaderChunk.lights_pars_begin.replace('pow( lightDistance, decayExponent ), 0.01', 'pow( lightDistance, decayExponent ), 0.7'); const ALL = new Set<THREE.Material>(); export const setMode = (lit: number, ns: number) => { if (MODE.lit === lit && MODE.ns === ns) return; MODE.lit = lit; MODE.ns = ns; for (const m of ALL) m.needsUpdate = true; };
THREE.ShaderChunk.lights_fragment_begin = THREE.ShaderChunk.lights_fragment_begin.replace(/(\t\t)(RE_Direct\( directLight,)/g, '$1if ( directLight.color.r + directLight.color.g + directLight.color.b > 0.0 ) $2');
const NSH = (n: number) => /* glsl */`
float nearSh(sampler2D m,vec2 sz,float bias,vec4 c){ c.xyz/=c.w; c.z+=bias; if(c.x<0.||c.x>1.||c.y<0.||c.y>1.||c.z>1.) return 1.; ${n < 2 ? 'return step(c.z,unpackRGBAToDepth(texture2D(m,c.xy)));' : `float g=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))*6.283,s=0.; for(int i=0;i<${n};i++){ float r=sqrt((float(i)+.5)/${n}.)*1.7,a=g+float(i)*2.39996; s+=step(c.z,unpackRGBAToDepth(textureLod(m,c.xy+vec2(cos(a),sin(a))*r/sz,0.))); } return s/${n}.;`} }`;
const CHEAP = /* glsl */`
void RE_Direct_Baja(const in IncidentLight directLight,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in PhysicalMaterial material,inout ReflectedLight reflectedLight){ reflectedLight.directDiffuse+=saturate(dot(geometryNormal,directLight.direction))*directLight.color*BRDF_Lambert(material.diffuseColor); }
#undef RE_Direct
#define RE_Direct RE_Direct_Baja
#undef RE_IndirectSpecular
`;
const MID = /* glsl */`
void RE_IndSpec_Media(const in vec3 radiance,const in vec3 irradiance,const in vec3 clearcoatRadiance,const in vec3 geometryPosition,const in vec3 geometryNormal,const in vec3 geometryViewDir,const in vec3 geometryClearcoatNormal,const in PhysicalMaterial material,inout ReflectedLight reflectedLight){ reflectedLight.indirectDiffuse+=irradiance*RECIPROCAL_PI*material.diffuseColor; }
#undef RE_IndirectSpecular
#define RE_IndirectSpecular RE_IndSpec_Media
`;
const VP = /* glsl */`varying vec3 vWP; varying vec3 vWN;`;
type Ex = { vp?: string; v?: string; fp?: string; map?: string; nrm?: string; rough?: string; metal?: string; uni?: Record<string, any>; key: string; vn?: string; vpos?: string };
/** Aplica los parches a un material estandar */
export function patch<T extends THREE.Material>(m: T, ex: Ex): T {
  ALL.add(m); m.onBeforeCompile = (s) => { const low = !MODE.lit;
    Object.assign(s.uniforms, U, ex.uni ?? {});
    let v = s.vertexShader, f = s.fragmentShader; const has = v.includes('#include <beginnormal_vertex>');
    v = v.replace('#include <common>', '#include <common>\n' + VP + (ex.vp ?? ''));
    if (ex.vn && has) v = v.replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n' + ex.vn);
    if (ex.vpos) v = v.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + ex.vpos);
    v = v.replace('#include <fog_vertex>', /* glsl */`{ vec4 wq=vec4(transformed,1.); vec3 wn=${has ? 'objectNormal' : 'vec3(0.,1.,0.)'};
#ifdef USE_INSTANCING
 wq=instanceMatrix*wq; wn=mat3(instanceMatrix)*wn;
#endif
 vWP=(modelMatrix*wq).xyz; vWN=normalize(mat3(modelMatrix)*wn); }` + (ex.v ?? ''));
    f = f.replace('#include <common>', '#include <common>\n' + PARS + (ex.fp ?? ''));
    if (ex.map) f = f.replace('#include <map_fragment>', ex.map); if (ex.nrm && (!low || ex.key.startsWith('agua') || ex.key.startsWith('hierba'))) f = f.replace('#include <normal_fragment_maps>', ex.nrm);
    if (ex.rough) f = f.replace('#include <roughnessmap_fragment>', ex.rough); if (ex.metal) f = f.replace('#include <metalnessmap_fragment>', ex.metal);
    f = f.replace('#include <lights_fragment_begin>', THREE.ShaderChunk.lights_fragment_begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap\[ i \][^;]*;/, 'directLight.color *= ( directLight.visible && receiveShadow ) ? nearSh( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, vDirectionalShadowCoord[ i ] ) : 1.0;\n if(UNROLLED_LOOP_INDEX==0) directLight.color*=farSh()*(uIsla>.5?smoothstep(.015,.09,skyAt(vWP+vWN*1.35).r):1.);')); f = f.replace('#include <shadowmap_pars_fragment>', '#include <shadowmap_pars_fragment>\n#ifdef USE_SHADOWMAP\n' + NSH(MODE.ns) + '\n#endif'); if (MODE.lit === 1 && /^(mundo|suelo|obj|hiedra|calco|hierba)/.test(ex.key)) f = f.replace('#include <lights_physical_pars_fragment>', '#include <lights_physical_pars_fragment>\n' + MID); if (low) f = f.replace('#include <lights_physical_pars_fragment>', '#include <lights_physical_pars_fragment>\n' + CHEAP);
    f = f.replace('#include <aomap_fragment>', /* glsl */`#include <aomap_fragment>
 { vec2 sk=skyAt(vWP+vWN*1.35); float sv=max(uAmbMin,sk.r*sk.r*.35+sk.r*.65); reflectedLight.indirectDiffuse*=sv${ex.key.startsWith('piel') || ex.key === 'pieza' ? '*1.55' : ''}; reflectedLight.indirectDiffuse+=diffuseColor.rgb*(uBnc*(1.-sk.r)+uRyC*sk.r*(.25+.95*max(dot(vWN,uRyD),0.)));
#ifdef STANDARD
 reflectedLight.indirectSpecular*=sv*sv;
#endif
 }`);
    f = f.replace('#include <fog_fragment>', /* glsl */`{ vec3 rd=vWP-cameraPosition; float d=length(rd); rd/=max(d,.001); float hz=exp(-max(0.,(vWP.y+cameraPosition.y)*.5)*.018); float fg=1.-exp(-pow(d*uFogD,1.25)*hz); float sa=max(0.,dot(rd,uSun)); vec3 fc=uFogC+uSunC*(pow(sa,6.)*.16+pow(sa,40.)*.25); float sk=skyAt(vWP-rd*2.).r; fc*=mix(.05,1.,smoothstep(0.,.35,max(sk,smoothstep(60.,140.,d)))); gl_FragColor.rgb=mix(gl_FragColor.rgb,fc,clamp(fg*uFogG,0.,1.)); }`);
    s.vertexShader = v; s.fragmentShader = f;
  };
  m.customProgramCacheKey = () => ex.key + MODE.lit + MODE.ns; return m;
}
export const HU = 'uniform int uNH; uniform vec4 uHa[12]; uniform vec4 uHb[12]; void hueco(){ for(int i=0;i<12;i++){ if(i>=uNH) break; vec3 d=vWP-uHa[i].xyz; float n=abs(d.x*uHb[i].x+d.z*uHb[i].y); if(n>.52) continue; float r=texture2D(tNoise,vWP.xz*.9+vWP.yy*vec2(.83,.71)).r-.5, t=abs(d.z*uHb[i].x-d.x*uHb[i].y); if(d.y>.015&&d.y<uHa[i].w+r*.5&&t<uHb[i].z+r*.34) discard; } }';
export const TBN = /* glsl */`mat3 cotan(vec3 N, vec3 p, vec2 uv){ vec3 dp1=dFdx(p), dp2=dFdy(p); vec2 d1=dFdx(uv), d2=dFdy(uv); vec3 a=cross(dp2,N), b=cross(N,dp1); vec3 T=a*d1.x+b*d2.x, B=a*d1.y+b*d2.y; float im=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-12)); return mat3(T*im,B*im,N); }`;
export const WETF = /* glsl */`{ float rk=lluviaAt(vWP+vWN*.8); if(rk>.001){ float pud=smoothstep(.45,.62,texture2D(tNoise,vWP.xz*.045).g)*smoothstep(.8,.97,vWN.y); roughnessFactor=mix(roughnessFactor,mix(.42,.06,pud),rk*.85); } }`;

/** Pasada previa de profundidad: los muros se dibujan antes sin color, y asi lo que tapan no se llega a sombrear */
export const previo = (huecos: boolean) => new THREE.ShaderMaterial({ colorWrite: false, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, uniforms: U as any, vertexShader: `attribute vec4 aC; uniform float uIsla; ${huecos ? 'varying vec3 vWP;' : ''} void main(){ vec4 q=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*q; if(uIsla>.5&&abs(aC.a*255.-42.)<.5) gl_Position=vec4(0.,0.,2.,1.); /* las copas de lejos llevan agujeros: fuera de esta pasada */ ${huecos ? 'vWP=(modelMatrix*vec4(position,1.)).xyz;' : ''} }`, fragmentShader: huecos ? `varying vec3 vWP; uniform sampler2D tNoise; ${HU} void main(){ hueco(); gl_FragColor=vec4(1.); }` : 'void main(){ gl_FragColor=vec4(1.); }' });
