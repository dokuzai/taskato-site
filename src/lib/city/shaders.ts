// The voice travels through the town: uVoice holds the last instants of sound, newest first,
// and every building is as tall as the sound that is passing under it.
const WAVE = `
uniform float uVoice[32]; uniform float uPhase; uniform vec2 uFrom; uniform float uTime; uniform float uRise;
float voiceAt(vec2 p){
  float d=length(p-uFrom)*.42; float i=clamp(d+1.-uPhase,0.,30.); int k=int(i);
  return mix(uVoice[k],uVoice[k+1],fract(i))*exp(-d*.035);
}`;

// Distance to the water, positive on land: the twin of `shore` in cities.ts.
const LAND = `
uniform float uWater;
float bay(float x){ return 12.-112.*(1.-smoothstep(-78.,-14.,x))+sin(x*.13)*1.6; }
float land(vec2 p){
  if(uWater>8.5){ float s=(bay(p.x+1.)-bay(p.x-1.))*.5; return (bay(p.x)-p.y)/sqrt(1.+s*s); }
  if(uWater<.5) return 99.;
  if(uWater<1.5||uWater>2.5){
    float d=(p.y+62.-46.*smoothstep(5.,60.,p.x)-sin(p.x*.11)*1.2)*.75;
    return uWater<1.5?d:max(d,min(p.x-70.-sin(p.y*.09)*3.,-34.-p.y));
  }
  return abs(p.x-(12.+30.*smoothstep(-100.,-10.,p.y)))-7.;
}`;

