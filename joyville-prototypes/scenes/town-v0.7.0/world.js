// All dimensions in metres. +X east, +Z south.
const obstacles=[];const rect=(x,z,w,d)=>obstacles.push({x,z,w,d});const round=(x,z,r)=>obstacles.push({x,z,r});
let seed=1207;function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}const pick=a=>a[Math.floor(random()*a.length)];
function disk(x,z,r,y,c,steps=96){let col=rgb(c);for(let i=0;i<steps;i++){let a=i*2*Math.PI/steps,b=(i+1)*2*Math.PI/steps;tri([x,y,z],[x+r*Math.cos(b),y,z+r*Math.sin(b)],[x+r*Math.cos(a),y,z+r*Math.sin(a)],[0,1,0],col)}}
function ring(x,z,r1,r2,y,c,steps=120){let col=rgb(c);for(let i=0;i<steps;i++){let a=i*2*Math.PI/steps,b=(i+1)*2*Math.PI/steps,p=(r,t)=>[x+r*Math.cos(t),y,z+r*Math.sin(t)];quad(p(r1,a),p(r1,b),p(r2,b),p(r2,a),[0,1,0],col)}}
function ball(x,y,z,rx,ry,rz,c,seg=12,lat=8,start=-Math.PI/2,end=Math.PI/2){let col=rgb(c),p=(a,b)=>[x+rx*Math.cos(b)*Math.cos(a),y+ry*Math.sin(b),z+rz*Math.cos(b)*Math.sin(a)];for(let j=0;j<lat;j++)for(let i=0;i<seg;i++){let a=i*2*Math.PI/seg,b=(i+1)*2*Math.PI/seg,v=start+(end-start)*j/lat,w=start+(end-start)*(j+1)/lat,n=norm([Math.cos((v+w)/2)*Math.cos((a+b)/2),Math.sin((v+w)/2),Math.cos((v+w)/2)*Math.sin((a+b)/2)]);quad(p(a,v),p(b,v),p(b,w),p(a,w),n,col)}}
function path(a,b,w,y,c){let dx=b[0]-a[0],dz=b[1]-a[1];box((a[0]+b[0])/2,y,(a[1]+b[1])/2,w,.035,Math.hypot(dx,dz),c,Math.atan2(dx,dz))}
function tree(x,z,h=5){let r=h*.28;cyl(x,.03,z,h*.035,h*.68,'#74654e',h*.022,8);for(let i=0;i<4;i++){let a=i*2.4;ball(x+Math.cos(a)*r*.45,h*.64+(i%2)*h*.14,z+Math.sin(a)*r*.4,r*.83,h*.28,r*.85,pick(['#537b47','#678e52','#77985a','#466e44']),9,5)}round(x,z,.24)}
function bush(x,z,r=.65){ball(x,.35,z,r,r*.7,r*.8,pick(['#66854f','#799b5b','#4e754a']),8,5)}
function lamp(x,z){cyl(x,.03,z,.13,.13,'#65706b',.13,8);cyl(x,.16,z,.055,3.45,'#424d4c',.045,8);rod([x,3.5,z],[x+.55,3.65,z],.045,'#424d4c');box(x+.65,3.55,z,.48,.12,.25,'#dbe6d8');round(x,z,.14)}
function bench(x,z,angle=0){box(x,.43,z,1.8,.10,.46,'#987b57',angle);box(x+Math.sin(angle)*.20,.65,z+Math.cos(angle)*.20,1.8,.33,.08,'#987b57',angle);for(let a of [-.65,.65])box(x+a*Math.cos(angle),.04,z-a*Math.sin(angle),.07,.43,.40,'#4a5653',angle);round(x,z,.8)}
function planter(x,z,r=1.5){cyl(x,.04,z,r,.25,'#b9b7a6',r,24);disk(x,z,r-.13,.30,'#5e6847',24);for(let i=0;i<7;i++){let a=i*2.4;bush(x+Math.cos(a)*r*.62,z+Math.sin(a)*r*.62,r*.30)}round(x,z,r)}
function glass(x,y,z,w,h,d,c='#5a8493'){box(x,y,z,w,h,d,c)}
// Terrain, retaining coast, beach, roads and central pedestrian plaza.
box(0,-1.05,0,680,.10,680,'#77a9ba');cyl(0,-.95,0,100,.93,'#a6a48c',98,120);disk(0,0,98,.002,'#87a46e');ring(0,0,95,98,.012,'#c4c5a9');ring(0,0,85.4,94,.018,'#a7aaa5');ring(0,0,86.2,93.2,.023,'#60676a');ring(0,0,83.6,85.4,.028,'#c9c6b9');ring(0,0,94,95,.028,'#c9c6b9');
for(let i=0;i<104;i++){let a=i*Math.PI*2/104,r=89.7;box(Math.cos(a)*r,.034,Math.sin(a)*r,2.6,.012,.10,'#e5dcb0',-a-Math.PI/2)}
for(let a of [0,Math.PI/2,Math.PI,Math.PI*1.5]){let p=(r)=>[Math.cos(a)*r,Math.sin(a)*r];path(p(19),p(85),10,.025,'#c3c3b5');path(p(19),p(85),6.1,.031,'#6b7475');for(let r=24;r<84;r+=7){let q=p(r);box(q[0],.069,q[1],a%Math.PI===0?3:.12,.01,a%Math.PI===0?.12:3,'#e5dfc4')}for(let r of [25,43,61,79]){let q=p(r);lamp(q[0]+Math.sin(a)*4.4,q[1]-Math.cos(a)*4.4)}}
// Destination plazas: subdued stone paving, real-scale buildings and fixtures.
function pad(x,z,w,d){box(x,.015,z,w,.06,d,'#c6c3b4');for(let i=-w/2+2;i<w/2;i+=4)box(x+i,.077,z,.025,.006,d-.2,'#a9ada2');for(let i=-d/2+2;i<d/2;i+=4)box(x,.078,z+i,w-.2,.006,.025,'#a9ada2')}
disk(0,0,19,.09,'#c8c3b2');ring(0,0,16.5,17.0,.105,'#a49e8c');ring(0,0,10.5,11,.105,'#ded8c8');cyl(0,.10,0,6.2,.52,'#bdb7a6',6.2,64);cyl(0,.62,0,5.85,.16,'#e1dccc',5.85,64);disk(0,0,5.60,.79,'#72aebc',64);cyl(0,.75,0,1.45,.45,'#d2c6ac',1.2,24);cyl(0,1.2,0,.60,2.3,'#ac966e',.46,20);round(0,0,6.2);
// five-point landmark star standing on central fountain
function star(x,y,z,r){let col=rgb('#c6a15b'),pts=Array.from({length:10},(_,i)=>{let a=Math.PI/2+i*Math.PI/5,rr=i%2?r*.43:r;return [x+Math.cos(a)*rr,y+Math.sin(a)*rr]});for(let i=0;i<10;i++){let a=pts[i],b=pts[(i+1)%10];tri([x,y,z+.25],[...a,z+.25],[...b,z+.25],[0,0,1],col);tri([x,y,z-.25],[...b,z-.25],[...a,z-.25],[0,0,-1],col);quad([...a,z-.25],[...a,z+.25],[...b,z+.25],[...b,z-.25],norm([b[1]-a[1],a[0]-b[0],0]),col)}}star(0,4.8,0,1.9);
for(let i=0;i<8;i++){let a=(i+.5)*Math.PI/4,x=13.4*Math.cos(a),z=13.4*Math.sin(a);planter(x,z,1.45);bench(x*1.14,z*1.14,-a);lamp(x*1.28,z*1.28)}
// Curved planetarium with glazed geodesic ribs, observatory and rocket.
pad(0,-58,54,38);cyl(0,.09,-59,13.8,4.5,'#c1c9c9',13.8,64);cyl(0,4.58,-59,14.1,.38,'#e4e6df',14.1,64);ball(0,4.95,-59,13.7,10.8,13.7,'#7097ab',40,16,0,Math.PI/2);round(0,-59,14);
for(let j=0;j<6;j++){let b=j*Math.PI/12,r=13.72*Math.cos(b),y=5+10.84*Math.sin(b);for(let i=0;i<40;i++){let a=i*Math.PI/20,k=(i+1)*Math.PI/20;rod([r*Math.cos(a),y,-59+r*Math.sin(a)],[r*Math.cos(k),y,-59+r*Math.sin(k)],.055,'#d9e3e4')}}
for(let i=0;i<20;i++){let a=i*Math.PI/10;for(let j=0;j<12;j++){let b=j*Math.PI/24,d=(j+1)*Math.PI/24;rod([13.74*Math.cos(b)*Math.cos(a),5+10.85*Math.sin(b),-59+13.74*Math.cos(b)*Math.sin(a)],[13.74*Math.cos(d)*Math.cos(a),5+10.85*Math.sin(d),-59+13.74*Math.cos(d)*Math.sin(a)],.055,'#dbe6e6')}}
box(0,.10,-44,11,3.9,4.2,'#dadbd3');box(0,4,-44,12,.30,5.4,'#f0eee5');glass(0,.18,-41.85,8.8,3.55,.12);for(let x=-4;x<=4;x+=2)box(x,.18,-41.7,.09,3.55,.12,'#d7ddda');rect(0,-44,11,4.2);
cyl(-20,.1,-59,4.8,6.3,'#d6d7cf',4.8,32);ball(-20,6.4,-59,4.8,4.5,4.8,'#aebdc4',24,10,0,Math.PI/2);box(-20,6.5,-54.7,1.6,3.1,.18,'#364f60');round(-20,-59,4.8);
cyl(20,.12,-59,4.3,.45,'#b9b6a7',4.3,32);cyl(20,.57,-59,1.4,7.0,'#e6e8e5',1.15,24);cyl(20,7.57,-59,1.15,3.1,'#b36f55',.03,24);cyl(20,.57,-59,1.45,.55,'#ad6c55',1.45,24);for(let i=0;i<4;i++){let a=i*Math.PI/2;box(20+Math.sin(a)*1.5,.57,-59+Math.cos(a)*1.5,.36,2.1,1.3,'#b36f55',a)}round(20,-59,4.3);
// Shopping centre: glass curtain walls, terracotta panels, roof atrium and canopy.
pad(58,0,47,52);function modern(x,z,w,d,h,colors){let [base,frame,win]=colors;box(x,.09,z,w,h,d,base);rect(x,z,w,d);box(x,h+.09,z,w+.35,.27,d+.35,frame);for(let y=1;y<h-1;y+=3){for(let dx=-w/2+1;dx<w/2-1;dx+=2.7)for(let s of [-1,1]){glass(x+dx,y,z+s*(d/2+.025),2.23,2.1,.045,win);box(x+dx,y+2.1,z+s*(d/2+.075),2.35,.12,.12,frame)}for(let dz=-d/2+1;dz<d/2-1;dz+=2.7)for(let s of [-1,1])glass(x+s*(w/2+.025),y,z+dz,.045,2.1,2.23,win)}for(let y=3.5;y<h;y+=3)box(x,y,z,w+.12,.13,d+.12,frame)}
modern(62,-5,32,33,11.8,['#d6d2c8','#e9e6dc','#7495a2']);modern(45,0,10,24,7.1,['#b8a18b','#e2dbcc','#75929b']);
for(let i=0;i<18;i++){let t=i*Math.PI/18,b=(i+1)*Math.PI/18;let p=a=>[62+8.8*Math.cos(a),12.2+5.0*Math.sin(a)];let q=p(t),r=p(b);quad([q[0],q[1],-20],[r[0],r[1],-20],[r[0],r[1],10],[q[0],q[1],10],norm([Math.cos((t+b)/2),Math.sin((t+b)/2),0]),rgb('#8aabb8'));rod([q[0],q[1],-20],[q[0],q[1],10],.085,'#e0e5df');for(let z of [-20,-10,0,10])rod([q[0],q[1],z],[r[0],r[1],z],.085,'#e0e5df')}
box(43,3.2,15,12,.22,3.5,'#e4e3db');for(let x of [38,48])cyl(x,.10,16,.13,3.1,'#7b8d8a');for(let z of [-12,8]){planter(38,z,1);bench(38,z+2.2,Math.PI/2)}
// Parking and café tables.
box(72,.081,18,15,.04,10,'#747d7e');for(let x=66;x<=78;x+=3)box(x,.13,18,.07,.01,9,'#e4e3d5');function car(x,z,rot,c){box(x,.34,z,1.78,.65,3.8,c,rot);box(x,.98,z,1.5,.62,2.1,'#77929d',rot);box(x,1.55,z,1.5,.12,2.0,c,rot);for(let a of [-1,1])for(let b of [-1,1])box(x+a*.86*Math.cos(rot)+b*1.23*Math.sin(rot),.08,z-a*.86*Math.sin(rot)+b*1.23*Math.cos(rot),.24,.57,.66,'#393f40',rot);rect(x,z,2,4)}car(69,18,0,'#d1d4cf');car(75,18,0,'#597b89');
for(let x of [46,52,58]){cyl(x,.08,21,.09,.78,'#52605a');cyl(x,.86,21,.75,.10,'#ad9477',.75,16);cyl(x,.96,21,.035,1.45,'#69776c');cyl(x,2.41,21,1.6,.32,'#c2b292',.04,20);round(x,21,.8)}
// Amusement park: steel wheel, track, carousel and gate. Static rides in V0.7.0.
pad(-59,0,48,55);let wx=-65,wz=-8,wy=15,wr=12.5;
for(let s of [-1,1]){rod([wx-6,.09,wz+s*3],[wx,wy,wz],.34,'#6d7a7b');rod([wx+6,.09,wz+s*3],[wx,wy,wz],.34,'#6d7a7b')}rod([wx,wy,wz-1.1],[wx,wy,wz+1.1],.6,'#748386');
for(let i=0;i<32;i++){let a=i*Math.PI/16,b=(i+1)*Math.PI/16;for(let z of [wz-.72,wz+.72])rod([wx+wr*Math.cos(a),wy+wr*Math.sin(a),z],[wx+wr*Math.cos(b),wy+wr*Math.sin(b),z],.15,'#e3e4df');if(i%2===0)rod([wx,wy,wz],[wx+wr*Math.cos(a),wy+wr*Math.sin(a),wz],.075,'#b0b9b5');if(i%4===0){let x=wx+wr*Math.cos(a),y=wy+wr*Math.sin(a);rod([x,y,wz],[x,y-.75,wz],.13,'#697674');box(x,y-2.3,wz,2.0,.55,1.65,pick(['#a47058','#739396','#c5a46c']));box(x,y-1.75,wz,1.85,.91,1.5,'#8fa9b1');box(x,y-.85,wz,2,.15,1.65,'#d4d5cc')}}rect(wx,wz,14,8);
let cx=-47,cz=16;cyl(cx,.08,cz,7,.4,'#9e9380',7,48);cyl(cx,.48,cz,6.4,.2,'#c9bba0',6.4,48);cyl(cx,.68,cz,.4,5.2,'#b3a288',.4,16);for(let i=0;i<10;i++){let a=i*Math.PI/5,x=cx+4.7*Math.cos(a),z=cz+4.7*Math.sin(a);cyl(x,.68,z,.055,4.4,'#ae925d',.055,8);box(x,1.55,z,.85,.55,1.45,'#e2dfcf',-a);ball(x,2.18,z,.44,.50,.55,'#c8b18b',8,5)}cyl(cx,4.9,cz,7.2,.6,'#d2c0a1',7.2,48);cyl(cx,5.5,cz,7.2,2.7,'#aa6656',.25,48);rect(cx,cz,14,14);
// compact coaster at far west edge, elevated oval rails.
let track=[];for(let i=0;i<=56;i++){let t=i*2*Math.PI/56;track.push([-71+9*Math.cos(t),3.5+2.3*Math.sin(2*t)+1.0*Math.cos(t),16+7*Math.sin(t)])}for(let i=0;i<56;i++){let a=track[i],b=track[i+1];for(let dz of [-.46,.46])rod([a[0],a[1],a[2]+dz],[b[0],b[1],b[2]+dz],.075,'#a96353');if(i%3===0){rod([a[0],.10,a[2]],[a[0],a[1],a[2]],.12,'#798580');rod([a[0],a[1],a[2]-.65],[a[0],a[1],a[2]+.65],.065,'#b8b9ac')}}rect(-71,16,20,16);
box(-38,.1,-4,5,3.0,5,'#d6c9ae');box(-38,3.1,-4,5.5,.25,5.5,'#9b6c54');glass(-35.45,1,-4,.08,1.7,2.9);rect(-38,-4,5,5);
// Residential district: 2-storey modern villas and two apartment blocks.
pad(0,59,64,38);
function villa(x,z,w=10,d=12){modern(x,z,w,d,5.8,['#e0d8c8','#f1ece0','#7a99a5']);box(x,2.8,z+d/2+.85,w*.72,.20,1.7,'#d0c1ae');box(x,3,z+d/2+1.6,w*.72,.9,.08,'#809d9f');box(x-w*.3,.09,z+d/2+.035,1.3,2.25,.12,'#746353');box(x,5.9,z,w*.55,.4,d*.62,'#b2b7b1');for(let s of [-1,1])bush(x+s*(w/2+.7),z+d/2+.7,.7)}
for(let x of [-23,-10,10,23])villa(x,67,10,12);modern(-19,49,16,9,9.8,['#d4d5cc','#e9e7dd','#7394a0']);modern(19,49,16,9,9.8,['#d4d5cc','#e9e7dd','#7394a0']);for(let x of [-7,7]){planter(x,53,1.15);bench(x,57)}
// pocket parks in diagonal gaps, curved footpaths, planting and a pond.
for(let sx of [-1,1])for(let sz of [-1,1]){let x=sx*43,z=sz*43;disk(x,z,8.3,.031,'#a1b384',32);ring(x,z,5.6,6.7,.038,'#c8c6ae',48);for(let i=0;i<5;i++){let a=i*2*Math.PI/5;tree(x+Math.cos(a)*7.5,z+Math.sin(a)*7.5,3.8+random()*1.2)}bench(x,z+4.4);if(sx===1&&sz===1){disk(x,z,4.5,.06,'#6f9eac',32);round(x,z,4.5)}else{planter(x,z,1.7)}}
// Avenue and coastal plantings, avoid roads and building footprints.
for(let i=0;i<60;i++){let a=(i+.4)*Math.PI*2/60,x=81.5*Math.cos(a),z=81.5*Math.sin(a);if(Math.abs(x)<8||Math.abs(z)<8)continue;if(obstacles.some(o=>o.r?Math.hypot(x-o.x,z-o.z)<o.r+2:Math.abs(x-o.x)<o.w/2+2&&Math.abs(z-o.z)<o.d/2+2))continue;tree(x,z,3.5+random()*2.7)}
for(let x of [-30,30])for(let z of [-32,32]){tree(x,z,4.6);bush(x+1.4,z+.5,.8)}
// Landscaped pedestrian avenues and connecting paths.
for(let sign of [-1,1])for(let r of [24,34,45,55,65,75]){for(let [x,z] of [[sign*8, r],[-sign*8,-r],[r,sign*8],[-r,-sign*8]]){if(obstacles.some(o=>o.r?Math.hypot(x-o.x,z-o.z)<o.r+1.6:Math.abs(x-o.x)<o.w/2+1.6&&Math.abs(z-o.z)<o.d/2+1.6))continue;if(r>33)continue;tree(x,z,4.0+random()*1.8);bush(x+1.25,z-.6,.55)}}
// Diagonal park approaches with stone walkways, including the pond park.
for(let sx of [-1,1])for(let sz of [-1,1]){path([sx*13,sz*13],[sx*38,sz*38],2.4,.032,'#c9c6b4');for(let r of [22,30,36]){let x=sx*r+sz*2.2,z=sz*r-sx*2.2;if(!obstacles.some(o=>o.r?Math.hypot(x-o.x,z-o.z)<o.r+1:Math.abs(x-o.x)<o.w/2+1&&Math.abs(z-o.z)<o.d/2+1))tree(x,z,3.9+random()*1.4)}for(let r of [25,34]){let x=sx*r-sz*2.2,z=sz*r+sx*2.2;bench(x,z,-sx*sz*Math.PI/4);for(let d of [-1,1])bush(x+d*.85,z+.5,.45)}}
// Flower beds and borders at the main arrival plaza and around the four landmarks.
function flowers(x,z,w,d){box(x,.035,z,w,.18,d,'#b5b29f');box(x,.215,z,w-.14,.045,d-.14,'#646b4d');for(let i=0;i<10;i++){let px=x+(random()-.5)*(w-.3),pz=z+(random()-.5)*(d-.2);ball(px,.32,pz,.16,.12,.16,pick(['#d7c08d','#c58c88','#d5d4bf','#94769c']),6,4)}rect(x,z,w,d)}
for(let [x,z,w,d] of [[-7,39,4,1.0],[7,39,4,1],[-10,-35,5,1],[10,-35,5,1],[-32,-7,1,5],[-32,7,1,5],[32,-7,1,5],[32,7,1,5]])flowers(x,z,w,d);
// More planting around the buildings and waterfront (only in open green spaces).
for(let [x,z] of [[-26,30],[26,30],[-26,-30],[26,-30],[-28,73],[28,73],[-27,-74],[27,-74],[73,30],[73,-30],[-73,30],[-73,-30]]){if(Math.hypot(x,z)<82&&!obstacles.some(o=>o.r?Math.hypot(x-o.x,z-o.z)<o.r+1.4:Math.abs(x-o.x)<o.w/2+1.4&&Math.abs(z-o.z)<o.d/2+1.4))tree(x,z,4.6)}
