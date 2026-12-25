# Recorta, normaliza y convierte los sonidos CC0 de OpenGameArt
import subprocess,numpy as np,glob,os
S='/tmp/a/snd/';M='/tmp/a/mus/';O='/home/claude/apocalipsis-zombie/public/s/'; SR=44100
def rd(f,ch=1):
    r=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac',str(ch),'-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout; return np.frombuffer(r,np.float32).copy().reshape(-1,ch)
def wr(n,x,br='64k'):
    x=np.clip(x,-1,1).astype('<f4'); subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac',str(x.shape[1]),'-i','-','-b:a',br,O+n+'.mp3'],input=x.tobytes(),check=True)
def cut(x,t0=None,d=1.0,pk=.9,fade=.08,th=.12,pre=.004):
    e=np.abs(x[:,0]); 
    if t0 is None: i=int(np.argmax(e>th*e.max()))
    else: i=int(t0*SR); w=e[i:i+int(1.5*SR)]; i+=int(np.argmax(w>th*max(w.max(),1e-6)))
    i=max(0,i-int(pre*SR)); y=x[i:i+int(d*SR)].copy(); f=int(min(fade,d*.5)*SR); y[-f:]*=np.linspace(1,0,f)[:,None]**1.5; return y/max(1e-4,np.abs(y).max())*pk
def G(p): return sorted(glob.glob(S+p,recursive=True))
def one(n,f,**k): wr(n,cut(rd(f),**k))
def lp(x,s=700,hi=False):
    from numpy.fft import rfft,irfft,rfftfreq; F=rfft(x[:,0]); f=rfftfreq(len(x),1/SR); F*= 1/(1+(f/s)**4) if not hi else 1/(1+(s/np.maximum(f,1))**4); return irfft(F,len(x))[:,None].astype(np.float32)
def shots(f):
    x=rd(f); e=np.abs(x[:,0]); w=int(.02*SR); m=np.maximum.reduceat(e,np.arange(0,len(e),w)); t=[];last=-99
    for i,v in enumerate(m):
        if v>.5*m.max() and i*w/SR-last>.5: t.append(i*w/SR); last=i*w/SR
    return x,t
L='the-free-firearm-sound-library/Prepared_SFX_Library/Prepared_SFX_Library/'
print({os.path.basename(d.rstrip('/')):len(glob.glob(d+'*')) for d in glob.glob(S+L+'*/')})
def gun(n,pats,d,body=.5,k=3):
    c=0
    for p in pats:
        for f in G(p):
            x,t=shots(f)
            for a in t[:2]:
                y=cut(x,max(0,a-.05),d,.95,.25,.3); y=np.tanh((y+body*lp(y,260)*1.6)*1.5); y/=np.abs(y).max(); wr(f'{n}{c}',y*.95,'96k'); c+=1
                if c>=k: return print(n,c)
    print(n,c)
gun('rifle',[L+'AR-15/*.wav'],.75,.5); gun('pistola',['gunshot-sounds/**/cz.wav','gunshots/22_Magnum.wav',L+'*1911*/*.wav',L+'*Pistol*/*.wav',L+'Carl*/*.wav'],.6,.6); gun('escopeta',['gunshot-sounds/**/shotty.wav',L+'*12*/*.wav',L+'*hotgun*/*.wav',L+'Mossberg*/*.wav',L+'SKS/*.wav'],1.0,1.3); gun('caza',['gunshot-sounds/**/mosin.wav',L+'*Mosin*/*.wav',L+'SKS/*.wav'],1.5,1.0,2)
w=cut(rd(G('metal-interactions/**/metal_swing1.wav')[0]),d=.25,pk=.7); wr('ballesta0',np.tanh(w*1.2+lp(w,900)))
for i,f in enumerate(G('zombies-sound-pack/**/*.wav')[:24]): one(f'z{i}',f,d=1.7,pk=.85)
k=0
for f in G('zombie-noises-and-moans/**/*.ogg')+G('zombie-moans-01*/**/*.wav'): one(f'zm{k}',f,d=2.1,pk=.85); k+=1
x=rd(G('zombie-moans/*.ogg')[0]); 
for a in (0,3,6.2,9.4,12.4): wr(f'zm{k}',cut(x,a,2.6,.85,.3)); k+=1
x=rd(G('hungry-ghoul/*.ogg')[0])
for i,a in enumerate((0,7,14,21,28)): wr(f'trep{i}',cut(x,a,1.6,.85,.3))
for i,f in enumerate(G('zombie-skeleton*/**/zombieDeath*.wav')+G('zombie-pain/*.wav')): one(f'zd{i}',f,d=1.6,pk=.9)
for i,f in enumerate(G('monster-snarls/monster-snarl-attack.ogg')): 
    x=rd(f)
    for j,a in enumerate((0,4,9)): wr(f'alerta{j}',cut(x,a,1.5,.9,.2))
