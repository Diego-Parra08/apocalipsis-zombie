// Visibilidad del cielo precalculada en un volumen (luz ambiental, interiores, lluvia y ecos)
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define NX 800
#define NY 96
#define NZ 800
#define Y0 -14
static unsigned char *oc; static inline int O(int x,int y,int z){ return x>=0&&z>=0&&y>=0&&x<NX&&z<NZ&&y<NY? oc[(size_t)(z*NX+x)*NY+y]:0; }
int main(int ac,char**av){ const char*Dir=ac>1?av[1]:"public/w/"; char P0[200]; oc=calloc((size_t)NX*NZ*NY,1); FILE*f=fopen(strcat(strcpy(P0,Dir),"ter.bin"),"rb"); short*h=malloc(801*801*2); fread(h,2,801*801,f); unsigned char*ho=malloc(80000); fread(ho,1,80000,f); fclose(f);
 for(int z=0;z<NZ;z++)for(int x=0;x<NX;x++){ int k=z*800+x; if((ho[k>>3]>>(k&7))&1) continue; float g=(h[z*801+x]+h[z*801+x+1]+h[(z+1)*801+x]+h[(z+1)*801+x+1])/800.f; for(int y=0;y<NY;y++){ float c=Y0+y+.5f; if(c<g&&c>g-3.2f) oc[(size_t)(z*NX+x)*NY+y]=1; } }
 f=fopen(strcat(strcpy(P0,Dir),"col.bin"),"rb"); fseek(f,0,2); int n=ftell(f)/44; rewind(f); float*b=malloc(n*44); fread(b,44,n,f); fclose(f);
 for(int i=0;i<n;i++){ float*o=b+i*11,x=o[6],y=o[7],z=o[8],w=o[9]; float m[9]={1-2*(y*y+z*z),2*(x*y+z*w),2*(x*z-y*w),2*(x*y-z*w),1-2*(x*x+z*z),2*(y*z+x*w),2*(x*z+y*w),2*(y*z-x*w),1-2*(x*x+y*y)}; float e[3],hh[3]; int big=0; for(int a=0;a<3;a++){ hh[a]=o[3+a]; if(hh[a]>.7f) big++; } if(big<2) continue; for(int a=0;a<3;a++) hh[a]=fmaxf(hh[a],.5f); for(int a=0;a<3;a++) e[a]=fabsf(m[a])*hh[0]+fabsf(m[3+a])*hh[1]+fabsf(m[6+a])*hh[2];
  int x0=floorf(o[0]-e[0]+400),x1=ceilf(o[0]+e[0]+400),y0=floorf(o[1]-e[1]-Y0),y1=ceilf(o[1]+e[1]-Y0),z0=floorf(o[2]-e[2]+400),z1=ceilf(o[2]+e[2]+400);
  for(int c=z0;c<=z1;c++)for(int a=x0;a<=x1;a++)for(int d=y0;d<=y1;d++){ if(a<0||c<0||d<0||a>=NX||c>=NZ||d>=NY) continue; float dx=a+.5f-400-o[0],dy=d+.5f+Y0-o[1],dz=c+.5f-400-o[2]; if(fabsf(dx*m[0]+dy*m[1]+dz*m[2])<=hh[0]&&fabsf(dx*m[3]+dy*m[4]+dz*m[5])<=hh[1]&&fabsf(dx*m[6]+dy*m[7]+dz*m[8])<=hh[2]) oc[(size_t)(c*NX+a)*NY+d]=1; } }
 int W=320,H=36,D=320; float P=2.5f; float*R=malloc(sizeof(float)*W*H*D*2); char*bad=calloc(W*H*D,1); int nd=44; float dir[44][3],wg[44],tw=0; for(int i=0;i<nd;i++){ float u=(i+.5f)/nd, y=1-u*.96f, r=sqrtf(1-y*y), a=i*2.399963f; dir[i][0]=r*cosf(a);dir[i][1]=y;dir[i][2]=r*sinf(a); wg[i]=.35f+y; tw+=wg[i]; }
 for(int z=0;z<D;z++)for(int y=0;y<H;y++)for(int x=0;x<W;x++){ size_t k=((size_t)z*H+y)*W+x; float px=(x+.5f)*P,py=(y+.5f)*P,pz=(z+.5f)*P; if(O(px,py,pz)){ float s=0; int q=0; for(int t=0;t<6;t++){ float ox=px+(t==0)-(t==1),oy=py+(t==2)-(t==3),oz=pz+(t==4)-(t==5); if(!O(ox,oy,oz)){ px=ox;py=oy;pz=oz;q=1;break; } } if(!q){ bad[k]=1; continue; } }
  float s=0; for(int i=0;i<nd;i++){ int hit=0; float t=1.1f; for(int st=0;st<70;st++,t+=1.f+st*.012f){ float a=px+dir[i][0]*t,b2=py+dir[i][1]*t,c=pz+dir[i][2]*t; if(b2>=NY||a<0||c<0||a>=NX||c>=NZ) break; if(O((int)a,(int)b2,(int)c)){hit=1;break;} } if(!hit) s+=wg[i]; }
  float up=0; for(int i=0;i<5;i++){ float a=px+(i==1)-(i==2),c=pz+(i==3)-(i==4); int hit=0; for(int yy=(int)py+1;yy<NY;yy++) if(O((int)a,yy,(int)c)){hit=1;break;} if(!hit) up+=.2f; } R[k*2]=s/tw; R[k*2+1]=up; }
 for(int it=0;it<3;it++){ char*nb=malloc(W*H*D); memcpy(nb,bad,W*H*D); for(int z=0;z<D;z++)for(int y=0;y<H;y++)for(int x=0;x<W;x++){ size_t k=((size_t)z*H+y)*W+x; if(!bad[k]) continue; float s=0,u=0; int c=0; for(int t=0;t<6;t++){ int a=x+(t==0)-(t==1),b2=y+(t==2)-(t==3),e=z+(t==4)-(t==5); if(a<0||b2<0||e<0||a>=W||b2>=H||e>=D) continue; size_t q=((size_t)e*H+b2)*W+a; if(!bad[q]){ s+=R[q*2];u+=R[q*2+1];c++; } } if(c){ R[k*2]=s/c;R[k*2+1]=u/c;nb[k]=0; } } memcpy(bad,nb,W*H*D); free(nb); }
 unsigned char*o=malloc(W*H*D*2); for(size_t i=0;i<(size_t)W*H*D;i++){ o[i*2]=bad[i]?0:(unsigned char)(fminf(1,R[i*2])*255); o[i*2+1]=bad[i]?0:(unsigned char)(fminf(1,R[i*2+1])*255); } f=fopen(strcat(strcpy(P0,Dir),"cielo.bin"),"wb"); fwrite(o,2,W*H*D,f); fclose(f); return 0; }
