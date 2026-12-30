const $ = s => document.querySelector(s)
const audio=$('audio'), slider=$('input'), wheel=$('.wheel'), list=$('#list')
const colours=[["Classic Silver", "White", ["#A9B0B8", "#E5E9EE", "#F4F5F5", "#D3D8DF", "#B4BAC1"]], ["Classic Black", "White", ["#111820", "#363D46", "#242C35", "#121820"]], ["Monochrome", "White", ["#B9C2CB", "#F8FCFF", "#E0E8EF", "#B8C9D7"]], ["Graphite", "Black", ["#252B31", "#515961", "#41484F", "#343B41", "#1E2329"]], ["Mini Blue", "White", ["#125285", "#75C0E8", "#A8DDF2", "#2874A7"]], ["Mini Pink", "White", ["#9B456A", "#F5B7CD", "#F9D9E5", "#C76891"]], ["Mini Green", "White", ["#59842B", "#B4DB69", "#E0F6A7", "#739E39"]], ["Champagne", "White", ["#947038", "#E4C589", "#F9EBCA", "#B38D51"]], ["Lilac", "White", ["#715397", "#BBA0E6", "#E4D4FF", "#9374BF"]], ["Lagoon", "White", ["#096B78", "#43C6C6", "#A2F4E5", "#198E9B"]], ["Tangerine", "White", ["#B44609", "#FF943D", "#FFC278", "#D4590A"]], ["Ruby Red", "Graphite", ["#670E26", "#D52444", "#FF6472", "#8E102C"]], ["Forest", "Graphite", ["#0B2825", "#245D4A", "#45866C", "#0B372E"]], ["Midnight", "Graphite", ["#040A16", "#152745", "#2D4664", "#091326"]], ["Amber", "Graphite", ["#3D2C17", "#796044", "#36271B", "#20170F"]], ["Pearl White", "Graphite", ["#C5C5C4", "#FFFFFF", "#F8F7F2", "#D2D1CF"]], ["Black & Red", "Red", ["#0B0C0E", "#303237", "#1A1B20", "#080808"]], ["Pacific Blue", "Navy", ["#0F3851", "#4383A1", "#79B5CB", "#214963"]], ["Copper", "Ivory", ["#653724", "#B56C46", "#F0B081", "#854023"]], ["Space Grey", "Black", ["#363940", "#898C93", "#B0B1B6", "#51575D"]], ["Sea Glass", "Teal", ["#639F94", "#B8E3D7", "#DCFFF2", "#7DB7A2"]], ["Aubergine", "Lavender", ["#28142F", "#6F4479", "#92639C", "#36193B"]], ["Sunflower", "Black", ["#C28B00", "#FFD536", "#FFE984", "#C69211"]], ["Coral", "Ivory", ["#B14843", "#FF876E", "#FFBC9F", "#BD4D45"]], ["Ice Blue", "Blue", ["#81B5D5", "#D2F2FF", "#EAF7FF", "#81AEC8"]], ["Studio", "Ivory", ["#AE9168", "#F0DEC4", "#FFF3DB", "#CBB291", "#947859"]], ["Heritage", "White", ["#3E241C", "#75412A", "#985F39", "#64341D", "#402319"]], ["Arctic", "White", ["#A7BFC9", "#F6FFFF", "#D5EDF4", "#F4FCFF", "#92B2C1"]], ["Stealth", "Black", ["#0A0B0D", "#202226", "#101114", "#060608"]], ["Transparent", "White", ["#112E36", "#457475", "#183C41", "#0D222C"]], ["Piano Black", "Black", ["#010102", "#101016", "#040406", "#000001"]]]
const rings={"Stone": ["#d2d4d9", "#b2b5bc", "#ffffff", "#e8e9ed", "#ffffff"], "White": ["#ffffff", "#e8e9ed", "#ffffff", "#e8e9ed", "#737c86"], "Black": ["#212225", "#090a0b", "#414348", "#151619", "#f8f9fb"], "Graphite": ["#383e45", "#161b21", "#626972", "#343941", "#d3dce5"], "Red": ["#cc1e34", "#91051b", "#34373b", "#101013", "#fff3ef"], "Navy": ["#213d57", "#0d2034", "#517e9c", "#254361", "#e8f5ff"], "Ivory": ["#fff9eb", "#eee1c6", "#e9ceb0", "#c19068", "#72503c"], "Teal": ["#177069", "#13453f", "#a1d5c3", "#64a794", "#f0fffa"], "Lavender": ["#f2dcff", "#d6b5ea", "#905d9e", "#4a2b56", "#5c3065"], "Blue": ["#236fb1", "#164174", "#dff4ff", "#94b5d1", "#f1f8ff"]}
const ring=$('#ring')
for(const name of ["Original", "White", "Black", "Graphite", "Red", "Navy", "Ivory", "Teal", "Lavender", "Blue", "Stone"])ring.add(new Option(name,name))
ring.onchange=()=>paint(selected)
let selected=0
const tracks=$('#waves')
for(let i=0;i<39;i++){
 const line=document.createElementNS(tracks.namespaceURI,'path')
 line.setAttribute('d', 'M0 '+(258+i*1.3)+' C 220 '+(265+i*2)+' 200 '+(30+i*12)+' 417 '+(223+i*5)+' S 714 '+(38+i*10)+' 930 '+(107+i*7))
 line.setAttribute('stroke','#f48149')
 line.setAttribute('stroke-width','.9')
 line.setAttribute('opacity',.22+.53*Math.sin(i/39*Math.PI))
 line.setAttribute('fill','none')
 tracks.append(line)
}
function paint(i){
 const [name,defaultWheel,tones]=colours[i]
 const auto=ring.value==='Original'
 const [upper,lower,centre,base,print]=rings[auto?defaultWheel:ring.value]
 const rgb=tones[1].slice(1).match(/../g).map(hex=>parseInt(hex,16))
 $('#unit').classList.toggle('light-status',rgb[0]*.299+rgb[1]*.587+rgb[2]*.114<145)
 const style=$('#unit').style
 style.setProperty('--shell','linear-gradient(120deg,'+tones.join(',')+')')
 style.setProperty('--face','linear-gradient('+upper+','+lower+')')
 style.setProperty('--centre',auto?tones[1]:'linear-gradient('+centre+','+base+')')
 style.setProperty('--keys',print)
 $('#finish').textContent=name

}
const unit=$('#unit'),screenView=unit.querySelector('.screen'),playing=$('#playing'), note=$('#demoNote')
const clips=[
 ['Tideline','Bay Window','West Pier','tideline'],
 ['After Hours','Night Line','Last Train','after-hours'],
 ['Harbour Lights','GenPod','First Play','harbour']
]
const eras=['GenPod','1st · Scroll Wheel','2nd · Touch Wheel','3rd · Touch Buttons','4th · Monochrome','4th · Photo','5th · Video','6th · Classic','7th · Classic']
let current=0, stack=[], favourites=new Set(), saved=new Set(), followed=false, repeat=false, sensitivity=1, customURL=null
const page=()=>stack.at(-1)
const row=(label,run,detail='›')=>({label,run,detail})
const link=(label,key)=>row(label,()=>openPage(key))
const tip=(label,text)=>row(label,()=>openPage('info',label,text),'ⓘ')
const linkBack=()=>row('Back',back,'‹')
function finish(i){
 selected=i
 if(customURL)URL.revokeObjectURL(customURL)
 customURL=null
 unit.style.removeProperty('background')
 $('#photoNote').hidden=true
 paint(i)
 Array.from($('#colours').children).forEach((b,n)=>b.setAttribute('aria-pressed',n===i))
}
colours.forEach(([name,defaultWheel,tones],i)=>{
 const b=document.createElement('button')
 b.setAttribute('aria-label',name)
 b.title=name
 b.style.background='linear-gradient(130deg,'+tones.join(',')+')'
 if(defaultWheel!=='White')b.style.boxShadow='inset 0 0 0 3px '+rings[defaultWheel][1]
 b.onclick=()=>finish(i)
 $('#colours').append(b)
})
finish(0)
function photo(){ $('#file').click() }
$('#photo').onclick=photo
$('#file').onchange=async e=>{
 const file=e.target.files[0]
 if(!file)return
 e.target.value=''
 const url=URL.createObjectURL(file), image=new Image()
 image.src=url
 try {await image.decode()} catch {URL.revokeObjectURL(url);note.textContent='Try a JPEG or PNG photo.';return}
 if(customURL)URL.revokeObjectURL(customURL)
 customURL=url
 unit.style.background='center / cover no-repeat url("'+url+'")'
 $('#photoNote').hidden=false
 $('#finish').textContent='Photo skin'
 $('#colours').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',false))
}
eras.forEach((name,i)=>$('#era').add(new Option(name,i)))
function generation(i){
 unit.dataset.era=i
 $('#era').value=String(i)
}
$('#era').onchange=()=>generation($('#era').selectedIndex)
ring.onchange=()=>{paint(selected);if(customURL)$('#finish').textContent='Photo skin'}
function openPage(key,title,text){
 stack.push({key,title,text,at:0})
 draw()
}
function home(){stack=[];openPage('home')}
function back(){
 if(stack.length>1){stack.pop();draw()}
 else if(page()?.key==='home')openPage('now')
 else home()
}
const song=i=>row(clips[i][0],()=>startTrack(i),'▶')
const songs=(indices=[0,1,2])=>indices.map(song)
const branch=(name,items)=>row(name,()=>openPage('custom',name,items))
function station(name,i){
 return row(name,()=>openPage('custom',name,()=>[
  row(saved.has(name)?'Remove favourite':'Save favourite',()=>{saved.has(name)?saved.delete(name):saved.add(name);draw()},'★'),
  row('Play sample clip',()=>startTrack(i),'▶'),
  tip('About this demo','Stations are examples. This preview plays a local music clip instead of a live broadcast.')
 ]))
}
const options=(label,values,set,get)=>branch(label,()=>values.map((name,i)=>row(name,()=>{set(i);back()},get()===i?'✓':'')))
const demoText='Tap a row or spin the wheel to explore the demo.'
const stations=['Harbour FM','Night Drive','Coast Radio'].map((n,i)=>station(n,i))
const apple=[link('Playlists','playlists'),link('Artists','artists'),link('Albums','albums'),link('Songs','songs')]
const book=branch('The Last Ferry',[
 tip('Chapter 1 · The pier','12 minutes in. GenPod remembers your place when you switch books.'),
 tip('Chapter 2 · Dusk','Choose a chapter to jump straight to it in the app.'),
 link('Book settings','bookSettings')])
