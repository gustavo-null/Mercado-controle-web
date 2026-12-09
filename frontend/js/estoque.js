let listaProdutos = [];

async function carregarEstoque() {

    const resposta = await fetch('http://127.0.0.1:3000/estoque');
    const produtos = await resposta.json();
    listaProdutos = produtos;

    exibirProdutos(listaProdutos);
    
}

document.getElementById('botao-pesquisar').addEventListener('click', function(){

    const termoPesquisa = document.getElementById('pesquisa-produto').value;
    const produtosFiltrados = listaProdutos.filter((produto) =>{

        return produto.nome_produto.toLowerCase().includes(termoPesquisa.toLowerCase()) ||
        produto.codigo.toLowerCase().includes(termoPesquisa.toLowerCase())

    });

    const tabela = document.getElementById('tabela-estoque');
    tabela.innerHTML = ''
    exibirProdutos(produtosFiltrados);

});

function exibirProdutos(lista){

    const tabela = document.getElementById('tabela-estoque');
    lista.forEach((produto) => {

        const linha = document.createElement('tr');
        const celulaNome = document.createElement('td');
        celulaNome.textContent = produto.nome_produto;
        linha.appendChild(celulaNome);

        const celulaCodigo = document.createElement('td');
        celulaCodigo.textContent = produto.codigo;
        linha.appendChild(celulaCodigo);

        const celulaCategoria = document.createElement('td');
        celulaCategoria.textContent = produto.nome_categoria;
        linha.appendChild(celulaCategoria);

        const celulaQuantidade = document.createElement('td');
        celulaQuantidade.textContent = produto.quantidade;
        linha.appendChild(celulaQuantidade);

        const celulaStatus = document.createElement('td');
        if(produto.quantidade === 0){
            celulaStatus.textContent = 'Em falta';
            
        }

        else if(produto.quantidade <= produto.estoque_minimo){
            celulaStatus.textContent = 'Estoque baixo';
        
        }

        else{
            celulaStatus.textContent = 'Normal';
            
        }
        
        linha.appendChild(celulaStatus);
        tabela.appendChild(linha)

    });

}

carregarEstoque();