import math, sys
sys.path.insert(0,'/tmp/watscripts')
from frieze import *

def crown(f,x,y=96,s=1.0):
    w,h=60*s,44*s
    pts=[(x-w,y+h*0.6),(x-w,y-h*0.5),(x-w*0.5,y+h*0.05),(x,y-h*0.9),(x+w*0.5,y+h*0.05),(x+w,y-h*0.5),(x+w,y+h*0.6)]
    f.poly(pts,fill=False,w=3.2)
    f.line([(x-w,y+h*0.35),(x+w,y+h*0.35)],2)
    for px,py in [(x-w,y-h*0.5),(x,y-h*0.9),(x+w,y-h*0.5)]: f.dot(px,py-7*s,6*s)
    f.sparkle(x,y+h*0.05,9*s)

def tiara(f,x,y=100,s=1.0):
    w=60*s
    f.arc([x-w,y-20,x+w,y+90],195,345,3.4)
    # points rising from band
    for i,(dx,h) in enumerate([(-42,24),(-20,36),(20,36),(42,24)]):
        bx=x+dx*s; by=y+14-math.sqrt(max(0,1-(dx/w)**2))*30
        f.line([(bx-9,by+6),(bx,by-h*s),(bx+9,by+6)],2.8); f.dot(bx,by-h*s-6,4.5)
    drop(f,x,y-14,0.42,None)
    return
def _old_tiara(f,x,y=100,s=1.0):
    w=62*s
    f.arc([x-w,y-10*s,x+w,y+70*s],180,360,3.2)
    pts=[]
    for i in range(9):
        t=i/8; px=x-w*0.85+t*w*1.7
        base=y+30*s-math.sqrt(max(0,1-((px-x)/w)**2))*40*s
        pts.append((px,base-(14*s if i%2==0 else 0)))
    f.line(pts,2.6)
    drop(f,x,y-30*s,0.42*s,None)

def drop(f,x,y,s,label,size=36):
    # teardrop outline, tip up
    pts=[]
    for i in range(61):
        t=math.radians(-90+i*6)
        r=60*s
        pts.append((x+r*math.cos(t)*(1 if i in (0,60) else 1),y+r*math.sin(t)))
    # build as circle bottom + point
    cx,cy,r=x,y+18*s,52*s
    outline=[(x,y-62*s)]
    for i in range(0,181,6):
        a=math.radians(-30+i*240/180)
        outline.append((cx+r*math.cos(a+math.pi/2*0)*1, cy+r*math.sin(a)))
    outline=[(x,y-62*s)]+[(cx+r*math.cos(math.radians(a)),cy+r*math.sin(math.radians(a))) for a in range(-30,211,6)]+[(x,y-62*s)]
    f.line(outline,3.6)
    if label: f.text(cx,cy+2,label,size)

def anvil(f,x,y=104,s=1.0):
    pts=[(x-70*s,y-30*s),(x+45*s,y-30*s),(x+45*s,y-12*s),(x+20*s,y-4*s),(x+20*s,y+14*s),(x+40*s,y+30*s),(x-40*s,y+30*s),(x-20*s,y+14*s),(x-20*s,y-4*s),(x-46*s,y-10*s)]
    f.poly(pts,fill=False,w=3.2)
    # hammer above, tilted
    f.line([(x+10*s,y-48*s),(x+70*s,y-88*s)],5)
    f.poly([(x-8*s,y-62*s),(x+14*s,y-80*s),(x+28*s,y-60*s),(x+6*s,y-42*s)],fill=True)
    for i in range(3):
        a=math.radians(200+i*25); f.line([(x-30*s+30*math.cos(a)*s,y-44*s+30*math.sin(a)*s),(x-30*s+50*math.cos(a)*s,y-44*s+50*math.sin(a)*s)],2.4)

def bull(f,x,y=104,s=1.0):
    # original simple bull head: face, ears, horns, nose ring
    face=[(x-30*s,y-38*s),(x+30*s,y-38*s),(x+36*s,y-6*s),(x+26*s,y+34*s),(x-26*s,y+34*s),(x-36*s,y-6*s)]
    f.line(face+[face[0]],3.2)
    # horns: curves up and out
    for sd in (-1,1):
        pts=[]
        for i in range(25):
            t=i/24
            pts.append((x+sd*(30+70*t)*s, y-(38+ 10*t + 40*t*t)*s+ (20*t*(1-t))*s))
        f.line(pts,4.2)
        # ear
        f.line([(x+sd*34*s,y-26*s),(x+sd*58*s,y-14*s),(x+sd*38*s,y-6*s)],2.6)
        f.dot(x+sd*14*s,y-12*s,5*s)  # eyes
    f.arc([x-20*s,y+4*s,x+20*s,y+34*s],0,360,2.4)  # muzzle
    f.dot(x-8*s,y+18*s,3.5*s); f.dot(x+8*s,y+18*s,3.5*s)
    f.arc([x-12*s,y+26*s,x+12*s,y+50*s],20,160,2.6)  # ring

def bridge(f,x0,x1,y=120):
    f.arc([x0,y-70,x1,y+70],200,340,3.2)
    f.line([(x0,y-30),(x1,y-30)],2.6)
    n=9
    for i in range(1,n):
        px=x0+(x1-x0)*i/n
        # height of arch at px
        cx=(x0+x1)/2; a=(x1-x0)/2
        dy=70*math.sqrt(max(0,1-((px-cx)/a)**2))
        f.line([(px,y-30),(px,y-dy+2)],1.8)
    for i in range(0,n+1,3):
        px=x0+(x1-x0)*i/n; f.line([(px,y-30),(px,y-52)],2); f.dot(px,y-55,4)

