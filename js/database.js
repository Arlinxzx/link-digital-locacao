/* Camada de dados. ETAPA 1: dados de EXEMPLO em memória.
   ETAPA 2: trocar o corpo destas funções por chamadas ao Supabase (só chave pública anon).
   Nenhuma outra parte do sistema deve acessar dados fora deste arquivo. */
const DEMO = true; // desligar na Etapa 2
const DEMO_MOTOS = [
 {id:1,marca:'Honda',modelo:'CG 160 Start',ano:2024,cilindrada:160,categoria:'Urbana',diaria:null,semanal:null,mensal:null,status:'Disponível',descricao:'Exemplo de cadastro. Valores definidos pelo proprietário.'},
 {id:2,marca:'Yamaha',modelo:'Factor 150',ano:2023,cilindrada:150,categoria:'Urbana',diaria:null,semanal:null,mensal:null,status:'Alugada',descricao:'Exemplo de cadastro.'},
 {id:3,marca:'Honda',modelo:'Biz 125',ano:2024,cilindrada:125,categoria:'Scooter',diaria:null,semanal:null,mensal:null,status:'Disponível',descricao:'Exemplo de cadastro.'}
];
const DB = {
 async listarMotos(){return DEMO?DEMO_MOTOS:[]},
 async obterMoto(id){return (await this.listarMotos()).find(m=>m.id==id)},
 async criarReserva(dados){ if(DEMO){console.info('Reserva (demo, não salva):',dados);return {ok:true,demo:true}} /* Etapa 2: insert em reservations; sobreposição barrada no banco */ }
};
const brl=v=>v==null?'A definir':v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
function toast(msg,erro){const t=document.createElement('div');t.className='toast'+(erro?' err':'');t.textContent=msg;t.setAttribute('role','status');document.body.append(t);setTimeout(()=>t.remove(),3500)}
