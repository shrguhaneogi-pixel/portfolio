// Each instance is one machined plate. A common cross-section morphs into four assemblies.
export const vertexShader = `#version 300 es
layout(location=0) in vec4 section;
uniform vec4 uWeights;
uniform vec2 uAngles;
uniform float uAspect;
uniform float uLastPlate;
out vec3 vPosition;
out vec2 vCut;
out float vFace;
flat out float vPlate;
const float TAU = 6.28318530718;
mat2 turn(float a) {
  float c=cos(a), s=sin(a);
  return mat2(c,s,-s,c);
}
void main() {
  float plate=float(gl_InstanceID);
  float h=plate/uLastPlate, t=section.x;
  float inner=section.y, cap=section.z;
  float gap=dot(uWeights,vec4(.25,.23,.014,.25));
  float twist=dot(uWeights,vec4(1.85,-1.6,2.8,.025));
  float direction=-1.26 + (t-.5)*(1.-gap)*TAU + twist*(h-.5);
  float flare=sin(h*3.14159);
  vec2 arc=vec2(cos(direction),sin(direction));
  float triangle=1.+.145*cos(3.*direction-twist*(h-.5)-.55);
  float square=1./pow(pow(abs(arc.x),6.)+pow(abs(arc.y),6.),1./6.);
  float outline=mix(triangle,square,uWeights.w);
  float radius=mix(1.,dot(uWeights,vec4(.54,.54,.62,.77)),inner)*outline;
  radius*=dot(uWeights, vec4(.88+.14*flare,.86, .49+.56*pow(flare,.65), .86));
  vec2 cut=arc*radius*vec2(1.,.9);
  float layer=mod(plate,2.)*2.-1.;
  cut.x+=uWeights.x*(h-.5)*.64 + uWeights.y*layer*(.12+.27*h);
  cut.y+=uWeights.y*layer*(.10+.10*sin(h*TAU));
  float y=(h-.5)*dot(uWeights,vec4(1.72,1.57,1.94,1.75))+cap*.016;
  vec3 pos=vec3(cut.x,y,cut.y);
  pos.xz=turn(uAngles.x)*pos.xz;
  pos.yz=turn(uAngles.y)*pos.yz;
  pos.xy=turn(-.39 + .27*uWeights.w)*pos.xy;
  vPosition=pos;
  vCut=section.xy;
  vFace=section.w;
  vPlate=plate;
  float depth=5.8-pos.z;
  gl_Position=vec4(pos.x*4.07/uAspect, pos.y*4.07, depth*.54-2.,depth);
}`;

export const fragmentShader = `#version 300 es
precision highp float;
in vec3 vPosition;
in vec2 vCut;
in float vFace;
flat in float vPlate;
out vec4 color;
void main() {
  vec3 n=normalize(cross(dFdx(vPosition),dFdy(vPosition)));
  if(n.z<0.) n=-n;
  float diffuse=max(0.,dot(n,normalize(vec3(-.42,.73,.68))));
  vec3 reflection=reflect(normalize(vPosition-vec3(0.,0.,5.8)),n);
  float strip=pow(max(0.,1.-abs(reflection.x+.25*reflection.y-.3)),5.);
  float softbox=smoothstep(-.15,.88,reflection.y+.18*reflection.z);
  vec3 nickel=vec3(.18,.20,.21)+vec3(.64,.65,.61)*(.35*diffuse+.62*softbox)+.40*strip;
  float recess=smoothstep(-1.,.85,vPosition.z);
  vec3 inner=nickel*mix(.4,.88,recess);
  vec3 material=mix(nickel,inner,step(1.5,vFace));
  if(vFace<.5) {
    float line=abs(fract(vCut.y*11.)-.5);
    float grooves=(1.-smoothstep(.025,.04+fwidth(vCut.y)*11.,line));
    material*=1.-.14*grooves;
    material+=.2*(1.-smoothstep(0.,.032,min(vCut.y,1.-vCut.y)));
  }
  bool tracer=mod(vPlate,13.)<.5;
  if(vFace>2.5 || (tracer && vFace<2.5)){
    material=vec3(.73,.97,.29)*(.43+.42*diffuse+.21*softbox+.11*strip);
  }
  color=vec4(material,1.);
}`;
