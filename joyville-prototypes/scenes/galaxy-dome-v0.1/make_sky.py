import numpy as np
from PIL import Image,ImageDraw,ImageFilter
from scipy.ndimage import zoom,gaussian_filter
from pathlib import Path
p=Path(__file__).parent
W,H=4096,2048
rng=np.random.default_rng(71)
x=np.linspace(-np.pi,np.pi,W,endpoint=False,dtype=np.float32)[None,:]; y=np.linspace(np.pi/2,-np.pi/2,H,dtype=np.float32)[:,None]
# An inclined galactic plane, wrapping continuously in longitude.
lat=np.arcsin(np.clip(np.sin(y)*.44+np.cos(y)*np.sin(x)*.898,-1,1))
lon=np.arctan2(np.cos(y)*np.cos(x),np.sin(y)*.898-np.cos(y)*np.sin(x)*.44)
def noise():
 a=np.zeros((H,W),np.float32)
 for sz,amp in [(5,.48),(12,.27),(29,.14),(65,.08),(150,.045),(340,.025)]:
  v=rng.random((sz,sz*2),dtype=np.float32);a+=amp*zoom(v,(H/sz,W/(sz*2)),order=1,mode='wrap')[:H,:W]
 return a
n=noise();n2=noise();band=np.exp(-np.abs(lat+.045*(n-.5))**1.55/.115**1.55);wide=np.exp(-np.abs(lat)**1.5/.29**1.5);core=(.45+.55*np.exp(-((np.angle(np.exp(1j*(lon-1.3))))/.95)**2))
lane=np.exp(-((lat+.045*np.sin(lon*8)+.18*(n2-.5))/.045)**2)*np.clip((n2-.32)*2,0,.9)
bright=band*core*(.45+2.2*n**2)*(1-.85*lane);warm=np.exp(-((np.angle(np.exp(1j*(lon-1.3))))/1.05)**2)*band
for kind in ['galaxy','nebula']:
 if kind=='galaxy':
  channels=[4+wide*12+bright*105+warm*42,7+wide*17+bright*101+warm*18,16+wide*36+bright*126]
 else:
  cloud=np.clip((n-.30)*2.5,0,1)**1.5*np.exp(-abs(lat)/.55);channels=[5+cloud*170+bright*36,8+cloud*42+bright*46,21+cloud*162+bright*90]
 arr=np.stack(channels,axis=-1);arr+=rng.normal(0,1.3,(H,W,1));im=Image.fromarray(np.uint8(np.clip(arr,0,255)));d=ImageDraw.Draw(im)
 for i in range(44000):
  xx=int(rng.integers(W)); yy=int(rng.integers(H)); b=float(rng.random());b0=int(52+b**3*190); c=(min(255,int(b0*1.03)),min(255,int(b0*1.04)),min(255,int(b0*1.12)));d.point((xx,yy),fill=c)
  if b>.994:
   d.ellipse((xx-1,yy-1,xx+1,yy+1),fill=c);d.point((xx,yy),fill=(255,250,239))
 im.save(p/(kind+'.jpg'),quality=92,subsampling=0)
 print(kind,im.size)
