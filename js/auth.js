/* ETAPA 3: autenticação real com Supabase Auth (login, logout, recuperação, sessão).
   Hoje o login é apenas visual: não concede acesso a nada. */
document.getElementById('form-login')?.addEventListener('submit',e=>{
 e.preventDefault();toast('Login real será ativado na Etapa 3 (Supabase Auth).',true);
});
document.getElementById('recuperar')?.addEventListener('click',e=>{e.preventDefault();toast('Recuperação de senha será ativada na Etapa 3.',true)});
