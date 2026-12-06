/**
 * общие GLSL-компаньоны воды — байт-идентичная часть шейдеров navbar и toggle.
 * потребитель собирает свой FRAG конкатенацией: префикс + uniforms + WATER_GLSL_COMPANIONS
 * + собственные dropD/pillD/H/fillD + main.
 */

export const WATER_VERT = `attribute vec2 a;void main(){
 gl_Position=vec4(a,0.,1.);
}`;

/** хеш-шум для зернистости */
export const GLSL_HASH = `float hashN(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}`;

/** signed distance круглого прямоугольника */
export const GLSL_SD_RB = `float sdRB(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}`;

/** signed distance капсулы (тело капли) с вертикальным сплющиванием */
export const GLSL_SD_CAP = `float sdCap(vec2 p,vec4 B,float sy){p-=B.xy;p.y/=sy;p.x=max(abs(p.x)-B.z,0.);return(length(p)-B.w)*min(1.,sy);}`;

/** гладкое слияние двух SDF (поверхностное натяжение) */
export const GLSL_SMIN = `float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}`;

/** линзовое падение для нормалей воды */
export const GLSL_LENS = `float lens(float d,float w){float t=clamp(-d/w,0.,1.);return sqrt(1.-(1.-t)*(1.-t));}`;

/** волновое поле: расходящиеся ряби, мениск у курсора, амбиентное движение */
export const GLSL_WAVES = `float waves(vec2 p){float w=0.;
 for(int i=0;i<6;i++){vec4 R=uRip[i];if(R.w>0.){float x=length(p-R.xy)-R.z*240.;w+=R.w*exp(-R.z*1.7)*sin(x*.3)*exp(-x*x/700.);}}
 vec2 m=p-uMouse.xy;w+=uMouse.z*3.6*exp(-dot(m,m)/1000.);
 w+=uAmb*(sin(p.x*.05+uTime*1.2)*.45+sin(p.x*.13-uTime*.85+p.y*.2)*.25);return w;}`;

/** каустика воды */
export const GLSL_CAUS = `float caus(vec2 p,float t){vec2 q=p;float c=0.;for(int i=0;i<3;i++){q+=vec2(sin(q.y*1.1+t),cos(q.x*1.3-t*.7))*.6;c+=1./(1.+16.*abs(sin(q.x)*sin(q.y)));}return c/3.;}`;

/** все общие компаньоны в порядке исходных шейдеров: sdRB → sdCap → smin → lens → waves → caus */
export const WATER_GLSL_COMPANIONS = [
  GLSL_SD_RB,
  GLSL_SD_CAP,
  GLSL_SMIN,
  GLSL_LENS,
  GLSL_WAVES,
  GLSL_CAUS,
].join('\n');
