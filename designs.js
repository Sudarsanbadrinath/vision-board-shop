/* The ready-made designs people can browse. The gallery pictures and the real boards both come from this list. */
(function(){
const G=(...a)=>a.map(([id,text])=>({id,text}));
const g1=G(['travel','See somewhere new'],['career','Work I am proud of'],['home','My own front door'],['learn','A book a month'],['money','Save every month'],['calm','Slow mornings']),
g2=G(['fitness','Run my first 10K'],['road','Take the long way'],['career','Ask for the bigger role'],['travel','See snow again'],['food','Cook at home more'],['money','Save every month']),
g3=G(['love','Sundays with family'],['calm','Sleep by eleven'],['create','Finish what I start'],['food','Colour on every plate'],['music','Learn five songs'],['travel','See the sea']),
g4=G(['create','Make something weekly'],['learn','Finish the course'],['fitness','Stronger by June'],['home','A room I love'],['love','Call home more']),
g5=G(['money','Six months saved'],['career','My own business'],['learn','Learn to invest'],['road','One big road trip'],['fitness','Move every day']);
const W='w',M='m';
/* style, layout, name, feeling tags, colour set, person, main photo, goals, name on board, line, extras */
const D=[
['magazine','star','Cover star',['clean','bold'],0,W,'full',g1,'Tara','her most beautiful year'],
['magazine','mix','Tear sheets',['clean','playful'],1,M,'cut',g2,'Arjun','no small plans',{edges:'torn'}],
['magazine','page','The editor',['clean','calm'],2,W,'full',g4,'Tara','edit, then begin'],
['collage','star','Cut and kept',['warm','playful'],0,W,'cut',g1,'Tara','the year I stop waiting'],
['collage','mix','Kitchen table',['warm','playful'],1,W,'cut',g3,'Tara','made by hand, on purpose'],
['collage','page','Paper trail',['warm','calm'],2,null,null,g4,'Noor','small steps, every day'],
['golden','star','Last light',['dark','bold'],0,M,'full',g2,'Arjun','build it, then rest'],
['golden','mix','Amber reel',['dark','warm'],1,M,'cut',g5,'Arjun','the long way is fine',{edges:'polaroid'}],
['golden','page','Night drive',['dark','clean'],2,M,'face',g5,'Arjun','quiet, steady, rich'],
['bloom','star','Petal arch',['soft','calm'],0,W,'face',g3,'Tara','soft, rested, glowing'],
['bloom','mix','Pressed flowers',['soft','playful'],1,W,'cut',g3,'Tara','let it grow'],
['bloom','page','Garden letter',['soft','calm'],2,null,null,g1,'Mira','bloom in my own time'],
['desi','star','Jharokha',['festive','bold'],0,W,'cut',g1,'Tara','a house full of light'],
['desi','mix','Marigold',['festive','playful'],1,W,'face',g3,'Tara','celebrate the small wins'],
['desi','page','Palace steps',['festive','warm'],2,M,'cut',g2,'Arjun','one step, then the next'],
['retro','star','Sunburst',['bold','warm'],0,W,'cut',g4,'Tara','turn it up'],
['retro','mix','Mixtape',['bold','playful'],1,null,null,g2,'Kabir','side A, track one'],
['retro','page','Big plans',['bold','warm'],2,M,'face',g5,'Arjun','bigger than last year'],
['coast','star','Salt air',['calm','clean'],0,W,'full',g3,'Tara','lighter, slower, further'],
['coast','mix','Postcards home',['calm','playful'],1,W,'face',g1,'Tara','wish you were here',{edges:'polaroid'}],
['coast','page','Tide table',['calm','clean'],2,null,null,g3,'Zoya','in, out, and again'],
['news','star','Front page',['clean','bold'],0,M,'cut',g5,'Arjun','local man does it all'],
['news','mix','Cuttings',['playful','bold'],2,W,'full',g4,'Tara','read all about it',{edges:'torn'}],
['news','page','Late edition',['dark','clean'],1,M,'full',g5,'Arjun','good news only']
].map(([style,layout,name,tags,colour,who,hero,goals,person,headline,more])=>({id:style+'-'+layout,style,layout,name,tags,colour,who,hero,goals,person,headline,...(more||{})}));
window.VB_DESIGNS=D;
window.VB_FEELS={warm:'Warm',calm:'Calm',bold:'Bold',soft:'Soft',playful:'Playful',clean:'Clean',dark:'Dark',festive:'Festive'};
/* the sample order behind one gallery picture */
window.VBDesignOrder=(d,P,size)=>{const w=d.who==='w',a=w?(d.hero==='face'?P.hat:P.handbag):P.jacket,b=w?(d.hero==='face'?P.handbag:P.hat):P.jacket,g=d.goals;
 const photos=!d.who?[]:[{...a,mode:d.hero},...(w?[{...b,mode:'full',goal:g[1].id},{...P.hat,mode:'face',goal:g[g.length-1].id}]:[{...b,mode:d.hero==='face'?'cut':'face',goal:g[g.length-1].id}])];
 return{style:d.style,layout:d.layout,edges:d.edges,letters:d.letters,colour:d.colour,name:d.person,headline:d.headline,word:'begin',year:'2027',goals:g,photos,size}};
})();
