const sidebar=()=>openNav();
function printReceipt(){go('invoice');if(!window.claude){window.print();go('inv')}}
addEventListener('afterprint',()=>{if(role=='staff'&&spage=='invoice')go('inv')});
function saveProfile(){const p=self(),n=val('un'),em=val('ue').toLowerCase();if(!n||!/.+@.+\..+/.test(em))return toast('Enter a name and a valid email.');if(people.some(x=>x!==p&&(x.em==em||x.n==n)))return toast('That name or email is already used.');
S.forEach(s=>{if(s.by==p.n)s.by=n});Object.assign(p,{n,em,ph:val('up')});done('Details saved.')}
P2.me[1]=()=>{const p=self();return card('Account',`<p>${p.id}<br>Role: Staff<br>Status: ${p.on?'Active':'Inactive'}</p><div class="form">`+field('un','Name',p.n)+field('ue','Gmail / email',p.em,'email')+field('up','Contact number',p.ph)+btn('Save details','saveProfile()')+'</div>')+card('Change password','<div class="form">'+field('w1','New password','','password')+field('w2','Repeat password','','password')+btn('Change password','setpw()')+'</div>')};
function decorate(){document.querySelectorAll('.app button,.app summary,.app h2,.menu button').forEach(e=>{const t=e.textContent.trim(),i=/^Alerts/.test(t)?'🔔':/^Cart|Add to cart/.test(t)?'🛒':/^Add (?!one)|^Save account/.test(t)?'➕':/QR/.test(t)?'▣':'';if(i&&!t.startsWith(i))e.prepend(i+' ')});
document.querySelectorAll('.app span').forEach(e=>{if(e.firstChild?.textContent.startsWith('Cart '))e.prepend('🛒 ')});
const q=document.querySelector('.qr');if(q&&!q.textContent.startsWith('▣'))q.prepend('▣ ')}
const go4=go;go=function(p){go4(p);const top=document.querySelector('.top');if(!top)return;
top.insertAdjacentHTML('afterbegin','<button class="ham" onclick="sidebar()" aria-label="Show or hide side menu">☰</button><span class="brand">✚ MediStock</span>');
if(role=='staff'){document.querySelectorAll('.app button').forEach(b=>{if(/Print Receipt/.test(b.textContent))b.setAttribute('onclick','printReceipt()')});
if(spage=='invoice')document.querySelector('footer').insertAdjacentHTML('beforebegin','<button class="noprint" onclick="go(\'inv\')">Done printing, back to Inventory</button>')}decorate()};
const login4=login;login=function(){login4();document.querySelector('.dots.fix')?.remove();v.insertAdjacentHTML('afterbegin','<header class="sitehead"><span class="brand">✚ MediStock</span><button class="dots" onclick="menu()" aria-label="Menu">⋮</button></header>')};
login();