def flask(f,x,y=104,s=1.0):
    f.ring(x,y+12*s,44*s,3.2,fill=False)
    f.line([(x-14*s,y-30*s),(x-14*s,y-72*s)],3.2); f.line([(x+14*s,y-30*s),(x+14*s,y-72*s)],3.2)
    f.line([(x-22*s,y-74*s),(x+22*s,y-74*s)],3.4)
    f.arc([x-38*s,y-12*s,x+38*s,y+50*s],20,160,2.2)
    for bx,by,br in [(x-12,y+20,6),(x+10,y+8,8),(x+2,y-8,4),(x-4,y-50,4),(x+6,y-64,3)]:
        f.ring(bx,by*1,br*s,1.8,fill=False)

def pair(f,x):
    # water and ammonia side by side, small
    f.water(x-62,cy=94,k=0.36); f.amm(x+62,cy=86,k=0.36)
    f.arc([x-130,10,x+130,192],0,360,2.6)

def build(n,out):
    f=F()
    q=(120,lambda x:f.question(x))
    plus=(50,lambda x:f.sym(x,'+'))
    times=(50,lambda x:f.sym(x,'×'))
    eq=(50,lambda x:f.sym(x,'='))
    Wm=(178,lambda x:f.water(x)); Am=(180,lambda x:f.amm(x))
    if n==1: items=[Wm,plus,Wm,plus,Wm,plus,Wm,plus,Wm,eq,q]
    if n==2: items=[Wm,plus,Wm,eq,q]
    if n==3: items=[(130,lambda x:crown(f,x)),(20,lambda x:None),Wm,times,Wm,eq,q]
    if n==4:
        items=[(130,lambda x:tiara(f,x))]
        for k,num in enumerate(['9','11','13','15','17','19']):
            items.append((110,lambda x,num=num:drop(f,x,92,1.0,num)))
        items.append((60,lambda x:f.sym(x,'…',60)))
    if n==5:
        xs=[W/2-480,W/2,W/2+480]
        for x in xs: f.amm(x,cy=96,k=0.44)
        L,R=xs[0]-90,xs[2]+90
        for a,b in ((xs[0],xs[1]),(xs[1],xs[2])):
            f.line([(a+110,104),(b-110,104)],3); f.poly([(b-96,104),(b-122,92),(b-122,116)])
            f.text((a+b)/2,72,'+6',44)
        f.frame_ends(L,R); f.save(out); return
    if n==6: items=[(150,lambda x:anvil(f,x)),(10,lambda x:None),Am,times,Am,eq,q]
    if n==7: items=[Am,plus,Am,eq,q]
    if n==8:
        items=[]
        for num in ['13','19','31']: items.append((90,lambda x,num=num:f.text(x,100,num,52,SERR)))
        items.append((200,lambda x:bull(f,x,y=122,s=0.82)))
        for num in ['37','43','61']: items.append((90,lambda x,num=num:f.text(x,100,num,52,SERR)))
        items.append((50,lambda x:f.sym(x,'…',60)))
    if n==9:
        xa,xw=W/2-330,W/2+330
        f.amm(xa); f.water(xw); bridge(f,xa+110,xw-110,y=126)
        f.text(W/2,30,'?',50)
        f.frame_ends(xa-90,xw+90); f.save(out); return
    if n==10:
        xs=[W/2-430,W/2,W/2+430]
        for x in xs: pair(f,x)
        for a,b in ((xs[0],xs[1]),(xs[1],xs[2])):
            f.line([(a+140,104),(b-150,104)],3); f.poly([(b-136,104),(b-160,92),(b-160,116)])
            f.text((a+b)/2,72,'+12',40)
        f.frame_ends(xs[0]-130,xs[2]+130); f.save(out); return
    if n==11:
        def sqA(x):
            f.text(x-118,96,'(',150,SERR); f.amm(x); f.text(x+118,96,')',150,SERR); f.text(x+150,40,'2',58)
        items=[(330,sqA),(30,lambda x:None),(60,lambda x:f.sparkle(x,96,30)),(70,lambda x:f.sym(x,'→',64)),Wm,(70,lambda x:f.text(x,96,'?',62))]
    if n==12: items=[(120,lambda x:flask(f,x)),(10,lambda x:None),Wm,times,Am,eq,q]
    L,R=layout(items); f.frame_ends(L,R); f.save(out)

if __name__=='__main__':
    import json
    asp={}
    for n in range(1,13):
        build(n,f'/tmp/cards/fr{n}.png')
        from PIL import Image as I
        im=I.open(f'/tmp/cards/fr{n}.png'); bb=im.getbbox()
        bb=(max(0,bb[0]-8),0,min(im.width,bb[2]+8),im.height)
        im=im.crop(bb); im.save(f'/tmp/cards/frc{n}.png'); asp[n]=im.width/im.height
    json.dump(asp,open('/tmp/cards/asp.json','w')); print(asp)
    from PIL import Image
    sheet=Image.new('RGB',(W,H*12+11*20),'white')
    for n in range(1,13):
        im=Image.open(f'/tmp/cards/fr{n}.png'); bg=Image.new('RGBA',im.size,(255,255,255,255)); bg.alpha_composite(im)
        sheet.paste(bg.convert('RGB'),(0,(n-1)*(H+20)))
    sheet.crop((500,0,3100,sheet.height)).save('/tmp/cards/fr_sheet.png')
