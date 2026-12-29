/* Mundo 3D de La Diaria. La simulación manda la distancia recorrida y el carril; acá se dibuja. */
import * as X from "./three.min.js";
export const U=.0065,HW=6.5;                       // metros por unidad de simulación, media calzada
const TEMA=[
 {f:"#cdb9a5",g:"g0",sol:"#fff0d8",si:3,cielo:"#a9c4e6",piso:"#b98a62",r:"#fff",leca:"#e8b98c",niebla:[180,900]},
 {f:"#d79a72",g:"g1",sol:"#ff9d5c",si:2.6,cielo:"#c08a9a",piso:"#5d4630",r:"#d8a992",leca:"#b98a68",niebla:[140,780]},
 {f:"#d5dfec",g:"g2",sol:"#fff",si:2.7,cielo:"#b9cdea",piso:"#e8eef8",r:"#f2f5ff",leca:"#cfd8e6",niebla:[150,820]},
 {f:"#c3d2d6",g:"g3",sol:"#fff4dc",si:3,cielo:"#a5c6ee",piso:"#7c8a44",r:"#fff",leca:"#fff",niebla:[200,950]},
 {f:"#33223f",g:"g4",sol:"#ffd6a0",si:1.5,cielo:"#5d4a80",piso:"#3a2c44",r:"#8b84a0",leca:"#5c5568",niebla:[110,620],noche:1},
 {f:"#b7c8d2",g:"g5",sol:"#fff6e4",si:2.9,cielo:"#a9c8ee",piso:"#5f7a38",r:"#fff",leca:"#fff",niebla:[170,880]},
 {f:"#d3e2e6",g:"g6",sol:"#fff4d8",si:3.1,cielo:"#a7d0f4",piso:"#e0c898",r:"#fff",leca:"#fff",niebla:[200,950]}];
