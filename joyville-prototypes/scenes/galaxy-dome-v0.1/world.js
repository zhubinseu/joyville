const R=20,cy=3.2,IR=19.7, TAU=Math.PI*2;
for(let k of ['exterior','interior','shell','sky','glow']){groups[k]=[];faces[k]=[]}
const chairs=[];
function ring(r,w,y,color,steps=96){let c=rgb(color);for(let i=0;i<steps;i++){let a=i*TAU/steps,b=(i+1)*TAU/steps;let p=(r,t)=>[r*Math.sin(t),y,r*Math.cos(t)];quad(p(r-w/2,a),p(r+w/2,a),p(r+w/2,b),p(r-w/2,b),[0,1,0],c)}}
function band(r,y,h,color,gap=0,steps=96){let c=rgb(color);for(let i=0;i<steps;i++){let a=i*TAU/steps,b=(i+1)*TAU/steps,m=(a+b)/2;if(Math.min(m,TAU-m)<gap)continue;let p=(t,y)=>[r*Math.sin(t),y,r*Math.cos(t)];quad(p(a,y),p(b,y),p(b,y+h),p(a,y+h),[Math.sin(m),0,Math.cos(m)],c);quad(p(b,y),p(a,y),p(a,y+h),p(b,y+h),[-Math.sin(m),0,-Math.cos(m)],c)}}
function dome(r,colors,inside=false){let n=80,m=28;for(let i=0;i<m;i++)for(let j=0;j<n;j++){let a=i*Math.PI/2/m,b=(i+1)*Math.PI/2/m,u=j*TAU/n,v=(j+1)*TAU/n;let p=(t,q)=>[r*Math.cos(t)*Math.sin(q),cy+r*Math.sin(t),r*Math.cos(t)*Math.cos(q)];let mid=norm(sub(p((a+b)/2,(u+v)/2),[0,cy,0]));if(inside)mid=mid.map(x=>-x);let col=rgb(colors[(i+j%3)%colors.length]);quad(p(a,u),p(a,v),p(b,v),p(b,u),mid,col)}}
function disk(r,y,color){let c=rgb(color);for(let i=0;i<100;i++){let a=i*TAU/100,b=(i+1)*TAU/100;tri([0,y,0],[r*Math.sin(a),y,r*Math.cos(a)],[r*Math.sin(b),y,r*Math.cos(b)],[0,1,0],c)}}
function lamp(x,z){rod([x,0,z],[x,3.5,z],.065,'#394754');box(x-.25,3.47,z,.5,.1,.22,'#b6c4ce');box(x-.25,3.43,z,.42,.05,.16,'#fff1d7')}
function tree(x,z,sz){rod([x,0,z],[x,sz*.75,z],.11,'#635548');for(let k=0;k<5;k++){let a=k*2.4,rr=sz*(k? .16:0),cx=x+Math.cos(a)*rr,cz=z+Math.sin(a)*rr,yy=sz*.57+k*.18;let c=['#526b45','#617e4e','#738956','#5a7547','#82955f'][k];for(let i=0;i<6;i++)for(let j=0;j<10;j++){let u=i*Math.PI/6,v=(i+1)*Math.PI/6,a=j*TAU/10,b=(j+1)*TAU/10,r=sz*.31;let p=(t,q)=>[cx+r*Math.sin(t)*Math.cos(q),yy+r*1.3*Math.cos(t),cz+r*Math.sin(t)*Math.sin(q)];quad(p(u,a),p(u,b),p(v,b),p(v,a),norm(sub(p((u+v)/2,(a+b)/2),[cx,yy,cz])),rgb(c))}}}
group='exterior';box(0,-.3,0,91,.28,91,'#7e926b');ring(24.5,9,.01,'#c3c5bd');ring(27.2,.13,.025,'#eff0e8');ring(24,.09,.026,'#888f92');box(0,.025,31,8,.04,26,'#c5c6bf');for(let i=-3;i<=3;i++)box(i*1.1,.07,32,.025,.008,24,'#9d9f98');for(let i=0;i<12;i++){let a=i*TAU/12;if(Math.abs(Math.sin(a))<.18&&Math.cos(a)>0)continue;lamp(28*Math.sin(a),28*Math.cos(a));tree(34*Math.sin(a+.12),34*Math.cos(a+.12),3.8+(i%3)*.4)}
for(let x of [-12,12]){box(x,.04,29,6,.22,1.6,'#828a82');box(x,.26,29,5.8,.06,1.4,'#57734e');for(let i=0;i<9;i++)box(x-2.6+i*.63,.32,29,.28,.28,.35,i%2?'#e3d5a9':'#b8a7bf')}
// facade: metallic drums, glazed segmented plinth, portal in south
band(20,0,3.2,'#768f9b',.12);band(20.18,.0,.38,'#e1e5e5',.12);band(20.12,2.95,.32,'#c8d1d6',.12);
for(let i=0;i<64;i++){let a=i*TAU/64;if(Math.min(a,TAU-a)<.16)continue;let x=20.16*Math.sin(a),z=20.16*Math.cos(a);rod([x,.38,z],[x,3,z],.055,'#cbd6d9')}
box(0,.02,22.3,7,.12,6.0,'#b6bcbf');for(let x of [-3.05,3.05]){box(x,0,22.7,.48,4.15,.55,'#e0e3e3');box(x,0,20.1,.45,3.9,5.3,'#a3b1ba')};box(0,4.02,21.4,7.1,.38,6.2,'#e6e9e8');box(0,3.5,23.9,6.3,.43,.15,'#263e53');
for(let i=0;i<4;i++){let x=-2.3+i*1.53;box(x,.1,23.2,.045,3.25,.045,'#a6c0ca')}
// dome shell panels and meridian seams
group='shell';dome(20,['#d1d9de','#d6dce0','#cfd7dc','#d9dfe3']);for(let i=0;i<24;i++){let a=i*TAU/24;for(let j=0;j<20;j++){let p=t=>[20.03*Math.cos(t)*Math.sin(a),cy+20.03*Math.sin(t),20.03*Math.cos(t)*Math.cos(a)];rod(p(j*Math.PI/40),p((j+1)*Math.PI/40),.018,'#9caeb9')}}
for(let k=1;k<7;k++){let t=k*Math.PI/16,r=20.03*Math.cos(t),y=cy+20.03*Math.sin(t);ring(r,.035,y,'#9dadb7')}
// interior floor and wall with entrance opening, circular aisles and seating
 group='interior';disk(19.75,.0,'#242b39');ring(18.6,1.1,.008,'#3b4350');ring(6.2,.07,.014,'#637583');disk(5.9,.008,'#303b4c');band(19.72,0,cy,'#26303e',.115);band(19.64,2.85,.35,'#3e495b',.115);band(19.63,0,.15,'#424d61',.115);
