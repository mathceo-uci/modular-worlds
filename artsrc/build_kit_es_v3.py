from PIL import Image, ImageDraw, ImageFont
# Kit for a human painter, built on the CURRENT (v3) openers: same guide as build_kit_es.py (Lote 1, v1 art),
# with line layouts traced from the v3 scenes (layout_v3.py) and fichas updated where the v3 pictures changed.
# Usage (from artsrc/):  MW_FONTS=/path/to/fonts [MW_OUT=/path/to/folder] python3 build_kit_es_v3.py
import os
import layout_v3
R=(os.environ.get('MW_FONTS','/usr/local/lib/python3.13/dist-packages/font_roboto/files').rstrip('/')+'/')
def F(s,b=False,i=False): return ImageFont.truetype(R+('Roboto-BoldItalic.ttf' if b and i else 'Roboto-Bold.ttf' if b else 'Roboto-Italic.ttf' if i else 'Roboto-Regular.ttf'),s)
PW,PH=3300,2550; M=160; INK=(29,36,51); MUTE=(95,101,110); SEA=(12,95,115); EMBER=(200,64,26); SOFT=(250,240,222)
ART=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'art')+'/'
def page(): return Image.new('RGB',(PW,PH),'white')
def wrap(d,t,f,w):
    out=[];cur=''
    for x in t.split():
        z=(cur+' '+x).strip()
        if d.textlength(z,font=f)<=w: cur=z
        else: out.append(cur); cur=x
    if cur: out.append(cur)
    return out
def para(d,xy,t,f,w,fill=INK,gap=1.38):
    x,y=xy
    for ln in wrap(d,t,f,w): d.text((x,y),ln,font=f,fill=fill); y+=int(f.size*gap)
    return y
def head(d,t,sub=''):
    d.text((M,95),t,font=F(42,True),fill=SEA)
    if sub: d.text((PW-M,98),sub,font=F(34),fill=MUTE,anchor='ra')
    d.line([(M,165),(PW-M,165)],fill=(225,225,225),width=3)
def bullets(d,x,y,items,w,f=None,box=False):
    f=f or F(36)
    for it in items:
        if box: d.rectangle([x,y+8,x+30,y+38],outline=INK,width=4)
        else: d.ellipse([x+6,y+16,x+22,y+32],fill=SEA)
        y=para(d,(x+52,y),it,f,w-52)+14
    return y

