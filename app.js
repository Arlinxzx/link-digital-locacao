/* Site público: menu, catálogo, filtros e detalhes */
const $=s=>document.querySelector(s);
$('.menu-toggle')?.addEventListener('click',()=>$('nav.main').classList.toggle('open'));
let motos=[];
function opcoes(sel,campo,rotulo){const v=[...new Set(motos.map(m=>m[campo]))];sel.innerHTML=`<option value="">${rotulo}</option>`+v.map(x=>`<option>${x}</option>`).join('')}
function render(){
 const f={marca:$('#f-marca').value,categoria:$('#f-cat').value,status:$('#f-status').value};
 const lista=motos.filter(m=>(!f.marca||m.marca===f.marca)&&(!f.categoria||m.categoria===f.categoria)&&(!f.status||m.status===f.status));
 $('#catalogo').innerHTML=lista.length?lista.map(m=>`<article class="card"><div class="photo">Foto da moto</div><div class="body">
  <span class="badge ${m.status==='Disponível'?'':'off'}">${m.status}</span><h3>${m.marca} ${m.modelo}</h3><small>${m.ano} · ${m.cilindrada} cc</small>
  <div class="prices"><span>Diária<b>${brl(m.diaria)}</b></span><span>Semana<b>${brl(m.semanal)}</b></span><span>Mês<b>${brl(m.mensal)}</b></span></div>
  <div class="actions"><button class="btn outline" data-det="${m.id}">Detalhes</button>${m.status==='Disponível'?`<a class="btn" href="reservas.html?moto=${m.id}">Reservar</a>`:''}</div></div></article>`).join(''):'<div class="empty">Nenhuma motocicleta encontrada com esses filtros.</div>';
}
document.addEventListener('click',async e=>{
 const id=e.target.dataset?.det;
 if(id){const m=await DB.obterMoto(id);$('#modal-body').innerHTML=`<h3>${m.marca} ${m.modelo} ${m.ano}</h3><p>${m.cilindrada} cc · ${m.categoria}</p><p>${m.descricao}</p><p><b>Requisitos:</b> CNH categoria A válida, CPF e comprovante de residência (configurável pelo proprietário).</p>`;$('#modal').classList.add('open')}
 if(e.target.matches('[data-close]')||e.target.id==='modal')$('#modal').classList.remove('open');
});
(async()=>{
 motos=await DB.listarMotos();
 opcoes($('#f-marca'),'marca','Todas as marcas');opcoes($('#f-cat'),'categoria','Todas as categorias');
 ['#f-marca','#f-cat','#f-status'].forEach(s=>$(s).addEventListener('change',render));render();
 if(DEMO)$('#demo').hidden=false;
})();
