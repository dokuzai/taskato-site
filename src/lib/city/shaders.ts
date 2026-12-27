// The voice travels through the town: uVoice holds the last instants of sound, newest first,
// and every building is as tall as the sound that is passing under it.
const WAVE = `
uniform float uVoice[32]; uniform float uPhase; uniform vec2 uFrom; uniform float uTime;
float voiceAt(vec2 p){
  float d=length(p-uFrom)*.42; float i=clamp(d+1.-uPhase,0.,30.); int k=int(i);
  return mix(uVoice[k],uVoice[k+1],fract(i))*exp(-d*.035);
}`;

const PLACE = `
layout(location=0) in vec3 aPos; layout(location=1) in vec3 aNor;
layout(location=2) in vec3 iPos; layout(location=3) in vec3 iSize; layout(location=4) in vec3 iCol; layout(location=5) in vec2 iKind;
${WAVE}
vec3 place(out float grow){
  vec3 c=iPos; grow=1.;
  if(iKind.x>3.5&&iKind.x<5.5){
    float v=(3.+iKind.y*4.)*(iKind.y>.5?1.:-1.);
    if(iKind.x<4.5) c.x=mod(c.x+uTime*v+91.,182.)-91.; else c.z=mod(c.z+uTime*v+130.,182.)-130.;
  }
  float w=voiceAt(c.xz);
  if(iKind.x>.5&&iKind.x<2.5) grow=1.+w*.8; 
  vec3 p=c+aPos*iSize;
  p.y*=grow;
  if(iKind.x>2.5&&iKind.x<5.5) p.y+=w*1.4;
  return p;
}`;

export const SHADOW_VS = `#version 300 es
precision highp float;
uniform mat4 uSunVP;
${PLACE}
// Cars cast none, so a town that stands still keeps its shadows from one frame to the next.
void main(){ float g; gl_Position=iKind.x>3.5&&iKind.x<5.5?vec4(2.,2.,2.,1.):uSunVP*vec4(place(g),1.); }`;
export const SHADOW_FS = `#version 300 es
precision mediump float; void main(){}`;

export const TOWN_VS = `#version 300 es
precision highp float;
uniform mat4 uVP;
${PLACE}
out vec3 vPos; out vec3 vNor; out vec3 vCol; out vec3 vLocal; flat out vec3 vSize; flat out vec2 vKind;
void main(){
  float g; vec3 p=place(g);
  vPos=p; vNor=normalize(aNor/iSize); vCol=iCol; vKind=iKind; vSize=iSize;
  vLocal=vec3((aPos.x+.5)*iSize.x,aPos.y*iSize.y,(aPos.z+.5)*iSize.z);
  gl_Position=uVP*vec4(p,1.);
}`;

const SKY = `
uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uSunCol; uniform vec3 uSun; uniform float uNight;
vec3 skyAt(vec3 d){
  float h=clamp(d.y,0.,1.);
  vec3 c=mix(uHorizon,uZenith,pow(h,.52)*smoothstep(-.02,.1,h));
  float s=max(dot(d,uSun),0.);
  c+=uSunCol*(pow(s,6.)*.10+pow(s,60.)*.22)*(1.-uNight*.7);
  return c;
}
vec3 show(vec3 c){ c=mix(c,.74+.26*(1.-exp(-(c-.74)/.26)),step(.74,c)); return pow(c,vec3(1./2.2)); }`;

