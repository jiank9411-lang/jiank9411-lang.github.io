/* Original Chapter 4: the Starlight Express, train no. 0113. */
(()=>{
'use strict';
window.starlightExpress=true;
const checkpoints=[0,4,8,13],stations=['Moonlight Station','Saturn Junction','Capricorn Line'],laneNames=['LEFT','MIDDLE','RIGHT'];
let index=0,station=0,lane=1,trainX=480,elapsed=0,phase='station',route=[],hinted=false,secretTapped=false,delay=0,hazardPassed=false,toast='',toastUntil=0;
const length=()=>route[index]?.early!=null?[3400,3400,3100][station]:[2850,2450,2150][station],lx=n=>250+n*230;
const hazardAt=.46;
const section=()=>Math.min(2,station);
const randomLane=()=>Math.floor(Math.random()*3);
function update(message){skyMessage=message;chapterKey='';sync()}
function flash(message){toast=message;toastUntil=performance.now()+900}
function makeRoute(){route=[];for(let i=0;i<13;i++){let star=randomLane();if(i>1&&route[i-1].star===star&&route[i-2].star===star)star=(star+1)%3;route.push({star,blocked:(star+1+Math.floor(Math.random()*2))%3,early:[5,7,9,11,12].includes(i)?star:null})}}
resetConstellation=function(){skyLit=new Set();skyEdges=new Set();skyHints=3;cosmicMode='hub';cosmicHearts=3;cosmicFailed=false;cosmicPortalReady=false;cosmicCodeOpen=false;cosmicFinishTime=0;cosmicInvulnerable=0;spaceX=1120;spaceY=750;spaceCamX=1240;spaceCamY=1140;phase='station';index=0;station=0;lane=1;trainX=480;elapsed=0;delay=0;hinted=false;secretTapped=false;hazardPassed=false;toast='';toastUntil=0;makeRoute();skyMessage='All aboard the Starlight Express! Collect 13 fallen stars on the way to Capricorn.'};
cosmicIndex=()=>section();
cosmicCount=()=>index;
treasureClue=()=> 'Switch to the track with the golden star before it reaches the train.';
function junctionMessage(){return route[index]?.early!=null?'Meteor first! Dodge it, then return to the golden star track.':'Switch tracks before the star reaches the golden line!'}
function board(){if(phase!=='station')return;unlockEffects();phase='running';cosmicMode='trial';lane=1;trainX=480;elapsed=0;hinted=false;hazardPassed=false;clearInput();update(junctionMessage())}
window.trainChoose=function(n){if(state!=='constellation'||phase!=='running'||cosmicFailed)return;lane=clamp(n,0,2)};
spaceStep=function(dx,dy){if(dx<0)window.trainChoose(0);else if(dx>0)window.trainChoose(2);else if(dy!==0)window.trainChoose(1)};
treasureInspect=function(){if(state!=='constellation')return;if(skyLit.size===6){finishSky();return}if(cosmicFailed){cosmicRetry();return}if(phase==='station')board()};
window.trainTap=function(a,b){if(state!=='constellation')return;if(phase==='station'){if(!secretTapped&&Math.hypot(a-830,b-180)<30){secretTapped=true;spaceX=2070;spaceY=1320;sync();spaceX=1120;spaceY=750;return}if(b>430&&b<580)board();return}if(phase==='running'&&b>125)window.trainChoose(a<365?0:a>595?2:1)};
cosmicDamage=function(reason){if(cosmicFailed)return;cosmicHearts--;if(cosmicHearts<=0){cosmicHearts=0;cosmicFailed=true;phase='failed';clearInput();update(reason+' Out of hearts! Retry this station.')}else{flash(reason+' Keep moving!');update(reason+' Keep moving!')}};
function accept(){index++;rewardTing();hinted=false;hazardPassed=false;elapsed=0;while(skyLit.size<Math.floor(index/4)&&skyLit.size<3)skyLit.add(skyLit.size);for(const [a,b] of skyLinks)if(a<index&&b<index)skyEdges.add(Math.min(a,b)+':'+Math.max(a,b));
 if(index===13){skyLit=new Set([0,1,2,3,4,5]);cosmicFinishTime=performance.now();cosmicPortalReady=false;phase='done';clearInput();update('All 13 stars recovered! Welcome to Capricorn.');return}
 if(index===checkpoints[station+1]){station++;cosmicHearts=3;flash(stations[station]+' • CHECKPOINT SAVED');update('Checkpoint saved! '+index+'/13 stars. '+junctionMessage());return}
 flash('STAR '+index+'/13');update('Star recovered! '+index+'/13. '+junctionMessage())}
cosmicRetry=function(){if(phase==='done')return;index=checkpoints[station];skyLit=new Set(Array.from({length:station},(_,i)=>i));skyEdges=new Set();for(const [a,b] of skyLinks)if(a<index&&b<index)skyEdges.add(Math.min(a,b)+':'+Math.max(a,b));cosmicHearts=3;cosmicFailed=false;phase='running';cosmicMode='trial';lane=1;trainX=480;elapsed=delay=0;hinted=false;hazardPassed=false;clearInput();flash('CHECKPOINT RESTART');update('Checkpoint restarted. Earlier stars are safe. '+junctionMessage())};
skyHint=function(){if(state!=='constellation'||phase!=='running'||!skyHints||hinted)return;skyHints--;hinted=true;update(route[index].early!=null&&!hazardPassed?'This junction: dodge '+laneNames[route[index].early]+', then return to '+laneNames[route[index].star]+'.':'This junction only: choose the '+laneNames[route[index].star]+' track.')};
cosmicTick=function(dt,now){if(state!=='constellation')return;if(phase==='done'){if(!cosmicPortalReady&&now-cosmicFinishTime>2200){cosmicPortalReady=true;uiKey='';sync()}return}if(document.hidden)return;const ms=dt*16.667;trainX+=(lx(lane)-trainX)*Math.min(1,dt*.25);
 if(phase!=='running')return;elapsed+=ms;const p=route[index];if(p.early!=null&&!hazardPassed&&elapsed>=length()*hazardAt){hazardPassed=true;if(lane===p.early){cosmicDamage('Meteor collision!');if(cosmicFailed)return}else{rewardTing();flash('METEOR CLEAR');update('Meteor clear! Now switch to the golden star.')}}if(elapsed>=length()){if(lane===p.star)accept();else{cosmicDamage(lane===p.blocked?'Wrong track — meteor barrier!':'The star passed you!');if(!cosmicFailed){elapsed=0;hazardPassed=false;hinted=false;update('Missed star! Try again while the train keeps moving. '+junctionMessage())}}}};
function planet(x,y,r,c,d){circle(d,x,y,r+6);circle(c,x,y,r);rect(d,x-r+8,y-12,r*2-16,11);rect(d,x-r+18,y+20,r*2-36,8);circle('rgba(255,255,255,.11)',x-r*.28,y-r*.25,r*.42)}
function sky(now){rect('#1a1e38',0,0,960,640);for(let k=0;k<85;k++){let x=(k*127+91)%960,y=(k*173+Math.floor(now*.018)*(1+k%2))%540+92;rect(k%7===0?'#e8cfa5':'#62617f',x,y,k%7===0?4:2,k%7===0?4:2)}planet(104,210,61,'#a39ac9','#5f648a');planet(845,290,69,'#d8a88f','#985e73');g.save();g.translate(845,290);g.rotate(-.32);g.strokeStyle='#e0bd95';g.lineWidth=6;g.beginPath();g.ellipse(0,0,105,22,0,0,Math.PI*2);g.stroke();g.restore();for(let k=0;k<8;k++)rect('#393653',k*149,540+(k%3)*12,105,90)}
function train(x,y,s=1){g.save();g.translate(x,y);g.scale(s,s);
 rect('#262840',-62,-68,124,118);rect('#b76c62',-57,-63,114,107);rect('#d99e77',-52,-60,104,48);rect('#47394d',-43,-54,86,40);rect('#8fbec4',-39,-50,78,32);rect('#b9d9d3',-35,-46,70,4);animal(-13,-51,'Seonghyeon',1.65);rect('#ecc791',-66,-71,132,11);rect('#e5b786',-57,-8,114,8);rect('#f2ca8d',-41,4,82,31);centerAt('0113',0,12,'#49334b',20);rect('#22263b',-61,37,122,8);rect('#7d7187',-47,46,23,10);rect('#7d7187',24,46,23,10);rect('#ffe4a3',-50,7,8,10);rect('#ffe4a3',42,7,8,10);g.restore()}
function track(n,t){const x=lx(n),far=480+(n-1)*72;for(const d of [-43,43])line('#887f9f',far+d*.25,170,x+d,575,7);for(let j=0;j<12;j++){let a=(j/12+t)%1,y=170+405*a*a,xx=far+(x-far)*a*a,w=10+53*a*a;line('#514b6c',xx-w,y,xx+w,y,3+4*a)}}
function sign(x,y,kind,scale){if(kind==='star'){circle('rgba(255,218,133,.19)',x,y,33*scale);starShape(x,y,10*scale,'#ffdc87')}else if(kind==='meteor'){circle('#75475f',x,y,22*scale);rect('#c17e88',x-17*scale,y-9*scale,11*scale,10*scale);line('#f1b1a5',x-9*scale,y-9*scale,x+9*scale,y+9*scale,4*scale);line('#f1b1a5',x+9*scale,y-9*scale,x-9*scale,y+9*scale,4*scale)}else{circle('#434461',x,y,13*scale);line('#9290a8',x-7*scale,y,x+7*scale,y,3*scale)}}
function hud(){rect('#26223b',0,0,960,92);rect('#7d6380',0,89,960,3);text('STARLIGHT EXPRESS 0113',20,12,'#ffe7ad',24,true);text('STARS '+index+'/13  •  STATION '+(station+1)+'/3',20,48,'#f6e0d0',17,true);text('♥'.repeat(cosmicHearts)+'♡'.repeat(3-cosmicHearts),440,48,'#ed9bae',20,true);capricornChart(565,12,190,67,index);rect('#685475',785,14,155,43);text('HINT '+skyHints+'/3',803,25,'#fff0da',18,true)}
drawCosmicWorld=function(now){sky(now);spaceCamX=1240;spaceCamY=1140;
 if(phase==='station'){rect('#302c48',40,302,880,250);outline('#a78c9f',40,302,880,250,4);rect('#d8aa7d',40,302,880,13);for(let n=0;n<3;n++){rect('#5f526d',72+n*305,330,205,80);centerAt(['MOONLIGHT','SATURN','CAPRICORN'][n],174+n*305,353,n===station?'#ffe6b4':'#a9a2b9',19);centerAt(n<station?'COMPLETE':n===station?'DEPARTING':'NEXT STOP',174+n*305,380,'#e7d5c5',13)}center(stations[station],120,'#ffe3a6',30,true);center('A ticket to the birthday sky',161,'#dac9e0',17);train(480,472,1.1);rect('#e6bd8c',318,543,324,36);center('BOARD TRAIN [E]',550,'#3b3045',19,true);
 }else{for(let n=0;n<3;n++)track(n,(now*.00055)%1);line('#ffe2a3',160,475,800,475,5);
 const p=route[Math.min(index,12)],t=phase==='running'?clamp(elapsed/length(),0,1):0,early=p.early!=null&&!hazardPassed;
 const starT=p.early==null?t:Math.max(0,(t-hazardAt)/(1-hazardAt)),py=170+305*starT,scale=.6+.65*starT;
 for(let n=0;n<3;n++){const xx=480+(n-1)*(72+158*starT);sign(xx,py,n===p.star?'star':n===p.blocked?'meteor':'empty',scale);if(hinted&&n===p.star)outline('#ffe7b1',xx-36*scale,py-36*scale,72*scale,72*scale,3)}
 if(early){const m=clamp(t/hazardAt,0,1),xx=480+(p.early-1)*(72+158*m);sign(xx,215+260*m,'meteor',.85+.55*m);if(phase==='running'){rect('#593b57',290,150,380,34);center('DODGE METEOR FIRST!',157,'#ffd0c0',18,true)}}
 for(let n=0;n<3;n++){rect(n===lane?'#82718e':'#433d59',lx(n)-91,597,182,32);centerAt(laneNames[n],lx(n),603,n===lane?'#ffe5aa':'#cfbdd7',17)}train(trainX,527,1);if(phase==='failed'){rect('#302641',235,248,490,80);outline('#e6be93',235,248,490,80,3);center('STATION RETRY',274,'#ffe3aa',25,true)}}
 hud();if(phase==='running'){rect('#46415f',275,105,410,13);rect('#e6b77e',275,105,410*Math.max(0,1-elapsed/length()),13);center('JUNCTION '+(index+1)+'/13',127,'#e6d3e1',16,true);if(now<toastUntil){rect('#37334e',195,553,570,34);center(toast,561,'#ffe3aa',17,true)}}
};
skyControls=function(panel,el,button,group,next){
 if(skyLit.size===6){el('h2','Arrived at Capricorn!');el('p','The Starlight Express restored all 13 stars. Your birthday party awaits.');if(cosmicPortalReady)next('STEP THROUGH THE PORTAL',finishSky);return}
 el('h2','Chapter 4 • The Starlight Express');el('p',phase==='station'?'Board train 0113. Switch onto the golden star track before it reaches the train. Avoid the red meteor barriers. Later junctions require two quick switches. The train runs continuously through all three stations.':'Choose LEFT, MIDDLE or RIGHT. Match the golden star at the arrival line. From Saturn, dodge an early meteor before returning for the star. A collision or missed star costs one heart; the train keeps moving until you run out of hearts.');el('p',skyMessage);el('p','Stars '+index+'/13 • Hearts '+cosmicHearts+'/3 • '+skyHints+' hints left');if(!cosmicFailed&&phase!=='station')next('RESTART THIS STATION',cosmicRetry)
};
})();
