let produtosCadastrados = [];

async function CarregarProdutos(){

    const resposta = await fetch('/produtos');
    const produtos = await resposta.json();

    produtosCadastrados = produtos;

    ExibirProdutos(produtosCadastrados);
}

function ExibirProdutos(produtos){

    const listaProdutos = document.getElementById('lista-produtos');
    listaProdutos.innerHTML = '';

    const hoje = new Date();
    const limite = new Date();

    limite.setDate(hoje.getDate() + 30);

    produtos.forEach(produto => {

    const linhaProduto = document.createElement('tr');
    listaProdutos.appendChild(linhaProduto);

    const nomeProduto = document.createElement('td');
    nomeProduto.textContent = produto.nome;
    linhaProduto.appendChild(nomeProduto);
    const codigoProduto = document.createElement('td');
    codigoProduto.textContent = produto.codigo;
    linhaProduto.appendChild(codigoProduto);

    const categoriaProduto = document.createElement('td');
    categoriaProduto.textContent = produto.nome_categoria || 'Sem categoria';
    linhaProduto.appendChild(categoriaProduto);

    const quantidadeProduto = document.createElement('td');
    quantidadeProduto.textContent = produto.quantidade;
    linhaProduto.appendChild(quantidadeProduto);
    
    const validade = new Date(produto.validade);
    const statusProduto = document.createElement('td');

    if(produto.quantidade === 0){
        statusProduto.textContent = 'Em falta';
        statusProduto.classList.add('falta');
    }

    else if(produto.validade && validade < hoje){
        statusProduto.textContent = 'Produto vencido';
        statusProduto.classList.add('vencido');
    }

    else if(produto.validade && validade <= limite){
        statusProduto.textContent = 'Próximo do vencimento';
        statusProduto.classList.add('vencimento');
    }

    else if(produto.quantidade <= produto.estoque_minimo){
        statusProduto.textContent = 'Estoque baixo';
        statusProduto.classList.add('baixo');
    }

    else{
        statusProduto.textContent = 'Normal';
        statusProduto.classList.add('normal');
    }

    linhaProduto.appendChild(statusProduto);


    });
}

const btnBuscarProdutos = document.getElementById('btn-buscar-produtos');
const campoBusca = document.getElementById('campo-busca-produtos');
const inputPesquisa = document.getElementById('pesquisa-produto');

btnBuscarProdutos.addEventListener('click', function(){

    campoBusca.hidden = !campoBusca.hidden;

    if(!campoBusca.hidden){
    inputPesquisa.focus();
    }
    else{
        inputPesquisa.value = '';
        ExibirProdutos(produtosCadastrados);
    }

});

function BuscarProdutos(){

    const pesquisa = inputPesquisa.value.toLowerCase().trim();

    const produtosFiltrados = produtosCadastrados.filter(produto => 
        produto.nome.toLowerCase().includes(pesquisa) ||
        produto.codigo.toLowerCase().includes(pesquisa)
    );

    ExibirProdutos(produtosFiltrados);
}

inputPesquisa.addEventListener('input', BuscarProdutos);

const btnPesquisar = document.getElementById('btn-pesquisar');

btnPesquisar.addEventListener('click', BuscarProdutos);


CarregarProdutos();