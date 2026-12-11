import math
from PIL import Image, ImageDraw, ImageFont
NAV=(20,33,61,255); WHITE=(255,255,255,255)
SER='/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'
SERR='/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf'
W,H=3600,202; S=3; K=0.5

class F:
    def __init__(s):
        s.im=Image.new('RGBA',(W*S,H*S),(0,0,0,0)); s.d=ImageDraw.Draw(s.im)
    def P(s,x,y): return (x*S,y*S)
    def line(s,pts,w):
        s.d.line([s.P(*p) for p in pts],fill=NAV,width=max(1,int(w*S)),joint='curve')
    def ring(s,x,y,r,w,fill=True):
        s.d.ellipse([(x-r)*S,(y-r)*S,(x+r)*S,(y+r)*S],fill=WHITE if fill else None,outline=NAV,width=int(w*S))
    def dot(s,x,y,r):
        s.d.ellipse([(x-r)*S,(y-r)*S,(x+r)*S,(y+r)*S],fill=NAV)
    def text(s,x,y,t,size,font=SER):
        s.d.text(s.P(x,y),t,font=ImageFont.truetype(font,int(size*S)),fill=NAV,anchor='mm')
    def arc(s,box,a0,a1,w):
        x0,y0,x1,y1=box; s.d.arc([x0*S,y0*S,x1*S,y1*S],a0,a1,fill=NAV,width=int(w*S))
    def poly(s,pts,fill=True,w=3):
        s.d.polygon([s.P(*p) for p in pts],fill=NAV if fill else WHITE,outline=NAV,width=int(w*S))
    # ---- molecules ----
    def atom(s,x,y,r,letter,big):
        s.ring(x,y,r,(7 if big else 5.5)*K*2)
        if big:
            r2=r*0.8; s.ring(x,y,r2,2.2,fill=False)
        s.text(x,y+1,letter,r*(1.05 if big else 1.1))
    def water(s,x,cy=90,k=K):
        ro,rh,dd=78*k,50*k,155*k; a=math.radians(56)
        hs=[(x-dd*math.sin(a),cy+dd*math.cos(a)),(x+dd*math.sin(a),cy+dd*math.cos(a))]
        for hx,hy in hs: s.line([(x,cy),(hx,hy)],11*k*1.6)
        s.atom(x,cy,ro,'O',True)
        for hx,hy in hs: s.atom(hx,hy,rh,'H',False)
        return 2*(dd*math.sin(a)+rh)
    def amm(s,x,cy=82,k=K):
        rn,rh,dd=78*k,50*k,150*k
        hs=[(x-dd*math.cos(math.radians(30)),cy-dd*0.5),(x+dd*math.cos(math.radians(30)),cy-dd*0.5),(x,cy+dd)]
        for hx,hy in hs: s.line([(x,cy),(hx,hy)],11*k*1.6)
        s.atom(x,cy,rn,'N',True)
        for hx,hy in hs: s.atom(hx,hy,rh,'H',False)
        return 2*(dd*math.cos(math.radians(30))+rh)
    # ---- symbols ----
    def sym(s,x,t,size=70,y=96): s.text(x,y,t,size)
    def question(s,x,y=96):
        s.ring(x,y,48,3,fill=False)
        for i in range(24):
            a=i*15; s.arc([x-58,y-58,x+58,y+58],a,a+5,2.8)
        s.text(x,y+2,'?',62)
    def sparkle(s,x,y,r):
        pts=[]
        for i in range(8):
            a=math.radians(i*45); rr=r if i%2==0 else r*0.28
            pts.append((x+rr*math.sin(a),y-rr*math.cos(a)))
        s.poly(pts)
    def flourish(s,x0,x1,y=101,side=1):
        # thin line with a curl at the outer end and a dot; side=-1 for left
        s.line([(x0,y),(x1,y)],2.4)
        xe=x1 if side>0 else x0
        cx=xe+side*16
        s.arc([cx-16,y-32,cx+16,y],90 if side>0 else -90,270 if side>0 else 90,2.4) if False else None
        # small spiral end
        pts=[]
        for i in range(40):
            t=i/39*2.2*math.pi; r=20*(1-i/52)
            pts.append((xe+side*(r*math.sin(t)), y-20+r*math.cos(t)))
        s.line(pts,2.4)
        s.dot(xe+side*30,y,5)
    def frame_ends(s,left,right,y=101):
        # decorative lines from content edges outward
        s.flourish(left-360,left-40,y,side=-1) if False else None
        s.line([(left-150,y),(left-40,y)],3.6); s.dot(left-25,y,6); s.sparkle(left-172,y,20)
        s.line([(right+40,y),(right+150,y)],3.6); s.dot(right+25,y,6); s.sparkle(right+172,y,20)
    def hop(s,x0,x1,label,y=30,h=60):
        # arrow arc above, from x0 to x1
        s.arc([x0,y,x1,y+2*h],200,340,3)
        xe=x1-(x1-x0)*0.5*(1-math.cos(math.radians(20))); ye=y+h-h*math.sin(math.radians(20))
        ax,ay=xe,ye
        s.poly([(ax+4,ay-2),(ax-16,ay-12),(ax-10,ay+10)])
        s.text((x0+x1)/2,y-4+18,label,38)
    def save(s,path):
        s.im.resize((W,H),Image.LANCZOS).save(path)

def layout(items,gap=34):
    # items: list of (width, drawfn(x_center)) ; returns left,right
    tot=sum(w for w,_ in items)+gap*(len(items)-1)
    x=W/2-tot/2; L=x
    for w,fn in items:
        fn(x+w/2); x+=w+gap
    return L,x-gap
