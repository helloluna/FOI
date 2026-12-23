const $=s=>document.querySelector(s),root=document.documentElement,modal=$('dialog'),q=$('input'),hits=$('.hits'),menu=$('#menu'),nav=$('nav')
$('#theme').onclick=()=>{root.dataset.theme=root.dataset.theme==='night'?'paper':'night';try{localStorage.setItem('reading',root.dataset.theme)}catch{}}
function closeMenu(){nav.classList.remove('active');menu.setAttribute('aria-expanded','false')}
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('active'))
nav.onclick=closeMenu
document.addEventListener('click',e=>{if(!e.target.closest('header'))closeMenu()})
const small=matchMedia('(max-width:790px)'),side=$('.side details')
function fit(){if(side)side.open=!small.matches;closeMenu()}
fit();small.addEventListener('change',fit)
if(side)side.addEventListener('click',e=>{if(e.target.closest('a')&&small.matches)side.open=false})
document.querySelectorAll('.tab td').forEach(e=>{let s=document.createElement('div');while(e.firstChild)s.append(e.firstChild);e.append(s)})
const count=document.createElement('p')
count.className='hitcount';count.setAttribute('role','status');hits.before(count);hits.removeAttribute('aria-live')
let db
function norm(s){return s.toLowerCase().replace(/[‘’]/g,"'").replace(/\b(foi|ir|er)\s+(?=\d)/g,'$1').replace(/\s+/g,' ')}
function find(){
 hits.replaceChildren();count.textContent=''
 let key=norm(q.value.trim())
 if(!db)return
 if(!key){count.textContent='Search page text, including the document index. Try “piggery”, “FOI 4” or “D0182026”.';return}
 let groups=new Map()
 for(let [label,title,url,line] of db){
  let at=norm(line).indexOf(key)
  if(at<0)continue
  let score=(norm(title).includes(key)?100:0)+(at<5?10:0)+(url.includes('resources/')?1:0)
  if(!groups.has(url)||groups.get(url).score<score)groups.set(url,{label,title,url,line,at,score})
 }
 const results=[...groups.values()].sort((a,b)=>b.score-a.score)
 for(let {label,title,url,line,at} of results){
  let a=document.createElement('a'),span=document.createElement('span')
  a.href=url
  const headingOnly=norm(title)===norm(line)
  a.textContent=headingOnly||norm(label)===norm(title)?label:label+'  /  '+title
  span.textContent=(at>55?'…':'')+line.slice(Math.max(0,at-55),at+126)+(line.length>at+126?'…':'')
  a.append(span);hits.append(a);a.onclick=()=>{modal.close();if(side&&small.matches)side.open=false}
 }
 hits.scrollTop=0
 count.textContent=results.length?results.length+' matching '+(results.length===1?'passage':'passages'):'No matching passages. Try a shorter phrase.'
}
$('#search').onclick=async()=>{closeMenu();if(!modal.open)modal.showModal();q.focus();q.select();if(!db){count.textContent='Opening the index…';try{let r=await fetch('/search.json');if(!r.ok)throw Error();db=await r.json()}catch{count.textContent='Could not open the index. Close and retry.';return}}find()}
q.oninput=find;$('#close').onclick=()=>modal.close()
window.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#search').click()}if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus()}})
let links=[...document.querySelectorAll('.side a')]
function track(){let found;for(let a of links)if(document.getElementById(a.hash.slice(1))?.getBoundingClientRect().top<125)found=a;for(let a of links){a.classList.toggle('here',a===found);if(a===found)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}}
if(links.length){track();addEventListener('scroll',track,{passive:true})}
if(location.hash.includes('the-story-of-citizen-a'))$('#story')?.scrollIntoView()

for (const feature of document.querySelectorAll('.feature')) {
 const buttons=[...feature.querySelectorAll('.filters button')]
 function show(selected){
  for (const b of buttons){
   b.setAttribute('aria-pressed',String(b===selected))
   document.getElementById(b.getAttribute('aria-controls')).hidden=b!==selected
  }
 }
 for(const b of buttons)b.addEventListener('click',()=>show(b))
 show(buttons.find(b=>b.getAttribute('aria-pressed')==='true'))
 feature.querySelector('.filters').hidden=false
}
const zoomLinks=document.querySelectorAll('a.zoom')
if(zoomLinks.length){
 const pane=document.createElement('dialog')
 pane.className='enlarged'
 pane.setAttribute('aria-label','Enlarged view')
 pane.innerHTML='<div><button type="button" class="scale">Actual size</button><button type="button" class="leave">Close</button></div><section tabindex="0" aria-label="Image area"><img alt=""></section>'
 document.body.append(pane)
 const view=pane.querySelector('section'),picture=view.querySelector('img'),scale=pane.querySelector('.scale')
 function fitPicture(big){view.classList.toggle('big',big);scale.textContent=big?'Fit to screen':'Actual size';view.scrollTo(0,0)}
 pane.querySelector('.leave').onclick=()=>pane.close()
 pane.onclick=e=>{if(e.target===pane)pane.close()}
 scale.onclick=()=>fitPicture(!view.classList.contains('big'))
 picture.onclick=scale.onclick
 for (const link of zoomLinks)link.onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
  e.preventDefault();picture.src=link.href;picture.alt=link.querySelector('img').alt
  pane.showModal();fitPicture(false);pane.querySelector('.leave').focus()
 }
}
