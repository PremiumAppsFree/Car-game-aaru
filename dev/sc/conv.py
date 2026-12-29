# reads the compact car files and adds them to super-cars.js (run with -I)
import json,base64,struct,sys
import numpy as np
SRC='/tmp/dl26/baku-driver/cars2/';OUT='/home/claude/race/super-cars.js'
t=open(OUT).read();i=t.index('window.SCAR=')+12;S=json.loads(t[i:].strip().rstrip(';'))
b64=lambda a:base64.b64encode(a.tobytes()).decode()
def pack(gs):
    P=[];N=[];C=[];I=[];o=0
    for p,n,c,ix in gs: P.append(p);N.append(n);C.append(c);I.append(ix.astype(np.int64)+o);o+=len(p)
    P,N,C,I=map(np.concatenate,(P,N,C,I));big=o>65535
    return dict(t=len(I)//3,p=b64(np.round(P*8000).astype('<i2')),n=b64(N.astype('i1')),c=b64(C.astype('u1')),u=0,i=b64(I.astype('<u4' if big else '<u2')),big=int(big))
def sel(g,mask):  # keep triangles whose centre passes
    p,n,c,ix=g;T=ix.reshape(-1,3);z=p[T][:,:,2].mean(1);T=T[mask(z)];u,inv=np.unique(T,return_inverse=True);return p[u],n[u],c[u],inv.reshape(-1)
for key,f in [('rear','v_rear_engine_sports_coupe'),('muscle','v_muscle_coupe'),('volt','v_electric_fastback'),('sport','v_sport_sedan'),('hatch','v_hot_hatchback'),('exec','v_executive_sedan'),('limo','v_luxury_limousine'),('off','v_boxy_off_roader')]:
    b=base64.b64decode(json.load(open(SRC+f+'.json'))['b']);L=struct.unpack('<I',b[:4])[0];H=json.loads(b[4:4+L]);o=4+L
    def rd(g,bb):
        global o
        k,n,ni,i32=g;a=np.array(bb[0]);w=np.array(bb[1])-a
        p=a+np.frombuffer(b,'<u2',n*3,o).reshape(-1,3)/65535*w;o+=n*6;o+=(4-(n*6)%4)%4
        nr=np.frombuffer(b,'i1',n*4,o).reshape(-1,4)[:,:3];o+=n*4;c=np.frombuffer(b,'u1',n*4,o).reshape(-1,4)[:,:3];o+=n*4
        ix=np.frombuffer(b,'<u4' if i32 else '<u2',ni,o);o+=ni*(4 if i32 else 2);o+=(4-o%4)%4
        return k,(p,nr,c,ix)
    B={};W={}
    for g in H['g']: k,v=rd(g,H['b']);B[k]=v
    for g in H['wg']: k,v=rd(g,H['w']);W[k]=v
    r=H['hubs'];h=lambda sx,rear:next(q for q in r if (q[0]>0)==(sx>0) and q[3]==rear)
    zr=H['b'][0][2]*.72;red=[]
    for k in ('gloss','dark','metal'):
        p,n,c,ix=B[k];T=ix.reshape(-1,3);cc=c[T].astype(int).mean(1);z=p[T][:,:,2].mean(1);q=(cc[:,0]>80)&(cc[:,1]<cc[:,0]*.45)&(cc[:,2]<cc[:,0]*.45)&(z<zr)
        if q.any(): red.append((p,n,c,T[q].reshape(-1)));B[k]=(p,n,c,T[~q].reshape(-1))
    m=dict(b=H['b'],paint=pack([B['paint']]),glass=pack([B['glass']]),metal=pack([B['metal']]),matte=pack([B['dark']]),gloss=pack([B['gloss']]),head=pack([sel(B['lamp'],lambda z:z>0)]),tail=pack([sel((p,n,c,x),lambda z:z<9) for p,n,c,x in red] or [sel(B['lamp'],lambda z:z<=0)]),wheel=pack(list(W.values())),w=dict(FL=[*h(1,0)[:3],H['wr']],RL=[*h(1,1)[:3],H['wr']]))
    S[key]=m;print(key,[(k,m[k]['t']) for k in ('paint','metal','matte','gloss','head','tail','wheel')],[round(x,2) for x in H['b'][1]],m['w'])
open(OUT,'w').write(t[:i]+json.dumps(S,separators=(',',':'))+';\n')
