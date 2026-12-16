import numpy as np, math, json, struct, pathlib
from math import sin,cos,pi
out=pathlib.Path('/mnt/data/v04_assets')

def make(female):
    H=1.65 if female else 1.78; s=H/1.78
    nodes=[]; parents=[]; world=[]; geo=[]; mats=[]; matmap={}
    def bone(name,pos,par=None):
        p=np.array(pos)*s; i=len(nodes);nodes.append({'name':name,'translation':p.tolist()});parents.append(par);world.append(p+(world[par] if par is not None else 0));
        if par is not None:nodes[par].setdefault('children',[]).append(i)
        return i
    pelvis=bone('Hips',(0,.94,0)); spine=bone('Spine',(0,.13,0),pelvis); chest=bone('Chest',(0,.19,0),spine); neck=bone('Neck',(0,.24,0),chest); head=bone('Head',(0,.08,0),neck)
    shoulder=.174 if female else .205; hip=.098 if female else .09
    arms=[];legs=[]
    for side in [-1,1]:
        tag='Left' if side<0 else 'Right'; a=bone(tag+'UpperArm',(side*shoulder,.13,0),chest); b=bone(tag+'ForeArm',(side*.025,-.265,0),a); c=bone(tag+'Hand',(0,-.245,0),b); arms.append((a,b,c))
        a=bone(tag+'Thigh',(side*hip,-.035,0),pelvis); b=bone(tag+'Shin',(0,-.415,0),a); c=bone(tag+'Foot',(0,-.398,0),b); legs.append((a,b,c))
    def mat(name,c):
        if name not in matmap:matmap[name]=len(mats);mats.append({'name':name,'pbrMetallicRoughness':{'baseColorFactor':[*c,1.0],'metallicFactor':0,'roughnessFactor':.82}})
        return matmap[name]
    skin=mat('skin',(.67,.39,.26) if not female else (.79,.52,.40)); shirt=mat('knit top',(.12,.30,.32) if not female else (.77,.55,.38)); pants=mat('trousers',(.14,.19,.24) if not female else (.24,.28,.34)); shoe=mat('shoes',(.055,.065,.07)); sole=mat('sole',(.76,.73,.66)); hair=mat('hair',(.045,.032,.024)); white=mat('eye white',(.88,.85,.80)); iris=mat('eye',(.07,.05,.037)); lips=mat('lips',(.43,.16,.13)); seam=mat('clothing details',(.085,.17,.17) if not female else (.48,.30,.18))
    # smooth elliptical ring shapes, local to a joint. ring=(y,rx,rz,cx,cz)
    def rings(j,m,rs,n=12,blend=None):
        verts=[];idx=[];ws=[];js=[]
        for y,rx,rz,cx,cz in rs:
            for k in range(n):
                a=2*pi*k/n;verts.append((world[j]+np.array([cx+rx*cos(a),y,cz+rz*sin(a)])*s).tolist())
                if blend:
                    j2,w=blend(y);js.append([j,j2,0,0]);ws.append([1-w,w,0,0])
                else:js.append([j,0,0,0]);ws.append([1,0,0,0])
        for l in range(len(rs)-1):
            for k in range(n):
                a=l*n+k;b=l*n+(k+1)%n;c=(l+1)*n+k;d=(l+1)*n+(k+1)%n;idx += [a,c,b,b,c,d]
        # normals calculated from faces
        v=np.array(verts);norm=np.zeros_like(v)
        for a,b,c in np.array(idx).reshape(-1,3):
            nn=np.cross(v[b]-v[a],v[c]-v[a]);norm[[a,b,c]]+=nn
        norm/=np.maximum(np.linalg.norm(norm,axis=1,keepdims=True),1e-10)
        geo.append((m,v,norm,np.array(js),np.array(ws),np.array(idx)))
    def ell(j,m,c,r,n=12,l=8):
        cx,cy,cz=c;rx,ry,rz=r;rs=[]
        for k in range(l+1):
            a=-pi/2+pi*k/l;rs.append((cy+ry*sin(a),max(.0001,rx*cos(a)),max(.0001,rz*cos(a)),cx,cz))
        rings(j,m,rs,n)
    # pants pelvis and torso, smooth blend along spine
    rings(pelvis,pants,[(-.10,.045,.045,0,0),(-.07,.16 if female else .15,.087,0,0),(.015,.17 if female else .16,.105,0,0),(.08,.140,.087,0,0)],16)
    rings(pelvis,shirt,[(.065,.151,.097,0,0),(.14,.134 if female else .155,.083,0,0),(.23,.125 if female else .168,.09,0,0),(.34,.174 if female else .198,.111,0,.009),(.43,.181 if female else .21,.105,0,0),(.49,.095,.064,0,0),(.51,.061,.053,0,0)],20,lambda y:(chest,max(0,min(1,(y-.12)/.27))))
    rings(pelvis,seam,[(.061,.152,.098,0,0),(.074,.154,.100,0,0),(.082,.151,.098,0,0)],16)
    ell(neck,skin,(0,0,0),(.053,.095,.052),12)
    # head ~ 22 cm tall, ears and hair shell
    ell(head,skin,(0,.09,.008),(.085,.113,.092),20,12)
    for side in [-1,1]:ell(head,skin,(side*.081,.071,.005),(.018,.035,.022),10,6)
    # hair cap; back extends lower on female
    rings(head,hair,[(.106,.091,.095,0,-.009),(.146,.094,.093,0,-.006),(.184,.073,.069,0,-.007),(.205,.035,.033,0,-.009),(.21,.001,.001,0,-.009)],20)
    ell(head,hair,(0,.076,-.057),(.089,.10 if female else .067,.047),16,10)
    if female:ell(head,hair,(0,-.023,-.073),(.072,.11,.048),14,8)
    ell(head,skin,(0,.07,.096),(.019,.029,.026),12,8)
    for side in [-1,1]:
        ell(head,white,(side*.034,.104,.084),(.019,.009,.008),10,6);ell(head,iris,(side*.034,.104,.091),(.008,.008,.004),10,6);ell(head,hair,(side*.035,.122,.083),(.024,.004,.005),10,6)
    ell(head,lips,(0,.031,.084),(.024,.005,.006),12,6)
    for side,(a,b,c) in zip([-1,1],arms):
        # use ascending y for outward normals
        ell(a,shirt,(-side*.013,.008,0),(.075,.067,.074),14,8)
        rings(a,shirt,[(-.16,.050,.052,side*.015,0),(-.095,.065,.065,side*.011,0),(.005,.079,.077,0,0),(.058,.049,.048,-side*.012,0)],14)
        rings(a,skin,[(-.27,.043,.043,side*.025,0),(-.19,.047,.045,side*.017,0),(-.15,.051,.05,side*.015,0)],12,lambda y:(b,max(0,min(.65,(-y-.21)/.10))))
        rings(b,skin,[(-.25,.027,.028,0,0),(-.18,.032,.034,0,0),(-.075,.045,.045,0,0),(.02,.044,.045,0,0)],12)
        ell(c,skin,(0,-.051,.009),(.034,.077,.023),12,8);ell(c,skin,(-side*.029,-.027,.013),(.015,.042,.015),10,6)
    for a,b,c in legs:
        rings(a,pants,[(-.42,.056,.058,0,0),(-.32,.062,.063,0,0),(-.18,.083,.076,0,0),(-.045,.094,.088,0,0),(.035,.08,.08,0,0)],14,lambda y:(b,max(0,min(.55,(-y-.34)/.15))))
        rings(b,pants,[(-.40,.043,.044,0,0),(-.34,.044,.048,0,0),(-.18,.065,.063,0,0),(-.05,.058,.057,0,0),(.035,.056,.056,0,0)],14)
        ell(c,shoe,(0,-.046,.047),(.062,.056,.133),14,8)
        rings(c,sole,[(-.103,.057,.128,0,.047),(-.087,.062,.132,0,.047),(-.073,.059,.129,0,.047)],14)
    # correct floor and height to exactly H (joint positions translated with root)
    mins=min(float(v[:,1].min()) for _,v,*_ in geo); maxs=max(float(v[:,1].max()) for _,v,*_ in geo); fact=H/(maxs-mins)
    for i,node in enumerate(nodes):
        p=np.array(node['translation'])*fact
        if i==pelvis:p[1]-=mins*fact
        node['translation']=p.tolist();world[i]=world[i]*fact-np.array([0,mins*fact,0])
    buf=bytearray(); views=[];acc=[]
    def accessor(a,typ,component,target=None,bounds=False):
        dtype={5126:'<f4',5123:'<u2',5125:'<u4'}[component];a=np.asarray(a,dtype=dtype);count=len(a);off=len(buf);buf.extend(a.tobytes());n=a.nbytes
        while len(buf)%4:buf.append(0)
        v={'buffer':0,'byteOffset':off,'byteLength':n};
        if target:v['target']=target
        vi=len(views);views.append(v);d={'bufferView':vi,'componentType':component,'count':count,'type':typ}
        if bounds:d.update(min=np.min(a,axis=0).reshape(-1).tolist(),max=np.max(a,axis=0).reshape(-1).tolist())
        ai=len(acc);acc.append(d);return ai
    prim=[]
    for m in range(len(mats)):
        v=[];n=[];j=[];w=[];idx=[];offset=0
        for mm,vv,nn,jj,ww,ii in geo:
            if mm!=m:continue
            vv=vv*fact;vv[:,1]-=mins*fact;v.extend(vv);n.extend(nn);j.extend(jj);w.extend(ww);idx.extend(ii+offset);offset+=len(vv)
        if not v:continue
        prim.append({'attributes':{'POSITION':accessor(v,'VEC3',5126,34962,True),'NORMAL':accessor(n,'VEC3',5126,34962),'JOINTS_0':accessor(j,'VEC4',5123,34962),'WEIGHTS_0':accessor(w,'VEC4',5126,34962)},'indices':accessor(idx,'SCALAR',5123,34963),'material':m})
    ib=[]
    for p in world:
        a=np.eye(4);a[:3,3]=-p;ib.append(a.T.flatten())
    skinacc=accessor(ib,'MAT4',5126)
    anim=[]
    def quat(x=0,y=0,z=0):
        # only one axis generally, combine using scipy-free formula
        cx,sx=cos(x/2),sin(x/2);cy,sy=cos(y/2),sin(y/2);cz,sz=cos(z/2),sin(z/2)
        return [sx*cy*cz-cx*sy*sz,cx*sy*cz+sx*cy*sz,cx*cy*sz-sx*sy*cz,cx*cy*cz+sx*sy*sz]
    for name,dur,amp in [('Idle',2.4,0),('Walk',1.0,.48),('Run',.68,.86)]:
        times=np.linspace(0,dur,25);ta=accessor(times,'SCALAR',5126,bounds=True);channels=[];samplers=[]
        def channel(j,path,values):
            a=accessor(values,'VEC4' if path=='rotation' else 'VEC3',5126);k=len(samplers);samplers.append({'input':ta,'output':a,'interpolation':'LINEAR'});channels.append({'sampler':k,'target':{'node':j,'path':path}})
        phase=np.linspace(0,2*pi,25)
        root=np.array(nodes[pelvis]['translation']);channel(pelvis,'translation',[root+[0, (.009*sin(t) if amp==0 else -.019*(1-cos(2*t))*(1 if name=='Walk' else 1.8))*s,0] for t in phase]);channel(chest,'rotation',[quat(.025*sin(t)+(.15 if name=='Run' else 0),.04*sin(t)) for t in phase]);
        for sign,(a,b,c),(d,e,f) in zip([-1,1],arms,legs):
            q=phase+(0 if sign==1 else pi);channel(a,'rotation',[quat(amp*.82*sin(t),0,-sign*.10) for t in q]);channel(b,'rotation',[quat(-(.12 if amp==0 else (.30 if name=='Walk' else 1.05))-.12*amp*cos(t)) for t in q]);channel(d,'rotation',[quat(-amp*sin(t)) for t in q]);channel(e,'rotation',[quat(max(0,sin(t-.55))*amp*1.6) for t in q]);channel(f,'rotation',[quat(-max(0,sin(t-.55))*amp*.45) for t in q]);
        anim.append({'name':name,'samplers':samplers,'channels':channels})
    meshnode=len(nodes);nodes.append({'name':'CharacterMesh','mesh':0,'skin':0});doc={'asset':{'version':'2.0','generator':'V0.4 procedural humanoid rig'},'scene':0,'scenes':[{'nodes':[pelvis,meshnode]}],'nodes':nodes,'meshes':[{'name':'Human','primitives':prim}],'skins':[{'joints':list(range(meshnode)),'inverseBindMatrices':skinacc,'skeleton':pelvis}],'animations':anim,'materials':mats,'buffers':[{'byteLength':len(buf)}],'bufferViews':views,'accessors':acc}
    js=json.dumps(doc,separators=(',',':')).encode();js+=b' ' *((-len(js))%4);data=struct.pack('<III',0x46546c67,2,12+8+len(js)+8+len(buf))+struct.pack('<II',len(js),0x4e4f534a)+js+struct.pack('<II',len(buf),0x004e4942)+buf
    path=out/('female.glb' if female else 'male.glb');path.write_bytes(data);print(path,len(data),sum(len(p[-1])//3 for p in geo),'triangles',len(world),'bones',H)
make(False);make(True)
