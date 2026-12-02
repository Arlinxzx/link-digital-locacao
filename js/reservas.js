/* Formulário de reserva com resumo. Disponibilidade/sobreposição: validada no banco (Etapa 2). */
const $=s=>document.querySelector(s);
const cpfValido=c=>{c=c.replace(/\D/g,'');if(c.length!==11||/^(\d)\1+$/.test(c))return false;
 for(let t=9;t<11;t++){let s=0;for(let i=0;i<t;i++)s+=c[i]*(t+1-i);if((s*10%11)%10!=c[t])return false}return true};
let motos=[];
function resumo(){
 const m=motos.find(x=>x.id==$('#moto').value),a=$('#retirada').value,b=$('#devolucao').value;
 if(!m||!a||!b)return $('#resumo').innerHTML='Escolha a moto e as datas para ver o resumo.';
 const dias=Math.round((new Date(b)-new Date(a))/864e5);
 if(dias<1)return $('#resumo').textContent='A devolução deve ser depois da retirada.';
 const total=m.diaria==null?null:dias*m.diaria;
 $('#resumo').innerHTML=`<b>${m.marca} ${m.modelo}</b><br>${dias} dia(s) · Diária ${brl(m.diaria)}<br>Total estimado: <b>${brl(total)}</b>`;
}
(async()=>{
 motos=(await DB.listarMotos()).filter(m=>m.status==='Disponível');
 $('#moto').innerHTML='<option value="">Selecione</option>'+motos.map(m=>`<option value="${m.id}">${m.marca} ${m.modelo}</option>`).join('');
 $('#moto').value=new URLSearchParams(location.search).get('moto')||'';
 ['#moto','#retirada','#devolucao'].forEach(s=>$(s).addEventListener('change',resumo));
 $('#retirada').min=new Date().toISOString().slice(0,10);resumo();
})();
$('#form-reserva').addEventListener('submit',async e=>{
 e.preventDefault();
 if(!cpfValido($('#cpf').value))return toast('CPF inválido. Confira os 11 dígitos.',true);
 if(new Date($('#devolucao').value)<=new Date($('#retirada').value))return toast('A devolução deve ser depois da retirada.',true);
 const btn=$('#enviar');btn.disabled=true;btn.textContent='Enviando...';
 const dados=Object.fromEntries(new FormData(e.target));dados.status='Pendente';
 const r=await DB.criarReserva(dados);btn.disabled=false;btn.textContent='Enviar reserva';
 toast(r?.demo?'Modo demonstração: reserva não foi salva.':'Reserva enviada. Aguarde a aprovação.');
});