let speed=5,skip=1
const speeds=Array.from({length:21},(_,i)=>((i+5)/10).toFixed(1)+'×')
const library=[
 link('Playlists','playlists'),link('Artists','artists'),link('Albums','albums'),link('Songs','songs'),
 branch('Genres',[branch('Ambient',songs([0,1])),branch('Electronic',songs([2]))]),
 link('Add Music','add'),row('Shuffle Songs',()=>startTrack((current+1+Math.floor(Math.random()*2))%3),'▶'),link('Play Queue','queue')
]
const connections={apple:false}
function service(key,name,items,notice){
 const connect=()=>{connections[key]=!connections[key];page().at=0;draw()}
 const privacy=tip('Privacy','This demo uses fictional sample data. It never connects to your account.')
 return [name,connections[key]?[...items,privacy,row('Disconnect',connect,'')]:[row('Connect',connect),privacy],notice]
}
const homeItems=[
 link('Now Playing','now'),link('Music','music'),link('Radio','radio'),link('Audiobooks','books'),
 link('Podcasts','podcasts'),link('Video','video'),link('Search','search'),link('Settings','settings'),
 link('Apple Music','apple'),link('Local Library','local'),link('Artists','artists'),
 link('Playlists','playlists'),link('Albums','albums'),link('Songs','songs'),link('Discover','discover'),
 link('Favourites','favourites'),link('Play Queue','queue'),link('Appearance','appearance'),link('Playback','playback')
]
const presets={
 'Original':[0,1,2,3,4,5,6,7],
 'Minimal':[0,1,7],
 'Music Library':[0,12,11,13,14,17,7],
 'Streaming':[0,8,9,2,4,6,7],
 'Spoken Word':[0,3,4,2,7]
}
let homeOrder=[...presets.Original]
function switchShortcut(i){
 if(homeOrder.includes(i))homeOrder=homeOrder.filter(n=>n!==i)
 else homeOrder.splice(homeOrder.indexOf(7),0,i)
 draw()
}
const routes={
 home:()=>['GenPod',homeOrder.map(i=>homeItems[i])],
 mainMenu:()=>['Main Menu',[
  branch('Show or Hide',()=>homeItems.flatMap((entry,i)=>i===7?[]:[row(entry.label,()=>switchShortcut(i),homeOrder.includes(i)?'✓':'')])),
  branch('Reorder',()=>homeOrder.map((i,n)=>row(homeItems[i].label,()=>{
    homeOrder.splice(n,1);homeOrder.unshift(i);page().at=0;draw();note.textContent='Moved to top · MENU to return'
  },'Top'))),
  branch('Layouts',Object.entries(presets).map(([name,order])=>row(name,()=>{homeOrder=[...order];home()}))),
  row('Restore Original',()=>{homeOrder=[...presets.Original];home()})
 ]],
 music:()=>['Music',[link('Local Library','local'),link('Apple Music','apple'),link('Add Music','add'),link('Play Queue','queue')]],
 local:()=>['Local Library',library],
 apple:()=>service('apple','Apple Music',apple,'Simulated connection · No Apple sign-in'),

 add:()=>['Add Music',[tip('Connect iPhone Library','Allow access to synced music on your iPhone.'),link('Apple Music','apple'),tip('Import Files','Pick compatible unprotected audio from Files or iCloud Drive.'),tip('Import Folder','Bring in nested folders and matching M3U playlists.'),link('Import Book Folder','addBook'),tip('Mac or PC','Use Finder or iTunes to transfer your files.')]],
 songs:()=>['Songs',songs()],
 artists:()=>['Artists',clips.map((c,i)=>branch(c[1],songs([i])))],
 albums:()=>['Albums',clips.map((c,i)=>branch(c[2],songs([i])))],
 playlists:()=>['Playlists',[branch('My Playlists',[branch('Sunday drive',songs([2,0])),branch('Slow mornings',songs([1,0]))]),link('Discover','discover'),link('Favourites','favourites'),branch('On-The-Go',songs([1,2]))]],
 favourites:()=>['Favourites',favourites.size?songs([...favourites]):[tip('Add a favourite','Double-tap the cover on Now Playing or choose Favourite in Play Queue.'),link('Play Queue','queue')]],
 queue:()=>['Play Queue',[row(favourites.has(current)?'Unfavourite song':'Favourite song',toggleFavourite,'♥'),...songs([current,(current+1)%3,(current+2)%3])]],
 discover:()=>['Discover',[branch('Heavy Rotation',songs([0,2])),branch('Forgotten Favourites',songs([1])),branch('Time Machine',[branch('2020s',songs())]),branch('Never Played',songs([2])),branch('Recently Added',songs([1,0])),tip('Listening Stats','Your local plays and listening time appear here in GenPod.')]],
 radio:()=>['Radio',[branch('Favourites',()=>saved.size?stations.filter(r=>saved.has(r.label)):[tip('Save a station','Open a station and choose Save favourite.')]),branch('UK Stations',stations),link('Search Radio','search'),...stations,tip('Add Station','Use a direct HTTPS audio stream in the app.')],'Sample stations · No live broadcast'],
 books:()=>['Audiobooks',[book,link('Add Audiobooks','addBook'),link('Book settings','bookSettings')],'Sample chapters · Read the book guide for import options'],
 addBook:()=>['Add Audiobooks',[tip('Connect Books & Music','Find unprotected books available in the iPhone media library.'),tip('Import Audiobook Files','Choose an unprotected M4B file.'),tip('Import Chapter Folder','Use one folder per book with numbered chapter files.'),tip('Using Audible Books','GenPod cannot access Audible downloads or protected files.')]],
 bookSettings:()=>['Audiobooks',[options('Book Speed',speeds,i=>speed=i,()=>speed),options('Book Skip',['15 sec','30 sec','45 sec','60 sec'],i=>skip=i,()=>skip)],'Sample settings · Music playback is unchanged'],
 podcasts:()=>['Podcasts',[branch('Field Notes',()=>[row(followed?'Unfollow Show':'Follow Show',()=>{followed=!followed;draw()},followed?'✓':'+'),tip('01 · The crossing','A sample episode about the last ferry of the day. GenPod saves each episode’s position.'),tip('02 · First light','A sample episode about a dawn recording session.')]),tip('Find Podcasts','Search for a show in the UK directory and open its feed.'),tip('Add RSS Feed','Paste a public HTTPS RSS feed into GenPod.')],'Sample show · Follow it for this session'],
 video:()=>['Video',[link('YouTube','youtube'),tip('Open Files','Choose a compatible unprotected video. Turn your iPhone sideways for full screen.'),tip('Open Folder','Browse videos across a folder and its subfolders.'),tip('Photos','Choose a video from your camera roll in the app.'),tip('Rescan GenPod Folder','Find videos transferred to GenPod via Files or Finder.')]],
 youtube:()=>['YouTube',[tip('Search YouTube','Find a video in GenPod, pick a result and tap Play in the official player.'),tip('Open YouTube Link','Open a video or playlist link. Auto-Next is optional for playlists.'),tip('Favourites','Star a video to find it again on this iPhone.')]],
 settings:()=>['Settings',[link('Appearance','appearance'),link('Playback','playback'),link('Audiobooks','bookSettings'),link('Display','display'),link('Library','add'),tip('About','GenPod for iPhone. The app shows your library, listening time and storage here.'),tip('Voice Control','Hold Play/Pause in GenPod to speak a command, or type it and confirm.'),link('Main Menu','mainMenu'),link('Learn the Wheel','learn')]],
 learn:()=>['Learn the Wheel',[tip('Give it a spin','Drag around the wheel or scroll with a mouse. Press the centre to choose.'),tip('Find your way back','Tap MENU for the previous screen. Hold MENU to return home.'),tip('Playback','On Now Playing, drag the progress bar to seek or press Play to pause.')]],
 appearance:()=>['Appearance',[link('Skin Colour','skins'),options('Wheel Colour',Object.keys(rings),i=>{ring.value=Object.keys(rings)[i];ring.onchange()},()=>Object.keys(rings).indexOf(ring.value)),row('Photo Skin',photo,'+'),options('Generation',eras,generation,()=>$('#era').selectedIndex),options('Wheel Sensitivity',['Normal','Gentle','Fast'],i=>sensitivity=[1,1.55,.65][i],()=>[1,1.55,.65].indexOf(sensitivity))]],
 skins:()=>['Skin Colour',colours.map(([name],i)=>row(name,()=>{finish(i);back()},selected===i&&!customURL?'✓':''))],
 playback:()=>['Playback',[row('Repeat one',()=>{repeat=!repeat;audio.loop=repeat;draw()},repeat?'On':'Off'),link('Play Queue','queue'),tip('Headphone EQ','Choose a headphone profile in GenPod for local music and books.'),tip('Sleep Timer','Stop in 15 to 90 minutes or at the end of the track.'),tip('Crossfade','Blend compatible local tracks for two to ten seconds.')]],
 display:()=>['Display',[options('Now Playing Layout',['Classic','Full Artwork','Minimal'],i=>{unit.dataset.layout=i;openNow()},()=>Number(unit.dataset.layout||0)),tip('Visualiser','Choose Spectrum, Twin VU or Oscilloscope for supported local playback.'),tip('Landscape Mode','Browse covers or use Bedside mode while charging.'),tip('Now Playing Controls','Use the ellipsis in GenPod to show or hide controls.'),tip('Always On','Keep the screen awake while GenPod is open.')]]
}
function toggleFavourite(){
 favourites.has(current)?favourites.delete(current):favourites.add(current)
 if(page().key==='now')note.textContent=favourites.has(current)?'Saved to Favourites':'Removed from Favourites'
 else draw()
}
function info(text){
 const p=document.createElement('div')
 p.className='explanation'
 p.textContent=text
 list.append(p)
}
function draw(){
 const p=page(),now=p.key==='now'
 playing.hidden=!now
 list.hidden=now
 list.replaceChildren();list.scrollTop=0
 note.textContent=demoText
 if(now){
  $('#title').textContent='Now Playing'
  note.textContent='Drag the bar to seek · Double-tap artwork to favourite'
  return
 }
 if(p.key==='info'){
  $('#title').textContent=p.title
  info(p.text)
  p.rows=[linkBack()]
  note.textContent='In the iPhone app · MENU to return'
  return
 }
 if(p.key==='search'){
  $('#title').textContent='Search'
  const input=document.createElement('input')
  input.type='search'
  input.placeholder='Songs, artists, stations'
  input.setAttribute('aria-label','Search sample library')
  list.append(input)
  input.value=p.query||''
  input.oninput=()=>{
   p.query=input.value
   p.at=0
   const term=p.query.trim().toLowerCase()
   p.rows=clips.flatMap((clip,i)=>clip.slice(0,3).join(' ').toLowerCase().includes(term)?[song(i)]:[]).concat(stations.filter(s=>s.label.toLowerCase().includes(term)))
   if(!p.rows.length)p.rows=[linkBack()]
   list.querySelectorAll('button').forEach(b=>b.remove())
   renderRows(p)
   note.textContent=p.rows[0].label==='Back'?'No matches · Try Harbour':'Search the sample library'
  }
  input.oninput()
  input.focus({preventScroll:true})
  return
 }
 const [title,rows,hint]=p.key==='custom'?[p.title,typeof p.text==='function'?p.text():p.text]:routes[p.key]()
 $('#title').textContent=title
 note.textContent=hint||demoText
 p.rows=rows
 p.at=Math.min(p.at,rows.length-1)
 renderRows(p)
}
function renderRows(p){
 p.rows.forEach((entry,i)=>{
  const b=document.createElement('button')
  b.textContent=entry.label
  const arrow=document.createElement('span')
  arrow.textContent=entry.detail
  b.append(arrow)
  b.onclick=()=>{p.at=i;entry.run();if(page().key!=='search')screenView.focus({preventScroll:true})}
  b.onfocus=()=>{p.at=i;highlight(false)}
  list.append(b)
 })
 highlight(true)
}
function highlight(scroll){
 const p=page()
 list.querySelectorAll('button').forEach((b,i)=>{
  b.classList.toggle('active',p.at===i)
  b.tabIndex=i===p.at?0:-1
  if(scroll&&i===p.at){
   const dy=b.getBoundingClientRect().top-list.getBoundingClientRect().top
   if(dy<0||dy+b.offsetHeight>list.clientHeight)list.scrollTop+=dy-list.clientHeight/2+b.offsetHeight/2
  }
 })
}
function move(n){
 if(page().key==='now'){
  audio.currentTime=Math.max(0,Math.min(20,audio.currentTime+n))
  update()
 }else{
  const p=page()
  if(!p.rows?.length)return
  p.at=(p.at+Math.sign(n)+p.rows.length)%p.rows.length
  highlight(true)
 }
}
function openNow(){
 if(page().key!=='now')openPage('now')
}
function select(){
 if(page().key==='now')toggle()
 else {const p=page();p.rows[p.at].run()}
}
function update(){
 const t=audio.currentTime
 const time=n=>'0:'+String(Math.floor(n)).padStart(2,'0')
 $('#start').textContent=time(t)
 $('#end').textContent='-'+time(Math.ceil(20-t))
 slider.value=t
 slider.style.setProperty('--pos',t*5+'%')
}
function status(){
 const live=!audio.paused
 document.body.classList.toggle('live',live)
 $('#indicator').textContent=live?'▶':'Ⅱ'
 $('#caption').textContent=live?'Pause demo':'Play demo'
}
async function play(){
 try{await audio.play()}catch(e){if(e.name!=='AbortError')note.textContent='Press Play to retry the sample'}
}
function startTrack(i){
 current=i
 const [title,artist,album,file]=clips[i]
 audio.src=''+file+'.wav'
 const titleBox=playing.querySelector('.song div')
 const strong=document.createElement('strong')
 strong.textContent=title
 titleBox.replaceChildren(strong,artist,document.createElement('br'),album)
 playing.querySelector('img').src=samples[i].querySelector('img').src
 openNow()
 play()
}
function toggle(){
 openNow()
 if(!audio.paused)return audio.pause()
 if(audio.currentTime>=19.99)audio.currentTime=0
 play()
}
audio.onplay=audio.onpause=audio.onended=status
audio.ontimeupdate=update
slider.oninput=()=>{audio.currentTime=Number(slider.value);update()}
playing.querySelector('img').ondblclick=toggleFavourite
$('#toggle').onclick=toggle
$('#demo').onclick=()=>{toggle();if(innerWidth<=760)enlarge(true)}
$('#home').onclick=home
$('#select').onclick=select
$('#prev').onclick=()=>page().key==='now'?startTrack((current+2)%3):move(-1)
$('#next').onclick=()=>page().key==='now'?startTrack((current+1)%3):move(1)
let last=null,turn=0,drag=false,hold
$('#menu').onclick=back
wheel.onpointerdown=e=>{
 drag=false
 if(e.target.closest('#select'))return
 last=angle(e);turn=0
 e.target.setPointerCapture(e.pointerId)
 if(e.target.closest("#menu"))hold=setTimeout(()=>{drag=true;home()},650)
}
function angle(e){
 const r=wheel.getBoundingClientRect()
 return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)
}
wheel.onpointermove=e=>{
 if(last===null)return
 const a=angle(e)
 turn+=(a-last+Math.PI*3)%(2*Math.PI)-Math.PI
 last=a
 if(Math.abs(turn)>(page().key==='now'?.13:.41)*sensitivity){
  clearTimeout(hold)
  drag=true
  move(page().key==='now'?turn*10/Math.PI:turn)
  turn=0
 }
}
wheel.onpointercancel=wheel.onpointerup=()=>{last=null;clearTimeout(hold)}
wheel.addEventListener('click',e=>{if(drag&&e.detail)e.stopPropagation()},true)
wheel.addEventListener('wheel',e=>{e.preventDefault();move(e.deltaY)},{passive:false})
unit.onkeydown=e=>{
 if(e.target===slider)return
 if(e.key==='Escape')back()
 else if(e.key==='ArrowUp'||e.key==='ArrowDown')move(e.key==='ArrowUp'?-1:1)
 else if(e.key==='Enter'&&(!e.target.closest('button')||list.contains(e.target))){select();if(page().key!=='search')screenView.focus({preventScroll:true})}
 else return
 e.preventDefault()
}
const dialog=$('dialog')
$('#launch').onclick=()=>dialog.showModal()
$('#close').onclick=()=>dialog.close()
$('#back').onclick=()=>{dialog.close();$('#demo').focus();$('#player').scrollIntoView()}

