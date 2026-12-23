/* Birthday bakery: five custom decorations, saved into the actual finale. */
(()=>{
'use strict';
chapterStates.push('bakery');
const flavors=['Vanilla sponge','Chocolate sponge','Strawberry sponge'], sponges=['#edc186','#a16b56','#eaa2a8'];
const frostNames=['Peach','Lavender','Mint','Cream'], frosting=['#f4ab8c','#ceb4e8','#a9d8c0','#fff0cc'];
const toppings=['Strawberry','Star','Blueberry','Heart','Little fox'];
const candleNames=['Gold','Pink','Blue'], candles=['#f3cf78','#ec9eb4','#a3cbe8'];
const messages=['HAPPY BIRTHDAY','SEONGHYEON','0113'];
const fresh=()=>({flavor:0,frost:0,slots:Array(5).fill(null),selected:1,candle:0,message:0,done:false});
let recipe=fresh(),enterParty=null,flash=-1,flashUntil=0;
const oldDraw=drawChapter,oldSync=syncChapter,oldCake=drawCake,oldReset=resetChapters,oldRetry=retryCurrentStage;
const count=()=>recipe.slots.filter(v=>v!==null).length;
function update(){chapterKey='';sync()}
function choose(key,value){if(state!=='bakery')return;const lists={flavor:flavors,frost:frostNames,selected:toppings,candle:candles,message:messages};if(!lists[key]||!Number.isInteger(value)||value<0||value>=lists[key].length)return;recipe[key]=value;update()}
function place(i){if(state!=='bakery'||!Number.isInteger(i)||i<0||i>4)return;recipe.slots[i]=recipe.selected;flash=i;flashUntil=performance.now()+480;rewardTing();update()}
function undo(){if(state!=='bakery')return;recipe.slots.fill(null);flash=-1;update()}
function finish(){if(state!=='bakery'||count()!==5||!enterParty)return;recipe.done=true;rewardTing();clearInput();const go=enterParty;enterParty=null;go('stage');msg='Martin: Your cake looks wonderful! Time to make a wish.';sync()}
window.startBirthdayBakery=function(go){recipe=fresh();enterParty=go;flash=-1;stopMusic();clearInput();state='bakery';chapterKey='';uiKey='';sync()};
window.bakeryTap=function(x,y){if(state!=='bakery')return;for(let i=0;i<5;i++){const a=480+(-96+i*48)*2;if(Math.abs(x-a)<=46&&((y>=195&&y<=320)||(y>=490&&y<=535))){place(i);return}}};
resetChapters=function(){recipe=fresh();enterParty=null;flash=-1;return oldReset()};
retryCurrentStage=function(){if(state==='bakery'){recipe=fresh();flash=-1;update();return}return oldRetry()};
function topping(t,x,y){
 if(t===0){rect('#a54860',x-9,y-7,18,13);rect('#e77d89',x-7,y-9,14,16);rect('#e77d89',x-4,y+7,8,4);rect('#80a96a',x-6,y-12,12,5);rect('#ffe4a5',x-4,y-2,2,2);rect('#ffe4a5',x+4,y+2,2,2)}
 else if(t===1)starShape(x,y,3,'#f7cf70');
 else if(t===2){rect('#4e659a',x-9,y-6,10,12);rect('#6e83bd',x-8,y-8,8,7);rect('#4e659a',x,y-3,10,12);rect('#a3ade0',x+2,y-5,6,4)}
 else if(t===3){rect('#e27a9a',x-10,y-7,8,8);rect('#e27a9a',x+2,y-7,8,8);rect('#e27a9a',x-10,y-3,20,7);rect('#e27a9a',x-6,y+4,12,4);rect('#e27a9a',x-3,y+8,6,3);rect('#ffd2d7',x-7,y-5,3,3)}
 else if(t===4){rect('#b96b45',x-10,y-10,5,9);rect('#b96b45',x+5,y-10,5,9);rect('#e68b43',x-10,y-4,20,12);rect('#fff0c8',x-7,y+2,14,7);rect('#45313d',x-6,y,2,2);rect('#45313d',x+4,y,2,2);rect('#45313d',x-1,y+5,3,2)}
}
function cakeArt(x,y,s,lit,editing=false,now=0){
 g.save();g.translate(x,y);g.scale(s,s);
 rect('#5b4057',-145,-3,290,13);rect('#fff1cc',-138,-10,276,10);rect('#c9a6b2',-122,10,244,5);
 rect('#674553',-120,-109,240,99);rect(sponges[recipe.flavor],-114,-103,228,91);
 rect('#fff2d2',-114,-56,228,8);rect(frosting[recipe.frost],-114,-105,228,25);
 rect('#fff1dc',-110,-105,220,5);
 for(let i=0;i<9;i++){rect(frosting[recipe.frost],-114+i*25,-81,15,14+(i%2)*8);rect('#fff1dc',-112+i*25,-81,3,6)}
 rect('#9c6174',-90,-46,180,28);rect('#fff1cc',-87,-43,174,22);
 centerAt(messages[recipe.message],0,-39,'#684354',12);
 // Two birthday number candles, sharing the selected candle color.
 const numbers=[['00100','01100','00100','00100','00100','00100','01110'],['01110','11011','11011','01110','11011','11011','01110']];
 numbers.forEach((rows,i)=>{
  const a=-32+i*39,b=-164,unit=5,mid=a+12;
  rect('#6c4356',mid-3,-131,7,26);rect(candles[recipe.candle],mid-2,-130,5,25);
  rows.forEach((row,r)=>[...row].forEach((v,c)=>{if(v==='1')rect('#6c4356',a+c*unit-1,b+r*unit-1,unit+2,unit+2)}));
  rows.forEach((row,r)=>[...row].forEach((v,c)=>{if(v==='1'){rect(candles[recipe.candle],a+c*unit,b+r*unit,unit,unit);if(r===0)rect('#fff1d7',a+c*unit,b+r*unit,unit,1)}}));
  rect('#554050',mid-1,b-5,3,5);
  if(lit){rect('#e9984d',mid-6,b-16,13,11);rect('#ffe89a',mid-3,b-20,7,13)}
 });
 for(let i=0;i<5;i++){let a=-96+i*48;const t=recipe.slots[i];if(t!==null)topping(t,a,-110);else if(editing){outline('#a56e80',a-15,-126,30,29,1);centerAt('+',a,-120,'#85536a',15)}if(editing&&flash===i&&now<flashUntil){starShape(a-17,-138,2,'#ffe4a3');starShape(a+17,-135,2,'#ffe4a3')}}
 g.restore();
}
// Festive pixel scenery on both sides of the stage, leaving the cast and Capricorn clear.
window.drawBirthdayPartyDecor=function(now){
 const bright=['#e8a5b9','#f7cc83','#a9d8cf','#c7a9e8'];
 // Garland below the birthday heading, clear of the constellation.
 line('#e1bb9c',32,82,284,112,2);line('#e1bb9c',284,112,560,80,2);
 for(let i=0;i<10;i++){const a=46+i*52,b=a<284?82+(a-32)*30/252:112-(a-284)*32/276;polygon(bright[i%4],[[a,b],[a+28,b+3],[a+14,b+25]]);rect('#fff0d8',a+2,b+1,4,4)}
 function balloon(x,y,c,s=1){
  const r=(color,a,b,w,h)=>rect(color,x+a*s,y+b*s,w*s,h*s);
  r('#3d2c4c',-9,-2,18,3);r('#3d2c4c',-15,3,30,28);r('#3d2c4c',-9,31,18,7);
  r(c,-8,0,16,4);r(c,-12,4,24,5);r(c,-14,9,28,18);r(c,-10,27,20,7);r(c,-5,34,10,3);
  r('#fff0da',-8,6,4,9);r('#fff0da',-5,4,4,3);r(c,-3,38,6,4);
  line('#e7ccbb',x,y+42*s,x-3*s,y+58*s,1);line('#e7ccbb',x-3*s,y+58*s,x+2*s,y+72*s,1);
 }
 [[38,158,0,1.2],[75,211,1,1],[35,256,2,.95],[925,157,1,1.2],[890,210,3,1],[930,260,0,.95]].forEach(([x,y,i,s],j)=>balloon(x,y+Math.round(Math.sin(now/600+j)*3),bright[i],s));
 function gift(x,y,c,ribbon){rect('#3c2b4b',x-2,y-2,44,38);rect(c,x,y,40,34);rect(ribbon,x+17,y,6,34);rect(ribbon,x,y+11,40,5);rect(ribbon,x+8,y-7,10,7);rect(ribbon,x+23,y-7,10,7);rect('#fff0d8',x+17,y-5,6,5)}
 gift(30,370,bright[0],bright[1]);gift(65,381,bright[2],bright[3]);gift(890,370,bright[3],bright[1]);gift(855,382,bright[1],bright[0]);
 [[102,150],[215,138],[340,145],[561,147],[860,141],[79,320],[881,325]].forEach(([a,b],i)=>starShape(a,b,2,bright[i%4]));
};
drawCake=function(x,y,s=1,lit=true){if(recipe.done&&(state==='stage'||state==='end'))return cakeArt(x,y,s*1.14,lit);return oldCake(x,y,s,lit)};
drawChapter=function(now){if(state!=='bakery')return oldDraw(now);
 backdrop('THE MIDNIGHT BAKERY','CHAPTER 5  •  Make a birthday cake');
 rect('#6e4859',85,120,790,430);rect('#d8a5a7',91,126,778,424);
 for(let i=0;i<14;i++){rect('#f4c9b9',92+i*56,126,28,424)}

 rect('#aa7b72',91,485,778,59);rect('#e9bd9b',91,474,778,20);
 animal(120,375,'Seonghyeon',4);animal(778,375,'Juhoon',4);
 cakeArt(480,465,2,false,true,now);
 for(let i=0;i<5;i++)centerAt(String(i+1),480+(-96+i*48)*2,500,'#fff1dc',16);
 center(count()+'/5 DECORATED  •  '+(count()===5?'READY FOR THE PARTY!':'CHOOSE A TOPPING, THEN TAP A SLOT'),568,'#ffe3aa',20,true);
};
syncChapter=function(){if(state!=='bakery')return oldSync();const key='bakery:'+JSON.stringify(recipe);if(chapterKey===key)return;chapterKey=key;const panel=$('chapter');panel.replaceChildren();panel.className='chapter-bakery';
 const add=(tag,t,parent=panel)=>{const el=document.createElement(tag);el.textContent=t;parent.append(el);return el};
 const button=(parent,t,fn,pressed=null,disabled=false)=>{const b=add('button',t,parent);b.type='button';b.onclick=fn;b.disabled=disabled;if(pressed!==null)b.setAttribute('aria-pressed',String(pressed));return b};
 const row=(title,values,key)=>{add('h3',title);const g=add('div','');g.className='choices';values.forEach((v,i)=>button(g,v,()=>choose(key,i),recipe[key]===i));return g};
 add('h2','Make the birthday cake');add('p','The stars have lit the party. Now give Seonghyeon a cake made by you!');
 row('1. Choose a cake flavor',flavors,'flavor');row('2. Spread the frosting',frostNames,'frost');
 row('3. Pick a topping',toppings,'selected');add('p','Tap any of the five spots on the cake, or use the numbered buttons. Mix and match! '+count()+'/5');
 const slots=add('div','');slots.className='choices';recipe.slots.forEach((v,i)=>{const b=button(slots,String(i+1)+': '+(v===null?'Empty':toppings[v]),()=>place(i));b.setAttribute('aria-label','Decorate spot '+(i+1))});
 row('4. Choose candle colors',candleNames,'candle');row('5. Add a message',messages,'message');
 const end=add('div','');end.className='choices';button(end,'CLEAR TOPPINGS',undo,null,count()===0);button(end,'BRING CAKE TO THE PARTY',finish,null,count()!==5);
};
})();
