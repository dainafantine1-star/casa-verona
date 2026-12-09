const menuButton=document.querySelector('.menu-toggle');
const whatsapp=document.querySelector('.whatsapp');
const visibility=new Map();
const floatObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>visibility.set(entry.target,entry.isIntersecting));whatsapp.classList.toggle('is-muted',[...visibility.values()].some(Boolean));},{threshold:0});
floatObserver.observe(document.querySelector('.hero'));floatObserver.observe(document.querySelector('#contato'));
const navigation=document.querySelector('#navigation');
function closeMenu(){navigation.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';navigation.classList.toggle('open',open);menuButton.setAttribute('aria-expanded',String(open));});
navigation.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});

const events={
 casamentos:{title:'O seu dia.<br>Do seu jeito.',copy:'O encontro com quem você ama, a primeira dança, a festa que vocês imaginaram. No Recanto do Lago, cada celebração ganha a sua própria atmosfera.',image:'assets/wedding-25.jpg',alt:'Primeira dança de Natana e Daniel no Recanto do Lago',caption:'Natana & Daniel · Celebração no Recanto',type:'Casamento'},
 quinze:{title:'Uma noite<br>com a sua essência.',copy:'Os 15 anos têm um significado só seu. Das flores à pista de dança, inspire-se nas celebrações que já transformaram o Recanto e imagine como será a sua.',image:'assets/photo-1.jpg',alt:'Gabriella junto à mesa de bolo no seu aniversário de 15 anos',caption:'Gabriella · Uma noite para celebrar',type:'Festa de 15 anos'},
 formaturas:{title:'Uma conquista.<br>Muitos encontros.',copy:'Reunir a turma, abraçar a família e brindar uma nova etapa. O Recanto recebe formaturas e encontros de diferentes gerações em Leopoldina.',image:'assets/wedding-25.jpg',alt:'Salão do Recanto do Lago durante uma celebração',caption:'O salão em uma celebração · Recanto do Lago',type:'Formatura'},
 corporativos:{title:'Boas ideias.<br>Grandes encontros.',copy:'Encontros empresariais, confraternizações e celebrações de equipe também têm lugar no Recanto. Converse sobre o formato que a sua empresa procura.',image:'assets/wedding-25.jpg',alt:'Salão do Recanto do Lago durante uma celebração',caption:'Recanto do Lago · Leopoldina',type:'Evento corporativo'}
};
function activateEvent(key){const item=events[key];if(!item)return;document.querySelectorAll('[data-event]').forEach(b=>{const on=b.dataset.event===key;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;});document.querySelector('#celebracoes').setAttribute('aria-labelledby','tab-'+key);document.querySelector('[data-event-title]').innerHTML=item.title;document.querySelector('[data-event-copy]').textContent=item.copy;const image=document.querySelector('[data-event-image]');image.src=item.image;image.alt=item.alt;document.querySelector('[data-event-caption]').textContent=item.caption;document.querySelector('select[name=type]').value=item.type;}
document.querySelectorAll('[data-event]').forEach(b=>b.addEventListener('click',()=>activateEvent(b.dataset.event)));
const scenes={
 salao:{image:'assets/wedding-25.jpg',title:'Um espaço para<br>receber bem.',copy:'As luzes do salão acompanham os encontros, da recepção à pista de dança.',alt:'Salão durante a primeira dança dos noivos'},
 decoracao:{image:'assets/photo-2.jpg',title:'Detalhes que dão<br>o tom da festa.',copy:'Flores, cores e composições de celebrações reais para inspirar as suas escolhas.',alt:'Mesa de bolo decorada para os 15 anos de Gabriella'},
 festa:{image:'assets/wedding-24.jpg',title:'Agora, é hora<br>de celebrar.',copy:'A primeira dança, os amigos reunidos e o encontro que fica na memória.',alt:'Natana e Daniel na pista de dança'}
};
document.querySelectorAll('[data-scene]').forEach(b=>b.addEventListener('click',()=>{const x=scenes[b.dataset.scene];document.querySelectorAll('[data-scene]').forEach(a=>{const on=a===b;a.setAttribute('aria-selected',String(on));a.tabIndex=on?0:-1;});const img=document.querySelector('#scene-image');img.src=x.image;img.alt=x.alt;document.querySelector('#scene-title').innerHTML=x.title;document.querySelector('#scene-copy').textContent=x.copy;}));
document.querySelectorAll('[role=tablist]').forEach(list=>list.addEventListener('keydown',e=>{const tabs=[...list.querySelectorAll('[role=tab]')];let index=tabs.indexOf(document.activeElement);if(index<0)return;if(e.key==='ArrowRight')index=(index+1)%tabs.length;else if(e.key==='ArrowLeft')index=(index-1+tabs.length)%tabs.length;else if(e.key==='Home')index=0;else if(e.key==='End')index=tabs.length-1;else return;e.preventDefault();tabs[index].focus();tabs[index].click();}));
const track=document.querySelector('.gallery-track');const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function moveGallery(direction){track.scrollBy({left:direction*(track.querySelector('.photo-card').getBoundingClientRect().width+24),behavior:reduced?'instant':'smooth'});}
document.querySelector('[data-gallery-prev]').addEventListener('click',()=>moveGallery(-1));
document.querySelector('[data-gallery-next]').addEventListener('click',()=>moveGallery(1));
const cards=[...document.querySelectorAll('[data-photo]')];const lightbox=document.querySelector('#lightbox');let photoIndex=0;
function setPhoto(index){photoIndex=(index+cards.length)%cards.length;const image=cards[photoIndex].querySelector('img');lightbox.querySelector('img').src=image.src;lightbox.querySelector('img').alt=image.alt;lightbox.querySelector('[data-lightbox-caption]').textContent=cards[photoIndex].querySelector('span').firstChild.textContent;}
cards.forEach((c,i)=>c.addEventListener('click',()=>{setPhoto(i);lightbox.showModal();}));
lightbox.querySelector('.close-dialog').addEventListener('click',()=>lightbox.close());
lightbox.querySelector('[data-lightbox-prev]').addEventListener('click',()=>setPhoto(photoIndex-1));lightbox.querySelector('[data-lightbox-next]').addEventListener('click',()=>setPhoto(photoIndex+1));
lightbox.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')setPhoto(photoIndex-1);if(e.key==='ArrowRight')setPhoto(photoIndex+1);});
lightbox.addEventListener('click',e=>{if(e.target===lightbox){const r=lightbox.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)lightbox.close();}});
function buildWhatsAppUrl(form){const data=new FormData(form);const date=data.get('date');const formatted=date?date.split('-').reverse().join('/'):'A definir';const message=['Olá! Gostaria de conhecer o Recanto do Lago.', 'Nome: '+data.get('name'),'Evento: '+data.get('type'),'Data: '+formatted,'Convidados: '+(data.get('guests')||'A definir')].join('\n');return 'https://wa.me/5532988336360?text='+encodeURIComponent(message);}
document.querySelector('[data-whatsapp-form]').addEventListener('submit',e=>{e.preventDefault();window.open(buildWhatsAppUrl(e.currentTarget),'_blank','noopener,noreferrer');});