// Keep one audio element and wheel so switching phones preserves playback.
const phones = {
 seven: {name:'iPhone 7', finish:4},
 ten: {name:'iPhone X', image:'radio', finish:1},
 modern: {name:'iPhone 15 Pro', image:'classic', finish:0}
}
const livePhone = $('.lineup .current')
const spares = document.querySelectorAll('.lineup .spare')
function showPhone(key) {
 const chosen = phones[key]
 if (livePhone.classList.contains(key)) return
 livePhone.className = 'iphone current '+key
 livePhone.setAttribute('aria-label','Interactive GenPod app on '+chosen.name)
 const rest = Object.keys(phones).filter(model=>model!==key)
 spares.forEach((button,i)=>{
  const model=rest[i]
  button.className='iphone spare '+model
  button.dataset.phone=model
  button.setAttribute('aria-label','Try GenPod on '+phones[model].name)
  if (phones[model].image) button.querySelector('.glass img').src=''+phones[model].image+'.png'
 })
 document.querySelectorAll('.models button').forEach(button=>button.setAttribute('aria-pressed',button.dataset.phone===key))
 ring.value='Original'
 finish(chosen.finish)
}
// The shorter 16:9 screen needs the same layout as the live iPhone 7.
// Reuse its UI without duplicating interactive controls or DOM IDs.
function bluePreview() {
 const face = document.createElement('span')
 face.className = 'device blue-preview'
 face.setAttribute('aria-hidden','true')
 const [,wheelName,tones] = colours[phones.seven.finish]
 const [top,bottom,,,ink] = rings[wheelName]
 face.style.setProperty('--shell','linear-gradient(120deg,'+tones.join(',')+')')
 face.style.setProperty('--face','linear-gradient('+top+','+bottom+')')
 face.style.setProperty('--centre',tones[1])
 face.style.setProperty('--keys',ink)
 face.append(livePhone.querySelector('.screen').cloneNode(true),wheel.cloneNode(true))
 face.querySelector('#list').remove()
 face.querySelector('.song img').src='after-hours.svg'
 face.querySelector('.song div').innerHTML='<strong>After Hours</strong>Night Line<br>Last Train'
 face.querySelector('input').outerHTML='<span class="track-line"></span>'
 for (const key of face.querySelectorAll('button')) {
  const mark=document.createElement('span')
  mark.className='preview-key'
  mark.id=key.id
  mark.append(...key.childNodes)
  key.replaceWith(mark)
 }
 for (const node of face.querySelectorAll('[id]')) {
  node.classList.add('preview-'+node.id)
  node.removeAttribute('id')
 }
 return face
}
spares.forEach(button=>{
 button.append(bluePreview())

 button.insertAdjacentHTML('beforeend','<span aria-hidden="true" class="speaker"></span><span aria-hidden="true" class="notch"></span>')
})
document.querySelectorAll('[data-phone]').forEach(button=>{
 button.addEventListener('click',()=>showPhone(button.dataset.phone))
})

