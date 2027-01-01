/* Original cut-paper pictures, drawn in code for this shop. No stock photos, no outside artwork.
   Every picture is 400 x 500 with the subject in the middle, so it survives wide and tall crops.
   p = the colours of the chosen style. */
(function(){
const g=(s,f='PS')=>`<g filter="url(#${f})">${s}</g>`;
const P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`;
const R=(x,y,w,h,f,r=0,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const C=(x,y,r,f,e='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
const E=(x,y,a,b,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const L=(d,c,w,e='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const T=(s,t)=>`<g transform="${t}">${s}</g>`;
const leaf=(x,y,r,s,f)=>T(P('M0 0C18 -14 22 -46 0 -72C-22 -46 -18 -14 0 0Z',f)+L('M0 -4V-58','#0002',1.6),`translate(${x} ${y}) rotate(${r}) scale(${s})`);
const branch=(f,f2,n=6)=>{let s=L(`M0 0C6 -${n*16} -8 -${n*30} 4 -${n*44}`,f2,4);for(let i=0;i<n;i++){const y=-22-i*40;s+=leaf(0,y,58-i*3,1-i*.07,i%2?f:f2)+leaf(0,y-16,-58+i*3,1-i*.07,i%2?f2:f);}return s+leaf(4,-n*43,2,.8,f);};
const flower=(x,y,s,f,c,n=7)=>{let o='';for(let i=0;i<n;i++)o+=T(P('M0 0C26 -14 24 -52 0 -58C-24 -52 -26 -14 0 0Z',f),`rotate(${i*360/n})`);return T(o+C(0,0,15,c)+C(0,0,7,'#0002'),`translate(${x} ${y}) scale(${s})`);};
const sun=(x,y,r,f)=>C(x,y,r,f);
const art={
travel:p=>R(0,0,400,500,p.sky)+g(sun(262,176,54,p.sun))
 +g(P('M-10 300L70 196L118 246L196 138L286 262L330 214L420 318V520H-10Z',p.c))+P('M196 138L232 188L208 182L192 204L172 172Z',p.paper)+P('M70 196L96 223L74 218L58 230L52 219Z',p.paper)
 +g(P('M-10 336C60 288 130 300 196 330S340 352 420 296V520H-10Z',p.b))
 +g(P('M-10 392C80 350 160 352 236 382S360 404 420 372V520H-10Z',p.d))
 +L('M206 520C170 470 262 440 226 404C206 384 214 372 222 362',p.paper,9,'stroke-dasharray="1 17"')
 +g(P('M84 128L150 104L140 122L158 138L140 136L126 152L122 134Z',p.paper))+L('M78 134C50 148 30 172 22 204',p.paper,2.5,'stroke-dasharray="3 9"'),
road:p=>R(0,0,400,500,p.sun)+g(C(200,218,86,p.l))+g(P('M-10 262C70 196 130 232 190 244S320 190 420 246V520H-10Z',p.c))
 +g(P('M-10 290C90 250 130 280 200 276S330 262 420 290V520H-10Z',p.b))
 +g(P('M186 270H214L360 520H40Z',p.d))+P('M198 288H202L204 312H196ZM194 330H206L209 364H191ZM188 386H212L217 436H183Z',p.l)
 +g(T(R(-46,-24,92,40,p.a,12)+P('M-34 -22L-24 -52H24L34 -22Z',p.a)+P('M-27 -24L-19 -45H19L27 -24Z',p.sky)+R(-46,10,20,16,p.ink,4)+R(26,10,20,16,p.ink,4)+C(-33,-4,7,p.l)+C(33,-4,7,p.l)+R(-16,-2,32,9,p.paper,2)+P('M-30 -56H30L26 -64H-26Z',p.ink)+R(-22,-80,26,16,p.sun,3)+R(6,-76,18,12,p.paper,3),'translate(232 336) scale(1.15)'))
 +g(T(branch(p.d,p.b,4),'translate(52 420) rotate(-6) scale(.9)')),
fitness:p=>R(0,0,400,500,p.a)+g(C(214,232,122,p.sun))+g(P('M-10 372C100 352 290 356 420 376V520H-10Z',p.l))
 +g(T(P('M-40 -96C-10 -112 26 -100 34 -74L48 -14L86 2L80 20L36 8L14 -30L-4 18L48 62L44 128L22 128L20 76L-42 40C-58 28 -46 -4 -36 -30L-44 -48L-92 -24L-104 -40L-52 -76Z',p.ink)+P('M-42 40L-72 76L-128 68L-128 88L-62 100L-16 54Z',p.ink)+C(24,-132,27,p.ink)+P('M4 -146C-14 -158 -30 -146 -42 -152C-30 -132 -16 -128 2 -130Z',p.ink)+P('M-37 -40L34 -60L42 -32L-2 10L-48 6Z',p.b)+P('M18 122H62V136H18ZM-142 62L-126 62V98L-142 92Z',p.paper),'translate(206 254) scale(.8)'))
 +L('M36 196H92M22 232H74M44 268H86',p.paper,6)+L('M40 402H360M100 424H320',p.c,4),
money:p=>R(0,0,400,500,p.l)+g(P('M-10 330H410V510H-10Z',p.c))
 +g(T(branch(p.b,p.d,4),'translate(200 226) scale(.92)'))
 +g(P('M132 214H268V232C286 244 290 262 290 284V366C290 386 278 396 258 396H142C122 396 110 386 110 366V284C110 262 114 244 132 232Z',p.sky,'opacity=".92"')+R(124,198,152,24,p.paper,8))
 +g([[146,372],[186,376],[226,372],[260,374],[164,348],[206,350],[246,346],[184,324],[226,322],[204,300]].map(([x,y],i)=>C(x,y,21,i%3?p.sun:p.a)+C(x,y,14,'none',`stroke="${p.paper}" stroke-width="2.5"`)).join(''))
 +L('M128 262C124 290 126 320 128 344',p.paper,6,'opacity=".8"')
 +g(C(330,372,26,p.sun)+C(330,372,18,'none',`stroke="${p.paper}" stroke-width="3"`)+C(70,384,22,p.a)+C(70,384,15,'none',`stroke="${p.paper}" stroke-width="3"`)),
career:p=>R(0,0,400,500,p.b)+g(R(70,70,260,210,p.sky,2)+R(70,70,260,210,'none',2,`stroke="${p.paper}" stroke-width="12"`))
 +P('M76 274V210H110V178H146V226H170V150H206V204H232V172H268V220H296V190H324V274Z',p.c)+C(282,124,20,p.sun)+R(195,76,8,198,p.paper)
 +g(R(-10,352,420,170,p.a))
 +g(R(122,242,156,104,p.ink,8)+R(131,251,138,84,p.l,3)+P('M104 346H296L310 360H90Z',p.paper))
 +L('M146 318L176 294L200 304L248 266',p.a,7)+P('M248 266L230 268L246 284Z',p.a)
 +g(P('M306 318H346V352C346 360 306 360 306 352Z',p.paper)+L('M346 326C362 324 362 346 346 346',p.paper,6))+L('M318 306C312 296 324 292 318 280M334 306C328 296 340 292 334 280',p.paper,3)
 +g(P('M50 330H92L86 360H56Z',p.sun)+leaf(70,332,-26,1,p.d)+leaf(72,332,22,1.1,p.d)+leaf(71,332,0,1.3,p.c)),
learn:p=>R(0,0,400,500,p.sun)+g(P('M248 60L392 380H120Z',p.l,'opacity=".75"'))
 +g(R(-10,372,420,140,p.d))
 +g(R(104,338,196,34,p.a,4)+R(288,343,10,24,p.paper)+R(120,306,180,32,p.b,4)+R(128,311,10,22,p.paper)+R(96,272,186,34,p.c,4)+R(268,277,10,24,p.paper))
 +g(P('M190 262C160 236 120 236 92 246V190C124 180 164 184 190 208C216 184 256 180 288 190V246C260 236 220 236 190 262Z',p.paper))+L('M190 210V258M110 204C134 198 156 204 174 214M110 220C134 214 156 220 174 230M270 204C246 198 224 204 206 214M270 220C246 214 224 220 206 230',p.ink,2.6,'opacity=".55"')
 +g(P('M222 128C226 96 274 84 300 108L318 138L226 158Z',p.ink)+C(270,150,13,p.paper))+L('M300 112L344 190L326 372',p.ink,8)+g(E(326,374,36,8,p.ink)),
home:p=>R(0,0,400,500,p.c)+g(P('M112 372V198A88 88 0 0 1 288 198V372Z',p.paper)+P('M126 372V200A74 74 0 0 1 274 200V372Z',p.sky))+C(228,196,30,p.sun)+P('M126 310C160 284 196 300 220 306S262 296 274 290V372H126Z',p.b)+R(196,128,8,244,p.paper)+R(126,246,148,8,p.paper)
 +g(R(-10,372,420,140,p.l))+g(P('M58 424C58 320 72 312 104 312H148C170 312 174 340 174 372H306C330 372 334 392 334 424V440H58Z',p.a)+R(70,438,14,26,p.ink)+R(306,438,14,26,p.ink))
 +g(R(104,346,62,46,p.sun,8,'transform="rotate(-8 130 370)"'))
 +g(T(branch(p.d,p.b,4),'translate(330 350) rotate(7) scale(.95)')+P('M304 346H358L350 396H312Z',p.paper)),
love:p=>R(0,0,400,500,p.l)+g(P('M-10 356C120 336 280 340 410 356V510H-10Z',p.a))
 +g(P('M200 300C120 250 96 214 104 176C112 136 168 128 200 172C232 128 288 136 296 176C304 214 280 250 200 300Z',p.sun))
 +g(P('M92 268H190V332C190 364 176 376 142 376S92 364 92 332Z',p.paper)+L('M92 288C62 286 62 338 96 338',p.paper,11))+g(P('M210 268H308V332C308 364 292 376 258 376S210 364 210 332Z',p.b)+L('M308 288C338 286 338 338 304 338',p.b,11))
 +E(141,269,45,8,p.ink)+E(259,269,45,8,p.ink)+L('M128 248C118 230 138 220 128 200M152 248C142 230 162 220 152 200M248 248C238 230 258 220 248 200M272 248C262 230 282 220 272 200',p.paper,4)
 +P('M141 342C124 330 120 322 122 314C125 305 136 305 141 313C146 305 157 305 160 314C162 322 158 330 141 342Z',p.a),
calm:p=>R(0,0,400,500,p.d)+g(C(206,172,62,p.sun))+C(184,160,62,p.d)
 +[[90,120],[126,212],[300,112],[326,206],[92,284],[274,262],[150,96]].map(([x,y],i)=>P('M0 -9L2.5 -2.5L9 0L2.5 2.5L0 9L-2.5 2.5L-9 0L-2.5 -2.5Z',p.l,`transform="translate(${x} ${y}) scale(${i%2?1:.7})"`)).join('')
 +g(P('M-10 318C70 296 120 332 200 316S330 300 410 318V510H-10Z',p.c))+g(P('M-10 348C60 330 140 364 220 346S340 334 410 350V510H-10Z',p.b))+g(P('M-10 386C80 368 130 398 210 384S340 372 410 386V510H-10Z',p.sky))
 +g(T(P('M0 0C-22 -20 -24 -58 0 -84C24 -58 22 -20 0 0Z',p.a)+P('M-4 2C-44 0 -66 -24 -70 -54C-38 -54 -12 -36 -4 2ZM4 2C44 0 66 -24 70 -54C38 -54 12 -36 4 2Z',p.l)+P('M-4 4C-44 18 -78 8 -94 -14C-62 -26 -24 -18 -4 4ZM4 4C44 18 78 8 94 -14C62 -26 24 -18 4 4Z',p.a),'translate(204 352)')),
create:p=>R(0,0,400,500,p.c)+g(R(92,110,188,214,p.paper,2,'transform="rotate(-5 186 217)"'))+T(R(106,126,160,182,p.l)+C(210,180,28,p.a)+P('M106 250C140 220 176 258 210 240S250 226 266 236V308H106Z',p.b)+P('M106 280C150 262 200 290 266 268V308H106Z',p.d),'rotate(-5 186 217)')
 +g(P('M170 364C166 306 236 282 296 300C352 318 352 380 306 388C280 392 290 410 266 420C226 432 174 410 170 364Z',p.sun)+C(214,338,15,p.a)+C(252,322,14,p.d)+C(292,334,14,p.paper)+C(308,360,12,p.b)+C(230,384,14,p.c))
 +g(T(R(-6,-150,12,120,p.ink,5)+R(-8,-34,16,22,p.paper)+P('M-8 -12C-14 10 -6 20 0 36C6 20 14 10 8 -12Z',p.a),'translate(96 366) rotate(-24)')+T(R(-5,-140,10,110,p.a,5)+R(-7,-34,14,20,p.paper)+P('M-7 -14C-12 6 -5 14 0 28C5 14 12 6 7 -14Z',p.d),'translate(132 392) rotate(-8)')),
food:p=>R(0,0,400,500,p.b)+g(R(-10,-10,210,520,p.l))
 +g(C(200,250,124,p.paper))+C(200,250,104,p.sky)
 +g(C(158,222,42,p.sun)+C(158,222,33,p.l))+[0,45,90,135,180,225,270,315].map(a=>T(P('M0 -4C8 -12 8 -24 0 -30C-8 -24 -8 -12 0 -4Z',p.sun),`translate(158 222) rotate(${a})`)).join('')
 +g(leaf(196,322,38,1.3,p.d)+leaf(206,324,74,1.3,p.c)+leaf(192,318,4,1.1,p.d))+g(C(236,206,24,p.a)+C(268,234,20,p.a)+C(250,176,16,p.a))+g(P('M138 286C150 270 186 276 190 298C186 322 146 322 138 286Z',p.paper)+C(164,296,11,p.sun))
 +L('M350 140V250M342 140V176C342 190 358 190 358 176V140',p.paper,6)+L('M350 190V370',p.paper,8)+L('M50 140C36 160 40 200 50 214V370',p.ink,8),
music:p=>R(0,0,400,500,p.d)+g(C(200,240,124,p.ink))+[104,90,76,62].map(r=>C(200,240,r,'none',`stroke="${p.paper}" stroke-opacity=".22" stroke-width="2"`)).join('')+g(C(200,240,44,p.a))+C(200,240,7,p.paper)
 +g(P('M312 116A18 18 0 1 1 330 134L308 282L262 322L252 310L290 272Z',p.sun))
 +g(T(E(0,0,18,13,p.l,'transform="rotate(-20)"')+R(13,-78,7,78,p.l)+P('M13 -78C34 -70 46 -54 38 -30C36 -46 28 -54 13 -58Z',p.l),'translate(74 190)')+T(E(0,0,15,11,p.a,'transform="rotate(-20)"')+R(10,-62,6,62,p.a),'translate(96 382)'))
};
const names={travel:'Travel',road:'Road trips',fitness:'Fitness',money:'Money',career:'Work',learn:'Learning',home:'Home',love:'Love & family',calm:'Calm',create:'Make things',food:'Eat well',music:'Music'};
const ideas={travel:['See somewhere new','Two stamps in my passport'],road:['Take the long way','Drive to the coast'],fitness:['Run my first 10K','Strong, not tired'],money:['Save every month','Money that grows'],career:['Work I am proud of','Ask for the bigger role'],learn:['A book a month','Learn it, then teach it'],home:['A home that feels like us','My own front door'],love:['More tea, less phone','Sundays with family'],calm:['Sleep by eleven','Slow mornings'],create:['Make something weekly','Finish what I start'],food:['Cook at home more','Colour on every plate'],music:['Learn five songs','Play every day']};

/* ---- Drawn sample people. Invented, not real. They stand in for customers' own photos. ---- */
const face=(sk,sh)=>P('M-20 52H20V104C20 118 -20 118 -20 104Z',sh)+P('M-46 -24C-46 -72 46 -72 46 -24C46 26 24 66 0 66C-24 66 -46 26 -46 -24Z',sk)
 +L('M-30 -20C-24 -26 -14 -26 -9 -21M9 -21C14 -26 24 -26 30 -20','#2b1712',4)+L('M-28 -4C-22 2 -14 2 -9 -4M9 -4C14 2 22 2 28 -4','#2b1712',3.4)+L('M1 -6C-1 8 -7 16 -3 20C0 22 4 21 6 19',sh,3.2)
 +P('M-15 36C-8 30 -3 32 0 34C3 32 8 30 15 36C8 48 -8 48 -15 36Z','#a8382f')+L('M-15 36C-6 39 6 39 15 36','#6d1f1c',1.8)+E(-27,18,9,6,'#c8553d','opacity=".28"')+E(27,18,9,6,'#c8553d','opacity=".28"');
const woman=(top='#b4472f')=>P('M-64 -18C-76 -104 76 -104 64 -18C78 40 92 96 70 160H-70C-92 96 -78 40 -64 -18Z','#241412')
 +P('M-132 300C-136 180 -116 138 -60 122L-20 104H20L60 122C116 138 136 180 132 300Z',top)+P('M-34 108C-20 142 20 142 34 108L20 98H-20Z','#b9774f')
 +face('#c98a60','#b0714a')+P('M-48 -16C-46 -62 -10 -70 4 -66C-6 -40 -30 -22 -48 -16ZM4 -66C34 -70 50 -48 48 -14C34 -24 14 -42 4 -66Z','#241412')
 +C(-50,20,7,'#e3b04b')+C(50,20,7,'#e3b04b')+L('M-132 300C-130 210 -122 170 -100 148M132 300C130 210 122 170 100 148','#0002',5)+L('M-58 130C-40 186 40 186 58 130','#0001',4);
const man=(top='#33503f')=>P('M-140 300C-144 180 -116 140 -62 124L-22 104H22L62 124C116 140 144 180 140 300Z',top)+P('M-24 104C-12 124 12 124 24 104L40 118C24 146 -24 146 -40 118Z','#efe4d2')
 +T(face('#b57a52','#9b6340'),'')+P('M-50 -8C-60 -84 -10 -92 12 -84C48 -88 58 -44 50 -8C44 -24 42 -40 30 -46C8 -40 -22 -42 -36 -48C-44 -36 -46 -22 -50 -8Z','#1c1210')+P('M-44 14C-36 58 -14 68 0 68C14 68 36 58 44 14C36 34 26 28 16 28C6 24 -6 24 -16 28C-26 28 -36 34 -44 14ZM-13 37C-6 33 6 33 13 37C6 45 -6 45 -13 37Z','#1c1210','fill-rule="evenodd" opacity=".9"');
const wrap=(w,h,s)=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="s" x2="0" y2="1"><stop stop-color="#f0c08a"/><stop offset=".55" stop-color="#e59a72"/><stop offset="1" stop-color="#b9654d"/></linearGradient><linearGradient id="t" x2="0" y2="1"><stop stop-color="#cfd9c8"/><stop offset="1" stop-color="#e9d3ac"/></linearGradient><filter id="PS" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#2a1410" flood-opacity=".3"/></filter></defs>${s}</svg>`);
const people={
 cut:{w:600,h:800,cutout:true,fx:.5,fy:.37,src:wrap(600,800,T(woman(),'translate(300 300) scale(1.66)'))},
 portrait:{w:600,h:800,fx:.5,fy:.42,src:wrap(600,800,R(0,0,600,800,'url(#s)')+C(430,210,110,'#fbe2b0')+P('M0 470C140 400 300 470 600 390V800H0Z','#8c4a3c')+g(T(woman('#efe4d2'),'translate(290 350) scale(1.45)')))},
 hills:{w:800,h:600,fx:.42,fy:.42,src:wrap(800,600,R(0,0,800,600,'url(#t)')+C(590,150,60,'#fff3d2')+g(P('M-10 360L170 200L290 310L450 150L640 330L820 230V620H-10Z','#7f9685'))+g(P('M-10 420C180 350 420 450 820 360V620H-10Z','#4f6b57'))
   +g(T(P('M-30 -4C-40 60 -36 110 -34 130L-40 230H-12L0 150L14 230H42L34 130C38 100 42 50 30 -4Z','#2d3a4a')+P('M-36 0C-46 50 -42 92 -38 112H38C42 92 46 50 36 0C20 -10 -20 -10 -36 0Z','#d5542f')+P('M-24 6H24V84C24 94 -24 94 -24 84Z','#e6b04c')+P('M-36 6L-84 -52L-72 -62L-24 -12ZM36 6L88 -48L76 -60L24 -12Z','#d5542f')+C(-80,-60,8,'#b57a52')+C(84,-58,8,'#b57a52')+P('M-24 -28C-26 -64 26 -64 24 -28C22 -4 -22 -4 -24 -28Z','#241412')+C(0,-62,13,'#241412'),'translate(336 296) scale(1.05)'))+P('M-10 540C200 500 500 560 820 500V620H-10Z','#33493c'))},
 cafe:{w:640,h:640,fx:.47,fy:.44,src:wrap(640,640,R(0,0,640,640,'#7c5140')+R(60,40,230,300,'#e9c894')+R(168,40,12,300,'#5c392d')+R(60,180,230,12,'#5c392d')+g(C(470,110,54,'#f2c66d'))+L('M470 0V60','#3b241d',6)+g(T(man(),'translate(310 288) scale(1.16)'))+g(R(0,530,640,120,'#d9a877'))+g(P('M420 470H500V520C500 552 420 552 420 520Z','#f6ecdb')+L('M500 484C528 482 526 524 498 524','#f6ecdb',9))+g(P('M90 540L190 490L300 540L200 596Z','#8f2d2a')+P('M96 534L190 486L292 534L200 584Z','#f6ecdb')))},
 pair:{w:800,h:640,fx:.5,fy:.42,src:wrap(800,640,R(0,0,800,640,'url(#s)')+C(400,170,140,'#fbe2b0')+P('M0 430H800V640H0Z','#3f6a70')+L('M40 470H240M420 490H640M110 530H300M560 560H760','#f0c08a',6,'opacity=".7"')+g(T(man('#2d4a5c'),'translate(505 300) scale(1.14)'))+g(T(woman('#e0a23a'),'translate(290 318) scale(1.1)')))}
};
window.VB_ART={art,names,ideas,people,branch,flower,leaf,g};
})();