x=rd(G('female-high-pitched-scream-sfx/*.ogg')[0]); wr('grito0',cut(x,0,2.4,.95,.3)); wr('grito1',cut(rd(G('horror-scream1/*')[0]),0,2.6,.95,.4))
x=rd(G('cc0-deep-monster-roar/*')[0]); wr('rugido0',cut(x,0,3.4,.98,.6)); y=x[::1]; n=int(len(y)*1.25); wr('rugido1',cut(np.interp(np.linspace(0,len(y)-1,n),np.arange(len(y)),y[:,0])[:,None].astype(np.float32),0,2.6,.98,.5))
for i,f in enumerate(G('16-monster-growls/**/*.ogg')[:6]): one(f'gig{i}',f,d=1.7,pk=.95)
for i,f in enumerate(G('8-wet-squish*/**/*.flac')[:6]): one(f'carne{i}',f,d=.6,pk=.9)
for i,f in enumerate(G('fleshy-bone*/**/*.wav')[:6]): one(f'hueso{i}',f,d=.7,pk=.9)
for i,f in enumerate(G('37-hits*/**/*.flac')[:6]): one(f'golpe{i}',f,d=.5,pk=.9)
for i,f in enumerate(G('20-sword*/**/sword.*.ogg')[:4]): one(f'filo{i}',f,d=.5,pk=.6)
for i,f in enumerate(G('35-wooden*/**/crack*.flac')[:5]): one(f'madera{i}',f,d=.9,pk=.9)
for i,f in enumerate(G('metal-impact-sounds/*.wav')[:6]): one(f'metal{i}',f,d=.8,pk=.8)
F='fantozzis-footsteps-grasssand-stone/Fantozzi-footsteps/Fantozzi-footsteps/ogg/Fantozzi-'
for i,f in enumerate(G(F+'Sand*.ogg')): one(f'pa{i}',f,d=.4,pk=.7)
for i,f in enumerate(G(F+'Stone*.ogg')): one(f'pp{i}',f,d=.4,pk=.7)
D='different-steps*/**/'
for i,f in enumerate(G(D+'wood*.ogg')): one(f'pm{i}',f,d=.35,pk=.7)
for i,f in enumerate(G(D+'leaves*.ogg')+G(D+'mud*.ogg')): one(f'ph{i}',f,d=.45,pk=.7)
for i,f in enumerate(G('metal-footsteps*/**/*.wav')[:5]): one(f'pc{i}',f,d=.3,pk=.7)
one('recarga_rifle',G('gun-reload-sounds/assault*')[0],d=1.6); one('recarga_pistola',G('gun-reload-sounds/gunreload1*')[0],d=1.4); one('recarga_escopeta',G('gun-reload-sounds/shotguncock*')[0],d=.6); one('clic',G('gun-reload-lock*/*')[0],d=.3,pk=.5); one('cartucho',G('small-metal*/*')[0],d=.3,pk=.6)
one('cristal',G('glass-break/*')[0],d=1.2); x=rd(G('explosions-4/explosion1_0.ogg')[0]); wr('explosion',cut(x,0,2.6,.98,.8)); one('explosion2',G('explosions-4/explosion3.ogg')[0],d=1.6); one('prender',G('catching-fire/*')[0],d=.6)
for i,f in enumerate(G('100-cc0*/**/hammer*.ogg')[:4]): one(f'martillo{i}',f,d=.4,pk=.9)
for i,f in enumerate(G('100-cc0*/**/tools*.ogg')[:4]): one(f'taller{i}',f,d=.7,pk=.8)
one('puerta',G('100-cc0*/**/door_open*.ogg')[0],d=.5); one('latido',G('heartbeat-sounds/heartbeat_slow_0.wav')[0],d=1.6,pk=.9,th=.02); one('sirena',G('storm-siren/*.ogg')[0],d=14,pk=.8,fade=4,th=.02); one('helice',G('helicopter-sounds/*')[0],t0=8,d=8,pk=.7)
def loop(n,f,d,t0=0,pk=.7,br='80k',ch=2,xf=1.0):
    x=rd(f,ch)[int(t0*SR):]; d=min(d,len(x)/SR-xf-.05); a=int(d*SR);k=int(xf*SR); y=x[:a].copy(); r=np.linspace(0,1,k)[:,None]; y[:k]=y[:k]*np.sqrt(r)+x[a:a+k]*np.sqrt(1-r); y/=max(1e-4,np.abs(y).max())/pk; wr(n,y,br); print(n,round(d,1))
loop('viento',G('windy-ambient-noise/*')[0],40,10); loop('lluvia',G('rain-loopable/**/3.ogg')[0],30,2); loop('fuego',G('fireplace-sound-loop/*')[0],14,2,ch=1); loop('generador',G('generator-loop/*')[0],4.2,.2,ch=1,xf=.4); loop('radio',G('radio-noise-1/*')[0],10,3,ch=1,pk=.4); loop('ambterror',G('ambient-horror/*.ogg')[0],20,0,pk=.7)
x=rd(G('rain-long-thunder/*')[0]); wr('trueno',cut(lp(x,1200),0,9,.95,3,.4))
g=lambda p: sorted(glob.glob(M+p))[0]
for n,p,d,t in (('m_menu','dark-city-0/*',110,0),('m_dia','post-*/*morning*',117,0),('m_tarde','post-*/*afternoon*',130,0),('m_noche','tension-0/tension_loop*',74,0),('m_combate','post-*/*night*',117,0),('m_jefe','boss-battle-2*/*loop*',38,0),('m_metro','ancient*/*',130,0),('m_final','inspirational*/*',118,0),('m_calma','dark-ambient-drone-2/*loop*',120,30)): loop(n,g(p),d,t,.75,'96k',2,1.2)
