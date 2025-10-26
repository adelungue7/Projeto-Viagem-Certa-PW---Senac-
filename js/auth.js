// auth.js — manipula o formulário de login e integra com Api (mock)
document.addEventListener('DOMContentLoaded', ()=>{
  const loginForm = document.getElementById('loginForm');
  if(!loginForm) return;

  loginForm.addEventListener('submit', async (ev)=>{
    ev.preventDefault();
    const email = loginForm.querySelector('[name="email"]').value.trim();
    const password = loginForm.querySelector('[name="password"]').value.trim();

    // validação simples (estudante-friendly)
    if(!email || !password){
      alert('Por favor preencha email e senha.');
      return;
    }

    // mostrar estado simples
    const btn = loginForm.querySelector('button[type="submit"]');
    const prev = btn.textContent;
    btn.textContent = 'Entrando...';
    btn.disabled = true;

    try{
      // integra com a API mock definida em api.js
      const result = await Api.login(email, password);
      // salvar usuário no localStorage (prototipagem)
      try{ localStorage.setItem('viagemcerta_user', JSON.stringify(result.user)); }catch(e){console.warn('localStorage indisponível',e)}
      // redireciona para profile (página simples)
      window.location.href = '../pages/profile.html';
    }catch(err){
      console.warn('login failed', err);
      alert(err && err.message ? err.message : 'Erro ao conectar');
    }finally{
      btn.textContent = prev;
      btn.disabled = false;
    }
  });
});