S={
'ch1':dict(n='1',t='Mojadito, puerto de origen',piloto=True,
 historia='El puerto desde donde zarpa la tripulación. En Mojadito los átomos tienen pesos enteros: el oxígeno pesa 5, el nitrógeno 7 y el hidrógeno un número par. Llueve casi siempre: de ahí el nombre.',
 keep=[('El letrero del puerto lleva una molécula de agua: una O entre dos H, unidas.','Es la molécula que da origen a todo el libro: el agua pesa 2 × (peso del hidrógeno) + 5.',(280,605)),
       ('Los frascos del muelle son de cobre martillado, nunca botellas plásticas.','Es una regla del mundo de Mojadito: los objetos son artesanales y de su tierra.',(555,585)),
       ('Está lloviendo.','Mojadito siempre está un poco mojado; la lluvia es parte de su identidad.',(880,130))],
 libre='Las casas (cuántas, colores, formas), las colinas, el faro, las palmas, el barco, el mar, el cielo, la luz y el ambiente.',
 letras='MOJADITO en el letrero; H, O, H en los círculos de la molécula.',mueve='El barco, la lluvia, el haz del faro.',
 check=['¿La molécula tiene una O en el centro y una H a cada lado?','¿Los frascos del muelle se ven de cobre?','¿Los espacios del letrero quedaron sin letras?']),
'ch0':dict(n='0',t='El Examen de Entrada: la Sala de las Cien Puertas',
 historia='La primera prueba de la tripulación. Hay cien puertas cerradas. La persona número 1 abre todas; la número 2 cambia cada segunda puerta; la número 3, cada tercera, y así hasta la 100. Al final solo quedan abiertas las puertas con número cuadrado perfecto: 1, 4, 9, 16, …',
 keep=[('Una fila de puertas a lo largo del muro, numeradas desde 1 y cada vez más pequeñas: se ven 19 y luego “… 100”.','El orden de las puertas es el orden de los números.',(300,250)),
       ('Solo las puertas 1, 4 y 9 están abiertas. Todas las demás, cerradas.','Son los primeros cuadrados perfectos: la imagen anticipa la respuesta del acertijo.',(470,420)),
       ('El piso es un tablero de 8 × 8 con dos casillas de esquinas opuestas rotas.','Es otro acertijo del capítulo: sin esas dos esquinas, el piso no se puede cubrir con alfombras de dos casillas.',(640,775))],
 libre='Los colores de las puertas, el muro, el cielo, el papel picado, la palma, la plaza.',
 letras='Los números de las puertas, “… 100” y el letrero HALL OF A HUNDRED DOORS.',mueve='El papel picado, la palma.',
 check=['¿Están abiertas la 1, la 4 y la 9, y solo esas?','¿El tablero tiene 8 casillas por lado y le faltan dos esquinas opuestas?','¿Quedaron en blanco los espacios de los números y del letrero?']),
'ch3':dict(n='3',t='La Forja de Euclides',
 historia='Los herreros de la isla pesan todo en una balanza de dos platillos, con pesas de 5 (oxígeno) y de 7 (nitrógeno). La leyenda dice que así se puede equilibrar cualquier peso, incluso 1. La imagen muestra el acertijo sin resolver: una cuenta de peso 1 sola en un platillo, y las pesas esperando en la arena.',
 keep=[('Una balanza de dos platillos, inclinada: el platillo izquierdo, con una sola cuenta amarilla pequeña, está más abajo. El platillo derecho, vacío.','Es la pregunta del capítulo: ¿cómo equilibrar un peso de 1 usando solo pesas de 5 y de 7?',(730,450)),
       ('En la arena, bajo la balanza, seis pesas sueltas: tres rojas (O) y tres azules (N).','Alcanzan para resolverlo: 1 + 7 + 7 = 5 + 5 + 5.',(755,770)),
       ('La forja brilla desde una abertura en arco en el acantilado, de noche.','Es el lugar del capítulo: el algoritmo de Euclides es la “herrería” de los números.',(1300,520))],
 libre='La luna, las estrellas, las palmas, el mar, la forma del acantilado, las chispas.',
 letras='La O y la N sobre las pesas.',mueve='Las chispas, el brillo de la forja, el mar, la balanza (para mostrar la solución en un video).',
 check=['¿La cuenta está sola en el platillo izquierdo, y ese platillo está más abajo?','¿Hay tres pesas rojas y tres azules en la arena?','¿Las pesas quedaron sin letras?']),
'ch4':dict(n='4',t='El Delta Diofántico',
 historia='En el delta los peajes solo aceptan monedas de 5 y de 7, y no dan cambio. ¿Qué cantidades se pueden pagar exactamente? Todas a partir de 24; la mayor imposible es 23.',
 keep=[('El tablero del peaje muestra exactamente dos monedas: 5 y 7.','Con solo esas dos monedas se plantea todo el capítulo.',(315,600)),
       ('Ferris con banderas negras; el agua serpentea entre islas de juncos.','Los canales sinuosos son los caminos posibles; los ferris cobran el peaje.',(1360,560))],
 libre='Cuántas islas y ferris, la niebla, el sol, los colores.',
 letras='FIVES AND SEVENS ONLY, NO CHANGE, y el 5 y el 7 en las monedas.',mueve='Los ferris, la niebla.',
 check=['¿Hay exactamente dos monedas en el tablero?','¿Las banderas de los ferris son negras?','¿El tablero y las monedas quedaron sin letras ni números?']),
'ch5':dict(n='5',t='Los Picos Primos',
 historia='Un anillo de montañas donde cada piedra es indivisible: los números primos, que no se pueden partir en factores más pequeños. Abajo, en las terrazas, los campesinos hacen la criba: tachan los números que sí se parten.',
 keep=[('Exactamente seis picos con banderines, para 2, 3, 5, 7, 11 y 13, de izquierda a derecha.','Son los seis primeros números primos.',(700,60)),
       ('Los campos de la criba: 30 parcelas en 3 filas de 10. Piedras redondas en los primos; una cruz en las demás, incluida la 1 (ver el diagrama).','Es la criba de Eratóstenes: quedan en pie solo los primos.',(1150,700)),
       ('El tablero del poste queda en blanco.','Allí van después tres líneas de texto.',(340,600))],
 libre='La forma de las montañas, la nieve, el cielo, el sol, el camino, las terrazas.',
 letras='Los números de los banderines, y PRIME PEAKS / HILBERT MARKET 1, 5, 9, 13, … / every stone unbreakable.',mueve='Los banderines, las nubes.',
 check=['¿Hay seis banderines, uno por pico?','¿Las piedras están exactamente en 2, 3, 5, 7, 11, 13, 17, 19, 23 y 29?','¿El letrero y los banderines quedaron sin texto?'])}
