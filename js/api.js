// Mock API module — simula uma integração com servidor (cliente-side)
const Api = (function(){
  // usuário de exemplo (apenas para protótipo)
  const demoUser = { id: 1, email: 'aluno@exemplo.com', name: 'Aluno Exemplo', password: 'senha123' };

  // lista de usuários (persistida no localStorage para simular backend)
  function loadUsers(){
    try{ return JSON.parse(localStorage.getItem('viagemcerta_users')||'[]') }catch(e){ return [] }
  }
  function saveUsers(list){
    try{ localStorage.setItem('viagemcerta_users', JSON.stringify(list)) }catch(e){console.warn(e)}
  }

  // garante que o demoUser exista
  (function ensureDemo(){
    const users = loadUsers();
    if(!users.find(u=>u.email===demoUser.email)){
      users.push(demoUser);
      saveUsers(users);
    }
  })();

  function login(email, password){
    return new Promise((resolve, reject)=>{
      setTimeout(()=>{
        if(!email || !password) return reject({message:'Email e senha obrigatórios'});
        const users = loadUsers();
        const u = users.find(x=>x.email===email && x.password===password);
        if(u){ const {password, ...user} = u; return resolve({status:200, user}); }
        return reject({status:401, message:'Credenciais inválidas'});
      }, 700);
    });
  }

  function register({name,email,password,phone,cpf}){
    return new Promise((resolve, reject)=>{
      setTimeout(()=>{
        if(!email || !password || !name) return reject({message:'Nome, email e senha são obrigatórios'});
        const users = loadUsers();
        if(users.find(u=>u.email===email)) return reject({status:409, message:'Email já cadastrado'});
        const id = users.length ? Math.max(...users.map(u=>u.id))+1 : 1;
        const user = {id,name,email,password,phone:phone||'',cpf:cpf||''};
        users.push(user); saveUsers(users);
        const {password:pwd,...out} = user; // don't return password
        return resolve({status:201, user:out});
      },700);
    });
  }

  function getCars(){
    // retorna lista estática de carros — futuramente pode vir de mock.json
    return [
      {id:1, marca:'Fiat', modelo:'Argo', preco_dia:129.9, img:'../assets/images/car1.png', desc:'Econômico e ideal para uso urbano.', category:'populares', destaque:true},
      {id:2, marca:'Chevrolet', modelo:'Onix', preco_dia:139.9, img:'../assets/images/car2.png', desc:'Compacto, confortável e eficiente.', category:'sedans'},
      {id:3, marca:'Hyundai', modelo:'Creta', preco_dia:219.9, img:'../assets/images/car3.png', desc:'SUV espaçoso para família.', category:'destaque', destaque:true},
      {id:4, marca:'Volkswagen', modelo:'T-Cross', preco_dia:209.9, img:'../assets/images/car2.png', desc:'SUV moderno e econômico.', category:'populares'},
      {id:5, marca:'Renault', modelo:'Logan', preco_dia:119.9, img:'../assets/images/car1.png', desc:'Sedan espaçoso e econômico.', category:'sedans'},
      {id:6, marca:'Toyota', modelo:'Corolla', preco_dia:249.9, img:'../assets/images/car3.png', desc:'Conforto e performance em um sedan.', category:'promocoes'}
    ];
  }

  return { login, register, getCars };
})();

// expõe no escopo global para scripts simples (estudante-friendly)
window.Api = Api;
