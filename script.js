const toggle=document.querySelector('.menu-toggle');
const nav=document.querySelector('.nav');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');}));
document.querySelectorAll('.filter').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));button.classList.add('active');const filter=button.dataset.filter;document.querySelectorAll('.gallery-card').forEach(card=>{card.hidden=filter!=='all'&&card.dataset.category!==filter;});}));
function sendLead(form){const data=new FormData(form);const name=data.get('name');const phone=data.get('phone');const interest=data.get('interest');const message=`Hello ARC Interiors & Consultancy, my name is ${name}. My contact number is ${phone}. I am interested in: ${interest}. Please contact me for a free consultation.`;window.open(`https://wa.me/918169476990?text=${encodeURIComponent(message)}`,'_blank','noopener');}
document.querySelector('#hero-form').addEventListener('submit',e=>{e.preventDefault();sendLead(e.currentTarget);});
document.querySelector('#year').textContent=new Date().getFullYear();
