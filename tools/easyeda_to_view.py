"""EasyEDA Standard PCB JSON -> 뷰어용 데이터(data/*.js).
사용: python easyeda_to_view.py <pcb.json> <층 id> <출력.js> [원점X 원점Y]
원점은 EasyEDA 단위(1 = 0.254mm)이며, 보드 중심이 (0,0)이 되게 맞춘다."""
import json,re,math,sys
src,lid,dst=sys.argv[1:4]
OX,OY=(float(sys.argv[4]),float(sys.argv[5])) if len(sys.argv)>5 else (4000.,3000.)
K=.254; CLR=.254                      # 쿠퍼 간격(mm)
X=lambda u:round((float(u)-OX)*K,3); Y=lambda v:round((OY-float(v))*K,3)
def pts(t):
    v=re.findall(r'-?\d*\.?\d+(?:e-?\d+)?',t); return [c for a,b in zip(v[::2],v[1::2]) for c in (X(a),Y(b))]
def arc(x0,y0,rx,ry,phi,fa,fs,x1,y1):
    if not rx or (x0==x1 and y0==y1): return [(x1,y1)]
    dx,dy=(x0-x1)/2,(y0-y1)/2; l=dx*dx/rx**2+dy*dy/ry**2
    if l>1: rx*=math.sqrt(l); ry*=math.sqrt(l)
    q=max(0,(rx*ry)**2-(rx*dy)**2-(ry*dx)**2)/((rx*dy)**2+(ry*dx)**2)
    k=(-1 if fa==fs else 1)*math.sqrt(q); a,b=k*rx*dy/ry,-k*ry*dx/rx; cx,cy=a+(x0+x1)/2,b+(y0+y1)/2
    t0=math.atan2((dy-b)/ry,(dx-a)/rx); d=math.atan2((-dy-b)/ry,(-dx-a)/rx)-t0
    if fs and d<0:d+=2*math.pi
    if not fs and d>0:d-=2*math.pi
    n=max(4,int(abs(d)/.12)); return [(cx+rx*math.cos(t0+d*i/n),cy+ry*math.sin(t0+d*i/n)) for i in range(1,n+1)]
def path(p):
    """SVG path -> 점 목록들 (EasyEDA 단위)"""
    out=[];cur=(0,0)
    for c,a in re.findall(r'([MLAZHVmlaz])([^A-Za-z]*)',p):
        v=[float(n) for n in re.findall(r'-?\d*\.?\d+(?:e-?\d+)?',a)]
        if c=='M': out.append([]);v=v
        if c in'ML':
            for i in range(0,len(v),2): cur=(v[i],v[i+1]);out[-1].append(cur)
        elif c=='A':
            for i in range(0,len(v),7):
                s=arc(*cur,v[i],v[i+1],v[i+2],int(v[i+3]),int(v[i+4]),v[i+5],v[i+6]);out[-1]+=s;cur=s[-1]
        elif c in'Zz' and out: out[-1].append(out[-1][0])
    return [[c for a,b in s for c in (X(a),Y(b))] for s in out]
sh=json.load(open(src,encoding='utf-8'))['shape']; items=[]
for s in sh:
    if s.startswith('LIB'): items+=[z for z in s.split('#@$')[1:]]
    else: items.append(s)
side={n:{'pos':[],'neg':[],'mask':[],'silk':[]} for n in'12'}; drills=[];edge=[];un={}
def cu(l,net,op,grow):
    for n in ('12' if l=='11' else l if l in('1','2') else ''):
        side[n]['pos'].append(op)
        if net!='GND': side[n]['neg'].append(grow)