function enlarge(on){
 $('.stage').classList.toggle('enlarged',on)
 $('#zoom').textContent=on?'Show all phones':'Enlarge player'
 $('.lineup').scrollIntoView({block:'center'})
 screenView.focus({preventScroll:true})
}
$('#zoom').onclick=()=>enlarge(!$('.stage').classList.contains('enlarged'))
$('#explore').onclick=e=>{e.preventDefault();home();enlarge(true)}
function jump(){
 const key=location.hash.slice(1)
 if(!Object.hasOwn(routes,key)&&key!=='search'){
  if(!stack.length){home();openNow()}
  return
 }
 home()
 if(Object.hasOwn(routes,key)||key==='search'){
  if(key!=='home')openPage(key)
  enlarge(true)
 }
}
jump()
window.addEventListener('hashchange',()=>{if(location.hash!=='#faq'&&location.hash!=='#features')jump()})

const devicePicks = document.querySelectorAll('.device-picks button')
for(const choice of devicePicks) choice.onclick=()=>{
 for(const button of devicePicks){
  button.setAttribute('aria-pressed',String(choice===button))
  document.getElementById(button.getAttribute('aria-controls')).hidden=button!==choice
 }
}

$('.smallnav div').addEventListener('click',()=>$('.smallnav').open=false)
const samples=Array.from(document.querySelectorAll('#samples button'))
const scrub=$('#scrub')
samples.forEach((btn,i)=>btn.onclick=()=>i===current?toggle():startTrack(i))
scrub.oninput=()=>{audio.currentTime=Number(scrub.value);update();syncSamples()}
function syncSamples(){
 const t=audio.currentTime||0
 scrub.value=t
 $('#stamp').textContent='0:'+String(Math.floor(t)).padStart(2,'0')
 samples.forEach((btn,i)=>{
  const active=current===i&&!audio.paused
  btn.classList.toggle('active',active)
  btn.classList.toggle('selected',current===i)
  btn.setAttribute('aria-label',(active?'Pause ':'Play ')+clips[i][0])
 })
}
for(const event of ['play','pause','timeupdate','ended','emptied'])audio.addEventListener(event,syncSamples)
syncSamples()
