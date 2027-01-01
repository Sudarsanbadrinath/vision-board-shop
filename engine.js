/* Turns one order into board pictures (SVG). Used by the phone page AND the board maker, so previews match. */
(function(){
const {art,names,branch,flower,leaf,people}=window.VB_ART;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])).replace(/[\u0000-\u0008\u000b-\u001f]/g,'');
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const STYLES={
 magazine:{name:'Magazine',blurb:'Clean, glossy, like a cover shoot',display:"Bodoni Moda",dStyle:'normal',label:"Bodoni Moda",shapes:['clean'],
  sets:[{bg:'#f1e9dc',bg2:'#e2d3bd',paper:'#fffaf1',ink:'#2a1a16',a:'#8a2327',b:'#c98b5a',c:'#a9a47e',d:'#4c4a33',l:'#f0d9c0',sun:'#e0a458',sky:'#d9dccb'},
        {bg:'#ead9cc',bg2:'#d9bfae',paper:'#fffaf3',ink:'#2b1715',a:'#a23b2e',b:'#8f9a7c',c:'#c9a27e',d:'#3d4a3e',l:'#f6e3d3',sun:'#e9b872',sky:'#d3d9cf'},
        {bg:'#f5efe6',bg2:'#d8cdb9',paper:'#ffffff',ink:'#1f1a17',a:'#6d1f2b',b:'#b78a4e',c:'#8a957f',d:'#39443d',l:'#ecdcc8',sun:'#d99a4e',sky:'#dfe0d2'}]},
 collage:{name:'Paper collage',blurb:'Torn edges, tape, scissors',display:"Instrument Serif",dStyle:'italic',label:"Instrument Serif",shapes:['torn','cut','torn','cut'],tape:true,hand:true,
  sets:[{bg:'#e9d6b8',bg2:'#d98e5f',paper:'#fff8ea',ink:'#33201a',a:'#c4482d',b:'#7d9471',c:'#db9a4f',d:'#33503f',l:'#f6e2bf',sun:'#f0b64a',sky:'#c8d6c8'},
        {bg:'#dfc4a6',bg2:'#7d9471',paper:'#fff9ee',ink:'#2f1e18',a:'#b23a30',b:'#d98a4a',c:'#8ba08a',d:'#3b4b3a',l:'#f4dcc0',sun:'#eeb04f',sky:'#d5dcc9'},
        {bg:'#f0dcc8',bg2:'#c4482d',paper:'#fffaf0',ink:'#38211a',a:'#d1603d',b:'#6f8d86',c:'#e0a458',d:'#2f4a4a',l:'#f9e7cf',sun:'#f3bd5c',sky:'#cbdad6'}]},
 golden:{name:'Golden hour',blurb:'Dark, warm, quietly rich',display:"Newsreader",dStyle:'italic',label:"Newsreader",shapes:['print'],dark:true,
  sets:[{bg:'#1d1714',bg2:'#3a2a20',paper:'#f5ead6',ink:'#241a15',a:'#b5632c',b:'#6f6a45',c:'#a98250',d:'#2c3a33',l:'#ecd7b2',sun:'#e2a44a',sky:'#8fa08f',on:'#f2dfbd'},
        {bg:'#1b2422',bg2:'#33433d',paper:'#f4ead8',ink:'#1e1b17',a:'#a8502f',b:'#56705f',c:'#b98f56',d:'#23332f',l:'#e8d5b4',sun:'#dda24e',sky:'#9db0a2',on:'#efe0c2'},
        {bg:'#2a1719',bg2:'#4b262a',paper:'#f7eada',ink:'#2a1719',a:'#9c3f38',b:'#7a7350',c:'#bb8a58',d:'#3a2b2e',l:'#efd6ba',sun:'#e3a85a',sky:'#a9ab95',on:'#f4dcc0'}]},
 bloom:{name:'Soft bloom',blurb:'Arches, petals, gentle colour',display:"Instrument Serif",dStyle:'italic',label:"Instrument Serif",shapes:['arch','round','cut','round'],flowers:true,
  sets:[{bg:'#f6e1da',bg2:'#e9b9ad',paper:'#fffaf6',ink:'#4a2530',a:'#b8475a',b:'#9aaa85',c:'#e39a86',d:'#54694f',l:'#fbe9dd',sun:'#f2c078',sky:'#dbe2d2'},
        {bg:'#e7e6d5',bg2:'#b9c4a3',paper:'#fffdf7',ink:'#3b3030',a:'#c25b56',b:'#8fa37c',c:'#edb49c',d:'#4f6650',l:'#f9ebdc',sun:'#f0c27a',sky:'#d2dfd8'},
        {bg:'#fbeee2',bg2:'#f0c9a8',paper:'#ffffff',ink:'#48282c',a:'#a83f5b',b:'#a3ad83',c:'#e8a58a',d:'#5b6a4d',l:'#fdf0e4',sun:'#f4c684',sky:'#dfe5d6'}]},
 desi:{name:'Festive',blurb:'Marigolds, palace arches, rani pink',display:"Cormorant Garamond",dStyle:'italic',label:"Cormorant Garamond",shapes:['palace'],deco:'garland',
  sets:[{bg:'#fbe3c0',bg2:'#b3204f',paper:'#fff8e8',ink:'#4a1230',a:'#b3204f',b:'#2f7a6b',c:'#e58a2e',d:'#3a2a63',l:'#fdeccb',sun:'#f4a31e',sky:'#bfdccd'},
        {bg:'#f7cfc4',bg2:'#3a2a63',paper:'#fff6ea',ink:'#33184a',a:'#3a2a63',b:'#c03a5e',c:'#e9a13b',d:'#1f5a55',l:'#fce3cf',sun:'#f2a326',sky:'#cfd6ea'},
        {bg:'#d6e5d3',bg2:'#0f5c55',paper:'#fffaec',ink:'#123f3c',a:'#0f5c55',b:'#c8355d',c:'#eda23c',d:'#54204a',l:'#f8ecce',sun:'#f5ab2c',sky:'#f3c9c0'}]},
 retro:{name:'Seventies',blurb:'Sunburst, stripes, big letters',display:"Anton",dStyle:'normal',label:"Anton",shapes:['round'],deco:'burst',
  sets:[{bg:'#f2d9a6',bg2:'#d9622b',paper:'#fff4d9',ink:'#43210f',a:'#d9622b',b:'#2f7f79',c:'#e8a32f',d:'#6b3317',l:'#f8e6bd',sun:'#f0b73a',sky:'#a9cdbd'},
        {bg:'#2f6f6d',bg2:'#f0b73a',paper:'#fdf0d0',ink:'#2c2116',a:'#c9502a',b:'#3c8a80',c:'#e59a35',d:'#4b2a18',l:'#f5dfae',sun:'#f3ba3f',sky:'#bcd8c8',on:'#fdf0d0',hi:'#f8c95a'},
        {bg:'#efb9a0',bg2:'#8a3b22',paper:'#fff3dd',ink:'#4a1c10',a:'#b33f22',b:'#6d7f3c',c:'#e9943a',d:'#57301c',l:'#fbe2bd',sun:'#f2b544',sky:'#c6d3ae'}]},
 coast:{name:'By the sea',blurb:'Salt white, blue, sun-faded',display:"Newsreader",dStyle:'italic',label:"Newsreader",shapes:['print'],deco:'waves',
  sets:[{bg:'#dcebee',bg2:'#5d9fb0',paper:'#ffffff',ink:'#17384a',a:'#1f5f7a',b:'#6fb0b5',c:'#e7c9a0',d:'#1c4257',l:'#f6ecdc',sun:'#f2bd6b',sky:'#bfe0e6'},
        {bg:'#f3e7d5',bg2:'#8cc0c2',paper:'#ffffff',ink:'#22424a',a:'#d0694a',b:'#5f9ea5',c:'#dcbf94',d:'#2b5862',l:'#fbf3e6',sun:'#f0b766',sky:'#cbe5e4'},
        {bg:'#c9dde6',bg2:'#27506b',paper:'#fbfdfd',ink:'#14303f',a:'#27506b',b:'#86b3bf',c:'#e9cfb0',d:'#1a3b50',l:'#eef4f2',sun:'#efc27c',sky:'#dcecef'}]},
 news:{name:'Front page',blurb:'Newsprint, black and white, one red',display:"Bodoni Moda",dStyle:'normal',label:"Bodoni Moda",shapes:['clean','cut'],deco:'print',mono:true,
  sets:[{bg:'#ece8df',bg2:'#d5cfc2',paper:'#fbf9f4',ink:'#191716',a:'#c3271e',b:'#8f8a80',c:'#b9b3a6',d:'#2b2826',l:'#f3efe6',sun:'#dcd6c9',sky:'#cfcabf'},
        {bg:'#1c1a19',bg2:'#33302d',paper:'#f6f2e9',ink:'#1c1a19',a:'#d0342a',b:'#8d877c',c:'#aea798',d:'#35312e',l:'#e9e3d6',sun:'#d8d1c2',sky:'#c4bdae',on:'#f6f2e9',hi:'#ee5a4f'},
        {bg:'#e4dccb',bg2:'#c9bfa9',paper:'#fffdf7',ink:'#221d18',a:'#a8231b',b:'#9a917f',c:'#c3b9a3',d:'#332d27',l:'#f2ecdf',sun:'#ddd3bf',sky:'#cec5b2'}]}
};
const EDGES={torn:{name:'Torn paper',shapes:['torn'],tape:true},cut:{name:'Scissor cut',shapes:['cut'],tape:true},clean:{name:'Straight',shapes:['clean']},round:{name:'Rounded',shapes:['round']},arch:{name:'Arches',shapes:['arch','round']},polaroid:{name:'Polaroids',shapes:['polaroid'],tape:true}};
const LETTERS={elegant:{name:'Elegant',display:'Bodoni Moda',dStyle:'normal',label:'Bodoni Moda'},flowing:{name:'Flowing',display:'Instrument Serif',dStyle:'italic',label:'Instrument Serif'},hand:{name:'Handwritten',display:'Caveat',dStyle:'normal',label:'Caveat',hand:true},bold:{name:'Bold',display:'Anton',dStyle:'normal',label:'Anton',hand:false}};
const LAYOUTS={star:{name:'One big photo',blurb:'You lead, goals sit around you'},mix:{name:'Mixed pieces',blurb:'Tilted, overlapping, all sizes'},page:{name:'Magazine page',blurb:'Straight edges, room to breathe'}};
/* x y w h turn, in % of the board. Order: hero, title, goal 1..6 */
const T_={
phone:{star:[
 [[4,20,60,37,-1.5],[4,59,92,9],[67,22,30,15,2],[66,41,31,16.5,-1.5],[4,70.5,37,21,-1.5],[44,70.5,52,11,1.2],[44,85,25,9,-1.5],[71.5,85,25,9,1.5]],
 [[8,19.5,84,34.5,-1],[8,56,84,8.5],[4,66.5,29,15,-2],[35.5,66.5,29,10,1],[67,66.5,29,15,2],[4,85,29,9,1.5],[35.5,80,29,14,-1],[67,85,29,9,-1.5]],
 [[4,52,62,42,1],[51,40.5,45,9],[4,20,44,13,-1.5],[51,19.5,45,17,1.2],[4,37,44,11.5,1],[69,53,27,11.5,-1.5],[69,68,27,10.5,1.5],[69,82,27,12,-1]]],
 mix:[
 [[38,23.5,58,30,2.5],[5,56.5,90,8],[3,19.5,46,15,-3],[3,38.5,33,15,2],[52,66.5,45,12,-2.5],[3,66.5,47,11.5,-2],[3,82,34,12,2.5],[40,82.5,56,11.5,1.5]],
 [[3,25.5,53,32,-2.5],[5,60,90,8],[53,19.5,44,13,2.5],[58,37,39,20,-2],[3,70,31,23.5,2],[36,70,61,10.5,-1.5],[36.5,84.5,28.5,9.5,2],[67,84.5,30,9.5,-2.5]],
 [[40,34,57,30,2.5],[41,66.5,56,8],[3,19.5,37,16,-3],[41,19,56,11.5,2],[3,40,35,12,3],[3,56,35,13,-2.5],[3,73.5,37,20,2],[43,77.5,54,16,-1.5]]],
 page:[
 [[6,19.5,56,33,0],[6,57,88,8.5],[65,19.5,29,13.5,0],[65,37.5,29,15,0],[6,67.5,28,23,0],[37,67.5,57,10,0],[37,82,27,8.5,0],[67,82,27,8.5,0]],
 [[30,31,64,32.5,0],[6,20,88,9],[6,31,21,13.5,0],[6,49,21,14.5,0],[6,68.5,42,9.5,0],[51,68.5,43,22,0],[6,82.5,20,8,0],[28,82.5,20,8,0]],
 [[51,33.5,43,34.5,0],[6,55.5,42,13],[6,19.5,42,15.5,0],[51,19.5,43,9.5,0],[6,39.5,42,11,0],[6,72.5,27,18.5,0],[36,72.5,58,6.5,0],[36,83.5,58,7.5,0]]]},
laptop:{star:[
 [[36,6,28,70,1],[35.5,79,29,15],[3,6,17,40,-1.5],[21.5,7,12.5,37,1.5],[3,54,31,37,1],[66,6,31,34,1.2],[66,49,13.5,42,-1.5],[81,49,16,41,1.5]],
 [[3,6,36,87,-1],[41.5,5,55,17],[41.5,25,18,31,1],[61.5,26,13.5,27,-1.5],[77,25,20,36,1.5],[41.5,66,18,25,-1],[61.5,62,13.5,30,1.5],[77,71,20,21,-1]],
 [[58,6,39,62,1],[58,73,39,19],[3,6,24,34,-1],[29,7,12,32,1.5],[43,6,13,38,-1],[3,50,13,42,1.5],[18,49,23,42,-1],[43,54,13,37,1.5]]],
 mix:[
 [[28,13,27,66,-1.5],[21,83,33,12],[2.5,5,27,37,-2.5],[4,52,16,39,2],[56.5,5,18,33,2],[76,6,21.5,42,-2],[56,48,18,44,-1.5],[75.5,58,22,34,2]],
 [[36,5,28,62,1.5],[33,73,34,19],[2.5,6,15,40,-2],[19,7,16,38,2],[2.5,56,30,36,1.5],[66,6,14,42,2],[81.5,5,16,43,-2],[66.5,58,31,34,-1.5]],
 [[2.5,26,30,67,-1.5],[2.5,5,30,17],[34.5,5,22,42,2],[58,6,14,40,-2],[74,5,23.5,48,1.5],[34.5,58,14.5,34,-2],[50.5,57,21.5,35,1.5],[74.5,64,23,28,-1.5]]],
 page:[
 [[36,7,28,65,0],[36,77,28,14],[4,7,14,37,0],[20,7,14,37,0],[4,54,30,33,0],[66,7,30,30,0],[66,47,14,40,0],[82,47,14,40,0]],
 [[32.5,7,27,80,0],[4,7,26,25],[4,38,12,49,0],[18,38,12,49,0],[62,7,16,34,0],[80,7,16,34,0],[62,51,20,36,0],[84,51,12,36,0]],
 [[62,7,34,80,0],[27,6,33,20],[4,7,21,34,0],[4,51,9.5,36,0],[27,32,16,55,0],[45,32,15,19,0],[45,61,15,26,0],[15.5,51,9.5,36,0]]]}
};
let ctx;const measure=(t,font)=>{ctx=ctx||document.createElement('canvas').getContext('2d');ctx.font=font;return ctx.measureText(t).width};
function fit(text,fam,sty,maxW,maxH,maxLines,max,min,lh=1.05){
 const words=String(text||'').trim().split(/\s+/).filter(Boolean);if(!words.length)return{lines:[],size:0,w:0};
 for(let s=max;s>=min;s*=.95){const f=`${sty} 400 ${s}px "${fam}"`;let lines=[],cur='';
  for(const w of words){const t=cur?cur+' '+w:w;if(measure(t,f)>maxW&&cur){lines.push(cur);cur=w}else cur=t}lines.push(cur);
  const w=Math.max(...lines.map(l=>measure(l,f)));
  if(w<=maxW&&lines.length<=maxLines&&lines.length*s*lh<=maxH){
   if(lines.length===2){let best=lines,bw=w;for(let i=1;i<words.length;i++){const a=words.slice(0,i).join(' '),b=words.slice(i).join(' '),m=Math.max(measure(a,f),measure(b,f));if(m<bw){bw=m;best=[a,b]}}return{lines:best,size:s,w:bw}}
   return{lines,size:s,w}}}
 const s=min,f=`${sty} 400 ${s}px "${fam}"`;let l=words.join(' ');while(l.length>3&&measure(l+'…',f)>maxW)l=l.slice(0,-1);return{lines:[l.trim()+'…'],size:s,w:measure(l+'…',f)};
}
function render(order,variant,opt={}){
 const W=Math.round(order.size.w),H=Math.round(order.size.h),phone=H>W,kind=phone?'phone':'laptop';
 const ed=EDGES[order.edges],le=LETTERS[order.letters],st={...(STYLES[order.style]||STYLES.collage),...(ed?{tape:false,...ed}:{}),...(le||{})},p=st.sets[order.colour>=0&&order.colour<3?order.colour:variant%3];st.hf=st.hand?'Caveat':st.label;st.hs=['Caveat','Anton'].includes(st.hf)?'normal':'italic';st.dark=st.dark||!!p.on;const cas=x=>st.display==='Anton'?String(x||'').toUpperCase():x,dk=st.dark,accent=p.hi||(dk?p.sun:p.a);let _k=0;const L=(T_[kind][order.layout]||T_[kind].mix)[variant%3],neat=order.layout==='page';
 const U=phone?Math.min(W/1170,H/2250):Math.min(W/2560,H/1560)*1.02,R=rng(variant*977+order.style.length*131+7),id='v'+(render.n=(render.n||0)+1)+'_';
 const J=a=>(R()-.5)*2*a;let defs='',out='',labels='',stick='';
/*box*/const box=(b)=>({x:b[0]/100*W,y:b[1]/100*H,w:b[2]/100*W,h:b[3]/100*H,r:b[4]||0});
 const hb=box(L[0]);
 const torn=(w,h,amp,step)=>{let d=[];const side=(x0,y0,x1,y1)=>{const len=Math.hypot(x1-x0,y1-y0),n=Math.max(3,Math.round(len/step));for(let i=0;i<n;i++){const t=i/n;d.push([x0+(x1-x0)*t+J(amp),y0+(y1-y0)*t+J(amp)])}};side(0,0,w,0);side(w,0,w,h);side(w,h,0,h);side(0,h,0,0);return d};
 const poly=a=>'M'+a.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L')+'Z';
 function shape(t,w,h){const b=11*U;
  if(t==='torn'){const a=torn(w,h,3.2*U,11*U);return{outer:poly(a),inner:poly(torn(w-2*b,h-2*b,2.6*U,10*U).map(q=>[q[0]+b,q[1]+b])),b}}
  if(t==='cut'){const k=Math.min(w,h)*.028,q=[[J(k),J(k)],[w*.5,J(k*.7)],[w+J(k),J(k)],[w+J(k*.7),h*.55],[w+J(k),h+J(k)],[w*.45,h+J(k*.7)],[J(k),h+J(k)]];const cx=w/2,cy=h/2;return{outer:poly(q),inner:poly(q.map(([x,y])=>[cx+(x-cx)*(1-2*b/w),cy+(y-cy)*(1-2*b/h)])),b}}
  if(t==='arch'&&h>w*.95){const f=(o)=>{const ww=w-2*o,r=ww/2;return`M${o} ${h-o}V${o+r}A${r} ${r} 0 0 1 ${w-o} ${o+r}V${h-o}Z`};return{outer:f(0),inner:f(b),b}}
  if(t==='round'||t==='arch'){const f=(o,r)=>`M${o+r} ${o}H${w-o-r}a${r} ${r} 0 0 1 ${r} ${r}V${h-o-r}a${r} ${r} 0 0 1 -${r} ${r}H${o+r}a${r} ${r} 0 0 1 -${r} -${r}V${o+r}a${r} ${r} 0 0 1 ${r} -${r}Z`;return{outer:f(0,34*U),inner:f(b,25*U),b}}
  if(t==='polaroid'){const o=15*U,f=Math.min(h*.24,92*U);return{outer:`M0 0H${w}V${h}H0Z`,inner:`M${o} ${o}H${w-o}V${h-f}H${o}Z`,b:o}}
  if(t==='palace'&&h>w*.85){const g=(o)=>{const ww=w-2*o,sh=o+ww*.5,N=7;let d=`M${o} ${h-o}V${sh}`,px=o,py=sh;for(let i=1;i<=N;i++){const a=Math.PI*(1-i/N),x=w/2+Math.cos(a)*ww/2,k=Math.sin(a),y=sh-(sh-o)*(k+.0*k);const r=Math.hypot(x-px,y-py)*.56;d+=`A${r} ${r} 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}`;px=x;py=y}return d+`V${h-o}Z`};return{outer:g(0),inner:g(b),b}}
  if(t==='palace')return shape('round',w,h);
  const bb=t==='print'?13*U:0;return{outer:`M0 0H${w}V${h}H0Z`,inner:`M${bb} ${bb}H${w-bb}V${h-bb}H${bb}Z`,b:bb}}
 const mono=st.mono?` filter="url(#${id}GR)"`:'';const image=(ph,w,h)=>{let s=Math.max(w/ph.w,h/ph.h);if(ph.faceH){const f=ph.faceH*ph.h*s/h;if(f<.2)s*=Math.min(2.4,.2/f)}const iw=ph.w*s,ih=ph.h*s,x=Math.min(0,Math.max(w-iw,w*.5-(ph.fx??.5)*iw)),y=Math.min(0,Math.max(h-ih,h*.42-(ph.fy??.4)*ih));return`<image href="${ph.src}" x="${x}" y="${y}" width="${iw}" height="${ih}" preserveAspectRatio="none"${mono}/>`};
 const sticker=(im,x,y,h,rot=0,w0)=>{const w=h*im.w/im.h;return`<g transform="translate(${x-w/2} ${y}) rotate(${rot} ${w/2} ${h/2})" filter="url(#${id}ST)"><image href="${im.src}" width="${w}" height="${h}" preserveAspectRatio="none"${mono}/></g>`};
 const wide=a=>a.replace('x="0" y="0" width="400"','x="-1000" y="0" width="2400"').replace(/x="-10" y="(\d+)" width="420"/g,'x="-1000" y="$1" width="2400"').replace('x="-10" y="-10" width="210"','x="-1000" y="-10" width="1200"').replace(/(4[12]0) (\d+)V(5[12]0)H-10Z/g,'$1 $2L1400 $2V$3H-1000Z').replace('H410V510H-10Z','H1400V510H-1000Z').replace(/M-10 (\d+)/g,'M-1000 $1L-10 $1');
 const drawn=(goal,w,h)=>{const s=Math.max(h/500,Math.min(w/400,h/300));return`<g transform="translate(${(w-400*s)/2} ${(h-500*s)*.58}) scale(${s})">${wide(art[goal](p)).replace(/url\(#PS\)/g,`url(#${id}PS)`)}</g>`};
 const foliage=(w,h,s)=>`<g transform="translate(${w*.1} ${h*1.06}) rotate(18) scale(${s})" filter="url(#${id}PS)">${branch(p.d,p.b,5)}</g><g transform="translate(${w*.92} ${h*1.05}) rotate(-20) scale(${s*.95})" filter="url(#${id}PS)">${branch(p.b,p.d,5)}</g>`;
 function photoPiece(ph,w,h,goal,hero,left){
  const mode=ph.mode||'full';
  if(mode==='face'&&ph.face){
   if(!hero)return{in:drawn(goal,w,h),over:(()=>{const fh=Math.min(h*.56,w*.6*ph.face.h/ph.face.w),fw=fh*ph.face.w/ph.face.h;return sticker(ph.face,left?Math.max(w*.24,w*.02+fw/2):Math.min(w*(w>h?.78:.7),w*.99-fw/2),h*.05,fh,left?-5:5)})()};
   const fh=Math.min(h*.66,w*.74*ph.face.h/ph.face.w),s=w/560;
   return{in:`<rect width="${w}" height="${h}" fill="${p.a}"/><rect width="${w}" height="${h}" fill="url(#${id}RAY)" opacity=".16"/><circle cx="${w*.5}" cy="${h*.42}" r="${Math.min(w,h)*.43}" fill="${p.sun}" filter="url(#${id}PS)"/>`,over:sticker(ph.face,w*.5,h*.44-fh*.5,fh,-3),front:foliage(w,h,s*(st.flowers||st.hand?1:1.25))+(st.flowers||st.hand?'':`<path d="M0 ${h*.9}C${w*.3} ${h*.82} ${w*.65} ${h*.95} ${w} ${h*.86}V${h}H0Z" fill="${p.d}" filter="url(#${id}PS)"/>`)+(st.flowers||st.hand?[[.3,.93,1.3,p.l,p.sun],[.62,.96,1.5,p.c,p.paper],[.48,.86,.9,p.paper,p.a]]:[]).map(([x,y,z,f,c])=>`<g filter="url(#${id}PS)">${flower(w*x,h*y,s*z,f,c)}</g>`).join('')};
  }
  if(mode==='cut'&&ph.body){const bg=`<rect width="${w}" height="${h}" fill="${hero?p.c:p.sun}"/><circle cx="${w*.58}" cy="${h*.4}" r="${Math.min(w,h)*.4}" fill="${hero?p.l:p.l}" filter="url(#${id}PS)"/><path d="M0 ${h*.78}C${w*.3} ${h*.68} ${w*.6} ${h*.86} ${w} ${h*.72}V${h}H0Z" fill="${p.a}" filter="url(#${id}PS)"/>`;
   const im=ph.body,s=Math.max(h*(hero?.97:.94)/im.h,Math.min(w*.72/im.w,h*1.5/im.h)),iw=im.w*s,ih=im.h*s;
   return{in:bg,clipped:`<g filter="url(#${id}ST)"><image href="${im.src}" x="${w*.5-(im.fx??.5)*iw}" y="${h*.045}" width="${iw}" height="${ih}" preserveAspectRatio="none"${mono}/></g>`};}
  return{in:image(ph,w,h)};
 }
 const filler=(k,w,h)=>{ if(k===0){const f=fit(order.word||'begin',st.display,st.dStyle,w*.8,h*.5,1,h*.5,10*U);return`<rect width="${w}" height="${h}" fill="${p.a}"/><text x="${w/2}" y="${h*.5+f.size*.3}" text-anchor="middle" font-family="${st.display}" font-style="${st.dStyle}" font-size="${f.size}" fill="${p.paper}">${esc(f.lines[0])}</text>`}
   if(k===2){const q=Math.max(w*.42,Math.min(h*.5,w*.6));return`<rect width="${w}" height="${h}" fill="${p.c}"/>`+[[1,p.a],[.78,p.sun],[.56,p.l],[.34,p.b]].map(([z,f])=>`<path d="M${w/2-q*z} ${h}a${q*z} ${q*z} 0 0 1 ${2*q*z} 0Z" fill="${f}" filter="url(#${id}PS)"/>`).join('')}
   return`<rect width="${w}" height="${h}" fill="${p.l}"/><g filter="url(#${id}PS)">${flower(w*.5,h*.5,Math.min(w,h)/150,p.a,p.sun,8)}</g><g filter="url(#${id}PS)">${flower(w*.16,h*.86,Math.min(w,h)/260,p.c,p.paper)}${flower(w*.86,h*.15,Math.min(w,h)/260,p.b,p.paper)}</g>`};
 /* ---- background: paper sheets and leaves fill the clock area, so it is never a blank gap ---- */
 const tb=box(L[1]);const sheet=(x,y,w,h,r,f)=>{if(!st.dark&&f===p.bg2&&x<tb.x+tb.w&&x+w>tb.x&&y<tb.y+tb.h&&y+h>tb.y)f=p.l;return`<path d="${poly(torn(w,h,5*U,16*U))}" fill="${f}" transform="translate(${x} ${y}) rotate(${r})" filter="url(#${id}SH)"/>`};
 out+=`<rect width="${W}" height="${H}" fill="${p.bg}"/>`;
 const deco=st.deco;
 if(deco){const s=phone?W/1170:W/2560,v=variant%3,hh=phone?H*.2:H*.5;
  if(deco==='garland'){out+=sheet(-W*.1,phone?-H*.05:-H*.2,W*1.2,phone?H*.16:H*.42,v===1?-2:2,p.bg2);const rows=phone?[[.0,.5,.085],[.5,.5,.085],[0,1,.15]]:[[0,.34,.14],[.33,.34,.16],[.66,.34,.14]];
   rows.forEach(([x0,ww,sag],k)=>{const n=Math.round(ww*(phone?24:44));for(let i=0;i<=n;i++){const t=i/n,x=(x0+ww*t)*W,y=H*(phone?.005:-.02)+Math.sin(Math.PI*t)*sag*H,c=[p.sun,p.c,k===2&&phone?p.paper:p.sun][i%3],rr=(phone?27:27)*s;out+=`<g filter="url(#${id}SM)">${[0,1,2].map(q=>`<circle cx="${x}" cy="${y}" r="${rr*(1-q*.3)}" fill="${c}" ${q?`stroke="#0002" stroke-width="${2*s}"`:''} stroke-dasharray="${5*s} ${4*s}"/>`).join('')}</g>`}});
   if(phone){for(let i=0;i<9;i++)out+=`<path d="M${W*(i/9)} ${H}a${W/18} ${W/18} 0 0 1 ${W/9} 0Z" fill="${i%2?p.a:p.c}" filter="url(#${id}SM)"/>`}else for(let i=0;i<18;i++)out+=`<path d="M${W*(i/18)} ${H}a${W/36} ${W/36} 0 0 1 ${W/18} 0Z" fill="${i%2?p.a:p.c}" filter="url(#${id}SM)"/>`;
  }else if(deco==='burst'){const cx=W*(phone?[.5,.85,.15][v]:[.5,.9,.1][v]),cy=phone?H*.15:H*.55,R2=Math.hypot(W,H);for(let i=0;i<18;i++){const a0=i*Math.PI/9,a1=a0+Math.PI/18;out+=`<path d="M${cx} ${cy}L${cx+Math.cos(a0)*R2} ${cy+Math.sin(a0)*R2}L${cx+Math.cos(a1)*R2} ${cy+Math.sin(a1)*R2}Z" fill="${p.l}" opacity="${st.dark?.14:.55}"/>`}
   if(phone){[[p.a,.2],[p.sun,.155],[p.paper,.11],[p.b,.065]].forEach(([f,r])=>out+=`<circle cx="${cx}" cy="${H*.1}" r="${W*r}" fill="${f}" filter="url(#${id}SM)"/>`)}
   const sw=(phone?34:40)*s;[p.a,p.sun,p.b].forEach((f,i)=>out+=phone?`<rect x="0" y="${H-(3-i)*sw}" width="${W}" height="${sw}" fill="${f}"/>`:`<rect x="0" y="${H-(3-i)*sw*.5}" width="${W}" height="${sw*.5}" fill="${f}"/>`);
  }else if(deco==='waves'){const wave=(y,am,f,ph)=>{let d=`M0 ${y}`;const n=phone?3:6,ww=W/n;for(let i=0;i<n;i++)d+=`q${ww*.25} ${-am*(ph?-1:1)} ${ww*.5} 0t${ww*.5} 0`;return`<path d="${d}V${H+50}H0Z" fill="${f}" filter="url(#${id}SH)"/>`};
   if(phone){out+=`<rect width="${W}" height="${H*.3}" fill="${p.sky}"/><circle cx="${W*[.76,.26,.5][v]}" cy="${H*.085}" r="${W*.13}" fill="${p.sun}" filter="url(#${id}SM)"/>`+wave(H*.125,26*s,p.b,0)+wave(H*.155,24*s,p.bg2,1)+wave(H*.185,22*s,p.bg,0)+wave(H*.93,26*s,p.c,1)+wave(H*.96,22*s,p.b,0)}
   else out+=`<circle cx="${W*[.5,.9,.2][v]}" cy="${H*.3}" r="${W*.15}" fill="${p.sun}" opacity=".8" filter="url(#${id}SM)"/>`+wave(H*.6,46*s,p.sky,0)+wave(H*.78,46*s,p.l,1)+wave(H*.965,20*s,p.bg2,0);
  }else if(deco==='print'){const ln=(x,y,w,n,g)=>{let q='';for(let i=0;i<n;i++)q+=`<rect x="${x}" y="${y+i*g}" width="${w*(i===n-1?.55:.9+R()*.1)}" height="${g*.34}" fill="${st.dark?p.paper:p.ink}" opacity=".13"/>`;return q};
   const col=phone?4:8,cw=W/col;for(let i=0;i<col;i++)for(let k=0;k<(phone?7:4);k++)out+=ln(i*cw+cw*.1,H*(phone?.02+k*.14:.03+k*.25),cw*.78,phone?15:12,(phone?21:28)*s);
   if(phone)out+=`<g filter="url(#${id}SH)"><rect x="${-W*.05}" y="${H*.045}" width="${W*1.1}" height="${H*.09}" fill="${p.a}" transform="rotate(${[-4,3,-2][v]} ${W/2} ${H*.09})"/></g>`+sheet(W*[.58,-.1,.3][v],-H*.03,W*.55,H*.12,6,p.paper);
  }
 }else if(phone){const s=W/1170,v=variant%3;
  out+=sheet(-W*.12,-H*.03,W*.8,H*.155,v===1?5:-5,p.bg2)+sheet(W*.44,-H*.04,W*.75,H*.125,v===2?-7:6,st.dark?p.d:p.l);
  if(v===1)out+=`<g filter="url(#${id}SH)">${flower(W*.22,H*.08,3.1*s,st.dark?p.a:p.sun,p.paper,9)}</g>`;
  else if(v===2)out+=`<g filter="url(#${id}SH)">${[[.3,p.a],[.235,p.sun],[.17,p.l],[.105,p.b]].map(([r,f])=>`<path d="M${W*(.5-r)} ${H*.15}a${W*r} ${W*r} 0 0 1 ${W*2*r} 0Z" fill="${f}"/>`).join('')}</g>`;
  else out+=`<circle cx="${W*[.8,.2,.5][v]}" cy="${H*.085}" r="${W*.15}" fill="${st.dark?p.a:p.sun}" filter="url(#${id}SH)"/>`;
  out+=`<g transform="translate(${W*1.02} ${H*.2}) rotate(-38) scale(${1.25*s})" filter="url(#${id}PS)">${branch(p.b,p.d,6)}</g><g transform="translate(${W*-.01} ${H*.19}) rotate(32) scale(${1.1*s})" filter="url(#${id}PS)">${branch(p.d,p.b,6)}</g>`;
  if(st.flowers)out+=`<g filter="url(#${id}PS)">${flower(W*.1,H*.05,1.5*s,p.a,p.sun)}${flower(W*.9,H*.035,1.2*s,p.c,p.paper)}</g>`;
  out+=sheet(-W*.1,H*(neat?.972:.93),W*1.2,H*.12,neat?.5:v===1?-2:2,p.bg2);
  out+=sheet(W*.5,H*.55,W*.7,H*.2,-8,st.dark?p.bg2:p.l);
 }else{const s=W/2560;
  out+=sheet(-W*.05,-H*.08,W*.5,H*.3,-3,p.bg2)+sheet(W*.6,H*.72,W*.5,H*.4,-4,neat&&!st.dark?p.l:p.bg2)+sheet(W*.3,H*.4,W*.45,H*.7,5,st.dark?p.bg2:p.l);
  if(!neat)out+=`<g transform="translate(${W*1.0} ${H*1.02}) rotate(-28) scale(${1.5*s})" filter="url(#${id}PS)">${branch(p.b,p.d,6)}</g><g transform="translate(0 ${H*.62}) rotate(24) scale(${1.4*s})" filter="url(#${id}PS)">${branch(p.d,p.b,5)}</g>`;
 }
 /* ---- which picture goes where ---- */
 const photos=(order.photos||[]).slice(0,5),hero=photos[0],goals=order.goals.slice(0,6),byGoal={};
 const rot=(a,k)=>a.slice(k).concat(a.slice(0,k)),rest=photos.slice(1);
 rest.forEach((ph,i)=>{let g=goals.findIndex((q,k)=>q.id===ph.goal&&!byGoal[k]);if(g<0)g=goals.findIndex((q,k)=>!byGoal[k]);if(g>=0)byGoal[g]=ph});
 let cells=goals.map((g,i)=>({g,ph:byGoal[i]}));const lead=hero?null:goals[0];if(!hero)cells=cells.slice(1);const nG=cells.length;while(cells.length<6)cells.push({fill:cells.length-nG});
 /* photos go to the larger cells, so faces stay big */
 const slots=L.slice(2).map((b,i)=>({b:box(b),i})).sort((a,b)=>b.b.w*b.b.h-a.b.w*a.b.h);
 const ordered=[...cells.filter(c=>c.ph),...rot(cells.filter(c=>c.g&&!c.ph),variant%Math.max(1,cells.filter(c=>c.g&&!c.ph).length)),...cells.filter(c=>'fill'in c)];
 const placed=ordered.map((c,i)=>({...c,...slots[i]})).sort((a,b)=>(a.ph?1:0)-(b.ph?1:0));
 const piece=(b,c,i,isHero)=>{const{x,y,w,h,r}=b,sh=shape(st.shapes[(i+(isHero?0:1))%st.shapes.length],w,h),cid=id+'c'+i;
  defs+=`<clipPath id="${cid}"><path d="${sh.inner}"/></clipPath>`;
  const k='fill'in c?{in:filler(c.fill,w,h)}:c.ph?photoPiece(c.ph,w,h,c.g&&c.g.id,isHero,!isHero&&hb.x>x&&x+w>hb.x-W*.01&&y<hb.y+hb.h&&y+h>hb.y):{in:drawn(c.g.id,w,h)};
  let s=`<g transform="translate(${x} ${y}) rotate(${r} ${w/2} ${h/2})"><path d="${sh.outer}" fill="${p.paper}" filter="url(#${id}SH)"/><g clip-path="url(#${cid})">${k.in}${k.clipped||''}</g>${k.over||''}${k.front?`<g clip-path="url(#${cid})">${k.front}</g>`:''}`;
  if(st.tape&&(isHero||i%2)){const tw=Math.min(w*.3,150*U),th=40*U;s+=`<path d="M0 0L${tw} ${3*U}L${tw-4*U} ${th}L${3*U} ${th-2*U}Z" fill="${p.sun}" opacity=".78" transform="translate(${w*.5-tw/2} ${-th*.55}) rotate(${J(5)})"/>`}
  return s+'</g>'};
 const label=(b,c,i)=>{if(!c.g)return'';
  if(st.shapes[0]==='polaroid'){const fo=Math.min(b.h*.24,92*U),q=fit(c.g.text,st.hand===false?'Anton':'Caveat','normal',b.w-34*U,fo*1.05,b.w<260*U?2:1,Math.min(58*U,fo*.66),17*U,.9);return`<g transform="translate(${b.x} ${b.y}) rotate(${b.r} ${b.w/2} ${b.h/2})">`+q.lines.map((l,n)=>`<text x="${b.w/2}" y="${b.h-fo/2+q.size*(.3+(n-(q.lines.length-1)/2)*.86)}" text-anchor="middle" font-family="${st.hand===false?'Anton':'Caveat'}" font-size="${q.size}" fill="${p.ink}">${esc(l)}</text>`).join('')+'</g>'}const fam=st.label,sty=['Anton','Caveat'].includes(fam)||neat&&fam==='Bodoni Moda'?'normal':'italic',maxW=Math.min(b.w*(neat?1.02:.96),W*.6);
  const big=(phone?44:42)*U*({Anton:.8,Caveat:1.16,'Cormorant Garamond':1.1}[fam]||1),f=(()=>{if(neat){const o=fit(c.g.text,fam,sty,maxW,big*1.2,1,big*.95,29*U);if(!o.lines[0].endsWith('…'))return o;return fit(c.g.text,fam,sty,maxW,big*1.7,2,31*U,20*U)}return fit(c.g.text,fam,sty,maxW-36*U,big*2.25,2,big,24*U)})(),ks=15.5*U,kick=names[c.g.id].toUpperCase(),lh=f.size*1.04;
  const col=neat&&st.dark?p.on:p.ink;
  if(neat){const y=b.y+b.h+30*U;return`<text x="${b.x}" y="${y}" font-family="Plus Jakarta Sans" font-weight="700" font-size="${ks}" letter-spacing="${ks*.2}" fill="${accent}">${esc(kick)}</text>`+f.lines.map((l,n)=>`<text x="${b.x}" y="${y+8*U+lh*(n+.88)}" font-family="${fam}" font-style="${sty}" font-size="${f.size}" fill="${col}">${esc(l)}</text>`).join('')}
  const kw=measure(kick,`700 ${ks}px "Plus Jakarta Sans"`)+kick.length*ks*.2,pw=Math.max(f.w,Math.min(kw,maxW))+36*U,hh=ks+f.lines.length*lh+34*U;
  let x=(i%2?b.x+b.w-pw+b.w*.03:b.x-b.w*.02),y=b.y+b.h-hh*.55;x=Math.max(W*.025,Math.min(W-pw-W*.025,x));y=Math.min(y,H-hh-H*.018);
  const r=[-2,1.5,-1,2,-1.5,1][i%6],alt=i%3===2,bg=alt?p.a:p.paper,fg=alt?p.paper:p.ink;
  const o=st.shapes.includes('torn')?poly(torn(pw,hh,1.8*U,8*U)):`M0 0H${pw}V${hh}H0Z`;
  return`<g transform="translate(${x} ${y}) rotate(${r} ${pw/2} ${hh/2})"><path d="${o}" fill="${bg}" filter="url(#${id}SM)"/><text x="${18*U}" y="${14*U+ks*.9}" font-family="Plus Jakarta Sans" font-weight="700" font-size="${ks}" letter-spacing="${ks*.2}" fill="${alt?p.l:(st.dark?p.a:p.a)}">${esc(kick)}</text>`+f.lines.map((l,n)=>`<text x="${17*U}" y="${17*U+ks+lh*(n+.86)}" font-family="${fam}" font-style="${sty}" font-size="${f.size}" fill="${fg}">${esc(l)}</text>`).join('')+'</g>'};
 placed.forEach((c,i)=>{out+=piece(c.b,c,i+1,false)});
 out+=piece(hb,{ph:hero,g:lead},0,true);
 if(lead)labels+=label(hb,{g:lead},0);placed.forEach((c,i)=>{labels+=label(c.b,c,i)});
 /* ---- title ---- */
 const t=box(L[1]),on=st.dark?(p.on||'#f2dfbd'):p.ink,acc=accent,ks=(phone?19:19)*U,narrow=t.w<W*.6&&phone||!phone;
 const name=fit(cas(order.name||'My year'),st.display,st.dStyle,t.w*(narrow?1:.5),t.h*(narrow?.56:.95),1,t.h*(narrow?(st.display==='Anton'?.46:.62):1),20*U),hl=fit(st.hf==='Anton'?String(order.headline||'').toUpperCase():order.headline||'',st.hf,st.hs,narrow?t.w:t.w-name.w-34*U,t.h*(narrow?.36:.62),2,(phone?62:60)*U,22*U);
 const kt=`THE ${esc(order.year||'2027')} BOARD`;let tt='';
 const txt=(s,x,y,fs,fam,sty,fill,ex='')=>`<text x="${x}" y="${y}" font-family="${fam}" font-style="${sty}" font-size="${fs}" fill="${fill}" ${ex}>${s}</text>`;
 const kick=(x,y)=>txt(kt,x,y,ks,'Plus Jakarta Sans','normal',acc,`font-weight="700" letter-spacing="${ks*.24}"`);
 if(narrow){let y=t.y+ks;tt+=kick(t.x,y);y+=name.size*(st.display==='Anton'?1.06:.86);tt+=txt(esc(name.lines[0]||''),t.x-name.size*.03,y,name.size,st.display,st.dStyle,on);y+=name.size*.24;hl.lines.forEach((l,n)=>tt+=txt(esc(l),t.x,y+hl.size*(n+.85),hl.size,st.hf,st.hs,acc))}
 else{const base=t.y+t.h*.5+name.size*.28;tt+=txt(esc(name.lines[0]||''),t.x-name.size*.02,base,name.size,st.display,st.dStyle,on);const hx=t.x+name.w+34*U,tot=ks+12*U+hl.lines.length*hl.size;let y=t.y+(t.h-tot)/2+ks;tt+=kick(hx,y);hl.lines.forEach((l,n)=>tt+=txt(esc(l),hx,y+10*U+hl.size*(n+.86),hl.size,st.hf,st.hs,acc))}
 const ds=(i,dy,sd,o,m='15%')=>`<filter id="${id}${i}" x="-${m}" y="-${m}" width="140%" height="145%" color-interpolation-filters="sRGB"><feDropShadow dx="0" dy="${dy}" stdDeviation="${sd}" flood-color="#1c0e0a" flood-opacity="${o}"/></filter>`;
 const o=7*U;defs+=`<filter id="${id}GR" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncR type="linear" slope="1.18" intercept="-.06"/><feFuncG type="linear" slope="1.16" intercept="-.06"/><feFuncB type="linear" slope="1.12" intercept="-.06"/></feComponentTransfer></filter>`;
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${opt.w||W}" height="${opt.w?opt.w*H/W:H}"><defs>${opt.fonts?`<style>${window.VB_FONT_CSS}</style>`:''}${ds('SH',9*U,11*U,.34)}${ds('SM',4*U,5*U,.3)}${ds('PS',4,5,.28)}`
 +`<filter id="${id}ST" x="-15%" y="-15%" width="130%" height="135%" color-interpolation-filters="sRGB"><feMorphology in="SourceAlpha" operator="dilate" radius="${o}" result="d"/><feGaussianBlur in="d" stdDeviation="${2.2*U}" result="b"/><feComponentTransfer in="b" result="e"><feFuncA type="linear" slope="6" intercept="-2.4"/></feComponentTransfer><feFlood flood-color="${p.paper}"/><feComposite in2="e" operator="in" result="w"/><feMerge result="m"><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge><feDropShadow in="m" dx="0" dy="${7*U}" stdDeviation="${8*U}" flood-color="#1c0e0a" flood-opacity=".42"/></filter>`
 +`<pattern id="${id}RAY" width="${26*U}" height="${26*U}" patternUnits="userSpaceOnUse" patternTransform="rotate(38)"><rect width="${9*U}" height="${26*U}" fill="${p.paper}"/></pattern>`
 +`<filter id="${id}N" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${(.8/Math.max(U,.3)).toFixed(3)}" numOctaves="2"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .13  0 0 0 0 .09  0 0 0 .9 -.32"/></filter>${defs}</defs>${out}${labels}${tt}<rect width="${W}" height="${H}" filter="url(#${id}N)" opacity="${st.dark?.34:.24}"/></svg>`;
}
const ready=(()=>{const s=document.createElement('style');s.textContent=window.VB_FONT_CSS;document.head.appendChild(s);return Promise.all(['400 20px "Bodoni Moda"','italic 400 20px "Bodoni Moda"','italic 400 20px "Newsreader"','italic 400 20px "Instrument Serif"','400 20px "Anton"','italic 400 20px "Cormorant Garamond"','500 20px "Plus Jakarta Sans"','700 20px "Plus Jakarta Sans"','400 20px "Caveat"'].map(f=>document.fonts.load(f)))})();
async function toCanvas(order,variant,width){const svg=render(order,variant,{fonts:true,w:width}),im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await im.decode();const c=document.createElement('canvas');c.width=width;c.height=Math.round(width*order.size.h/order.size.w);const x=c.getContext('2d');x.drawImage(im,0,0,c.width,c.height);return c}
window.VB={render,ready,toCanvas,STYLES,LAYOUTS,EDGES,LETTERS,names,ideas:window.VB_ART.ideas,people};
})();
