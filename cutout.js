/* Cuts a person, or just the face and hair, out of a photo. Runs on this device: the photo is not sent anywhere.
   Uses Google MediaPipe (Apache 2.0). It only cuts. It never changes a face or a body. */
(function(){
let seg,person;const base=new URL('.',document.currentScript.src).href;
let going=null,pct=0;
/* the cut-out tool is a big file, so show how far it has got */
async function getModel(){const r=await fetch(base+'models/selfie_multiclass.tflite');if(!r.ok)throw Error('model '+r.status);const all=16371837;if(!r.body||!r.body.getReader){const b=new Uint8Array(await r.arrayBuffer());pct=90;return b}const rd=r.body.getReader(),parts=[];let n=0;for(;;){const{done,value}=await rd.read();if(done)break;parts.push(value);n+=value.length;pct=Math.min(90,Math.round(n/all*90))}const o=new Uint8Array(n);let k=0;for(const q of parts){o.set(q,k);k+=q.length}return o}
function load(){if(going)return going;going=(async()=>{const[buf,v]=await Promise.all([getModel(),import(base+'vendor/vision_bundle.mjs')]),f=await v.FilesetResolver.forVisionTasks(base+'vendor/wasm'),o=b=>({baseOptions:{...b,delegate:'CPU'},runningMode:'IMAGE',outputConfidenceMasks:true,outputCategoryMask:false});
 const a=await v.ImageSegmenter.createFromOptions(f,o({modelAssetBuffer:buf}));person=await v.ImageSegmenter.createFromOptions(f,o({modelAssetPath:base+'models/selfie_segmenter.tflite'}));seg=a;pct=100;return a})();going.catch(()=>{going=null;pct=0});return going}
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,Math.round(w));c.height=Math.max(1,Math.round(h));return c};
function run(c,k=seg){return new Promise(r=>k.segment(c,res=>r(res.confidenceMasks.map(m=>({d:m.getAsFloat32Array().slice(),w:m.width,h:m.height})))))}
function box(m,t){let x0=1e9,y0=1e9,x1=-1,y1=-1,n=0;for(let i=0;i<m.d.length;i++)if(m.d[i]>t){const x=i%m.w,y=i/m.w|0;n++;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}return n<m.w*m.h*.0006?null:{x:x0/m.w,y:y0/m.h,w:(x1-x0+1)/m.w,h:(y1-y0+1)/m.h}}
/* keep only the part joined to the face, so strangers and stray blobs are dropped */
function joined(a,w,h,sx,sy){const o=new Uint8Array(w*h),q=[];let s=Math.min(h-1,sy|0)*w+Math.min(w-1,sx|0);if(a[s]<.5){let b=1e9;for(let i=0;i<a.length;i++)if(a[i]>=.5){const d=(i%w-sx)**2+((i/w|0)-sy)**2;if(d<b){b=d;s=i}}}
 q.push(s);o[s]=1;while(q.length){const i=q.pop(),x=i%w;for(const j of[x?i-1:-1,x<w-1?i+1:-1,i-w,i+w])if(j>=0&&j<a.length&&!o[j]&&a[j]>.45){o[j]=1;q.push(j)}}return a.map((v,i)=>o[i]?v:0)}
function apply(src,a,mw,mh,crop){const m=cv(mw,mh),x=m.getContext('2d'),d=x.createImageData(mw,mh);for(let i=0;i<a.length;i++)d.data[i*4+3]=Math.max(0,Math.min(1,a[i]))*255;x.putImageData(d,0,0);
 const c=cv(crop.w,crop.h),g=c.getContext('2d');g.imageSmoothingQuality='high';g.filter=`blur(${Math.max(1,crop.w/mw*.7)}px)`;g.drawImage(m,0,0,c.width,c.height);g.filter='none';
 const q=g.getImageData(0,0,c.width,c.height);for(let i=3;i<q.data.length;i+=4){const t=Math.max(0,Math.min(1,(q.data[i]/255-.42)/.2));q.data[i]=t*t*(3-2*t)*255}g.putImageData(q,0,0);
 g.globalCompositeOperation='source-in';g.drawImage(src,-crop.x,-crop.y);return c}
