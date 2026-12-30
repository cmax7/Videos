// SIERRA: paisaje de montañas para los fondos. Ruido con aristas + erosion por gotas de lluvia + luz, sombra y bruma por rayos. Se genera una vez y queda como imagen con transparencia.
// gcc -O3 -march=native -fopenmp -ffast-math sierra.c -lm -o /tmp/sierra && /tmp/sierra noche|ocaso salida.ppm+alfa.pgm
#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include <string.h>
#define NX 4096
#define NZ 2048
#define CEL 0.0078125f  /* km por celda: 32 x 16 km */
typedef struct { float x, y, z; } v3;
static float *H, *F;
static inline v3 V(float x, float y, float z){ v3 a={x,y,z}; return a; }
static inline v3 ad(v3 a,v3 b){ return V(a.x+b.x,a.y+b.y,a.z+b.z);} static inline v3 mu(v3 a,float k){ return V(a.x*k,a.y*k,a.z*k);} static inline v3 mm(v3 a,v3 b){ return V(a.x*b.x,a.y*b.y,a.z*b.z);} static inline float dt(v3 a,v3 b){ return a.x*b.x+a.y*b.y+a.z*b.z;} static inline v3 no(v3 a){ return mu(a,1.f/sqrtf(dt(a,a)+1e-12f)); } static inline v3 mx(v3 a,v3 b,float u){ return V(a.x+(b.x-a.x)*u,a.y+(b.y-a.y)*u,a.z+(b.z-a.z)*u);} static inline float cl(float x){ return x<0?0:x>1?1:x; } static inline float ss(float a,float b,float x){ x=cl((x-a)/(b-a)); return x*x*(3-2*x); }
static inline float hs(int x,int y){ unsigned n=(unsigned)x*374761393u+(unsigned)y*668265263u; n=(n^(n>>13))*1274126177u; return ((n^(n>>16))&0xffffff)/16777215.f; }
static float ns(float x,float y){ int i=(int)floorf(x),j=(int)floorf(y); float u=x-i,v=y-j; u=u*u*u*(u*(u*6-15)+10); v=v*v*v*(v*(v*6-15)+10); float a=hs(i,j),b=hs(i+1,j),c=hs(i,j+1),d=hs(i+1,j+1); return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v; }
static float fb(float x,float y,int o){ float s=0,a=.5f; for(int k=0;k<o;k++){ s+=a*ns(x,y); float X=x*1.6f+y*1.2f; y=-x*1.2f+y*1.6f; x=X+13.7f; a*=.5f; } return s; }
static float ri(float x,float y,int o){ float s=0,a=.5f,p=1; for(int k=0;k<o;k++){ float n=1-fabsf(2*ns(x,y)-1); n*=n; s+=a*n*p; p=cl(n*1.6f); float X=x*1.62f+y*1.21f; y=-x*1.21f+y*1.62f; x=X+7.3f; a*=.5f; } return s; }
static float al(float x,float z){ float u=x/CEL,v=z/CEL; u=fmodf(u+NX*8,NX*2); if(u>=NX) u=2*NX-1-u; if(v<0) v=0; if(v>NZ-1.01f) v=NZ-1.01f; if(u<0)u=0; if(u>NX-1.01f) u=NX-1.01f; int i=u,j=v; float a=u-i,b=v-j; float *p=H+j*NX+i; return (p[0]*(1-a)+p[1]*a)*(1-b)+(p[NX]*(1-a)+p[NX+1]*a)*b; }
int main(int c,char**w){ int no_=!strcmp(w[1],"noche"); int cerca=0; H=calloc(NX*NZ,4); float sem=c>3?atof(w[3]):no_?3.1f:21.7f; if(cerca) sem+=40;
  #pragma omp parallel for
  for(int j=0;j<NZ;j++) for(int i=0;i<NX;i++){ float x=i*CEL,z=j*CEL; float wx=x+.9f*(fb(x*.5f+sem,z*.5f,4)-.5f),wz=z+.9f*(fb(x*.5f+9,z*.5f+sem,4)-.5f); float m=ri(wx*.21f+sem,wz*.21f+sem*.7f,9), g=fb(x*.13f+sem*2,z*.13f+4,3);
    float en=cerca? ss(1.2f,3.f,z)*(1-ss(5.5f,9.f,z)) : ss(3.2f,7.5f,z); float h=m*(1.1f+2.6f*ss(.32f,.62f,g))*en*(cerca?.62f:1.f); H[j*NX+i]=1.28f*powf(h,.92f); }
  // erosion: gotas que bajan, arrancan y depositan
  long G=3200000; 
  #pragma omp parallel for schedule(dynamic,5000)
  for(long g=0;g<G;g++){ float x=hs(g,1)*(NX-4)+1,y=hs(g,2)*(NZ-4)+1,dx=0,dy=0,vel=1,ag=1,se=0; for(int s=0;s<64;s++){ int i=x,j=y; float a=x-i,b=y-j; float *p=H+j*NX+i; float gx=(p[1]-p[0])*(1-b)+(p[NX+1]-p[NX])*b, gy=(p[NX]-p[0])*(1-a)+(p[NX+1]-p[1])*a, h=(p[0]*(1-a)+p[1]*a)*(1-b)+(p[NX]*(1-a)+p[NX+1]*a)*b; dx=dx*.06f-gx*.94f; dy=dy*.06f-gy*.94f; float l=sqrtf(dx*dx+dy*dy); if(l<1e-7f) break; dx/=l; dy/=l; x+=dx; y+=dy; if(x<2||y<2||x>NX-4||y>NZ-4) break; int i2=x,j2=y; float a2=x-i2,b2=y-j2; float *q=H+j2*NX+i2; float h2=(q[0]*(1-a2)+q[1]*a2)*(1-b2)+(q[NX]*(1-a2)+q[NX+1]*a2)*b2,d=h2-h; float ca=fmaxf(-d,.00002f)*vel*ag*2.4f; if(se>ca||d>0){ float k=d>0?fminf(d,se):(se-ca)*.3f; se-=k; p[0]+=k*(1-a)*(1-b); p[1]+=k*a*(1-b); p[NX]+=k*(1-a)*b; p[NX+1]+=k*a*b; } else { float k=fminf((ca-se)*.18f,-d); se+=k; for(int u=-2;u<=2;u++) for(int v=-2;v<=2;v++){ float r=sqrtf((float)(u*u+v*v)); if(r<2.5f){ int ii=i+u,jj=j+v; if(ii>=0&&jj>=0&&ii<NX&&jj<NZ) H[jj*NX+ii]-=k*(2.5f-r)/16.9f; } } } vel=sqrtf(fmaxf(0,vel*vel-d*90)); ag*=.985f; } }
  int A=no_||1?4608:0,B=1152; unsigned char *O=malloc(A*B*4);
  v3 sol=no_?no(V(-.80f,.36f,.10f)):no(V(.80f,.33f,-.30f)); // z hacia el fondo positivo; el sol alumbra desde un lado
  v3 LS=no_?V(1.35f,1.42f,1.85f):V(3.0f,1.72f,.92f), CI=no_?V(.12f,.10f,.32f):V(.24f,.30f,.64f), RE=no_?V(.30f,.12f,.30f):V(.34f,.16f,.20f), BR=no_?V(.46f,.20f,.50f):V(.95f,.54f,.52f), BR2=no_?V(.17f,.11f,.38f):V(.52f,.36f,.70f), RO=no_?V(.20f,.18f,.30f):V(.30f,.22f,.24f), RO2=no_?V(.30f,.27f,.42f):V(.44f,.33f,.31f), NI=no_?V(.84f,.86f,1.0f):V(.93f,.90f,.94f); float ojo=cerca?.95f:1.15f, SS=2;
  #pragma omp parallel for schedule(dynamic,2)
  for(int j=0;j<B;j++) for(int i=0;i<A;i++){ v3 su=V(0,0,0); float su_a=0; for(int s=0;s<SS*SS;s++){ float X=((i+(s%2+.5f)/SS)/A-.5f)*2.61f, Y=.50f-(j+(s/2+.5f)/SS)/B*.652f; float x0=16+X*5.5f; v3 d=V(X*.62f,Y,1); float t=1.0f,h=0,pt=t; int da=0; for(int k=0;k<900&&t<15.8f;k++){ float y=ojo+d.y*t; h=al(x0+d.x*t,t); if(y<h){ float lo=pt,hi=t; for(int q=0;q<9;q++){ float m=(lo+hi)/2; if(ojo+d.y*m<al(x0+d.x*m,m)) hi=m; else lo=m; } t=hi; da=1; break; } pt=t; t+=fmaxf(.006f+.0011f*t,(y-h)*.30f); if(y>6.5f&&d.y>0) break; }
      if(!da) continue; float x=x0+d.x*t,z=t,y=al(x,z),e=.008f+.0009f*t; v3 n=no(V(al(x-e,z)-al(x+e,z),2*e,al(x,z-e)-al(x,z+e))); float f1=fb(x*38,z*38,5)-.5f,f2=fb(x*38+50,z*38+9,5)-.5f; n=no(ad(n,V(f1*.34f,0,f2*.34f))); 
      float so=1; for(float q=.02f,k=0;k<70&&q<7;k++){ float yy=y+sol.y*q+.004f,hh=al(x+sol.x*q,z+sol.z*q); so=fminf(so,.5f+.5f*(yy-hh)/(.018f*q+.002f)); if(so<0){ so=0; break; } q+=fmaxf(.012f,(yy-hh)*.55f); } so=so*so*(3-2*so);
      float oc=0; for(int a=0;a<8;a++){ float an=a*.785f+.3f,mxh=0; for(int q=1;q<=4;q++){ float r=.05f*q*q; float g=(al(x+cosf(an)*r,z+sinf(an)*r)-y)/r; if(g>mxh) mxh=g; } oc+=1/(1+mxh*mxh*1.3f); } oc/=8;
      float cu=(al(x-.03f,z)+al(x+.03f,z)+al(x,z-.03f)+al(x,z+.03f))/4-y; float nz=fb(x*9,z*9,4); float nieve=ss(.50f,.66f,n.y+(nz-.5f)*.18f+cu*10)*ss(no_?.35f:.18f,no_?.9f:.62f,y+(nz-.5f)*.6f); 
      v3 b=mx(RO,RO2,cl(.5f+.9f*(fb(x*3+y*22,z*3+y*9,4)-.5f)*2)); b=mu(b,.72f+.6f*fb(x*60,y*60+z*60,3)); b=mx(b,NI,nieve); float di=fmaxf(0,dt(n,sol)); v3 l=ad(mu(LS,di*so),ad(mu(CI,oc*(.55f+.45f*n.y)),mu(RE,oc*.5f*fmaxf(0,.6f-n.y)))); if(nieve>0){ v3 hh=no(V(sol.x-d.x*.7f,sol.y-d.y*.7f,sol.z-.7f)); l=ad(l,mu(LS,so*nieve*.10f*powf(fmaxf(0,dt(n,hh)),18))); } v3 k=mm(b,l);
      float hz=1-expf(-powf(t*(no_?.075f:.052f),1.45f)), nb=expf(-fmaxf(0,y-.05f)*(cerca?3.4f:2.1f)); hz=cl(hz*(.55f+.75f*nb)+nb*(no_?.42f:.26f)*(.55f+.9f*fb(x*1.3f,z*1.3f+y*2,4))); k=mx(k,mx(BR2,BR,cl(.35f+t*.05f)),hz); su=ad(su,k); su_a+=1; }
    unsigned char *o=O+(j*A+i)*4; if(su_a>0) su=mu(su,1/su_a); float *q=&su.x; for(int e=0;e<3;e++){ float v=q[e]; v=v/(1+v*.18f); o[e]=(unsigned char)(255*cl(powf(cl(v),1/2.2f))); } o[3]=(unsigned char)(255*su_a/(SS*SS)); }
  FILE*f=fopen(w[2],"wb"); fprintf(f,"P7\nWIDTH %d\nHEIGHT %d\nDEPTH 4\nMAXVAL 255\nTUPLTYPE RGB_ALPHA\nENDHDR\n",A,B); fwrite(O,1,A*B*4,f); fclose(f); return 0; }