sk={'3':'1','4':'2'}
for s in items:
    q=s.split('~');k=q[0]
    if k=='TRACK':
        w=float(q[1])*K;p=pts(q[4])
        if q[2] in('1','2'): cu(q[2],q[3],['l',round(w,3),p],['l',round(w+2*CLR,3),p])
        elif q[2] in sk: side[sk[q[2]]]['silk'].append(['l',round(w,3),p])
        elif q[2]=='10': edge.append(p)
    elif k=='ARC':
        for p in path(q[4]):
            if q[2]=='10': edge.append(p)
            elif q[2] in sk: side[sk[q[2]]]['silk'].append(['l',round(float(q[1])*K,3),p])
    elif k=='CIRCLE':
        if q[5] in sk:
            r=float(q[3])*K;x,y=X(q[1]),Y(q[2]);p=[round(c,3) for i in range(33) for c in(x+r*math.cos(i*math.pi/16),y+r*math.sin(i*math.pi/16))]
            side[sk[q[5]]]['silk'].append(['l',round(float(q[4])*K,3),p])
    elif k=='SOLIDREGION':
        for p in path(q[3]):
            if q[1] in sk: side[sk[q[1]]]['silk'].append(['p',p])
            elif q[1] in('1','2') and q[4]=='cutout': side[q[1]]['neg'].append(['p',p])
    elif k=='VIA':
        x,y,d=X(q[1]),Y(q[2]),float(q[3])*K; cu('11',q[4],['c',x,y,round(d,3)],['c',x,y,round(d+2*CLR,3)]); drills.append([x,y,round(float(q[5])*2*K,3),1])
    elif k=='HOLE': drills.append([X(q[1]),Y(q[2]),round(float(q[3])*2*K,3),0])
    elif k=='PAD':
        x,y,w,h=X(q[2]),Y(q[3]),float(q[4])*K,float(q[5])*K;hole=float(q[9] or 0)*2*K
        def pad(g):
            W,H=w+2*g,h+2*g
            if q[1]=='ELLIPSE' and abs(w-h)<.01: return ['c',x,y,round(W,3)]
            a=math.radians(float(q[11] or 0));c,s=math.cos(a),math.sin(a);T=lambda u,v:(round(x+u*c-v*s,3),round(y+u*s+v*c,3))
            if q[1] in('OVAL','ELLIPSE'):
                r=min(W,H);u,v=(W-r)/2,(H-r)/2;return ['l',round(r,3),[*T(-u,-v),*T(u,v)]]
            if q[1]=='POLYGON': return ['p',pts(q[10])]
            return ['p',[c for u,v in((-1,-1),(1,-1),(1,1),(-1,1)) for c in T(u*W/2,v*H/2)]]
        cu(q[6],q[7],pad(0),pad(CLR))
        for n in('12' if q[6]=='11' else q[6]): side[n]['mask'].append(pad(.05))
        if hole: drills.append([x,y,round(hole,3),1])
    elif k=='TEXT' and q[7] in sk and (len(q)<13 or q[12]!='none'):
        side[sk[q[7]]]['silk'].append(['t',X(q[2]),Y(q[3]),round(float(q[9] or 5)*K,2),float(q[5] or 0),q[10]])
    else: un[k]=un.get(k,0)+1
# 외곽선 잇기
loops=[]
while edge:
    e=edge.pop(0);go=1
    while go:
        go=0
        for i,o in enumerate(edge):
            if math.hypot(o[0]-e[-2],o[1]-e[-1])<.03: e+=o[2:]
            elif math.hypot(o[-2]-e[-2],o[-1]-e[-1])<.03:
                r=[c for j in range(len(o)-2,-1,-2) for c in o[j:j+2]];e+=r[2:]
            else: continue
            edge.pop(i);go=1;break
    loops.append(e)
area=lambda e:abs(sum(e[i]*e[(i+3)%len(e)]-e[(i+2)%len(e)]*e[i+1] for i in range(0,len(e),2)))/2
loops.sort(key=area,reverse=True);out={'outline':loops[0],'cutouts':loops[1:],'drills':drills}
for n,m in(('1','top'),('2','bottom')):
    d=side[n];out[m]={'cu':[['p',loops[0]],['L',.6,loops[0]]]+[['-']+o for o in d['neg']]+d['pos'],'mask':d['mask'],'silk':d['silk']}
open(dst,'w',encoding='utf-8').write('(window.BOARDS=window.BOARDS||{})[%s]=%s;\n'%(json.dumps(lid),json.dumps(out,ensure_ascii=False,separators=(',',':'))))
print('면적 %.0f mm2, 외곽 %d개, 드릴 %d, 배선 %d/%d, 건너뜀 %s'%(area(loops[0]),len(loops),len(drills),len(side['1']['pos']),len(side['2']['pos']),un))
