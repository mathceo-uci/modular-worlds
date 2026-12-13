# Chapter card banners for the home page: 3:1 crops of the chapter openers (art/chN.jpg -> art/cards/chN.jpg, 900x300).
# Run from the repository root: python3 artsrc/card_banners.py
import sys
from PIL import Image
FY={0:.35,1:.6,2:1,3:.5,4:.9,5:.85,6:1,7:.38,8:.34,9:1,10:.05}
def crop(i):
    im=Image.open(f'art/ch{i}.jpg').convert('RGB');W,H=im.size
    mx,my=int(W*.025),int(H*(.022 if i==2 else .035));w=W-2*mx;h=w//3
    y=my+int((H-2*my-h)*FY[i])
    return im.crop((mx,y,mx+w,y+h)).resize((900,300),Image.LANCZOS)
if __name__=='__main__':
    import os; os.makedirs('art/cards',exist_ok=True)
    for i in range(11): crop(i).save(f'art/cards/ch{i}.jpg',quality=82,optimize=True,progressive=True)