ORDER=['ch1','ch0','ch3','ch4','ch5']

def palette(key,n=6):
    im=Image.open(ART+key+'.jpg').convert('RGB').resize((320,160))
    q=im.quantize(colors=n+2,method=Image.Quantize.MEDIANCUT); pal=q.getpalette()[:3*(n+2)]
    counts=sorted(q.getcolors(),reverse=True)
    cols=[tuple(pal[3*i:3*i+3]) for _,i in counts]
    cols=[c for c in cols if sum(c)<720][:n]
    return cols
def ficha(key,i):
    s=S[key]; pg=page(); d=ImageDraw.Draw(pg)
    head(d,f'Pintura {i}: Capítulo {s["n"]} · {s["t"]}','Ficha de la pintura')
    w,h=1440,720; x0,y0=M,220
    pg.paste(Image.open(ART+key+'.jpg').convert('RGB').resize((w,h),Image.LANCZOS),(x0,y0))
    for k,(_,_,(cx,cy)) in enumerate(s['keep']):
        px,py=x0+cx*w/1600,y0+cy*h/800; r=34
        d.ellipse([px-r,py-r,px+r,py+r],fill=EMBER,outline='white',width=5); d.text((px,py),str(k+1),font=F(40,True),fill='white',anchor='mm')
    tx=x0+w+80; tw=PW-M-tx; y=y0
    d.text((tx,y),'La historia de esta imagen',font=F(42,True),fill=SEA); y+=62
    y=para(d,(tx,y),s['historia'],F(34),tw)+30
    if s.get('piloto'):
        d.rounded_rectangle([tx,y,PW-M,y+150],radius=22,fill=SOFT)
        para(d,(tx+30,y+22),'Piloto: le sugerimos empezar por esta. Tiene un poco de todo: pueblo, mar, muelle, barco y faro.',F(32,True),tw-60); y+=180
    d.text((tx,y),'Paleta de referencia',font=F(36,True),fill=INK); y+=54
    for k,c in enumerate(palette(key)):
        d.rounded_rectangle([tx+k*120,y,tx+k*120+100,y+80],radius=12,fill=c,outline=(200,200,200),width=2)
    y+=95; para(d,(tx,y),'Solo orientativa: puede usar sus propios colores.',F(28,i=True),tw,fill=MUTE)
    y=max(y+60,y0+h+50); x=M; W2=PW-2*M
    d.text((x,y),'Mantener exacto: aquí está la matemática',font=F(44,True),fill=EMBER); y+=70
    colw=(W2-60)//2
    for k,(que,porque,_) in enumerate(s['keep']):
        d.ellipse([x,y+2,x+50,y+52],fill=EMBER); d.text((x+25,y+27),str(k+1),font=F(30,True),fill='white',anchor='mm')
        y1=para(d,(x+70,y),que,F(36,True),colw-70); y2=para(d,(x+colw+60,y),'Por qué: '+porque,F(33,i=True),colw,fill=MUTE)
        y=max(y1,y2)+26
    if key=='ch5':
        P={2,3,5,7,11,13,17,19,23,29}; cw=96; yy=y
        for r in range(3):
            for c in range(10):
                n=r*10+c+1; bx,by=x+c*cw,yy+r*cw
                d.rectangle([bx,by,bx+cw-8,by+cw-8],outline=(185,185,185),width=2); d.text((bx+8,by+6),str(n),font=F(22),fill=MUTE)
                if n in P: d.ellipse([bx+26,by+34,bx+cw-34,by+cw-22],outline=INK,width=5)
                else: d.line([(bx+28,by+36),(bx+cw-36,by+cw-24)],fill=INK,width=5); d.line([(bx+28,by+cw-24),(bx+cw-36,by+36)],fill=INK,width=5)
        lx=x+10*cw+50; d.ellipse([lx,yy+6,lx+40,yy+40],outline=INK,width=5); para(d,(lx+60,yy),'Círculo (piedra): número primo, no se puede partir.',F(32),W2-10*cw-110)
        d.line([(lx+4,yy+76),(lx+36,yy+106)],fill=INK,width=5); d.line([(lx+4,yy+106),(lx+36,yy+76)],fill=INK,width=5); para(d,(lx+60,yy+70),'Cruz: el 1 y los números compuestos (los que sí se parten).',F(32),W2-10*cw-110)
        y=yy+3*cw+30
    cw3=(W2-2*60)//3; cols=[('Libre',s['libre']),('Dejar sin letras (se añaden en digital)',s['letras']),('Opcional, en hoja aparte (para videos)',s['mueve'])]
    for k,(t,b) in enumerate(cols):
        cx=x+k*(cw3+60); d.text((cx,y),t,font=F(36,True),fill=SEA); para(d,(cx,y+56),b,F(32),cw3)
    y+=260
    d.rounded_rectangle([x,y,PW-M,y+60+60*len(s['check'])],radius=22,fill=(236,244,246))
    d.text((x+30,y+20),'Antes de escanear, revise:',font=F(36,True),fill=SEA)
    bullets(d,x+30,y+80,s['check'],W2-60,F(32),box=True)
    return pg