for(let i=0;i<48;i++){let a=i*TAU/48;if(Math.min(a,TAU-a)<.15)continue;let x=19.52*Math.sin(a),z=19.52*Math.cos(a);rod([x,.18,z],[x,2.75,z],.035,'#465369')}
// Four radial aisles, inward-facing reclining seats. Flat circulation floor for continuous locomotion.
for(let r of [8.2,11.4,14.6]){ring(r,1.7,.01,'#303849');let count=Math.round(r*TAU/1.3);for(let i=0;i<count;i++){let a=i*TAU/count;if(Math.abs(Math.sin(a))<.15||Math.abs(Math.cos(a))<.14)continue;let x=r*Math.sin(a),z=r*Math.cos(a),rot=a;chairs.push({x,z,r:.68});box(x,.04,z,.62,.33,.56,'#202633',rot);box(x,.37,z,.73,.18,.76,'#626b7b',rot);box(x+.0,.55,z,.76,.13,.63,'#7e8694',rot);let bx=x+Math.sin(a)*.40,bz=z+Math.cos(a)*.40;box(bx,.42,bz,.75,.82,.19,'#4b586d',rot);box(bx,1.18,bz,.55,.12,.20,'#8491a3',rot);for(let s of [-1,1]){let xx=x+s*.42*Math.cos(a),zz=z-s*.42*Math.sin(a);box(xx,.38,zz,.085,.32,.66,'#323b4a',rot);box(xx,.67,zz,.12,.065,.72,'#79828c',rot)}}}
for(let i=0;i<4;i++){let a=i*Math.PI/2;for(let r=6.7;r<18.8;r+=.9){box(r*Math.sin(a),.015,r*Math.cos(a),i%2?.7:.04,.008,i%2?.04:.7,'#414d5e')}}
// luminous accents rendered separately
group='glow';for(let r of [6.15,9.35,12.55,15.8,18.9])ring(r,.035,.025,'#60a9f5');for(let i=0;i<4;i++){let a=i*Math.PI/2;for(let r=6.8;r<19;r+=1.1){let x=r*Math.sin(a),z=r*Math.cos(a);box(x,.026,z,.13,.017,.13,'#8bcbff')}}ring(19.55,.035,2.82,'#4b83be');
group='sky';dome(IR,['#12192f'],true);
// shared entry apron / dark vestibule visible from inside
group='interior';box(0,-.08,21.5,5.9,.08,5,'#373d49');for(let x of [-2.9,2.9])box(x,0,21.5,.2,3.3,4.4,'#3c4655');box(0,3.25,21.5,6,.18,4.4,'#303a4b');group='base';
