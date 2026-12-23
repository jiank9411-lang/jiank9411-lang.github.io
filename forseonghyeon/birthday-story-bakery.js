/* Original fictional birthday narrative — connects the existing chapters. */
(()=>{
'use strict';
storyPages.splice(0,3,
 ['JANUARY 13 • THE QUIET DORM','On his birthday morning, Seonghyeon finds the dorm empty. A little orange envelope is waiting for him.'],
 ['A LETTER FROM THE FOUR FRIENDS','We planned a surprise, but last night a shooting star scattered our nine birthday keepsakes. Find them to open our little music box!'],
 ['FOLLOW THE BIRTHDAY MELODY','The box holds a song that will guide you to us. Together, we can light up the birthday sky and find our way to the party.']);
chapterStates.push('interlude');
let scene=null;
const scenes={
 music:{from:'search',title:'THE MEMORY BOX',tag:'9 MEMORIES FOUND',speaker:'A note inside the music box',lines:['You found every keepsake! Together, they unlock the birthday music box.','Play all 25 notes of the birthday melody to reveal where your friends are hiding.'],button:'OPEN THE MUSIC BOX'},
 hunt:{from:'music',title:'THE MELODY IS A CLUE',tag:'25 NOTES RESTORED',speaker:'James & the others',lines:['You played our song! We heard it backstage. Come find us!','Each of us has one piece of a mysterious ticket. Catch all four of us to put it together.'],button:'FIND THE FOUR FRIENDS'},
 constellation:{from:'hunt',title:'THE TICKET TO THE STARS',tag:'4 FRIENDS REUNITED',speaker:'Martin',lines:['Our four ticket pieces fit perfectly: one ticket for the Starlight Express 0113!','The birthday sky is missing 13 stars. Collect them to light Capricorn and power the party lights. We will meet you there!'],button:'HEAD TO THE STARLIGHT EXPRESS'},
 stage:{from:'constellation',title:'THE BIRTHDAY SKY IS SHINING',tag:'13 STARS RESTORED',speaker:'The four friends',lines:['You brought every star home. Capricorn is shining, and the party lights are finally on!','One last surprise is waiting in the bakery. Decorate a cake for the birthday party!'],button:'DECORATE THE BIRTHDAY CAKE'}
};
const baseGo=goChapter,baseDraw=drawChapter,baseSyncChapter=syncChapter,baseAdvance=advance,baseRetry=retryCurrentStage,baseTag=searchSpot;
searchSpot=function(){const tagged=baseTag();if(tagged){huntMessage+=" • Ticket piece "+membersFound.size+"/4";sync()}return tagged};
function allowed(name){return name==='music'?found.size===9&&!reward&&!modal:name==='hunt'?rhythmOK:name==='constellation'?membersFound.size===4&&!(animalActive&&chaseCooldown>0):skyLit.size===6&&cosmicPortalReady}
goChapter=function(name){const s=scenes[name];if(s&&state===s.from){if(!allowed(name))return;stopMusic();clearInput();scene={...s,next:name};state='interlude';chapterKey='';uiKey='';sync();return}return baseGo(name)};
window.continueBirthdayStory=function(){if(state!=='interlude'||!scene)return;let next=scene.next;scene=null;clearInput();if(next==='stage'&&typeof window.startBirthdayBakery==='function'){window.startBirthdayBakery(baseGo);return}baseGo(next);if(next==='search')msg='Find the nine keepsakes to unlock the birthday music box.';if(next==='hunt')huntMessage='The four friends are carrying pieces of the 0113 ticket. Catch them all!';if(next==='stage')msg='Martin: The birthday sky is shining because of you. Make your wish!';chapterKey='';sync()};
advance=function(){if(state==='interlude'){window.continueBirthdayStory();return}const was=state;baseAdvance();if(was==='guide'&&state==='search'){msg='Find the nine keepsakes to unlock the birthday music box.';sync()}};
retryCurrentStage=function(){if(state==='interlude')return;return baseRetry()};
function ticket(x,y){rect('#35263f',x-6,y-6,352,150);rect('#edbf89',x,y,340,138);outline('#ffe5bc',x+8,y+8,324,122,3);for(let k=0;k<8;k++)rect('#9f7776',x+260,y+12+k*15,3,8);centerAt('STARLIGHT EXPRESS',x+130,y+27,'#593c49',18);centerAt('0113',x+130,y+60,'#593c49',36);starShape(x+296,y+69,10,'#fff1bf')}
function groupArt(y,s=4){const names=['Juhoon','James','Seonghyeon','Martin','Keonho'];names.forEach((n,j)=>{animal(185+j*145,y,n,s)})}
drawChapter=function(now){if(state!=='interlude'||!scene){baseDraw(now);return}const s=scene;backdrop(s.title,s.tag);
 rect('#382c46',100,133,760,260);outline('#b28ca2',100,133,760,260,3);
 if(s.next==='music'){
  rect('#885b64',234,203,268,149);outline('#f3c494',234,203,268,149,4);rect('#edc99d',249,219,238,78);rect('#6d4a5c',250,303,235,35);
  for(let n=0;n<7;n++)rect(n%2?'#c7988e':'#ffe6bb',265+n*29,230,25,66);starShape(368,319,5,'#ffe0a3');animal(565,206,'Seonghyeon',5);
  for(let j=0;j<9;j++)starShape(154+j*73,165,3,'#ffe0a3');
 }else if(s.next==='hunt'){
  const names=['Juhoon','James','Martin','Keonho'];names.forEach((n,j)=>{animal(184+j*169,191,n,5);rect('#edc498',187+j*169,330,52,23);text('0113',190+j*169,332,'#654651',14,true)});
  for(let j=0;j<4;j++)starShape(230+j*169,163,4,'#ffe2a3')
 }else if(s.next==='constellation'){ticket(306,150);groupArt(302,3)}
 else{capricornChart(257,151,446,171,13,true);groupArt(294,3);starShape(130,190,5,'#ffdcaa');starShape(825,190,5,'#ffdcaa')}
 center(s.speaker,416,'#f1b88f',20,true);
 wrapped(s.lines[0],456,790,19);wrapped(s.lines[1],515,790,19);center('TAP TO CONTINUE',586,'#eac7ae',16,true)
};
syncChapter=function(){if(state!=='interlude'||!scene){baseSyncChapter();return}const key='birthday-story:'+scene.next;if(chapterKey===key)return;chapterKey=key;const panel=$('chapter');panel.replaceChildren();panel.className='chapter-story';const add=(tag,t)=>{const n=document.createElement(tag);n.textContent=t;panel.append(n);return n};add('h2',scene.title);for(const line of scene.lines)add('p',line);const b=add('button',scene.button);b.type='button';b.onclick=window.continueBirthdayStory};
})();
