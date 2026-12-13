let listaProdutos = [];

async function carregarEstoque() {

    const resposta = await fetch('/estoque');
    const produtos = await resposta.json();
    listaProdutos = produtos;

    const parametros = new URLSearchParams(window.location.search);
    const filtro = parametros.get('filtro');

    if(filtro === 'falta'){
        document.getElementById('filtro-falta').click();
    }

    else{

        exibirProdutos(listaProdutos);
    }
    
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
    if(produtosFiltrados.length > 0){
    document.getElementById('pesquisa-produto').value = '';
}

});

document.getElementById('pesquisa-produto').addEventListener('keydown', function(event){

    if(event.key === 'Enter'){
        event.preventDefault();
        document.getElementById('botao-pesquisar').click();
    }

});

document.getElementById('filtro-todos').addEventListener('click', function(){

    const tabela = document.getElementById('tabela-estoque');
    tabela.innerHTML = '';
    exibirProdutos(listaProdutos);

});

document.getElementById('filtro-falta').addEventListener('click', function(){

    const produtosFalta = listaProdutos.filter((produto) =>{

        return produto.quantidade === 0;

    });

    const tabela = document.getElementById('tabela-estoque');
    tabela.innerHTML = '';
    exibirProdutos(produtosFalta);

});

document.getElementById('filtro-baixo').addEventListener('click', function(){
    
    const produtosBaixo = listaProdutos.filter((produto) =>{

        return produto.quantidade > 0 && produto.quantidade <= produto.estoque_minimo;
    });

    const tabela = document.getElementById('tabela-estoque');
    tabela.innerHTML = '';
    exibirProdutos(produtosBaixo);

});

document.getElementById('filtro-vencimento').addEventListener('click', function(){

    const hoje = new Date();
    const limite = new Date();
    limite.setDate(hoje.getDate() + 30);

    const produtosVencimento = listaProdutos.filter((produto) =>{

        const validade = new Date(produto.validade);
        return validade <= limite;

    });

    const tabela = document.getElementById('tabela-estoque');
    tabela.innerHTML = '';
    exibirProdutos(produtosVencimento);

    
});

function exibirProdutos(lista){

    const tabela = document.getElementById('tabela-estoque');
    const hoje = new Date();
    const limite = new Date();

    limite.setDate(hoje.getDate() + 30);

    lista.forEach((produto) => {
        const validade = new Date(produto.validade);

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
            celulaStatus.classList.add('falta');
        }

        else if(validade < hoje){
            celulaStatus.textContent = 'Produto vencido';
            celulaStatus.classList.add('vencido');
        }

        else if(validade <= limite){
            celulaStatus.textContent = 'Próximo do vencimento';
            celulaStatus.classList.add('vencimento');
        }

        else if(produto.quantidade <= produto.estoque_minimo){
            celulaStatus.textContent = 'Estoque baixo';
            celulaStatus.classList.add('baixo');

        }

        else{
            celulaStatus.textContent = 'Normal';
            celulaStatus.classList.add('normal');
            
        }
        
        linha.appendChild(celulaStatus);
        tabela.appendChild(linha)

    });

}

carregarEstoque();