export const TOWN_FS = `#version 300 es
precision highp float; precision highp sampler2DShadow;
in vec3 vPos; in vec3 vNor; in vec3 vCol; in vec3 vLocal; flat in vec3 vSize; flat in vec2 vKind;
uniform vec3 uEye; uniform mat4 uSunVP; uniform sampler2DShadow uShadow; uniform vec3 uAmbient; uniform float uLit; uniform vec4 uGlow; uniform vec3 uGlowCol;
${SKY}
out vec4 o;
float hash(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); }
float shade(vec3 n){
  vec4 q=uSunVP*vec4(vPos+n*.12,1.); vec3 s=q.xyz*.5+.5;
  if(s.x<0.||s.x>1.||s.y<0.||s.y>1.) return 1.;
  float a=0.; const float t=1./2048.;
  for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++) a+=texture(uShadow,vec3(s.xy+vec2(x,y)*t*1.3,s.z-.0012));
  return a/9.;
}
void main(){
  vec3 n=normalize(vNor); vec3 col=vCol; vec3 glow=vec3(0.);
  vec3 toEye=uEye-vPos; float dist=length(toEye); vec3 v=toEye/dist;
  bool wall=vKind.x>.5&&vKind.x<1.5&&abs(n.y)<.1;
  if(wall){
    bool side=abs(n.x)>.5;
    float wide=side?vSize.z:vSize.x; float u=side?vLocal.z:vLocal.x;
    float nU=max(1.,floor(wide/.95)), nV=max(1.,floor(vSize.y/1.2));
    vec2 g=vec2(u/wide*nU,vLocal.y/vSize.y*nV); vec2 cell=floor(g), f=fract(g);
    vec2 w=fwidth(g)*.9; float far=smoothstep(.15,.6,max(w.x,w.y));
    bool shop=cell.y<.5;
    vec2 lo=shop?vec2(.12,.0):vec2(.28,.2), hi=shop?vec2(.88,.7):vec2(.72,.82);
    vec2 a=smoothstep(lo-w,lo+w,f)*(1.-smoothstep(hi-w,hi+w,f));
    float pane=mix(a.x*a.y,(hi.x-lo.x)*(hi.y-lo.y),far);
    float id=hash(vec3(cell,floor(vKind.y*997.)+(side?7.:0.)+(n.x+n.z>0.?3.:0.)));
    float id2=fract(id*57.31);
    vec3 r=reflect(-v,n); r.y=abs(r.y);
    vec3 glass=mix(vec3(.10,.17,.30),skyAt(r),.42);
    float on=smoothstep(id-.02,id+.02,uLit);
    vec3 warm=mix(vec3(1.,.62,.24),vec3(1.,.83,.52),id2);
    // Slatted shutters half down on some windows, as on any street here.
    float sill=(!shop&&id2>.45)?smoothstep(hi.y-(id2-.4)*.7-w.y,hi.y-(id2-.4)*.7+w.y,f.y)*(1.-far):0.;
    vec3 blind=vCol*.80;
    col=mix(col,mix(glass,blind,sill),pane);
    glow+=warm*on*pane*(1.-sill*.8)*(.35+uNight*1.35);
    // a string course at every floor
    float line=1.-smoothstep(.0,.05+w.y,f.y); col*=1.-line*.07*(1.-far);
  }
  float sun=max(dot(n,uSun),0.)*shade(n);
  float up=n.y*.5+.5;
  float base=vKind.x>5.5||vKind.x<.5?1.:mix(.72,1.,smoothstep(0.,2.6,vPos.y));
  vec3 bounce=uHorizon*.20*(1.-up);
  vec3 lit=col*(uSunCol*sun+uAmbient*(.55+.45*up)*base+bounce)+glow;
  if(vKind.x>3.5&&vKind.x<5.5){ lit+=vec3(1.,.85,.6)*uNight*.5; }
  if(vPos.y<.32&&n.y>.5){
    // Street lamps: a warm pool every half block along both kerbs.
    vec2 q=abs(mod(vPos.xz+vec2(6.5,6.5),13.)-6.5); vec2 e=vec2(q.x-6.5,q.y-6.5);
    vec2 a=mod(vPos.xz,6.5)-3.25;
    float s1=exp(-(e.x*e.x)*.5-a.y*a.y*.32), s2=exp(-(e.y*e.y)*.5-a.x*a.x*.32);
    lit+=vec3(1.,.70,.36)*(s1+s2)*uNight*.55*col;
  }
  // A soft pool of light around the place the story is talking about.
  float gl=exp(-dot(vPos.xz-uGlow.xy,vPos.xz-uGlow.xy)/(uGlow.z*uGlow.z)); lit+=uGlowCol*gl*uGlow.w*(.35+.65*col);
  float fog=1.-exp(-pow(max(dist-38.,0.)*.0125,1.7));
  vec3 d=-v;
  lit=mix(lit,skyAt(normalize(vec3(d.x,0.,d.z))),clamp(fog,0.,1.));
  o=vec4(show(lit),1.);
}`;

export const SKY_VS = `#version 300 es
precision highp float; uniform vec4 uRay; uniform vec3 uR; uniform vec3 uU; uniform vec3 uF; out vec3 vDir;
void main(){ vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.); gl_Position=vec4(p,1.,1.);
  vDir=uF+uR*(p.x+uRay.z)*uRay.x+uU*(p.y+uRay.w)*uRay.y; }`;
export const SKY_FS = `#version 300 es
precision highp float; in vec3 vDir; uniform float uTime; out vec4 o;
${SKY}
float h2(vec2 p){ p=fract(p*vec2(123.34,345.45)); p+=dot(p,p+34.345); return fract(p.x*p.y); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
void main(){
  vec3 d=normalize(vDir); vec3 c=skyAt(d);
  if(d.y>0.){
    vec2 q=d.xz/(d.y+.16); q=q*vec2(.9,2.1)+vec2(uTime*.006,0.);
    float m=n2(q)*.5+n2(q*2.1+7.)*.27+n2(q*4.3+3.)*.15+n2(q*8.7)*.08;
    float cloud=smoothstep(.52,.86,m)*smoothstep(.02,.2,d.y);
    c=mix(c,mix(uHorizon,vec3(1.),.45)*(1.-uNight*.75),cloud*.5*(1.-uNight*.65));
    vec2 s=vec2(atan(d.x,-d.z),d.y)*70.; vec2 id=floor(s); float r=h2(id);
    vec2 off=fract(s)-.5-(vec2(h2(id+3.),h2(id+9.))-.5)*.6;
    float star=step(.93,r)*smoothstep(.10,.0,length(off))*(.6+.4*sin(uTime*1.3+r*400.));
    c+=star*uNight*smoothstep(.05,.3,d.y)*(1.-cloud);
  }
  float disc=smoothstep(.99955,.9997,dot(d,uSun)); c=mix(c,vec3(1.,.97,.9)*1.15,disc*uNight);
  o=vec4(show(c),1.);
}`;

export const WAY_VS = `#version 300 es
precision highp float; layout(location=0) in vec3 a; uniform mat4 uVP; out float vS; out vec3 vP;
void main(){ vS=a.z; vP=vec3(a.x,.16,a.y); gl_Position=uVP*vec4(vP,1.); }`;
export const WAY_FS = `#version 300 es
precision highp float; in float vS; in vec3 vP; uniform float uTo; uniform float uTime; uniform float uAlpha; out vec4 o;
void main(){ if(vS>uTo) discard; float p=.5+.5*sin(vS*1.4-uTime*4.); o=vec4(mix(vec3(0.,.40,1.),vec3(.30,.66,1.),p*.55),uAlpha); }`;