const PLACE = `
layout(location=0) in vec3 aPos; layout(location=1) in vec3 aNor;
layout(location=2) in vec3 iPos; layout(location=3) in vec3 iSize; layout(location=4) in vec3 iCol; layout(location=5) in vec2 iKind;
${WAVE}
${LAND}
vec3 place(out float grow){
  vec3 c=iPos; grow=1.;
  if(iKind.x>3.5&&iKind.x<5.5){
    float v=(3.+iKind.y*4.)*(iKind.y>.5?1.:-1.);
    if(iKind.x<4.5) c.x=mod(c.x+uTime*v+91.,182.)-91.; else c.z=mod(c.z+uTime*v+130.,182.)-130.;
  }
  float w=voiceAt(c.xz);
  if(iKind.x>.5&&iKind.x<2.5) grow=1.+w*.8; 
  float there=iKind.x>3.5&&iKind.x<5.5?smoothstep(1.,3.5,land(c.xz)):1.; // no car drives into the water
  vec3 p=c+aPos*iSize*there;
  p.y*=grow;
  if(iKind.x>2.5&&iKind.x<5.5) p.y+=w*1.4;
  p.y*=uRise;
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
uniform vec4 uBlind; uniform float uHaze; uniform float uTime;
${SKY}
${LAND}
#ifdef ROOMS
uniform float uCell[20]; uniform vec3 uHouse; uniform vec3 uCellSize; uniform vec2 uGrid; uniform vec3 uLamp;
// The inside of the building: corners a little darker, and the lamp of the room.
vec2 inside(vec3 p){
  vec3 q=(p-uHouse)/uCellSize; if(q.x<0.||q.y<0.||q.x>=uGrid.x||q.y>=uGrid.y||q.z<-.02||q.z>1.) return vec2(1.,0.);
  vec2 f=fract(q.xy); int i=int(q.y)*int(uGrid.x)+int(q.x); if(uCell[i]<0.) return vec2(1.,0.);
  float side=min(f.x,1.-f.x)*uCellSize.x, top=(1.-f.y)*uCellSize.y;
  float ao=.999*mix(.80,1.,smoothstep(0.,.55,side))*mix(.80,1.,smoothstep(.05,.8,top))*mix(.80,1.,smoothstep(-.02,.55,q.z));
  vec3 d=vec3(f.x*uCellSize.x,f.y*uCellSize.y,q.z*uCellSize.z)-uLamp;
  return vec2(ao,uCell[i]*(.30+1.15/(1.+dot(d,d)*.75)));
}
#endif
out vec4 o;
float hash(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yzx+33.33); return fract((p.x+p.y)*p.z); }
float soft(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i.xyx),hash((i+vec2(1,0)).xyx),f.x),mix(hash((i+vec2(0,1)).xyx),hash((i+vec2(1,1)).xyx),f.x),f.y); }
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
    vec3 blind=mix(vCol*.80,uBlind.rgb,uBlind.a);
    col=mix(col,mix(glass,blind,sill),pane);
    glow+=warm*on*pane*(1.-sill*.8)*(.35+uNight*1.35);
    // a string course at every floor
    float line=1.-smoothstep(.0,.05+w.y,f.y); col*=1.-line*.07*(1.-far);
  }
  bool round=vKind.x>8.5&&vKind.x<9.5;
  if((vKind.x>7.5&&vKind.x<9.5||vKind.x>11.5&&vKind.x<12.5)&&abs(n.y)<.1){
    // Stone with openings: rows of arches, or tall narrow windows.
    bool tall=vKind.x>11.5, side=abs(n.x)>.5; float wide,u;
    if(round){ vec2 q=vLocal.xz/vSize.xz-.5; wide=1.57*(vSize.x+vSize.z); u=(atan(q.x,q.y)/6.28318+.5)*wide; }
    else { wide=side?vSize.z:vSize.x; u=side?vLocal.z:vLocal.x; }
    float nU=max(1.,floor(wide/(tall?.85:1.5))), nV=max(1.,floor(vSize.y/(tall?3.2:2.9)));
    vec2 g=vec2(u/wide*nU,vLocal.y/vSize.y*nV), f=fract(g), w=min(fwidth(g),.5)*.9; float far=smoothstep(.2,.7,max(w.x,w.y));
    float r=tall?.24:.29, top=tall?.72:.56, k=nU/wide*vSize.y/nV; // k: keeps the arch round
    vec2 e=vec2(abs(f.x-.5),max(0.,f.y-top)*k); float inside=length(e)-r;
    float open=(1.-smoothstep(-w.x,w.x,inside))*smoothstep(.1-w.y,.1+w.y,f.y);
    open=mix(open,r*2.*(top-.02),far);
    float id=hash(vec3(floor(g),floor(vKind.y*997.)));
    col=mix(col,col*(tall?vec3(.34,.40,.52):vec3(.42,.36,.36)),open);
    glow+=vec3(1.,.70,.34)*open*uNight*(tall?step(id,.55)*.9:.75);
    col*=1.-(1.-smoothstep(.0,.05+w.y,f.y))*.14*(1.-far);
  }
  if(vKind.x>9.5&&vKind.x<10.5){
    vec3 r=reflect(-v,n); r.y=abs(r.y); vec2 g=vec2((vPos.x+vPos.z)*1.1,vPos.y*.8), w=fwidth(g); vec2 f=abs(fract(g)-.5);
    float line=max(smoothstep(.5-w.x*1.5,.5,f.x),smoothstep(.5-w.y*1.5,.5,f.y))*(1.-smoothstep(.2,.6,max(w.x,w.y)));
    col=mix(vCol*.75,skyAt(r),.35)*(1.-line*.16);
    glow+=vec3(1.,.82,.52)*step(hash(vec3(floor(g),3.)),uLit*.45)*uNight*.4*(1.-line);
  }
  if(vKind.x>10.5&&vKind.x<11.5) glow+=vCol*(.10+uNight*1.1);
  if(vKind.x>12.5) glow+=vCol*(.18+uNight*.62);
  float wet=0.;
  if(vKind.x<.5&&n.y>.5){
    float d=land(vPos.xz), edge=fwidth(d)+.02;
    if(d<9.){
      float calm=1.-smoothstep(60.,170.,dist);
      float swell=soft(vPos.xz*vec2(.32,.9)+vec2(uTime*.10,uTime*.16))+soft(vPos.xz*vec2(.7,1.7)-vec2(uTime*.13,-uTime*.09))-1.;
      vec3 nw=normalize(vec3(swell*.10*calm,1.,swell*.16*calm)); vec3 r=reflect(-v,nw); r.y=abs(r.y);
      bool sea=uWater<1.5||uWater>2.5, sand=uWater<1.5||uWater>8.5; float brim=sand?8.:2.4;
      vec3 deep=sea?vec3(.012,.17,.36):vec3(.10,.20,.27), shallow=sea?vec3(.10,.60,.62):vec3(.17,.29,.34);
      vec3 water=mix(shallow,deep,smoothstep(0.,sea?26.:6.,-d))*(1.+swell*.16*calm);
      float fres=.05+.55*pow(1.-max(dot(v,nw),0.),4.);
      water=mix(water,skyAt(r)/max(uAmbient+uSunCol*.6,.05),fres*.55);
      water+=uSunCol*pow(max(dot(r,uSun),0.),90.)*.7;
      // Foam comes and goes along the sand.
      float tide=.9+.5*sin(uTime*.5+vPos.x*.18); if(sand) water=mix(water,vec3(.95),smoothstep(-tide-.5,-tide+.3,d)*.8);
      vec3 bank=sand?vec3(.92,.74,.46)*(1.-smoothstep(1.6,.2,d)*.22):vec3(.78,.76,.72);
      wet=1.-smoothstep(-edge,edge,d);
      col=mix(mix(col,bank,1.-smoothstep(brim-edge,brim+edge,d)),water,wet);
      glow+=vec3(1.,.66,.30)*uNight*wet*exp(d*.22)*.22*(.6+swell);
    }
  }
  float sun=mix(max(dot(n,uSun),0.),.75,wet)*mix(shade(n),1.,wet*.6);
  float up=n.y*.5+.5;
  float base=vKind.x>5.5||vKind.x<.5?1.:mix(.72,1.,smoothstep(0.,2.6,vPos.y));
  vec3 bounce=uHorizon*.20*(1.-up);
  vec3 warm=vec3(0.);
#ifdef ROOMS
  vec2 room=inside(vPos+n*.02); base=vPos.y>uHouse.y?room.x:base; warm=vec3(1.,.72,.42)*room.y*(.25+uNight*.95)+step(uHouse.z-.02,vPos.z)*step(room.x,.9999)*vec3(.30,.26,.21)*(1.-uNight);
#endif
  vec3 lit=col*(uSunCol*sun+uAmbient*(.55+.45*up)*base+bounce+warm)+glow;
  if(vKind.x>3.5&&vKind.x<5.5){ lit+=vec3(1.,.85,.6)*uNight*.5; }
  if(vPos.y<.32&&n.y>.5){
    // Street lamps: a warm pool every half block along both kerbs.
    vec2 q=abs(mod(vPos.xz+vec2(6.5,6.5),13.)-6.5); vec2 e=vec2(q.x-6.5,q.y-6.5);
    vec2 a=mod(vPos.xz,6.5)-3.25;
    float s1=exp(-(e.x*e.x)*.5-a.y*a.y*.32), s2=exp(-(e.y*e.y)*.5-a.x*a.x*.32);
    lit+=vec3(1.,.70,.36)*(s1+s2)*uNight*.55*col*(1.-wet);
  }
  // A soft pool of light around the place the story is talking about.
  float gl=exp(-dot(vPos.xz-uGlow.xy,vPos.xz-uGlow.xy)/(uGlow.z*uGlow.z)); lit+=uGlowCol*gl*uGlow.w*(.35+.65*col);
  float fog=1.-exp(-pow(max(dist-38.,0.)*.0125*uHaze,1.7));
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

/** Words that stand in the town: the picture of a text on a flat board. */
export const SIGN_VS = `#version 300 es
precision highp float; layout(location=0) in vec3 a; layout(location=1) in vec3 b; uniform mat4 uVP; uniform float uRise; out vec3 vT;
void main(){ vT=b; gl_Position=uVP*vec4(a.x,a.y*uRise,a.z,1.); }`;
export const SIGN_FS = `#version 300 es
precision highp float; in vec3 vT; uniform sampler2D uText; uniform float uNight; out vec4 o;
void main(){ o=texture(uText,vT.xy); o.rgb*=mix(1.,mix(.35,1.,vT.z),uNight); }`;

export const WAY_VS = `#version 300 es
precision highp float; layout(location=0) in vec3 a; uniform mat4 uVP; out float vS; out vec3 vP;
void main(){ vS=a.z; vP=vec3(a.x,.16,a.y); gl_Position=uVP*vec4(vP,1.); }`;
export const WAY_FS = `#version 300 es
precision highp float; in float vS; in vec3 vP; uniform float uTo; uniform float uTime; uniform float uAlpha; out vec4 o;
void main(){ if(vS>uTo) discard; float p=.5+.5*sin(vS*1.4-uTime*4.); o=vec4(mix(vec3(0.,.40,1.),vec3(.30,.66,1.),p*.55),uAlpha); }`;
