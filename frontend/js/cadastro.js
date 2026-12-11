async function Cadastro() {

    const nome = document.getElementById('nome').value;
    const login = document.getElementById('login').value;
    const senha = document.getElementById('senha').value;

    const dadosUsuario = {
        nome:nome,
        login:login,
        senha:senha 
    }

    const resposta = await fetch('http://127.0.0.1:3000/usuarios', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(dadosUsuario)

    });

    const mensagem = await resposta.text();
    if(resposta.ok){

        console.log(mensagem);
        document.getElementById('mensagem').style.color = 'green';
        document.getElementById('mensagem').textContent = mensagem;
        document.getElementById('nome').value = '';
        document.getElementById('login').value = '';
        document.getElementById('senha').value = '';

        setTimeout(function(){

            window.location.href = "index.html";
        }, 2000);
    }
    
    else{

        console.log(mensagem);
        document.getElementById('mensagem').style.color = 'red';
        document.getElementById('mensagem').textContent = mensagem;
    }
    
}

document.getElementById('form-cadastro').addEventListener('submit', async function(event){

    event.preventDefault();

    await Cadastro();
});