LINES={}
for _k in ORDER:
    _im=layout_v3.render(_k,size=(3000,1500),line=(125,125,125)); _l=layout_v3.render(_k,size=(3000,1500),line=(195,195,195))
    LINES[_k]={True:_im,False:_l}; print('lines',_k)
def plantilla(key,i,dark):
    s=S[key]; pg=page(); d=ImageDraw.Draw(pg)
    head(d,f'Pintura {i}: Capítulo {s["n"]} · {s["t"]}','Plantilla B · líneas oscuras, para calcar' if dark else 'Plantilla A · líneas claras, para pintar encima')
    im=LINES[key][dark]; x0,y0=150,400; pg.paste(im,(x0,y0))
    d.rectangle([x0,y0,x0+3000,y0+1500],outline=(165,165,165),width=2)
    for cx,sx in ((x0,1),(x0+3000,-1)):
        for cy,sy in ((y0,1),(y0+1500,-1)):
            d.line([(cx-sx*130,cy),(cx-sx*30,cy)],fill=(60,60,60),width=3); d.line([(cx,cy-sy*130),(cx,cy-sy*30)],fill=(60,60,60),width=3)
    y=y0+1560
    for t in ['Imprima al 100 % (tamaño real), en carta horizontal. El marco mide 25,4 × 12,7 cm: mídalo en una prueba en papel común antes de usar papel de acuarela.',
              'Pinte cerca de 1 cm más allá del marco, para poder recortar. Las marcas de las esquinas indican el borde final.',
              'Recuadros azules punteados: espacios para texto. Píntelos como formas lisas y claras (por ejemplo, madera clara en un letrero), sin letras.']:
        y=para(d,(150,y),'•  '+t,F(30),3000,fill=MUTE)+6
    return pg
def referencia(key,i):
    s=S[key]; pg=page(); d=ImageDraw.Draw(pg)
    head(d,f'Pintura {i}: Capítulo {s["n"]} · {s["t"]}','Referencia de color')
    pg.paste(Image.open(ART+key+'.jpg').convert('RGB').resize((3000,1500),Image.LANCZOS),(150,400))
    para(d,(150,1960),'Versión hecha por computador, solo como guía de composición y de paleta. Su pincelada, su color y su luz pueden y deben ser distintos: esa es justamente la razón de pintarla a mano.',F(32),3000,fill=MUTE)
    return pg

