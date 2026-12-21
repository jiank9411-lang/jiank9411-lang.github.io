/* Chapter 4: four fictional memory worlds and the lost Capricorn. */
(()=>{
'use strict';
const eras=[
 {title:'Childhood',sub:'The Birthday Room',count:3,x:380,y:330,color:'#d98aa1',dark:'#55384f',clue:'Find three little keepsakes. Inspect the object that matches each clue.'},
 {title:'Pre-debut',sub:'The Rehearsal Tape',count:3,x:1780,y:320,color:'#7cbaa9',dark:'#30475b',clue:'Read the rehearsal sheet. Play its three sounds in the same order.'},
 {title:'Present',sub:'The Light of the Stage',count:3,x:1770,y:1150,color:'#ddaf75',dark:'#513b61',clue:'Catch three wandering light fragments. Avoid the dark spotlights.'},
 {title:'Future',sub:'The Unwritten Sky',count:4,x:450,y:1140,color:'#ab9ce4',dark:'#313455',clue:'Navigate the clockwork maze. Recover four stars without touching time glitches.'}
];
const exit={x:1120,y:750},sum=[0,3,6,9,13];
let props=[],pattern=[],progress=0,paths=[],riftHint=null,riftFlash=0,riftHeart=0;
const iEra=()=>Math.min(4,skyLit.size),hub=()=>cosmicMode==='hub',goal=()=>eras[iEra()]||exit;
const near=(p,d=75)=>Math.hypot(spaceX-p.x,spaceY-p.y)<d;
const title=()=>hub()?'THE TIME RIFT':eras[iEra()].sub.toUpperCase();
const clues=[
 {id:'toy',r:'I wear a blue helmet and have a little beak.'},
 {id:'cake',r:'Candles glow on me when birthdays arrive.'},
 {id:'photo',r:'I keep a happy moment even after the day has passed.'}
];
const objNames={toy:'Pororo',cake:'Birthday cake',photo:'Memory photo',book:'Storybook',hat:'Party hat',teddy:'Teddy',guitar:'Guitar',drum:'Drum',keys:'Keyboard',mic:'Microphone',bell:'Bell',sheet:'Rehearsal sheet'};
const colors=['#e9aaad','#c7b1e0','#a1dbcc','#f4d28f','#9db8e7'];
const arrange=[[210,265],[710,265],[1190,265],[240,650],[720,650],[1190,650]];
const soundIds=['guitar','drum','keys','mic','bell'];
function riftReset(){skyLit=new Set();skyEdges=new Set();skyHints=3;cosmicMode='hub';cosmicFailed=false;cosmicHearts=3;cosmicStars=[];cosmicWalls=[];cosmicHazards=[];cosmicBeacons=[];cosmicPortals=eras.map(e=>({x:e.x,y:e.y}));spaceX=exit.x;spaceY=exit.y;spaceHintUntil=0;cosmicFinishTime=0;cosmicPortalReady=false;cosmicCodeOpen=false;cosmicInvulnerable=0;props=[];pattern=[];progress=0;paths=[];riftHint=null;riftFlash=0;skyMessage='Four time portals hold the lost stars. Visit Childhood first.'}
resetConstellation=riftReset;
cosmicIndex=()=>iEra();
cosmicCount=()=>skyLit.size===6?13:sum[iEra()]+(hub()?0:progress);
treasureGoal=goal;
treasureClue=()=>iEra()<4?'Follow the golden compass to '+eras[iEra()].title+'.':'All 13 stars found! Return to the central clock gate.';
function setup(retry=false){const i=iEra();if(i>=4)return;cosmicMode='trial';cosmicFailed=false;cosmicHearts=3;cosmicInvulnerable=0;cosmicClock=0;cosmicWalls=[];cosmicHazards=[];cosmicStars=[];cosmicBeacons=[];spaceHintUntil=0;riftHint=null;riftFlash=0;progress=0;props=[];pattern=[];paths=[];spaceX=720;spaceY=450;
 if(i===0){
   const ids=cosmicShuffle(['toy','cake','photo','book','hat','teddy']);props=arrange.map(([x,y],j)=>({x,y,id:ids[j]}));pattern=cosmicShuffle(clues.map(c=>c.id));skyMessage='Riddle 1: '+clues.find(c=>c.id===pattern[0]).r;
 }else if(i===1){
   props=[...arrange.slice(0,5).map(([x,y],j)=>({x,y,id:soundIds[j]})),{x:1190,y:650,id:'sheet'}];pattern=cosmicShuffle(soundIds).slice(0,3);skyMessage='Inspect the rehearsal sheet, then remember the three-sound sequence.';
 }else if(i===2){
   paths=[{x:320,y:260,a:100,b:90,phase:0},{x:1110,y:280,a:95,b:115,phase:2.1},{x:720,y:710,a:145,b:60,phase:4.2}];cosmicStars=paths.map((p,id)=>({x:p.x,y:p.y,id,found:false}));skyMessage='Three starlights are moving across the stage. Walk close to catch them.';
 }else{
   spaceX=120;spaceY=450;
   cosmicWalls=[[310,0,44,660],[650,220,44,680],[1000,0,44,625]];
   cosmicStars=[[480,130],[520,780],[835,755],[1260,160]].map(([x,y],id)=>({x,y,id,found:false}));skyMessage='Follow the winding corridors. Collect the four stars; the earlier eras are safe.';
 }
 clearInput();uiKey='';chapterKey='';sync();
}
trialSetup=setup;
cosmicRetry=function(){if(!hub())setup(true)};
spaceStep=function(dx,dy){if(skyLit.size===6||cosmicFailed)return;if(hub()){spaceX=clamp(spaceX+dx*1.9,35,SPACE_W-35);spaceY=clamp(spaceY+dy*1.9,35,SPACE_H-35)}else {cosmicMoveTrial(dx*1.35,dy*1.35)}};
cosmicDamage=function(reason){if(cosmicInvulnerable>0||cosmicFailed)return;cosmicHearts--;cosmicInvulnerable=85;skyMessage=reason+' • '+cosmicHearts+' hearts left.';if(!cosmicHearts){cosmicFailed=true;clearInput();skyMessage='Out of hearts! Retry this memory. Previous eras are safe.'}sync()};
function completed(){const i=iEra();skyLit.add(i);for(const [a,b] of skyLinks)if(a<sum[i+1]&&b<sum[i+1])skyEdges.add(Math.min(a,b)+':'+Math.max(a,b));cosmicMode='hub';cosmicStars=[];cosmicWalls=[];cosmicHazards=[];cosmicFailed=false;cosmicHearts=3;cosmicInvulnerable=0;progress=0;spaceX=eras[i].x;spaceY=eras[i].y;spaceHintUntil=0;skyMessage='Memory restored! '+sum[i+1]+'/13 stars. '+treasureClue();clearInput();rewardTing();chapterKey='';uiKey='';sync()}
function gain(){progress++;riftHint=null;spaceHintUntil=0;rewardTing();if(progress===eras[iEra()].count){completed();return true}sync();return false}
function starPosition(p,t){return {x:p.x+Math.sin(t*.003+p.phase)*p.a,y:p.y+Math.cos(t*.0023+p.phase)*p.b}}
function glitches(i,t){return i===2?[{x:480+Math.sin(t*.004)*210,y:450,r:40},{x:1040,y:520+Math.sin(t*.003+2)*245,r:38}]:i===3?[{x:520,y:450+Math.sin(t*.003)*210,r:34},{x:840,y:450+Math.sin(t*.0025+1)*190,r:32},{x:1230,y:520+Math.sin(t*.0034)*220,r:32}]:[]}
cosmicTick=function(dt,now){if(state!=='constellation')return;if(skyLit.size===6){if(!cosmicPortalReady&&now-cosmicFinishTime>2200){cosmicPortalReady=true;uiKey='';sync()}return}if(hub()||cosmicFailed||document.hidden)return;cosmicClock+=dt*4;cosmicInvulnerable=Math.max(0,cosmicInvulnerable-dt);const i=iEra();if(i<2)return;
 if(i===2)cosmicStars.forEach((p,j)=>{if(!p.found)Object.assign(p,starPosition(paths[j],cosmicClock))});
 for(const p of glitches(i,cosmicClock))if(near(p,p.r+18)){cosmicDamage(i===2?'A dark spotlight hit':'A time glitch hit');break}
 if(cosmicFailed)return;
 for(const p of cosmicStars)if(!p.found&&near(p,45)){p.found=true;skyMessage='Star recovered! '+(cosmicCount()+1)+'/13';if(gain())return}
};
treasureInspect=function(){if(state!=='constellation')return;if(skyLit.size===6){finishSky();return}if(cosmicFailed){cosmicRetry();return}
 if(hub()){const target=goal();if(!near(target,105)){skyMessage='Walk to the glowing time portal before entering.';sync();return}if(iEra()===4){skyLit.add(4);skyLit.add(5);cosmicFinishTime=performance.now();cosmicPortalReady=false;clearInput();rewardTing();uiKey='';chapterKey='';sync();return}setup();return}
 const i=iEra();if(i>=2){skyMessage='Walk close to the glowing fragments to pick them up.';sync();return}
 const p=props.filter(p=>!p.done).sort((a,b)=>Math.hypot(a.x-spaceX,a.y-spaceY)-Math.hypot(b.x-spaceX,b.y-spaceY))[0];
 if(!p||!near(p,90)){skyMessage='Move close to an object and press E / Inspect.';sync();return}
 if(i===1&&p.id==='sheet'){riftFlash=performance.now()+6500;skyMessage='Rehearsal tape: '+pattern.map(k=>objNames[k]).join(' → ');sync();return}
 if(p.id!==pattern[progress]){cosmicDamage(i===0?'Not this keepsake':'Wrong sound — check the rehearsal sheet');return}
 p.done=true;const ended=gain();if(ended)return;skyMessage=i===0?'Riddle '+(progress+1)+': '+clues.find(c=>c.id===pattern[progress]).r:'Sound '+progress+'/3 restored. Play the next sound from the tape.';sync();
};
function hintTarget(){if(hub())return goal();if(iEra()<2)return props.find(p=>p.id===pattern[progress]);return cosmicStars.find(p=>!p.found)}
skyHint=function(){if(state!=='constellation'||!skyHints||skyLit.size===6||cosmicFailed)return;const p=hintTarget();if(!p)return;skyHints--;riftHint=p;spaceHintUntil=performance.now()+16000;skyMessage=hub()?'Follow the arrow to '+(eras[iEra()]?.title||'the final clock gate')+'.':iEra()<2?'Hint for this memory: '+objNames[p.id]+'.':'Hint: follow the arrow to one missing star.';sync()};
function drawGrid(w,h,base,accent){rect(base,0,0,w,h);for(let x=0;x<w;x+=48)line(accent,x,0,x,h,1);for(let y=0;y<h;y+=48)line(accent,0,y,w,y,1)}
function littleClock(x,y,r,col='#e6bb8c'){circle('#25233c',x,y,r+5);circle(col,x,y,r);circle('#3b3652',x,y,r-6);for(let i=0;i<12;i++){let a=i*Math.PI/6;rect(col,x+Math.sin(a)*(r-11)-2,y+Math.cos(a)*(r-11)-2,4,4)}line(col,x,y,x,y-r*.5,3);line(col,x,y,x+r*.43,y+r*.15,3)}
function portal(e,n,now){const active=iEra()===n,clear=iEra()>n;littleClock(e.x,e.y,76,active?e.color:'#77728f');cosmicGate(e.x,e.y,48,now,active);if(clear)starShape(e.x,e.y,9,e.color);if(active){outline('#ffe2a0',e.x-92,e.y-92,184,184,3)}centerAt(e.title.toUpperCase(),e.x,e.y+94,active?'#ffe5af':'#aaa3c0',22);centerAt(clear?'RESTORED':active?'ENTER [E]':'LOCKED',e.x,e.y+124,'#f7e7d6',15)}
function objectArt(p,i){const {x,y,id}=p;const col=i===0?'#6c4661':'#354e61';rect('#201f35',x-62,y-48,124,104);rect(p.done?'#607f70':col,x-58,y-44,116,94);outline(p.done?'#b7e2b8':'#efc7a6',x-58,y-44,116,94,3);
 const c=p.done?'#b7e2b8':'#ffe6a4';
 if(id==='toy'){circle('#6c9fc5',x,y-4,28);rect('#f0d7a0',x-21,y-13,42,20);circle('#33304b',x-9,y-3,4);circle('#33304b',x+9,y-3,4);rect('#e09555',x-7,y+4,14,8);rect('#edd07e',x-25,y-29,50,6)}
 else if(id==='cake'){rect('#d78c9c',x-32,y-1,64,25);rect('#fff0cf',x-32,y-4,64,9);for(const n of [-19,0,19]){rect('#e4bc7e',x+n,y-19,4,16);starShape(x+n+2,y-23,2,c)}}
 else if(id==='photo'){rect('#ebc4a2',x-28,y-32,56,65);rect('#45364d',x-22,y-25,44,43);animal(x-9,y-21,'Seonghyeon',1.3);rect('#a66b72',x-17,y+23,34,4)}
 else if(id==='book'||id==='sheet'){rect('#f3ddc5',x-30,y-28,60,54);line('#8f6f86',x,y-26,x,y+25,2);for(let j=0;j<4;j++){line('#ab8394',x-23,y-17+j*10,x-5,y-17+j*10);line('#ab8394',x+5,y-17+j*10,x+23,y-17+j*10)}}
 else if(id==='hat'){polygon('#e6b1c4',[[x-30,y+24],[x,y-32],[x+30,y+24]]);starShape(x,y-33,4,c)}
 else if(id==='teddy'){circle('#b38b70',x-21,y-17,12);circle('#b38b70',x+21,y-17,12);circle('#cea382',x,y-4,25);circle('#342e43',x-9,y-3,3);circle('#342e43',x+9,y-3,3)}
 else if(id==='guitar'){g.save();g.translate(x,y);g.rotate(.45);circle('#dcb178',0,13,17);circle('#dcb178',0,-4,13);rect('#c38d64',-4,-31,8,36);circle('#493341',0,9,6);line('#fff6d4',0,-30,0,24);g.restore()}
 else if(id==='drum'){rect('#bb748b',x-28,y-15,56,37);rect('#f0d4a2',x-30,y-18,60,11);rect('#f0d4a2',x-30,y+18,60,6);for(let n=-20;n<=20;n+=20)line('#e8bdab',x+n,y-8,x-n/3,y+18,2)}
 else if(id==='keys'){rect('#29253a',x-36,y-18,72,38);for(let n=0;n<8;n++){rect('#f1e1cc',x-32+n*8,y-11,7,25);if(n%3!==2)rect('#3a3249',x-27+n*8,y-11,4,14)}}
 else if(id==='mic'){circle('#bdc6df',x,y-15,15);rect('#c8b5cd',x-5,y-1,10,28);line('#d5d2e5',x-10,y-19,x+10,y-19,2)}
 else if(id==='bell'){polygon('#ead18b',[[x-24,y+17],[x-16,y-13],[x,y-27],[x+16,y-13],[x+24,y+17]]);circle('#e8d49a',x,y+23,6)}
 centerAt(objNames[id],x,y+35,c,15);if(p.done)starShape(x+48,y-38,5,'#b7e2b8');
}
function decor(i){if(i===0){drawGrid(TRIAL_W,TRIAL_H,'#b98d99','#c99ba1');for(let x=0;x<1440;x+=192){rect('#e2bfc0',x,60,170,28);rect('#9d6f89',x,55,170,5)}rect('#78516b',500,320,440,250);rect('#e6b8bf',510,330,420,230);for(let n=0;n<8;n++)rect('#f2ccce',520+n*50,339,5,210);for(let k=0;k<7;k++){starShape(80+k*210,89,4,'#f0d5ab');}centerAt('BIRTHDAY MEMORIES',720,384,'#78445f',24);centerAt('A room from a small, imagined childhood',720,425,'#84536b',15)}
 else if(i===1){drawGrid(TRIAL_W,TRIAL_H,'#344c61','#3b586d');for(let x=28;x<1440;x+=150){rect('#29374d',x,65,125,70);for(let j=0;j<4;j++)rect('#4d7580',x+5+j*30,70,22,56)}rect('#22364c',460,330,520,205);outline('#8fc4b7',460,330,520,205,4);centerAt('REHEARSAL STUDIO',720,373,'#b4e3d6',27);centerAt('CHOOSE EACH SOUND IN ORDER',720,418,'#e9e0c7',15);for(let x=80;x<1370;x+=95)rect('#8faaa7',x,850,60,5)}
 else if(i===2){drawGrid(TRIAL_W,TRIAL_H,'#3a2e50','#49385c');for(let k=0;k<8;k++){rect('#30223f',k*190,80,175,150);rect('#9e5a86',k*190+18,90,24,100)}rect('#513c64',170,250,1100,500);outline('#d4a06f',170,250,1100,500,5);for(let k=0;k<14;k++){starShape(84+k*95,810,3,'#d4aa81');}centerAt('LIGHTS ON!',720,100,'#edc99b',28)}
 else{drawGrid(TRIAL_W,TRIAL_H,'#242e50','#2e4064');for(let k=0;k<18;k++){const x=(k*239+110)%1380,y=(k*163+100)%820;starShape(x,y,2,'#726dba')}for(const [x,y,w,h] of cosmicWalls){rect('#50527e',x,y,w,h);rect('#8086b4',x+4,y+4,6,h-8);rect('#303451',x+w-6,y+4,4,h-8)}for(const [x,y] of [[180,100],[540,450],[850,180],[1220,700]])littleClock(x,y,23,'#ad9bd9')}
}
drawCosmicWorld=function(now){const w=hub()?SPACE_W:TRIAL_W,h=hub()?SPACE_H:TRIAL_H;spaceCamX=clamp(spaceX-480,0,w-960);spaceCamY=clamp(spaceY-330,0,h-640);g.save();g.translate(-spaceCamX,-spaceCamY);
 if(hub()){rect('#191c36',0,0,w,h);for(let k=0;k<200;k++){const x=(k*137+43)%w,y=(k*211+61)%h;rect(k%7===0?'#dfc8a5':'#555772',x,y,k%7===0?5:2,k%7===0?5:2)}for(const e of eras)line('#404260',exit.x,exit.y,e.x,e.y,5);littleClock(exit.x,exit.y,105,'#d8ad82');cosmicGate(exit.x,exit.y,61,now,iEra()===4);centerAt('THE CLOCK GATE',exit.x,exit.y+120,'#e6c99d',22);eras.forEach((e,n)=>portal(e,n,now));}
 else{const i=iEra();decor(i);for(const p of props){objectArt(p,i);if(!p.done&&near(p,90))outline('#fff2b8',p.x-66,p.y-52,132,112,3)}
 for(const p of cosmicStars)if(!p.found){circle('rgba(255,210,156,.15)',p.x,p.y,30);starShape(p.x,p.y,7,'#ffe3a1')}
 for(const p of glitches(i,cosmicClock)){circle('#a86b9e',p.x,p.y,p.r);circle('#3c2c54',p.x,p.y,p.r-8);for(let j=0;j<4;j++){rect('#d694bd',p.x-14+j*8,p.y-8+(j%2)*11,6,7)}}}
 cosmicPlayer(now);g.restore();
 const target=hub()?goal():(now<spaceHintUntil?riftHint:null);if(target){const a=Math.atan2(target.y-spaceY,target.x-spaceX),x=clamp(spaceX-spaceCamX+Math.cos(a)*82,24,936),y=clamp(spaceY-spaceCamY+Math.sin(a)*82,108,584);polygon('#ffdc92',[[x+Math.cos(a)*17,y+Math.sin(a)*17],[x+Math.cos(a+2.5)*14,y+Math.sin(a+2.5)*14],[x+Math.cos(a-2.5)*14,y+Math.sin(a-2.5)*14]])}
 rect('#27233b',0,0,960,92);rect('#675675',0,89,960,3);text(title(),20,12,'#ffe4ad',25,true);text('STARS '+cosmicCount()+'/13  •  ERAS '+Math.min(4,skyLit.size)+'/4',20,49,'#f1dfd1',17,true);
 if(!hub()){text('♥'.repeat(cosmicHearts)+'♡'.repeat(3-cosmicHearts),425,48,'#f4acbe',22,true)}
 capricornChart(575,12,190,66,cosmicCount());rect('#6b567a',785,14,155,43);text('HINT '+skyHints+'/3',801,25,'#fff0da',18,true);
 rect('#28233c',10,588,940,42);let short=skyMessage||treasureClue();if(short.length>108)short=short.slice(0,105)+'…';text(short,22,600,'#f4e3d5',15);
 if(!hub()&&iEra()===1&&now<riftFlash){rect('#25273d',238,111,484,64);outline('#c2e5d1',238,111,484,64,3);centerAt(pattern.map(p=>objNames[p]).join(' · '),480,132,'#ffdfac',19)}
};
skyControls=function(panel,el,button,group,next){
 if(skyLit.size===6){el('h2','The constellation is restored!');el('p','The 13 memories became the stars of Capricorn. The clock gate leads back to the birthday party.');if(cosmicPortalReady)next('STEP THROUGH THE PORTAL',finishSky);return}
 const i=iEra();el('h2',hub()?'Chapter 4 • The Time Rift':eras[i].title+' • '+eras[i].sub);
 el('p',hub()?'Four imagined worlds hold the pieces of a birthday sky. Enter the glowing portals in chronological order.':eras[i].clue);
 if(!hub()&&i===0&&!cosmicFailed)el('p','RIDDLE '+(progress+1)+'/3: '+clues.find(c=>c.id===pattern[progress])?.r);
 if(!hub()&&i===1&&!cosmicFailed)el('p','Sounds restored: '+progress+'/3. The rehearsal sheet is one of the objects in the room.');
 el('p',skyMessage);el('p',cosmicCount()+'/13 stars • '+skyHints+' hints remaining'+(!hub()?' • Hearts '+cosmicHearts+'/3':''));
 if(cosmicFailed)next('RETRY THIS MEMORY',cosmicRetry);else if(!hub())next('RESTART THIS MEMORY',cosmicRetry);
};
})();
