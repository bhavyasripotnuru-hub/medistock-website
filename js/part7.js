function openNav(){const t=document.querySelector('.top');if(t)document.body.style.setProperty('--h',t.getBoundingClientRect().bottom+'px');document.body.classList.toggle('navopen')}
const tidy=()=>{document.querySelectorAll('.dots').forEach(e=>e.remove());document.querySelectorAll('.brand').forEach(b=>b.innerHTML='✚ MediStock<small>Medical Inventory Management</small>');document.querySelectorAll('.qr').forEach(q=>q.textContent='Demo QR code. Not for real payment.')};
function darkToggle(){const on=document.documentElement.classList.toggle('dark');try{localStorage.setItem('dark',on?'1':'')}catch(e){}}
const go5=go;go=function(p){go5(p);document.body.classList.remove('navopen');const a=document.querySelector('aside');if(a)a.insertAdjacentHTML('beforeend','<button onclick="darkToggle()">Dark / Light mode</button><button onclick="document.body.classList.remove(\'navopen\');document.querySelector(\'footer\').scrollIntoView()">About the platform</button>');tidy()};
const login5=login;login=function(){login5();document.querySelector('.sitehead').insertAdjacentHTML('afterbegin','<button class="ham" onclick="menu()" aria-label="Menu">☰</button>');tidy()};
login();