def portada(toc):
    pg=page(); d=ImageDraw.Draw(pg)
    d.text((M,150),'Modular Worlds',font=F(110,True),fill=SEA)
    d.text((M,290),'Kit de pintura en acuarela · Lote 1 (arte actual, diciembre 2026)',font=F(64),fill=INK)
    y=420
    for t in ['Modular Worlds es un curso y libro web de teoría de números para estudiantes universitarios, creado por UCI Math CEO. Cada capítulo es una isla de un archipiélago imaginario, y cada isla esconde una idea matemática.',
              'Este kit trae cinco pinturas para hacer a mano en acuarela. Cada una viene con una plantilla hecha por computador que fija las partes que llevan la matemática: cantidades, números y qué se alinea con qué. Todo lo demás es libre: la pincelada, el color, la luz y los detalles.']:
        y=para(d,(M,y),t,F(40),PW-2*M)+30
    tw=(PW-2*M-4*50)//5; y+=10
    for k,key in enumerate(ORDER):
        im=Image.open(ART+key+'.jpg').convert('RGB'); im.thumbnail((tw,tw)); x=M+k*(tw+50); pg.paste(im,(x,y))
        para(d,(x,y+im.height+18),f'{k+1}. {S[key]["t"]}'+(' (piloto)' if S[key].get('piloto') else ''),F(30,True),tw)
    y+=im.height+170
    d.text((M,y),'Contenido',font=F(48,True),fill=INK); y+=80
    for t,p in toc:
        d.text((M,y),t,font=F(36),fill=INK); d.text((PW-M,y),str(p),font=F(36),fill=MUTE,anchor='ra')
        x1=M+d.textlength(t,font=F(36))+20; x2=PW-M-d.textlength(str(p),font=F(36))-20
        for xx in range(int(x1),int(x2),24): d.ellipse([xx,y+30,xx+5,y+35],fill=(190,190,190))
        y+=58
    return pg
def como():
    p1=page(); d=ImageDraw.Draw(p1); head(d,'Cómo trabajar','Paso a paso')
    y=230; x=M; W2=PW-2*M
    pasos=[('Lea la ficha de la pintura.','Cada pintura empieza con una ficha: la historia de la imagen, lo que hay que mantener exacto (y por qué), lo que es libre y una lista de revisión.'),
           ('Haga una prueba de impresión.','Imprima la plantilla A en papel común, al 100 % y en carta horizontal. Mida el marco: debe medir 25,4 × 12,7 cm. Si no, revise que la impresora no esté “ajustando a la página”.'),
           ('Pase la plantilla al papel de acuarela.','Elija una opción: imprimir la plantilla A directamente sobre el papel de acuarela (si la impresora lo acepta, o en una papelería), calcar la plantilla B con mesa de luz o contra una ventana soleada, o usar papel de transferencia de grafito.'),
           ('Pinte.','Las líneas son solo una guía: no hace falta repasarlas, y si alguna queda visible bajo la acuarela, puede quedar como dibujo a lápiz. Puede mover una palma, cambiar el cielo o la hora del día, siempre que se mantenga lo marcado como exacto.'),
           ('Deje los textos sin pintar.','Letreros, placas, banderines y monedas van como formas lisas, sin letras (en la plantilla son los recuadros azules punteados). Las palabras se añaden después en digital, para que se lean bien en celulares y se puedan traducir.'),
           ('Revise y escanee.','Use la lista de revisión de la ficha. Luego escanee la pintura (ver la página siguiente) y envíe el archivo.')]
    for k,(t,b) in enumerate(pasos):
        d.ellipse([x,y,x+70,y+70],fill=SEA); d.text((x+35,y+36),str(k+1),font=F(40,True),fill='white',anchor='mm')
        d.text((x+100,y+6),t,font=F(42,True),fill=INK); y=para(d,(x+100,y+66),b,F(35),W2-100)+40
    p2=page(); d=ImageDraw.Draw(p2); head(d,'Cómo trabajar','Materiales, escaneo y entrega')
    colw=(W2-80)//2; cols=[[],[]]
    bloques=[('Papel y tamaño',['Papel de acuarela prensado en frío (grano fino), de unos 300 g/m².','Área de imagen: 25,4 × 12,7 cm, horizontal (proporción 2 : 1).','Si prefiere pintar más grande, mantenga la proporción 2 : 1 y la posición relativa de los elementos.']),
             ('Técnica',['Acuarela, como en las ilustraciones de Mojadito. Puede reforzar algunos contornos con tinta o lápiz de color si lo desea.','Deje respirar el blanco del papel: los bordes blancos entre objetos son parte del estilo.','Evite el blanco opaco (gouache) sobre zonas grandes: al escanear se nota.']),
             ('Escaneo',['Escanee plano a 600 dpi, a color, con las mejoras automáticas desactivadas.','Guarde en TIFF o PNG (no JPG, si es posible).','Deje un margen de papel sin pintar alrededor: sirve como textura real de papel.','Si no tiene escáner: fotografíe la pintura plana, con luz de día suave e indirecta, sin sombras, con la cámara paralela al papel y llenando el encuadre.']),
             ('Entrega',['Nombre de los archivos: MW_cap1_mojadito, MW_cap0_puertas, MW_cap3_forja, MW_cap4_delta, MW_cap5_picos.','Si pintó partes que se mueven en hojas aparte, use el mismo nombre con “_partes” al final.','Puede enviar una foto rápida con el celular apenas termine la primera, antes de escanear, para revisarla juntos.']),
             ('Partes que se mueven (opcional)',['Para los videos del curso, algunas cosas se animarán (un barco, chispas, banderines). Si las pinta en una hoja aparte, sobre fondo blanco, se pueden mover sin repintar el fondo. La ficha de cada pintura sugiere cuáles.']),
             ('Sin personajes por ahora',['Las pinturas de este lote no llevan personas: el grupo de estudiantes del curso aparecerá en un lote posterior.'])]
    ys=[230,230]
    for k,(t,its) in enumerate(bloques):
        c=0 if ys[0]<=ys[1] else 1; cx=M+c*(colw+80); yy=ys[c]
        d.text((cx,yy),t,font=F(42,True),fill=SEA); yy=bullets(d,cx,yy+66,its,colw,F(34))
        ys[c]=yy+40
    return [p1,p2]
