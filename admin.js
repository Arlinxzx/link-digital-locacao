/* Painel: navegação entre módulos. Proteção real de acesso e dados = Etapas 2 e 3. */
const botoes=document.querySelectorAll('.sidebar button[data-p]');
function ir(p){botoes.forEach(b=>b.classList.toggle('active',b.dataset.p===p));
 document.querySelectorAll('.panel').forEach(x=>x.classList.toggle('active',x.id===p));
 document.querySelector('.sidebar').classList.remove('open')}
botoes.forEach(b=>b.addEventListener('click',()=>ir(b.dataset.p)));
document.querySelector('.admin-top .menu-toggle').addEventListener('click',()=>document.querySelector('.sidebar').classList.toggle('open'));
ir('dashboard');
