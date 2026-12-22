// One Image: A Cat Working the Night Shift
// Pure Node.js, no dependencies. Writes a 1024x1024 PNG to /output/entry.png
const fs=require('fs'),path=require('path'),zlib=require('zlib');
const W=1024,H=1024,px=new Uint8Array(W*H*3);
function set(x,y,r,g,b){x|=0;y|=0;if(x<0||y<0||x>=W||y>=H)return;const i=(y*W+x)*3;px[i]=r;px[i+1]=g;px[i+2]=b;}
function blend(x,y,r,g,b,a){x|=0;y|=0;if(x<0||y<0||x>=W||y>=H)return;const i=(y*W+x)*3;px[i]=px[i]*(1-a)+r*a;px[i+1]=px[i+1]*(1-a)+g*a;px[i+2]=px[i+2]*(1-a)+b*a;}
function rect(x,y,w,h,c){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)set(i,j,...c);}
function rrect(x,y,w,h,rad,c){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){const dx=Math.max(x+rad-i,i-(x+w-rad-1),0),dy=Math.max(y+rad-j,j-(y+h-rad-1),0);if(dx*dx+dy*dy<=rad*rad)set(i,j,...c);}}
function ellipse(cx,cy,rx,ry,c,rot=0){const cs=Math.cos(rot),sn=Math.sin(rot),R=Math.max(rx,ry)+2;for(let j=cy-R;j<cy+R;j++)for(let i=cx-R;i<cx+R;i++){const dx=i-cx,dy=j-cy,u=dx*cs+dy*sn,v=-dx*sn+dy*cs;if(u*u/(rx*rx)+v*v/(ry*ry)<=1)set(i,j,...c);}}
function circle(cx,cy,r,c){ellipse(cx,cy,r,r,c);}
function line(x1,y1,x2,y2,w,c){const n=Math.max(Math.abs(x2-x1),Math.abs(y2-y1),1);for(let k=0;k<=n;k++)circle(x1+(x2-x1)*k/n,y1+(y2-y1)*k/n,w/2,c);}
function tri(x1,y1,x2,y2,x3,y3,c){const minx=Math.min(x1,x2,x3),maxx=Math.max(x1,x2,x3),miny=Math.min(y1,y2,y3),maxy=Math.max(y1,y2,y3);const d=(y2-y3)*(x1-x3)+(x3-x2)*(y1-y3);for(let y=miny;y<=maxy;y++)for(let x=minx;x<=maxx;x++){const a=((y2-y3)*(x-x3)+(x3-x2)*(y-y3))/d,b=((y3-y1)*(x-x3)+(x1-x3)*(y-y3))/d;if(a>=0&&b>=0&&a+b<=1)set(x,y,...c);}}
let seed=7;function rnd(){seed=(seed*1103515245+12345)&0x7fffffff;return seed/0x7fffffff;}
// night office wall + floor
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const t=y/H;set(x,y,Math.round(24+18*t),Math.round(30+20*t),Math.round(58+26*t));}
rect(0,820,W,204,[34,30,52]);
for(let i=0;i<8;i++)line(0,850+i*24,W,838+i*24,3,[48,42,70]);
// big window, moon, stars, city
rrect(600,60,360,420,22,[16,20,44]);rrect(616,76,328,388,14,[22,30,72]);
for(let i=0;i<130;i++){const x=626+rnd()*308,y=86+rnd()*300;circle(x,y,rnd()<0.15?3:2,[235,240,255]);}
circle(858,160,52,[246,238,200]);circle(836,146,46,[22,30,72]);
for(let i=0;i<7;i++){const bx=626+i*46,bh=90+((i*53)%110);rect(bx,464-bh,40,bh,[12,14,34]);for(let wy=464-bh+12;wy<450;wy+=22)for(let wx=bx+7;wx<bx+34;wx+=13)if(rnd()<0.55)rect(wx,wy,7,10,[255,205,110]);}
line(780,76,780,464,10,[10,12,30]);line(616,270,944,270,10,[10,12,30]);
// wall clock showing 3am
circle(190,180,86,[238,240,246]);circle(190,180,74,[250,250,252]);
for(let i=0;i<12;i++){const a=i*Math.PI/6;line(190+Math.cos(a)*60,180+Math.sin(a)*60,190+Math.cos(a)*68,180+Math.sin(a)*68,5,[60,64,84]);}
line(190,180,190,132,9,[40,44,64]);line(190,180,240,180,9,[40,44,64]);circle(190,180,9,[220,80,80]);
// hanging lamp glow
line(512,0,512,96,6,[20,20,34]);tri(452,150,572,150,512,92,[255,190,90]);
for(let r=300;r>60;r-=16)for(let a=0;a<Math.PI*2;a+=0.005)blend(512+Math.cos(a)*r,430+Math.sin(a)*r*0.9,255,196,110,0.05);
// desk
rrect(110,700,804,44,14,[96,66,48]);rect(150,744,36,150,[70,48,36]);rect(838,744,36,150,[70,48,36]);
// monitors with code lines
function monitor(x,y,w,h){rrect(x,y,w,h,14,[26,28,40]);rrect(x+14,y+14,w-28,h-28,8,[18,44,54]);
 for(let r=0;r<9;r++){let cx=x+30;const cy=y+38+r*24;while(cx<x+w-70){const len=24+rnd()*70;rect(cx,cy,Math.min(len,x+w-40-cx),9,[[120,230,190],[140,200,255],[255,205,120],[240,160,200]][(r+((cx/40)|0))%4]);cx+=len+16;}}
 rect(x+w/2-10,y+h,20,44,[26,28,40]);rect(x+w/2-70,y+h+44,140,14,[26,28,40]);}