def faq():
    pg=page(); d=ImageDraw.Draw(pg); head(d,'Preguntas frecuentes')
    qs=[('¿Puedo cambiar la composición?','Sí, mientras se mantenga lo marcado como exacto en la ficha. Mover una palma, cambiar el cielo, la hora del día o los colores está muy bien.'),
        ('¿Qué pasa si me equivoco en una cantidad (por ejemplo, una puerta abierta de más)?','Dígalo al enviar la pintura: a veces se puede corregir en digital. Por eso conviene revisar la lista antes de escanear.'),
        ('¿Tengo que repasar todas las líneas de la plantilla?','No. Son una guía para ubicar las cosas. Lo importante es que las partes marcadas como exactas queden reconocibles.'),
        ('¿Cómo pinto un letrero sin letras?','Como una tabla o placa lisa, de un color claro y parejo. Las letras se añaden después en digital, encima.'),
        ('¿Puedo pintar más grande?','Sí. Mantenga la proporción 2 : 1 (el doble de ancho que de alto) y escanee a 600 dpi.'),
        ('¿Por qué hay recuadros azules en la plantilla?','Marcan dónde irá texto. El texto azul pequeño dentro de cada recuadro dice qué palabras irán allí, solo para orientarse.'),
        ('¿Qué hago si el papel de acuarela no entra en mi impresora?','Calque la plantilla B con mesa de luz o contra una ventana, o use papel de transferencia de grafito. También puede imprimir en una papelería.'),
        ('¿En qué orden pinto?','Le sugerimos empezar por la pintura 1 (Mojadito), enviarla y revisarla juntos antes de seguir con las demás.')]
    y=230; colw=(PW-2*M-80)//2; ys=[230,230]
    for k,(q,a) in enumerate(qs):
        c=k%2; cx=M+c*(colw+80); yy=ys[c]
        yy=para(d,(cx,yy),q,F(38,True),colw); yy=para(d,(cx,yy+8),a,F(34),colw,fill=MUTE)+50; ys[c]=yy
    return pg

body=[]; toc=[]
c=como(); toc.append(('Cómo trabajar: paso a paso, materiales, escaneo y entrega',2)); body+=c
toc.append(('Preguntas frecuentes',len(body)+2)); body.append(faq())
for i,k in enumerate(ORDER,1):
    toc.append((f'Pintura {i}: {S[k]["t"]}'+(' (piloto)' if S[k].get('piloto') else ''),len(body)+2))
    body+=[ficha(k,i),plantilla(k,i,False),plantilla(k,i,True),referencia(k,i)]
pages=[portada(toc)]+body
N=len(pages)
for n,pg in enumerate(pages,1):
    d=ImageDraw.Draw(pg); d.text((M,PH-100),'Modular Worlds · Kit de pintura en acuarela · Lote 1 (arte actual)',font=F(28),fill=(150,150,150)); d.text((PW-M,PH-100),f'Página {n} de {N}',font=F(28),fill=(150,150,150),anchor='ra')
os.makedirs(os.environ.get('MW_OUT','kit'),exist_ok=True)
out=os.path.join(os.environ.get('MW_OUT','kit'),'Modular Worlds - Kit de pintura en acuarela - Lote 1 (arte actual).pdf')
pages[0].save(out,save_all=True,append_images=pages[1:],resolution=300); print(out,N)
