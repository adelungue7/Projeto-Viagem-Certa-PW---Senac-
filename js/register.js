document.addEventListener('DOMContentLoaded', ()=>{
  const form = document.getElementById('registerForm');
  if(!form) return;

  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const data = {
      name: form.querySelector('[name="name"]').value.trim(),
      email: form.querySelector('[name="email"]').value.trim(),
      password: form.querySelector('[name="password"]').value.trim(),
      phone: form.querySelector('[name="phone"]').value.trim(),
      cpf: form.querySelector('[name="cpf"]').value.trim()
    };

    if(!data.name || !data.email || !data.password){
      alert('Por favor preencha nome, email e senha.');
      return;
    }

    const btn = form.querySelector('button[type="submit"]');
    const prev = btn.textContent; btn.textContent='Cadastrando...'; btn.disabled=true;
    try{
      const res = await Api.register(data);
      try{ localStorage.setItem('viagemcerta_user', JSON.stringify(res.user)); }catch(e){console.warn(e)}
      window.location.href = 'profile.html';
    }catch(err){
      alert(err && err.message ? err.message : 'Erro ao cadastrar');
    }finally{ btn.textContent = prev; btn.disabled=false }
  });
});
