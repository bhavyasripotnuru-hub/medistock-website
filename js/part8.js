document.addEventListener('pointerdown',e=>{if(e.target.closest('.ham,aside,.menu'))return;document.body.classList.remove('navopen');document.querySelector('.menu')?.remove()},true);