/* ancho y alto en metros de los decorados */
const DEC={cardon:[4.2,5.8],rocar:[5,2.3],rocag:[5,2.3],rocan:[5,2.3],pino:[9.5,14.2],pinon:[9.5,14.2],alamo:[7.5,14.9],ombu:[14,9.8],molino:[5.6,13.4],palma:[8.4,10.8],farol:[4.8,9],edif0:[21,44],edif1:[24,50],edif2:[21,44],sombri:[4.6,3.1]};
const PAL=[["#c40f0b","#ece8de"],["#0d49b8","#f5a30f"],["#ece9e2","#c40f0b"],["#0a7f36","#ecc81e"],["#f0690a","#18181b"],["#5a1ba6","#0fb0b0"],["#161618","#f0a010"]];
export async function crear(cv,base="",aa=true){
 const rd=new X.WebGLRenderer({canvas:cv,antialias:aa,powerPreference:"high-performance"});rd.outputColorSpace=X.SRGBColorSpace;
 const sc=new X.Scene(),cam=new X.PerspectiveCamera(60,1,.3,2600),tl=new X.TextureLoader,mem={};
 const img=n=>mem[n]||=new Promise((ok,no)=>tl.load(base+"img/"+n+".webp",t=>{t.colorSpace=X.SRGBColorSpace;ok(t)},0,()=>{delete mem[n];no(Error(n))}));
 const rep=(t,a=8)=>{t.wrapS=t.wrapT=X.RepeatWrapping;t.anisotropy=Math.min(a,rd.capabilities.getMaxAnisotropy());t.needsUpdate=true;return t};
 const V3=X.Vector3,col=c=>new X.Color(c);
 const lienzo=(w,h,f)=>{const c=document.createElement("canvas");c.width=w;c.height=h;f(c.getContext("2d"),w,h);const t=new X.CanvasTexture(c);t.colorSpace=X.SRGBColorSpace;t.anisotropy=4;return t};
 const letra=(g,t,x,y,s,c,f="italic 900")=>{g.font=`${f} ${s}px Saira,"Fugaz One",sans-serif`;g.textAlign="center";g.textBaseline="middle";g.fillStyle=c;g.fillText(t,x,y)};
 /* ---- auto ---- */
 const ab=await(await fetch(base+"auto.bin")).arrayBuffer(),hl=new DataView(ab).getUint32(0,true),hd=JSON.parse(new TextDecoder().decode(new Uint8Array(ab,4,hl))),b0=4+hl;
 const FIJO={K:["#101012",0],T:["#141416",0],Y:["#e6b012",0],S:["#a9adb2",1],H:["#e8e6e0",1],L:["#c01008",1]};
 function pieza(filtro,pal){const P=[],N=[],C=[],I=[];let o=0;for(const e of hd.g)if(filtro(e)){const p=new Int16Array(ab,b0+e.o,e.v*3),n=new Int8Array(ab,b0+e.no,e.v*4),i=new Uint16Array(ab,b0+e.io,e.i),c=col(e.m=="A"?pal[0]:e.m=="B"?pal[1]:FIJO[e.m][0]);
   for(let q=0;q<e.v;q++){P.push(p[q*3]/8000,p[q*3+1]/8000,p[q*3+2]/8000);N.push(n[q*4]/127,n[q*4+1]/127,n[q*4+2]/127);C.push(c.r,c.g,c.b)}for(let q=0;q<e.i;q++)I.push(i[q]+o);o+=e.v}
  const g=new X.BufferGeometry;g.setAttribute("position",new X.Float32BufferAttribute(P,3));g.setAttribute("normal",new X.Float32BufferAttribute(N,3));g.setAttribute("color",new X.Float32BufferAttribute(C,3));g.setIndex(I);return g}
 const bril=e=>e.n=="body"&&"ABSHL".includes(e.m),GB=PAL.map(p=>pieza(bril,p)),GM=pieza(e=>e.n=="body"&&!bril(e),PAL[0]),GR=[0,1,2,3].map(k=>pieza(e=>e.n=="r"+k,PAL[0]));
 const mB=new X.MeshStandardMaterial({vertexColors:true,roughness:.26,metalness:.12,envMapIntensity:1}),mM=new X.MeshStandardMaterial({vertexColors:true,roughness:.72,metalness:0,envMapIntensity:.7}),mW=mM.clone();mB.transparent=mM.transparent=mW.transparent=true;
 /* chasis colgado de la suspensión: rola, cabecea y sube o baja; los brazos quedan agarrados a cada rueda */
 const colgar=(m0,u,brazos)=>{const m=m0.clone();m.onBeforeCompile=q=>{q.uniforms.uS=u.S;q.uniforms.uR=u.R;q.uniforms.uD=u.D;q.vertexShader=q.vertexShader.replace("#include <common>","#include <common>\nuniform vec3 uS;uniform vec4 uR;uniform float uD;").replace("#include <begin_vertex>",`vec3 o=position;if(uD>.001&&abs(o.x)<.758&&o.y>1.07&&o.y<1.176&&o.z>2.03&&o.z<2.205){float t=-uD*.95,dz=o.z-2.185,dy=o.y-1.165;o.z=2.185+dz*cos(t)-dy*sin(t);o.y=1.165+dz*sin(t)+dy*cos(t);}vec3 transformed=vec3(o.x-uS.x*(o.y-.12),o.y+uS.x*o.x-uS.y*o.z+uS.z,o.z+uS.y*(o.y-.12));`+(brazos?`float ax=abs(o.x),rr=step(0.,o.z),zz=rr>.5?1.45:-1.75,wb=clamp((ax-.2)/.38,0.,1.)*(1.-smoothstep(.3,.37,abs(o.z-zz)))*step(.17,o.y);float wh=rr>.5?(o.x>0.?uR.x:uR.y):(o.x>0.?uR.z:uR.w);transformed=mix(transformed,o+vec3(0.,wh,0.),wb);`:""))};m.customProgramCacheKey=()=>brazos?"sb":"sc";return m};
 const punto=lienzo(64,64,g=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"#fff");r.addColorStop(.35,"#ffffff90");r.addColorStop(1,"#fff0");g.fillStyle=r;g.fillRect(0,0,64,64)});
 const sombra=lienzo(96,192,(g,w,h)=>{g.filter="blur(9px)";g.fillStyle="#000";g.fillRect(24,26,48,140);g.fillRect(15,34,66,30);g.fillRect(13,128,70,34)});
 const mS=new X.MeshBasicMaterial({map:sombra,transparent:true,opacity:.62,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),gS=new X.PlaneGeometry(3.1,7).rotateX(-Math.PI/2);
 const brillo=(c,s)=>{const m=new X.Sprite(new X.SpriteMaterial({map:punto,color:c,blending:X.AdditiveBlending,depthWrite:false,transparent:true,fog:false,depthTest:c=="#ff1a08"}));m.scale.setScalar(s);m.visible=false;return m};
 const gAro=new X.RingGeometry(.93,1,48).rotateX(-Math.PI/2);
 const nombres={};const cartel=n=>nombres[n]||=(()=>{const t=lienzo(256,64,(g)=>{g.font='800 38px Saira,sans-serif';const w=Math.min(250,g.measureText(n).width+34);g.fillStyle="#ffd21f";g.beginPath();g.roundRect?g.roundRect(128-w/2,6,w,52,10):g.rect(128-w/2,6,w,52);g.fill();letra(g,n,128,34,38,"#1b1512","800")});return new X.SpriteMaterial({map:t,depthTest:false,depthWrite:false,transparent:true,fog:false})})();
 function auto(){const wm=mW.clone(),u={S:{value:new V3},R:{value:new X.Vector4},D:{value:0}},g=new X.Group,c=new X.Group,b=new X.Mesh(GB[0],colgar(mB,u,0)),m=new X.Mesh(GM,colgar(mM,u,1)),r=GR.map((q,i)=>{const e=new X.Group,w=new X.Mesh(q,wm);e.position.set(...hd.piv[i]);e.rotation.order="YXZ";w.position.set(0,0,0);e.add(w);c.add(e);return{e,w}});c.add(b,m);g.add(new X.Mesh(gS,mS),c);
  const fr=brillo("#ff1a08",.9),ni=brillo("#1f9dff",1.2),n2=brillo("#d8f2ff",.6),dl=brillo("#2cff6a",.4),dr=brillo("#2cff6a",.4);dl.position.set(-.76,1.12,2.3);dr.position.set(.76,1.12,2.3);fr.position.set(0,.42,2.3);ni.position.set(0,.6,2.45);n2.position.set(0,.6,2.35);const lz=new X.Group;lz.add(fr,ni,n2,dl,dr);c.add(lz);
  const aro=new X.Mesh(gAro,new X.MeshBasicMaterial({color:"#ff4fae",transparent:true,opacity:.9,depthWrite:false,side:2}));aro.visible=false;aro.position.y=.12;g.add(aro);const no=new X.Sprite(cartel(" "));no.visible=false;no.position.y=2.5;g.add(no);
  return{op:1,wm,u,lz,g,c,b,m,r,lx:0,vx:0,ro:0,vr:0,pi:0,vp:0,he:0,vh:0,ax:0,ay:0,va:0,cr:[0,0,0,0],vc:[0,0,0,0],mk:[],fr,ni,n2,dl,dr,aro,no,giro:0,yaw:0,dir:0}}
 const autos=[];const pool=i=>{while(autos.length<=i){const a=auto();autos.push(a);sc.add(a.g)}return autos[i]};
 /* ---- cielo y luz ---- */
 const domo=new X.Mesh((()=>{const P=[],U_=[],I=[],n=64,m=9;for(let j=0;j<=m;j++){const la=(-6+j*(66/m))*Math.PI/180;for(let i=0;i<=n;i++){const lo=i/n*Math.PI*2;P.push(Math.cos(la)*Math.sin(lo)*2000,Math.sin(la)*2000,-Math.cos(la)*Math.cos(lo)*2000);U_.push(i/n,(la*180/Math.PI+2)/48)}}for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;I.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1)}const g=new X.BufferGeometry;g.setAttribute("position",new X.Float32BufferAttribute(P,3));g.setAttribute("uv",new X.Float32BufferAttribute(U_,2));g.setIndex(I);return g})(),new X.MeshBasicMaterial({side:2,fog:false,depthWrite:false}));const uG={value:new X.Color("#888")},uM={value:0};domo.material.onBeforeCompile=q=>{q.uniforms.uG=uG;q.uniforms.uM=uM;q.fragmentShader=q.fragmentShader.replace("#include <common>","#include <common>\nuniform vec3 uG;uniform float uM;").replace("#include <map_fragment>","#include <map_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb,uG*(.55+.75*dot(diffuseColor.rgb,vec3(.33))),uM);")};domo.renderOrder=-9;domo.frustumCulled=false;sc.add(domo);
 const sol=new X.DirectionalLight("#fff",3),amb=new X.HemisphereLight("#fff","#888",1.6);sc.add(sol,sol.target,amb);const pm=new X.PMREMGenerator(rd);let env=null;
 /* ---- circuito ---- */
 let llu=false,liv_=false,mundo=null,GE=null,L=0,tema=null;const P={x:0,y:0,z:0,h:0,k:0};
 function en(s,lat=0,o=P){const n=GE.n,q=((s%n)+n)%n,i=q|0,j=(i+1)%n,t=q-i;let dh=GE.h[j]-GE.h[i];if(dh>Math.PI)dh-=2*Math.PI;if(dh<-Math.PI)dh+=2*Math.PI;const h=GE.h[i]+dh*t;o.h=h;o.k=GE.k[i]+(GE.k[j]-GE.k[i])*t;o.x=GE.x[i]+(GE.x[j]-GE.x[i])*t+Math.cos(h)*lat;o.z=GE.z[i]+(GE.z[j]-GE.z[i])*t+Math.sin(h)*lat;o.y=GE.y[i]+(GE.y[j]-GE.y[i])*t;return o}
 /* asfalto mojado: más oscuro, con el cielo reflejado cuando se lo mira de lejos y charcos */
 const mojado=t=>{const m=new X.MeshBasicMaterial({map:t,color:mezcla(tema.r,"#3a4046",.45)});m.onBeforeCompile=q=>{q.uniforms.cR={value:col(mezcla(tema.f,"#ffffff",.06))};q.vertexShader=q.vertexShader.replace("#include <common>","#include <common>\nvarying vec3 wP;").replace("#include <project_vertex>","#include <project_vertex>\nwP=(modelMatrix*vec4(transformed,1.)).xyz;");q.fragmentShader=q.fragmentShader.replace("#include <common>","#include <common>\nvarying vec3 wP;uniform vec3 cR;").replace("#include <map_fragment>","#include <map_fragment>\nvec3 dV=cameraPosition-wP;float gz=1.-clamp(dV.y/length(dV),0.,1.);float ch=smoothstep(.35,.75,sin(wP.x*.31+sin(wP.z*.23)*1.7)*sin(wP.z*.27+sin(wP.x*.19)*1.9)*.5+.5);diffuseColor.rgb=mix(diffuseColor.rgb,cR,clamp(pow(gz,7.)*(.2+.42*ch)+ch*.05,0.,.6));")};m.customProgramCacheKey=()=>"mojado";return m};
 const malla=(g,m)=>{const q=new X.Mesh(g,m);mundo.add(q);return q};
 /* cinta que acompaña la pista: f(i) devuelve [lat1,alto1,lat2,alto2] o null */
 function cinta(f,uv,color){const N=GE.n,Q=[],T=[],C=[],I=[];let v=0,ant=false;for(let i=0;i<=N;i++){const a=f(i%N);if(!a){ant=false;continue}for(const q of[0,2]){en(i%N,a[q]);Q.push(P.x,P.y+a[q+1],P.z);T.push(...uv(i,q/2,a));if(color)C.push(...color(i%N,q/2))}if(ant)I.push(v-2,v-1,v,v-1,v+1,v);v+=2;ant=true}
  const g=new X.BufferGeometry;g.setAttribute("position",new X.Float32BufferAttribute(Q,3));g.setAttribute("uv",new X.Float32BufferAttribute(T,2));if(color)g.setAttribute("color",new X.Float32BufferAttribute(C,3));g.setIndex(v>65000?new X.Uint32BufferAttribute(I,1):I);return g}
 const suave=(f,w)=>{const N=GE.n,a=Float32Array.from({length:N},(_,i)=>f(i)),b=new Float32Array(N);for(let q=0;q<2;q++){let s=0;for(let i=-w;i<=w;i++)s+=a[(i+N)%N];for(let i=0;i<N;i++){b[i]=s/(2*w+1);s+=a[(i+w+1)%N]-a[(i-w+N)%N]}a.set(b)}return a};
 function decorado(tex,lista,w,h){const g=new X.InstancedBufferGeometry;g.setAttribute("position",new X.Float32BufferAttribute([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3));g.setAttribute("uv",new X.Float32BufferAttribute([0,.062,1,.062,1,1,0,1],2));g.setIndex([0,1,2,0,2,3]);g.setAttribute("p",new X.InstancedBufferAttribute(new Float32Array(lista.flatMap(a=>[a[0],a[1],a[2],a[3]*(a[4]?-1:1)])),4));g.instanceCount=lista.length;
  const m=new X.ShaderMaterial({uniforms:{...X.UniformsUtils.clone(X.UniformsLib.fog),map:{value:tex},t:{value:new X.Vector2(w,h)}},fog:true,side:2,vertexShader:`attribute vec4 p;uniform vec2 t;varying vec2 u;
#include <fog_pars_vertex>
void main(){u=uv;if(p.w<0.)u.x=1.-u.x;float s=abs(p.w);vec3 d=normalize(vec3(viewMatrix[0][0],0.,viewMatrix[2][0]));vec3 q=p.xyz+d*position.x*t.x*s+vec3(0.,position.y*t.y*s,0.);vec4 mvPosition=viewMatrix*vec4(q,1.);gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`,fragmentShader:`uniform sampler2D map;varying vec2 u;
#include <fog_pars_fragment>
void main(){vec4 c=texture2D(map,u);if(c.a<.55||(u.y<.32&&c.a<.97&&max(c.r,max(c.g,c.b))<.07))discard;gl_FragColor=vec4(c.rgb,1.);
#include <fog_fragment>
#include <colorspace_fragment>
}`});const q=new X.Mesh(g,m);q.frustumCulled=false;q.userData.dec=lista.length;g.instanceCount=liv_?Math.ceil(lista.length*.6):lista.length;mundo.add(q);
  /* sombra en el piso */
  const s=new X.InstancedMesh(new X.PlaneGeometry(1,1).rotateX(-Math.PI/2),new X.MeshBasicMaterial({map:punto,color:"#000",transparent:true,opacity:tema.noche?.2:.34,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),lista.length),M=new X.Matrix4;lista.forEach((a,i)=>{M.makeScale(w*a[3]*.95,1,w*a[3]*.8);M.setPosition(a[0]+w*.16,a[1]+.12,a[2]);s.setMatrixAt(i,M)});s.frustumCulled=false;s.userData.som=1;s.visible=!liv_;mundo.add(s)}
 const mezcla=(a,b,k)=>"#"+new X.Color(a).lerp(new X.Color(b),k).getHexString();
 async function pista(T,ti,avance){tema=TEMA[ti];llu=!!T.llu;if(llu){const q=tema,g=q.noche?"#1d1a28":"#7e8891";tema={...q,f:mezcla(q.f,g,.75),r:mezcla(q.r,"#6f767d",.55),leca:mezcla(q.leca,"#6d6a66",.5),piso:mezcla(q.piso,"#4a4d50",.4),cielo:mezcla(q.cielo,g,.7),sol:mezcla(q.sol,"#aab4be",.8),si:q.si*.42,niebla:[q.niebla[0]*.35,q.niebla[1]*.62]}}const nom=[...new Set(T.th.o)],luz=T.th.l,suf=n=>n+"_"+luz;let n=0;const tot=nom.length+4,tk=p=>p.then(x=>{avance?.(++n/tot);return x});
  const[pano,suelo,asf,leca,...dt]=await Promise.all([img("pano"+ti),img(tema.g),img("pista"),img("leca"),...nom.map(q=>img(suf(q)))].map(tk));
  if(mundo){sc.remove(mundo);const fijas=new Set([punto]);mundo.traverse(o=>{o.geometry?.dispose();const m=o.material;if(!m)return;const t=m.map;if(t?.isCanvasTexture&&!fijas.has(t))t.dispose();m.dispose()});Object.values(texP).forEach(t=>t.dispose())}mundo=new X.Group;sc.add(mundo);GE=T.geo;L=GE.n;
  sc.fog=new X.Fog(tema.f,...tema.niebla);sc.background=col(tema.f);pano.wrapS=X.RepeatWrapping;domo.material.map=pano;uG.value.set(tema.f).multiplyScalar(tema.noche?1:.92);uM.value=llu?.72:0;domo.material.needsUpdate=true;
  sol.color=col(tema.sol);sol.intensity=tema.si;amb.color=col(tema.cielo);amb.groundColor=col(tema.piso);amb.intensity=tema.noche?1.3:1.5;
  {const e=new X.Scene,d=domo.clone();d.material=domo.material.clone();e.add(d);const p=new X.Mesh(new X.CircleGeometry(1900,24).rotateX(-Math.PI/2),new X.MeshBasicMaterial({color:tema.piso}));p.position.y=-12;e.add(p);if(tema.noche)for(let i=0;i<8;i++){const b=new X.Mesh(new X.BoxGeometry(60,8,60),new X.MeshBasicMaterial({color:new X.Color(9,6,3)}));b.position.set(Math.sin(i*.785)*400,330,Math.cos(i*.785)*400);e.add(b)}const x=pm.fromScene(e,0,1,3000);env?.dispose();env=x;sc.environment=x.texture}
  rep(suelo);rep(asf);rep(leca);
  const N=L,rad=i=>1/Math.max(1e-4,Math.abs(GE.k[i])),dm=GE.L/N,sg=i=>Math.sign(GE.k[i]);
  /* márgenes: por adentro de la curva no puede pasar del centro */
  const mar=[-1,1].map(s=>suave(i=>{const r=rad(i),ad=sg(i)==s;return ad?Math.min(22,Math.max(8.2,r*.72)):22},7)),bar=[-1,1].map(s=>suave(i=>{const r=rad(i),ad=sg(i)==s;return ad?(r<46?0:12):r<90?19:11.5},9));
  /* pista, bordes y terreno */
  malla(cinta(i=>[-7.1,.02,7.1,.02],(i,q)=>[q,i*dm/21]),llu?mojado(asf):new X.MeshBasicMaterial({map:asf,color:tema.r}));
  const mg=new X.MeshBasicMaterial({map:suelo,vertexColors:true,color:llu?"#8d9296":"#fff"}),rnd=T.R;
  [-1,1].forEach((s,k)=>{const f=i=>{const a=[6.95*s,0,mar[k][i]*s,-.3];return s>0?a:[a[2],a[3],a[0],a[1]]};malla(cinta(f,(i,q,a)=>{const p=en(i%N,a[q*2]);return[p.x/13,p.z/13]},()=>[1,1,1]),mg)});
  /* escapatoria de leca o asfalto afuera de las curvas */
  const fuera=suave(i=>rad(i)<75?1:0,10);for(const s of[-1,1])malla(cinta(i=>{let m=0;for(let q=-14;q<=14;q+=4){const j=(i+q+N)%N;if(rad(j)<75)m=sg(j)}if(m!=-s||fuera[i]<.12)return null;const w=9+8.6*Math.min(1,fuera[i]*1.5);return s>0?[8.6,-.02,w,-.2]:[-w,-.2,-8.6,-.02]},(i,q,a)=>{const p=en(i%N,a[q*2]);return[p.x/7,p.z/7]}),new X.MeshBasicMaterial({map:tema.noche?asf:leca,color:tema.leca}));
  /* pianos */
  const cu=(i,s)=>{let m=0;for(let q=-9;q<=9;q+=3){const j=(i+q+N)%N;if(rad(j)<105)m=sg(j)}const ex=(()=>{for(let q=8;q<=26;q+=4){const j=(i-q+N)%N;if(rad(j)<60&&sg(j)==-s)return 1}return 0})();return m==s||ex};
  const kr=col("#c01712").multiply(col(tema.r)),kw=col("#e9e6df").multiply(col(tema.r));const pia=rep(lienzo(32,256,(g)=>{g.fillStyle="#"+kw.getHexString();g.fillRect(0,0,32,256);g.fillStyle="#"+kr.getHexString();g.fillRect(0,0,32,128);for(let i=0;i<260;i++){g.fillStyle=`rgba(20,16,14,${Math.random()*.13})`;g.fillRect(Math.random()*32,Math.random()*256,2+Math.random()*5,8+Math.random()*40)}}));for(const s of[-1,1])malla(cinta(i=>cu(i,s)?(s>0?[6.4,.05,7.75,.12]:[-7.75,.12,-6.4,.05]):null,(i,q)=>[q,i*dm/3.9]),new X.MeshBasicMaterial({map:pia,side:2}));
  /* guardarraíl con carteles */
  const guar=lienzo(1024,64,(g,w,h)=>{const z=g.createLinearGradient(0,0,0,h);for(const[a,c]of[[0,"#e4e8ea"],[.2,"#9aa1a6"],[.32,"#dfe3e5"],[.5,"#8a9196"],[.62,"#d3d8da"],[.8,"#777e83"],[1,"#3f4346"]])z.addColorStop(a,c);g.fillStyle=z;g.fillRect(0,0,w,h);for(let i=0;i<8;i++){g.fillStyle="#565c60";g.fillRect(i*128,0,7,h)}[["LA DIARIA","#d3221b","#fff"],["ASADO AL QUE GANA","#ffd21f","#1b1512"],["LA DIARIA","#1b1512","#ffd21f"]].forEach(([t,b,c],i)=>{const x=40+i*340;g.fillStyle=b;g.fillRect(x,5,262,h-14);letra(g,t,x+131,h/2-1,t.length>10?25:36,c)})});rep(guar);
  /* de los dos lados se tiene que leer al derecho */
  const gua2=guar.clone();gua2.repeat.x=-1;gua2.needsUpdate=true;
  [-1,1].forEach((s,k)=>{const f=i=>bar[k][i]>8.6?[bar[k][i]*s,-.35,bar[k][i]*s,.95]:null,m=(t,l)=>malla(cinta(f,(i,q)=>[(s>0?-1:1)*i*dm/28,q]),new X.MeshBasicMaterial({map:t,side:l,color:tema.r}));m(guar,s>0?X.FrontSide:X.BackSide);m(gua2,s>0?X.BackSide:X.FrontSide)});
  /* terreno: malla que copia la altura del circuito más cercano */
  let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(let i=0;i<N;i++){x0=Math.min(x0,GE.x[i]);x1=Math.max(x1,GE.x[i]);z0=Math.min(z0,GE.z[i]);z1=Math.max(z1,GE.z[i])}const cx=(x0+x1)/2,cz=(z0+z1)/2,mu=[];for(let i=0;i<N;i+=6)mu.push(i);
  const alto=(x,z)=>{let a=0,w=0,d0=1e9;for(const i of mu){const d=(GE.x[i]-x)**2+(GE.z[i]-z)**2,q=1/(d*d+400);a+=GE.y[i]*q;w+=q;if(d<d0)d0=d}return[a/w,Math.sqrt(d0)]};
  {const n=96,ex=Math.max(x1-x0,z1-z0)/2+130,g=new X.PlaneGeometry(2,2,n,n).rotateX(-Math.PI/2),p=g.attributes.position,uv=g.attributes.uv,C=[];for(let i=0;i<p.count;i++){let a=p.getX(i),b=p.getZ(i);const e=v=>{const q=Math.abs(v);return Math.sign(v)*(q<.86?q/.86*ex:ex+(q-.86)/.14*1300)};const x=cx+e(a),z=cz+e(b),[h,d]=alto(x,z);p.setXYZ(i,x,h-.75-Math.min(1,Math.max(0,(24-d)/14))*.5,z);uv.setXY(i,x/13,z/13);const v=.9+.13*Math.sin(x*.031+Math.sin(z*.017)*2)*Math.sin(z*.027);C.push(v,v,v)}g.setAttribute("color",new X.Float32BufferAttribute(C,3));malla(g,mg)}
  /* decorado */
  const L_=Object.fromEntries(nom.map(q=>[q,[]])),city=!!L_.edif0,ent=T.th.o;
  for(let q=0;q<(city?330:430);q++){const i=rnd()*N|0,s=rnd()<.5?-1:1,t=ent[rnd()*ent.length|0],ed=t.startsWith("edif"),fa=t=="farol",la=ed?34+rnd()*60:fa?13.5:20+rnd()**1.7*95;if(fa&&i%22>7)continue;const p=en(i,la*s),x=p.x,z=p.z,[h,d]=alto(x,z);if(d<(ed?28:fa?12.6:17))continue;if(fa&&L_[t].some(a=>(a[0]-x)**2+(a[2]-z)**2<500))continue;if(ed&&L_.edif0.concat(L_.edif1,L_.edif2).some(a=>(a[0]-x)**2+(a[2]-z)**2<520))continue;L_[t].push([x,h-(fa?.4:.8),z,.8+rnd()*.45,!ed&&rnd()<.5])}
  nom.forEach((q,i)=>{if(L_[q].length)decorado(dt[i],L_[q],...DEC[q])});
  /* tribunas */
  const gente=lienzo(512,128,(g,w,h)=>{g.fillStyle="#54575c";g.fillRect(0,0,w,h);const c=["#c4140f","#1347b8","#f1efe8","#f0a510","#128a43","#1b1a1c","#6fb4dd","#d86a1c"];for(let y=0;y<8;y++){for(let x=0;x<64;x++)if((x*37+y*91)%11){g.fillStyle=c[(x*7+y*13+(x*y)%5)%8];g.fillRect(x*8+1,y*16+6,6,10);g.fillStyle="#c99873";g.fillRect(x*8+2.4,y*16+1,3.4,5)}g.fillStyle="#0004";g.fillRect(0,y*16+15,w,1)}});gente.wrapS=X.RepeatWrapping;
  const mt=[new X.MeshBasicMaterial({map:gente,color:tema.r,side:2}),new X.MeshBasicMaterial({color:col("#b01812").multiply(col(tema.r)),side:2}),new X.MeshBasicMaterial({color:col("#c8ccd0").multiply(col(tema.r)),side:2})];
  const pone=(o,s,lat,g=0)=>{en(s,lat);o.position.set(P.x,P.y,P.z);o.rotation.y=-P.h+g;mundo.add(o)};
  for(const s of[-1,1])for(const k of[2,34,66]){const o=new X.Group,gr=new X.PlaneGeometry(38,12);gr.attributes.uv.array.forEach((v,i,a)=>{if(i%2==0)a[i]=v*1.6});const a=new X.Mesh(gr,mt[0]);a.rotation.x=-.98;a.position.set(0,5.2,-4.6);const t=new X.Mesh(new X.BoxGeometry(40,.3,11),mt[1]);t.position.set(0,11.6,-4.8);t.rotation.x=.12;const w=new X.Mesh(new X.PlaneGeometry(38,1.9),mt[2]);w.position.set(0,1,.4);const bk=new X.Mesh(new X.PlaneGeometry(38,11),mt[2]);bk.position.set(0,5.5,-9.7);o.add(a,t,w,bk);for(const x of[-19,-6.5,6.5,19]){const c=new X.Mesh(new X.BoxGeometry(.35,11.5,.35),mt[2]);c.position.set(x,5.8,-9.2);o.add(c)}pone(o,T.S0+k,16.5*s,s>0?-Math.PI/2:Math.PI/2)}
  /* pórtico de largada y línea */
  const mdet=new X.MeshBasicMaterial({color:col("#6d7277").multiply(col(tema.r))}),panel=(w,h,px,f,atras)=>{const g=new X.PlaneGeometry(w,h),m=new X.Mesh(g,new X.MeshBasicMaterial({map:lienzo(px,Math.round(px*h/w),f)})),d=new X.Mesh(g,atras?m.material:mdet);d.rotation.y=Math.PI;if(atras)d.position.z=-.85;m.add(d);return m};
  const port=(s,t,c)=>{const o=new X.Group,m=new X.MeshBasicMaterial({color:col("#5a5f64").multiply(col(tema.r))});for(const x of[-9.6,9.6]){const p=new X.Mesh(new X.BoxGeometry(.7,8.4,.7),m);p.position.set(x,4,0);o.add(p)}const q=panel(20,2.6,1024,(g,w,h)=>{g.fillStyle=c;g.fillRect(0,0,w,h);for(let i=0;i<64;i++)for(let j=0;j<2;j++){g.fillStyle=(i+j)%2?"#fff":"#16130f";g.fillRect(i*16,h-26+j*13,16,13)}letra(g,t,w/2,h/2-12,84,"#fff")},1);q.position.set(0,7.2,.4);const b=new X.Mesh(new X.BoxGeometry(20,2.6,.7),m);b.position.set(0,7.2,0);o.add(b,q);pone(o,s,0)};
  port(T.S0,"LA DIARIA","#d3221b");
  const cua=lienzo(256,32,(g)=>{for(let i=0;i<32;i++)for(let j=0;j<4;j++){g.fillStyle=(i+j)%2?"#eceae4":"#141210";g.fillRect(i*8,j*8,8,8)}}),li=new X.Mesh(new X.PlaneGeometry(12.6,1.7).rotateX(-Math.PI/2),new X.MeshBasicMaterial({map:cua,color:tema.r,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));{en(T.S0);li.position.set(P.x,P.y+.05,P.z);li.rotation.y=-P.h;mundo.add(li)}
  /* cajones de la grilla */
  const cj=new X.MeshBasicMaterial({color:kw,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),gj=new X.PlaneGeometry(2.8,.18).rotateX(-Math.PI/2);T.cajones.forEach(([s,x])=>{const m=new X.Mesh(gj,cj);en(s,x*HW);m.position.set(P.x+Math.sin(P.h)*2.9,P.y+.05,P.z-Math.cos(P.h)*2.9);m.rotation.y=-P.h;mundo.add(m)});
  /* portales de mejoras (los de la primera vuelta; después cambian de texto) */
  portales=[];for(let q=0;q<2;q++){const o=new X.Group,ls=[];for(let k=0;k<3;k++){const x=[-4.16,0,4.16][k],c=new X.Mesh(new X.PlaneGeometry(3.9,1.35),new X.MeshBasicMaterial({side:2,transparent:true,fog:false})),v=new X.Mesh(new X.PlaneGeometry(3.7,3.6),new X.MeshBasicMaterial({transparent:true,opacity:.2,side:2,depthWrite:false}));c.position.set(x,4.5,0);v.position.set(x,2,0);o.add(c,v);for(const d of[-1.95,1.95]){const p=new X.Mesh(new X.BoxGeometry(.12,5.2,.12),new X.MeshBasicMaterial({color:"#22201f"}));p.position.set(x+d,2.55,0);o.add(p)}ls.push({c,v})}pone(o,T.gates[q].z/T.SL,0);portales.push({o,ls,v:-1})}
  /* zonas de DRS: líneas verdes en los bordes, cartel y pintura en el piso donde empiezan */
  const vd=new X.MeshBasicMaterial({color:col("#17c653").multiply(col(tema.r)),side:2,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  T.drs.forEach(q=>{for(const s of[-1,1])malla(cinta(i=>((i-q.i)%N+N)%N<=q.n?(s>0?[5.85,.04,6.2,.04]:[-6.2,.04,-5.85,.04]):null,()=>[0,0]),vd);
   for(const s of[-1,1])pone(panel(2.6,1.7,192,(g,w,h)=>{g.fillStyle="#0f8f3c";g.fillRect(0,0,w,h);g.strokeStyle="#fff";g.lineWidth=6;g.strokeRect(4,4,w-8,h-8);letra(g,"DRS",w/2,h/2+4,78,"#fff","900")}),q.i,9.4*s),mundo.children.at(-1).position.y+=2.1;
   const pi=new X.Mesh(new X.PlaneGeometry(8,9).rotateX(-Math.PI/2),new X.MeshBasicMaterial({map:lienzo(256,288,(g,w,h)=>{g.save();g.scale(1,2.3);letra(g,"DRS",w/2,h/4.6,112,"#e9fff0","900");g.restore()}),transparent:true,opacity:.85,color:tema.r,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));en(q.i+6);pi.position.set(P.x,P.y+.05,P.z);pi.rotation.y=-P.h;mundo.add(pi)});
  /* carteles de frenada */
  T.frenadas.forEach(i=>{for(const d of[150,100,50]){const s=(i-d/dm+N*4)%N,p=panel(1.5,1.9,96,(g,w,h)=>{g.fillStyle="#f4f2ec";g.fillRect(0,0,w,h);g.fillStyle="#c01712";for(let q=0;q<d/50;q++){g.save();g.translate(0,h*.66+q*13);g.fillRect(6,0,w-12,8);g.restore()}letra(g,d,w/2,h*.34,48,"#16130f","900")});for(const q of[-1,1]){const m=q>0?p:p.clone();pone(m,s,9.3*q);m.position.y+=1.7}}});
  T_=T;texP={};cY=null}
 let cv_=false,VW=1,VH=1,portales=[],T_=null,texP={},cY=null,fov=60,temb=0,ck=0,op_=0;
 const texPerk=(P_)=>texP[P_[0]]||=lienzo(384,132,(g,w,h)=>{g.fillStyle=P_[2];g.fillRect(0,0,w,h);g.strokeStyle="#fff";g.lineWidth=7;g.strokeRect(4,4,w-8,h-8);letra(g,P_[0],w/2,50,56,"#fff","900");letra(g,P_[1],w/2,100,33,"#fff","700")});
 const ang=(a,b)=>{let d=(b-a)%(2*Math.PI);if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;return d};
 /* ---- humo y marcas de goma ---- */
 const NH=70,humo=[];const nube=lienzo(64,64,g=>{const r=g.createRadialGradient(32,32,2,32,32,32);r.addColorStop(0,"#ffffffd0");r.addColorStop(.5,"#ffffff60");r.addColorStop(1,"#fff0");g.fillStyle=r;g.fillRect(0,0,64,64)});for(let i=0;i<NH;i++){const q=new X.Sprite(new X.SpriteMaterial({map:nube,transparent:true,depthWrite:false,opacity:0}));q.visible=false;sc.add(q);humo.push({q,t:9,d:1,f:0,v:new V3})}let ih=0;
 const echar=(x,y,z,vx,vz,f)=>{const h=humo[ih++%(liv_?26:NH)];h.q.position.set(x+(Math.random()-.5)*.25,y+.12,z+(Math.random()-.5)*.25);h.v.set(vx+(Math.random()-.5)*1.2,.7+Math.random()*.7,vz+(Math.random()-.5)*1.2);h.t=0;h.d=.55+Math.random()*.5;h.f=f;h.ch=0;h.q.material.rotation=Math.random()*6;h.q.visible=true};
 /* chispas del roce entre autos */
 const chispa=(x,y,z,vx,vz)=>{echar(x,y+.25,z,vx,vz,1);const h=humo[(ih-1)%(liv_?26:NH)];h.ch=1;h.d=.25+Math.random()*.25;h.v.x+=(Math.random()-.5)*5;h.v.z+=(Math.random()-.5)*5;h.v.y=1.5+Math.random()*3};
 const fuma=dt=>{for(const h of humo){if(!h.q.visible)continue;h.t+=dt;const k=h.t/h.d;if(k>=1){h.q.visible=false;continue}h.q.position.addScaledVector(h.v,dt);h.q.scale.setScalar(h.ch==1?.16*(1-k*.5):(h.ch==3?.7:.5)+k*2.3);if(h.ch==1)h.v.y-=dt*14;h.q.material.opacity=h.f*(1-k)**1.5*Math.min(1,k*8);h.q.material.color.set(h.ch==3?(tema.noche?"#8f8ca6":"#d9e2ea"):h.ch==2?tema.piso:h.ch?"#ffb52e":tema.noche?"#8d86a0":"#dcdcdc")}};
 const NM=1100,mp=new Float32Array(NM*12),mc=new Float32Array(NM*16),mg_=new X.BufferGeometry,mi_=[];for(let i=0;i<NM;i++){const o=i*4;mi_.push(o,o+1,o+2,o+1,o+3,o+2)}mg_.setAttribute("position",new X.BufferAttribute(mp,3).setUsage(X.DynamicDrawUsage));mg_.setAttribute("color",new X.BufferAttribute(mc,4).setUsage(X.DynamicDrawUsage));mg_.setIndex(mi_);const marcas=new X.Mesh(mg_,new X.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:2,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));marcas.frustumCulled=false;marcas.renderOrder=1;sc.add(marcas);let im=0,sucio=0;
 const marca=(a,i,x,y,z,h,al)=>{const w=i>1?.14:.18,A=[x-Math.cos(h)*w,y+.035,z-Math.sin(h)*w,x+Math.cos(h)*w,y+.035,z+Math.sin(h)*w],m=a.mk[i];if(al<=.02){a.mk[i]=null;return}if(m){const dx=x-m.x,dz=z-m.z,d=dx*dx+dz*dz;if(d<.36)return;if(d<30){const o=im++%NM;mp.set(m.A,o*12);mp.set(A,o*12+6);for(let q=0;q<4;q++){mc[o*16+q*4]=mc[o*16+q*4+1]=mc[o*16+q*4+2]=.02;mc[o*16+q*4+3]=q<2?m.al:al}sucio=1}}a.mk[i]={x,z,A,al}};
 /* resorte: posición, velocidad, meta, dureza y amortiguación */
 const PZ=[[.83,1.45],[-.83,1.45],[.8,-1.75],[-.8,-1.75]];
 function ubicar(a,o,dt){const s=o.z/T_.SL,v=o.v/T_.VMAX,ms=o.v*U;en(s);const k=P.k;
  /* de costado se mueve con inercia */
  const lat=o.x*HW;if(!a.on){a.lx=lat;a.vx=0;a.va=ms;a.ro=a.pi=a.he=a.vr=a.vp=a.vh=0;a.mk=[]}
  const vx0=a.vx,W=11;for(let q=0;q<2;q++){const d=dt/2;a.vx+=(W*W*(lat-a.lx)-2*W*a.vx)*d;a.lx+=a.vx*d}
  en(s,a.lx);const h=P.h,px=P.x,py=P.y,pz=P.z,p2=en(s+2,0,{}),p1=en(s-2,0,{});a.g.visible=true;a.g.position.set(px,py+.03,pz);
  /* aceleraciones reales del auto */
  const al=Math.max(-60,Math.min(45,(ms-a.va)/Math.max(.004,dt)));a.va=ms;a.ay+=(al-a.ay)*Math.min(1,dt*14);const lt=k*ms*ms+Math.max(-18,Math.min(18,(a.vx-vx0)/Math.max(.004,dt)))*.55;a.ax+=(lt-a.ax)*Math.min(1,dt*13);
  /* apunta hacia donde se mueve, más un ángulo de deriva chico */
  const meta=h+Math.max(-.2,Math.min(.2,Math.atan2(a.vx,Math.max(12,ms))*.9))+Math.max(-1,Math.min(1,a.ax/34))*.075;if(!a.on){a.yaw=meta;a.on=1}a.yaw+=ang(a.yaw,meta)*Math.min(1,dt*15);a.g.rotation.set(Math.atan2(p2.y-p1.y,GE.L/GE.n*4),-a.yaw,0,"YXZ");
  /* cada rueda copia el piso: ondulación del asfalto y dientes del piano */
  const m=o.z*U;let pia=0,fue=0;for(let i=0;i<4;i++){const lw=Math.abs(a.lx+PZ[i][0]),en_p=lw>6.4&&lw<7.9,q=m-PZ[i][1];const su=(Math.sin(q*1.9+i*2.1)+Math.sin(q*.83+i))*.0045*Math.min(1,v*3)+(en_p?.035+.022*Math.abs(Math.sin(q*1.9)):0);if(en_p)pia=1;if(lw>7.95){fue++;a.cr[i]+=(Math.random()-.5)*.05*Math.min(1,v*4)}a.cr[i]+=(su-a.cr[i])*Math.min(1,dt*38)}
  const izq=(a.cr[1]+a.cr[3])/2,der=(a.cr[0]+a.cr[2])/2,del=(a.cr[2]+a.cr[3])/2,tra=(a.cr[0]+a.cr[1])/2;
  const mr=Math.max(-1.2,Math.min(1.2,a.ax/33))*.052+(der-izq)*.35,mp_=Math.max(-1.2,Math.min(.8,a.ay/45))*.03+(del-tra)*.2,mh=(izq+der)/2*.7-.016*v*v;
  for(let q=0;q<3;q++){const d=dt/3;a.vr+=(190*(mr-a.ro)-10*a.vr)*d;a.ro+=a.vr*d;a.vp+=(210*(mp_-a.pi)-10*a.vp)*d;a.pi+=a.vp*d;a.vh+=(330*(mh-a.he)-13*a.vh)*d;a.he+=a.vh*d}
  a.u.S.value.set(a.ro,a.pi,a.he+.012);a.u.R.value.set(...a.cr);a.lz.rotation.set(a.pi,0,a.ro);a.lz.position.y=a.he;a.pia=pia||fue;a.fue=fue;
  /* ruedas: giran, doblan, se inclinan y se aplastan con la carga */
  a.giro-=ms*dt/.37;a.dir+=(Math.max(-.42,Math.min(.42,k*5.2+a.vx*.022))-a.dir)*Math.min(1,dt*13);
  a.r.forEach((q,i)=>{const sd=Math.sign(PZ[i][0]),ca=Math.max(-1,Math.min(1.3,-a.ax/33*sd*.75+(i>1?-a.ay:a.ay)/50*.55)),ap=.028+.026*ca,ra=i>1?.36:.38;q.w.rotation.x=a.giro;q.e.position.y=ra-ra*ap+a.cr[i];q.e.scale.set(1+ap*1.3,1-ap,1+ap*.25);q.e.rotation.set(0,i>1?-a.dir*(sd*a.dir>0?1.12:.94):0,sd*.035-a.ax/33*.03)});
  /* humo y marcas: frenada fuerte, gomas al límite y patinada al largar */
  const cerca=op_!=1&&a.g.position.distanceToSquared(cam.position)<6400;if(cerca&&dt>0){const fre=a.ay<-26&&v>.3?Math.min(1,(-a.ay-26)/22):0,de=Math.abs(a.ax)>27&&v>.2?Math.min(1,(Math.abs(a.ax)-27)/12):0,pat=v>.004&&v<.2&&a.ay>4?1-v*4:0,sy=Math.sin(a.yaw),cy=Math.cos(a.yaw);
   for(let i=0;i<4;i++){const[X_,Z_]=PZ[i],x=px+cy*X_-sy*Z_,z=pz+sy*X_+cy*Z_,ex=X_*a.ax<0,f=Math.max(i>1?fre*.8:fre*.35,ex?de*(i<2?.9:.6):de*.15,i<2?pat*1.3:0);marca(a,i,x,py,z,a.yaw,Math.min(.5,f*.45));if(f>.3&&Math.random()<f*dt*(pat?34:15))echar(x,py,z,sy*ms*.25,-cy*ms*.25,Math.min(.5,f*.38))}}
  else a.mk=[];
  /* polvareda afuera de la pista */
  if(a.fue&&cerca&&v>.08&&dt>0&&Math.random()<dt*26*a.fue){const X_=Math.sign(a.lx)*.8,sy=Math.sin(a.yaw),cy=Math.cos(a.yaw);echar(px+cy*X_-sy*1.6,py,pz+sy*X_+cy*1.6,sy*ms*.3,-cy*ms*.3,.5);humo[(ih-1)%(liv_?26:NH)].ch=2}
  /* cortina de agua que levanta cada auto */
  if(llu&&cerca&&v>.2&&dt>0&&Math.random()<dt*(liv_?14:34)*v){const sy=Math.sin(a.yaw),cy=Math.cos(a.yaw),X_=(Math.random()<.5?-1:1)*.75;echar(px+cy*X_-sy*2.3,py+.25,pz+sy*X_+cy*2.3,sy*ms*.42,-cy*ms*.42,.5);const h=humo[(ih-1)%(liv_?26:NH)];h.ch=3;h.d=.45+Math.random()*.3}
  if(o.roce&&v>.12&&dt>0){const sy=Math.sin(a.yaw),cy=Math.cos(a.yaw);for(let q=0;q<2;q++)if(Math.random()<dt*45){const X_=o.roce*1.05,Z_=Math.random()<.5?1.45:-1.6;chispa(px+cy*X_-sy*Z_,py,pz+sy*X_+cy*Z_,sy*ms*.7,-cy*ms*.7)}}
  a.b.geometry=GB[o.c]||GB[0];
  a.fr.visible=!!o.brk||tema.noche;a.fr.material.opacity=o.brk?1:.35;a.fr.scale.setScalar(o.brk?.75:.5);a.ni.visible=a.n2.visible=!!o.nitro;if(o.nitro){a.ni.scale.setScalar(.9+Math.random()*.35);a.n2.scale.setScalar(.45+Math.random()*.15)}a.u.D.value+=((o.drs?1:0)-a.u.D.value)*Math.min(1,dt*16);a.dl.visible=a.dr.visible=!!o.drs;
  const w=o.wv>0;a.aro.visible=w||o.slow>0;if(a.aro.visible)a.aro.scale.setScalar(w?3+(0.6-o.wv)*70:3.2);
  if(o.n){a.no.material=cartel(o.n);const d=a.g.position.distanceTo(cam.position),e=Math.max(1,Math.min(5,d*.055));a.no.scale.set(4.4*e*.62,1.1*e*.62,1);a.no.position.y=1.9+e*.5;a.no.visible=d<260&&d>13}else a.no.visible=false}
 /* o: {yo, otros[], vuelta datos} */
 function cuadro(yo,otros,dt,op){if(!mundo)return;dt=Math.min(.05,dt);op_=op.demo?1:0;const me=pool(0);ubicar(me,yo,dt);for(const o of otros)pool(o.id);const vis=new Set([0]);for(const o of otros){vis.add(o.id);const a=pool(o.id),d=o.z-yo.z;ubicar(a,o,dt);/* el que viene pegado atrás taparía la vista: se desvanece de a poco */
   const ta=!op.demo&&!op.tv&&!op.cine&&(d<-520&&d>-2500&&Math.abs(a.lx-me.lx)<1.75||a.g.position.distanceToSquared(cam.position)<10);a.op+=((ta?0:o.fant?.42:1)-a.op)*Math.min(1,dt*9);if(a.op>.985)a.op=1;a.b.material.opacity=a.m.material.opacity=a.wm.opacity=a.op;a.g.visible=a.op>.05}autos.forEach((a,i)=>{if(!vis.has(i)){a.g.visible=false;a.on=0;a.mk=[]}});
  /* portales */
  portales.forEach((p,q)=>{const vu=Math.min(op.laps-1,Math.max(0,Math.ceil((yo.z/T_.SL-T_.gates[q].z/T_.SL)/GE.n)));if(p.v!=vu){p.v=vu;T_.gates[vu*2+q].o.forEach((k,i)=>{const P_=op.perk[k];p.ls[i].c.material.map=texPerk(P_);p.ls[i].v.material.color.set(P_[2])})}});
  /* cámara de persecución: gira con la curva, con un poco de retraso */
  const v=yo.v/T_.VMAX,s=yo.z/T_.SL,ad=en(s+1+v*4,0,{}),cp=me.g.position;if(cY===null)cY=ad.h;cY+=ang(cY,ad.h)*Math.min(1,dt*6);const port_=cam.aspect<.8,gi=op.demo?Math.sin(op.t*.21)*.95+.35:0,di=op.demo?7.6:(port_?7.4:6.6)+v*.9+(yo.nitro?.4:0)+(yo.drs?.4:0),al=op.demo?1.75:(port_?2.8:2.15)-v*v*.35,h=cY+gi;
  fuma(dt);if(sucio){mg_.attributes.position.needsUpdate=mg_.attributes.color.needsUpdate=true;sucio=0}temb=(yo.nitro||yo.drs?.008:v>.85?.005:0)+(me.pia?.024:0)+(yo.roce?.01:0);const tx=(Math.random()-.5)*temb,ty=(Math.random()-.5)*temb;cam.position.set(cp.x-Math.sin(h)*di+tx,cp.y+al+ty,cp.z+Math.cos(h)*di);const mi=op.demo?0:9;cam.up.set(0,1,0);cam.lookAt(cp.x+Math.sin(h)*mi,cp.y+(op.demo?.75:port_?.25:.7),cp.z-Math.cos(h)*mi);
  ck+=((op.demo?0:P_k(s)*(yo.v*U)**2/34)-ck)*Math.min(1,dt*4);if(!op.tv&&!op.cine)cam.rotateZ(-ck*.035);
  /* sala: cámara de televisión recorriendo la grilla. La imagen se sube para que el cartel de abajo no tape los autos */
  if(op.cine){const t=op.t%18,sh=t<8?0:t<13?1:2,q=en(s+(sh==1?-9+(t-8)*4.4:sh==2?16-(t-13)*.9:5.5),sh==0?Math.cos(t*.32+.4)*5.2:sh==1?-6.6:2.4+(t-13)*.5,{});cam.up.set(0,1,0);cam.position.set(q.x,q.y+(sh==1?2.1:sh==2?4.2:1.05+t*.09),q.z);const m=sh==1?en(s+(t-8)*4.4,0,{}):sh==2?en(s-3,0,{}):cp;cam.lookAt(m.x,m.y+.6,m.z);fov=sh==2?46:sh==1?52:44}
  if(!!op.cine!=cv_){cv_=!!op.cine;if(cv_)cam.setViewOffset(VW,VH,0,VH*.2,VW,VH);else cam.clearViewOffset()}
  /* repetición: cámara de televisión al costado de la meta */
  if(op.tv){const q=en(T_.S0+15,-7.9,{});cam.position.set(q.x,q.y+1.25,q.z);cam.up.set(0,1,0);const d=cam.position.distanceTo(cp);cam.lookAt(cp.x,cp.y+.7,cp.z);fov=Math.max(20,Math.min(74,2*Math.atan(port_?7/d:3.6/d)*57.3))}
  const f0=op.demo?44:port_?63:52,f1=f0+(op.demo?0:v*v*13+(yo.nitro?6:0)+(yo.drs?5:0));if(!op.tv&&!op.cine)fov+=(f1-fov)*Math.min(1,dt*4);estela(op.demo||op.tv?0:v+(yo.nitro||yo.drs?.12:0),dt);cam.fov=fov;cam.updateProjectionMatrix();
  llover(dt);domo.position.copy(cam.position);sol.position.set(cp.x+60,cp.y+90,cp.z+70);sol.target.position.copy(cp);rd.render(sc,cam)}
 /* rayitas de velocidad a los costados de la vista */
 const NE=46,ep=new Float32Array(NE*6),eg_=new X.BufferGeometry,em=[];for(let i=0;i<NE;i++){const a=Math.random()*6.283,r=1.5+Math.random()*2.6;em.push([Math.cos(a)*r*1.15,Math.sin(a)*r,-Math.random()*30])}eg_.setAttribute("position",new X.BufferAttribute(ep,3).setUsage(X.DynamicDrawUsage));const rayas=new X.LineSegments(eg_,new X.LineBasicMaterial({color:"#fff",transparent:true,opacity:0,depthWrite:false,fog:false}));rayas.frustumCulled=false;rayas.renderOrder=5;sc.add(rayas);
 function estela(v,dt){const o=Math.max(0,Math.min(.3,(v-.78)*.85));rayas.visible=o>.01&&!liv_;if(!rayas.visible)return;rayas.material.opacity=o;for(let i=0;i<NE;i++){const e=em[i];e[2]+=v*85*dt;if(e[2]>-1.5){const a=Math.random()*6.283,r=1.5+Math.random()*2.6;e[0]=Math.cos(a)*r*1.15;e[1]=Math.sin(a)*r;e[2]=-30-Math.random()*6}ep.set([e[0],e[1],e[2],e[0],e[1],e[2]-v*2.4],i*6)}eg_.attributes.position.needsUpdate=true;rayas.position.copy(cam.position);rayas.quaternion.copy(cam.quaternion)}
 /* lluvia: rayitas que caen alrededor de la cámara y se inclinan con la velocidad */
 const NG=420,gp=new Float32Array(NG*6),gg_=new X.BufferGeometry,gt_=[];for(let i=0;i<NG;i++)gt_.push([(Math.random()-.5)*26,Math.random()*11-3,(Math.random()-.5)*30]);gg_.setAttribute("position",new X.BufferAttribute(gp,3).setUsage(X.DynamicDrawUsage));const gotas=new X.LineSegments(gg_,new X.LineBasicMaterial({color:"#dfe9f2",transparent:true,opacity:.42,depthWrite:false,fog:false}));gotas.frustumCulled=false;gotas.renderOrder=6;gotas.visible=false;sc.add(gotas);
 let ux=null,uz=0;function llover(dt){gotas.visible=llu;if(!llu)return;const cx=cam.position.x,cy=cam.position.y,cz=cam.position.z;let vx=0,vz=0;if(ux!==null&&dt>0){vx=cx-ux;vz=cz-uz;if(vx*vx+vz*vz>36)vx=vz=0}ux=cx;uz=cz;const n=liv_?170:NG,w=(a,m)=>a-Math.round(a/m)*m;for(let i=0;i<n;i++){const g=gt_[i];g[0]=w(g[0]-vx,26);g[2]=w(g[2]-vz,30);g[1]-=17*dt;if(g[1]<-3)g[1]+=11;const x=cx+g[0],y=cy+g[1],z=cz+g[2];gp.set([x,y,z,x+vx*.55,y+.5,z+vz*.55],i*6)}gg_.setDrawRange(0,n*2);gg_.attributes.position.needsUpdate=true}
 const P_k=s=>GE.k[((s|0)%GE.n+GE.n)%GE.n]||0;
 /* deja todo listo antes de correr: autos, carteles, texturas y programas de la placa, así no hay tirones la primera vez que aparecen */
 const sube=m=>{if(m?.map)rd.initTexture(m.map)};
 function preparar(perk,n){for(let i=0;i<n;i++)pool(i);const l=perk.map(texPerk);l.forEach(t=>rd.initTexture(t));portales.forEach(p=>p.ls.forEach(q=>{q.c.material.map=l[0];q.c.material.needsUpdate=true}));mundo.traverse(o=>{const m=o.material;if(m){sube(m);if(m.uniforms?.map)rd.initTexture(m.uniforms.map.value)}});autos.forEach(a=>{a.g.visible=false});rd.compile(sc,cam)}
 function liviano(v){liv_=v;if(v)humo.forEach((h,i)=>{if(i>=26)h.q.visible=false});mundo?.traverse(o=>{if(o.userData.dec)o.geometry.instanceCount=v?Math.ceil(o.userData.dec*.6):o.userData.dec;if(o.userData.som)o.visible=!v})}
 return{pista,cuadro,preparar,liviano,nombres(l){l.forEach(n=>n&&sube(cartel(n)))},tam(w,h,pr){rd.setPixelRatio(pr);rd.setSize(w,h,false);VW=w;VH=h;cam.aspect=w/h;if(cv_)cam.setViewOffset(w,h,0,h*.2,w,h);cam.updateProjectionMatrix()},reset(){cY=null;mc.fill(0);sucio=1;humo.forEach(h=>h.q.visible=false);autos.forEach(a=>a.on=0)},info:()=>rd.info.render}}
