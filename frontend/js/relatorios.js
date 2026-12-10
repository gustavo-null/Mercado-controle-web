async function Relatorios() {
 
    const resposta = await fetch('http://127.0.0.1:3000/produtos');
    const produtos = await resposta.json();
    console.log(produtos);

    let linha = "";

    linha = `
    
    <h2>Resultado do relatório</h2>
    <table class = "tabela-relatorio">
        <thead>
            <tr>
                <th>Nome</th>
                <th>Código</th>
                <th>Preço</th>
                <th>Quantidade</th>
            </tr>
        </thead>
        <tbody>
    `;

    produtos.forEach(produto => {
        
        linha += 
        `<tr> 
            <td>${produto.nome}</td>
            <td>${produto.codigo}</td>
            <td>R$ ${produto.preco}</td>
            <td>${produto.quantidade}</td>
        </tr>`;
    });

    linha += `
        </tbody>
    </table>
    `

    document.getElementById('area-resultados').innerHTML = linha;
}

document.getElementById('botao-gerar').addEventListener('click', async function(event) {

    const tipoSelecionado = document.querySelector('input[name="relatorio"]:checked')

    if(!tipoSelecionado){

        alert('Selecione um tipo de relatório!');
        return;
    }

    if(tipoSelecionado.value === 'produtos'){

        await Relatorios();
    }
    
});