function trim(c,maxH){const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let x0=c.width,y0=c.height,x1=0,y1=0;for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++)if(d[(y*c.width+x)*4+3]>60){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}if(x1<=x0)return null;const w=x1-x0+1,h=y1-y0+1,s=Math.min(1,maxH/h),o=cv(w*s,h*s);o.getContext('2d').drawImage(c,x0,y0,w,h,0,0,o.width,o.height);return{src:o.toDataURL('image/png'),w:o.width,h:o.height,ox:x0,oy:y0,ow:w,oh:h}}
async function cut(src){await load();const W=src.width,H=src.height,m=await run(src),fb=box(m[3],.5);if(!fb)return{faceFound:false};
 const fx=fb.x+fb.w/2,fy=fb.y+fb.h/2,fw=fb.w*W,fh=fb.h*H;
 /* second, closer look at the head gives a much finer edge */
 const S=Math.min(Math.max(fw,fh)*2.9,Math.max(W,H)),cx=Math.round(fx*W-S/2),cy=Math.round(fy*H-S*.52),hc=cv(S,S),hx=hc.getContext('2d');hx.fillStyle='#888';hx.fillRect(0,0,S,S);hx.drawImage(src,-cx,-cy);
 const n=await run(hc),w=n[3].w,h=n[3].h,nf=box(n[3],.5)||{x:.35,y:.35,w:.3,h:.35};
 const chin=(nf.y+nf.h)*h,mid=(nf.x+nf.w/2)*w,half=nf.w*w*.5,a=new Float32Array(w*h);
 for(let i=0;i<a.length;i++){const x=i%w,y=i/w|0;let v=n[1].d[i]+n[3].d[i]+(n[5]?n[5].d[i]:0);const dx=Math.abs(x-mid)/half;/* hats: above the brow, keep everything that is not background */if(y<(nf.y+nf.h*.3)*h&&dx<1.55)v=1-n[0].d[i];else if(y<(nf.y+nf.h*.42)*h&&dx<1.3)v+=n[4].d[i];
  const u=(x-mid)/(half*1.9),lim=chin+h*.012-Math.min(1,u*u)*nf.h*h*.42;if(y>lim)v*=Math.max(0,1-(y-lim)/2);a[i]=v}
 const face=trim(apply(hc,joined(a,w,h,mid,(nf.y+nf.h*.5)*h),w,h,{x:0,y:0,w:S,h:S}),900);
 /* same idea for the whole person: find them, then look again closely */
 const ps=(await run(src,person)).pop(),pb=box(ps,.5)||{x:0,y:0,w:1,h:1},Z=Math.min(Math.max(pb.w*W,pb.h*H)*1.12,Math.max(W,H)),bx=Math.round((pb.x+pb.w/2)*W-Z/2),by=Math.round((pb.y+pb.h/2)*H-Z/2),bc=cv(Z,Z),bg=bc.getContext('2d');
 bg.fillStyle='#888';bg.fillRect(0,0,Z,Z);bg.drawImage(src,-bx,-by);
 const k=await run(bc),kp=(await run(bc,person)).pop(),bw=k[0].w,bh=k[0].h,b=new Float32Array(bw*bh),ffx=(fx*W-bx)/Z,ffy=(fy*H-by)/Z,nw=fw/Z*1.9,nh=fh/Z*1.7;
 for(let i=0;i<b.length;i++){const x=i%bw/bw,y=(i/bw|0)/bh,near=Math.abs(x-ffx)<nw&&Math.abs(y-ffy)<nh;b[i]=k[1].d[i]+k[2].d[i]+k[3].d[i]+k[4].d[i]+(near&&k[5]?k[5].d[i]:0);if(!near)b[i]*=Math.min(1,kp.d[Math.min(kp.h-1,y*kp.h|0)*kp.w+Math.min(kp.w-1,x*kp.w|0)]*1.6)}
 const body=trim(apply(bc,joined(b,bw,bh,ffx*bw,ffy*bh),bw,bh,{x:0,y:0,w:Z,h:Z}),1500);
 if(body)body.fx=(fx*W-bx-body.ox)/body.ow;
 return{faceFound:true,fx,fy,faceH:fb.h,face:face&&{src:face.src,w:face.w,h:face.h},body:body&&{src:body.src,w:body.w,h:body.h,fx:body.fx}}}
/* Re-drawing the photo also removes hidden details such as the GPS place it was taken. */
async function read(blobOrUrl,max=1500){const u=typeof blobOrUrl==='string'?blobOrUrl:URL.createObjectURL(blobOrUrl),im=new Image();im.src=u;await im.decode();const s=Math.min(1,max/Math.max(im.naturalWidth,im.naturalHeight)),c=cv(im.naturalWidth*s,im.naturalHeight*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);if(u!==blobOrUrl)URL.revokeObjectURL(u);return c}
const whole=c=>({src:c.toDataURL('image/jpeg',.88),w:c.width,h:c.height,fx:.5,fy:.38,mode:'full'});
async function prepare(blobOrUrl){const c=await read(blobOrUrl),p=whole(c);try{Object.assign(p,await cut(c))}catch(e){p.cutError=String(e&&e.message||e)}return p}
/* quick: hands the photo back at once and cuts it out in the background, one photo at a time */
let line=Promise.resolve();
async function quick(blobOrUrl){const c=await read(blobOrUrl),p=whole(c);p.pending=true;p.cut=()=>{p.pending=true;p.cutError=null;return p.ready=line=line.then(async()=>{await new Promise(r=>setTimeout(r,60));try{Object.assign(p,await cut(c))}catch(e){p.cutError=String(e&&e.message||e)}p.pending=false})};p.cut();return p}
window.VBCut={prepare,quick,load,progress:()=>pct};
})();