monitor(120,430,330,240);monitor(600,430,330,240);
// keyboard + papers + coffee
rrect(360,716,320,52,12,[40,42,58]);
for(let r=0;r<3;r++)for(let c=0;c<12;c++)rrect(378+c*24,726+r*14,18,9,3,[120,130,160]);
rrect(150,716,120,80,6,[244,242,236],0);for(let i=0;i<5;i++)line(166,734+i*13,250,734+i*13,4,[150,156,176]);
rrect(790,690,64,84,10,[232,96,84]);rect(790,690,64,18,[250,248,244]);line(854,712,884,730,10,[232,96,84]);line(884,730,854,752,10,[232,96,84]);
for(let s=0;s<2;s++)for(let t=0;t<46;t++)blend(812+s*22+Math.sin(t/9+s)*8,676-t,255,255,255,0.5);
// office chair back
rrect(392,560,240,300,60,[52,56,84]);rrect(414,584,196,250,48,[66,72,104]);
// cat body (ginger, in shirt + tie), sitting at desk facing viewer, paws on keyboard
ellipse(512,760,150,130,[240,150,70]);
rrect(420,640,184,190,60,[238,240,246]); // shirt
tri(512,650,488,700,536,700,[210,70,80]);tri(488,700,536,700,512,800,[210,70,80]); // tie
// arms to keyboard
line(440,700,430,760,52,[240,150,70]);line(584,700,600,760,52,[240,150,70]);
ellipse(428,768,44,28,[248,170,92]);ellipse(604,768,44,28,[248,170,92]);
for(let i=0;i<3;i++){line(406+i*20,756,406+i*20,780,4,[190,110,50]);line(582+i*20,756,582+i*20,780,4,[190,110,50]);}
// tail curling round chair with stripes
for(let t=0;t<=1;t+=0.02){const a=Math.PI*0.9+t*Math.PI*1.15;circle(512+Math.cos(a)*215,800+Math.sin(a)*70,26,[240,150,70]);}
for(let t=0.15;t<1;t+=0.18){const a=Math.PI*0.9+t*Math.PI*1.15;circle(512+Math.cos(a)*215,800+Math.sin(a)*70,27,[214,116,44]);circle(512+Math.cos(a)*215,800+Math.sin(a)*70,18,[240,150,70]);}
// head
tri(408,430,452,300,500,410,[240,150,70]);tri(616,430,572,300,524,410,[240,150,70]);
tri(430,408,456,338,486,400,[250,190,180]);tri(594,408,568,338,538,400,[250,190,180]);
ellipse(512,500,150,128,[248,168,92]);
// forehead stripes
for(let i=-1;i<=1;i++)line(512+i*44,392,512+i*38,436,10,[214,116,44]);
ellipse(512,566,86,54,[255,232,205]); // muzzle
// sleepy half-closed eyes
ellipse(452,492,30,26,[255,255,255]);ellipse(572,492,30,26,[255,255,255]);
circle(452,498,15,[44,90,60]);circle(572,498,15,[44,90,60]);circle(452,498,7,[20,20,26]);circle(572,498,7,[20,20,26]);
rect(416,462,72,22,[248,168,92]);rect(536,462,72,22,[248,168,92]); // heavy lids
line(420,486,484,486,7,[160,92,44]);line(540,486,604,486,7,[160,92,44]);
// eye bags
for(let a=0.2;a<Math.PI-0.2;a+=0.05){circle(452+Math.cos(a)*34,506+Math.sin(a)*20,4,[206,130,78]);circle(572+Math.cos(a)*34,506+Math.sin(a)*20,4,[206,130,78]);}
// nose + mouth + whiskers
tri(496,540,528,540,512,560,[232,110,120]);
for(let a=0.15;a<Math.PI-0.15;a+=0.04)circle(488+Math.cos(a)*24,556+Math.sin(a)*18,4,[150,84,44]);
for(let a=0.15;a<Math.PI-0.15;a+=0.04)circle(536+Math.cos(a)*24,556+Math.sin(a)*18,4,[150,84,44]);
for(let i=0;i<3;i++){line(440,548+i*14,330,532+i*26,4,[250,240,228]);line(584,548+i*14,694,532+i*26,4,[250,240,228]);}
// headset with mic
for(let a=Math.PI*1.02;a<Math.PI*1.98;a+=0.02)circle(512+Math.cos(a)*158,492+Math.sin(a)*140,13,[36,38,54]);
rrect(338,470,44,84,18,[36,38,54]);circle(360,512,14,[120,230,190]);
line(360,548,452,596,9,[36,38,54]);circle(458,598,13,[36,38,54]);
// Zzz
function zed(x,y,s,c){line(x,y,x+s,y,9,c);line(x+s,y,x,y+s,9,c);line(x,y+s,x+s,y+s,9,c);}
zed(690,300,44,[170,200,255]);zed(756,238,60,[150,185,255]);zed(842,158,0,[0,0,0]);
// sticky notes on monitor edge
rrect(132,452,52,52,4,[255,226,120]);rrect(840,452,52,52,4,[255,190,210]);
// PNG encode
const crcTable=[];for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;crcTable[n]=c>>>0;}
function crc(buf){let c=0xffffffff;for(const b of buf)c=crcTable[(c^b)&255]^(c>>>8);return (c^0xffffffff)>>>0;}
function chunk(type,data){const len=Buffer.alloc(4);len.writeUInt32BE(data.length);const td=Buffer.concat([Buffer.from(type),data]);const cr=Buffer.alloc(4);cr.writeUInt32BE(crc(td));return Buffer.concat([len,td,cr]);}
const raw=Buffer.alloc(H*(1+W*3));for(let y=0;y<H;y++){raw[y*(1+W*3)]=0;Buffer.from(px.buffer,y*W*3,W*3).copy(raw,y*(1+W*3)+1);}
const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(W,0);ihdr.writeUInt32BE(H,4);ihdr[8]=8;ihdr[9]=2;
const png=Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ihdr),chunk('IDAT',zlib.deflateSync(raw,{level:9})),chunk('IEND',Buffer.alloc(0))]);
let dir=process.env.OUTPUT_DIR||'/output';
try{fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'entry.png'),png);}
catch(e){dir=path.join(process.cwd(),'output');fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'entry.png'),png);}
if(png.length>1024*1024)throw new Error('PNG over 1 MiB');
console.log('wrote',path.join(dir,'entry.png'),png.length,'bytes',W+'x'+H);
