async function Login() {
    
    const login = document.getElementById('login').value;
    const senha = document.getElementById('senha').value;

    const dadosUsuarios = {
        login: login,
        senha: senha
    };

    const resposta = await fetch('/login', {

        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(dadosUsuarios)

    });

    const mensagem = await resposta.text();

    if(resposta.ok){

        const resultado = JSON.parse(mensagem);
        sessionStorage.setItem('id_usuario', resultado.id_usuario);
        sessionStorage.setItem('nome_usuario', resultado.nome);

        console.log(mensagem);
        document.getElementById('mensagem').style.color = 'green';
        document.getElementById('mensagem').textContent = `Bem-vindo, ${resultado.nome}!`

        setTimeout(function(){

            window.location.href = "inicio.html";
        }, 2000);
    }

    else{

        console.log(mensagem);
        document.getElementById('mensagem').style.color = 'red';
        document.getElementById('mensagem').textContent = mensagem;
    }

}

document.getElementById('form-login').addEventListener('submit', async function(event){

    event.preventDefault();

    await Login();
});