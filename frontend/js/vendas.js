const carrinho = [];
let desconto = 0;

async function BuscarProdutos(selecionarAutomaticamente = false, listarTodos = false) {

    try {
        
        const resposta = await fetch('/produtos');
        const produtos = await resposta.json();
        console.log(produtos);

        const pesquisa = document.getElementById('input-busca-produto').value.trim().toLowerCase()

        const resultados = document.getElementById('resultados-pesquisa');
        resultados.innerHTML = "";

        if(pesquisa === "" && listarTodos === false){
            MostrarToast('Digite o nome ou código do produto!');
            return;
        }

        const produtosFiltrados = produtos.filter((produto) =>{

            return produto.nome.toLowerCase().includes(pesquisa) || produto.codigo.toLowerCase().includes(pesquisa);

        });

        if(produtosFiltrados.length === 0){

            if(listarTodos === false){
                MostrarToast('Nenhum produto encontrado!');
            }
            return;
        }

        produtosFiltrados.forEach(produto => {

            const divProduto = document.createElement('div');
            divProduto.className = "resultado-produto";
            divProduto.textContent = produto.nome;
            resultados.appendChild(divProduto);

            divProduto.addEventListener('click', async function(event) {

                if(produto.quantidade <= 0){
                    MostrarToast("Produto sem estoque disponível!");
                    return;
                }
                
                const encontrado = carrinho.find(item => item.id_produto === produto.id_produto);
                if(encontrado){

                    if(encontrado.quantidadeVenda >= produto.quantidade){
                        MostrarToast('Estoque insuficiente! ');
                        return;
                    }
                    encontrado.quantidadeVenda++;
                }
                else{
                    const produtoVenda = {... produto, quantidadeVenda:1};         
                    carrinho.push(produtoVenda);
                    }

                console.log(carrinho);
                RenderizarCarrinho();
                resultados.innerHTML = "";
                document.getElementById('input-busca-produto').value = "";
                
            });

        });

        if(selecionarAutomaticamente === true && produtosFiltrados.length === 1){

            resultados.firstElementChild.click();
        }

        console.log(produtosFiltrados)

    } catch (error) {
        console.error(error);
        
    }
    
}

document.getElementById('btn-buscar-produto').addEventListener('click', async function (event) {

    BuscarProdutos();

});

document.getElementById('input-busca-produto').addEventListener('keydown',function (event) {
   
    if(event.key ==='Enter'){
        BuscarProdutos(true);
    }
    
});

document.getElementById('input-busca-produto').addEventListener('click', function (event){

    BuscarProdutos(false, true);
});

document.getElementById('input-busca-produto').addEventListener('input', function (event){

    BuscarProdutos(false, true);
});

document.addEventListener('click', function(event){

    const buscarContainer = document.getElementById('busca-container')
    const resultados = document.getElementById('resultados-pesquisa');

    if(!buscarContainer.contains(event.target)){
        resultados.innerHTML = "";
    }

});

const btnDescontoMais = document.getElementById('btn-desconto-mais');
const btnDescontoMenos = document.getElementById('btn-desconto-menos');

btnDescontoMais.addEventListener('click', function(){

    if(carrinho.length === 0){
        MostrarToast('Adicione um produto antes de aplicar o desconto! ');
        return;
    }

    if(desconto < 100){
        desconto = Math.min(100, desconto + 1)
        CalcularTotal();
    }

});

btnDescontoMenos.addEventListener('click', function(){

    if(desconto > 0){
        desconto = Math.max(0, desconto - 1)
        CalcularTotal();
    }

});

const inputDesconto = document.getElementById('percentual-desconto');

    inputDesconto.addEventListener('change', function(){

        if(carrinho.length === 0){

           MostrarToast('Adicione um produto antes de aplicar o desconto')
            inputDesconto.value = 0;
            return;
        }

        desconto = Number(inputDesconto.value);

        if(desconto < 0){

            desconto = 0
        }

        if(desconto > 100){

            desconto = 100;
        }
  
        CalcularTotal();

});

const btnFinalizarVenda = document.getElementById('btn-finalizar-venda');
const modalPix = document.getElementById('modal-pix');
const btnFecharPix = document.getElementById('btn-fechar-pix');

btnFinalizarVenda.addEventListener('click', async function(){

    if(carrinho.length === 0){
        MostrarToast('Adicione produtos antes de finalizar a venda!');
        return;
    }

    const formaPagamento = document.querySelector('input[name="forma_pagamento"]:checked');

    if(formaPagamento === null){
        MostrarToast('Selecione uma forma de pagamento! ');
        return;
    }

    if(formaPagamento.value === 'pix'){
        modalPix.style.display = 'flex';
        return;
    }

    btnFinalizarVenda.disabled = true;

    const vendaRegistrada = await RegistrarVenda();

    btnFinalizarVenda.disabled = false;

    if(vendaRegistrada){
        carrinho.length = 0;
        formaPagamento.checked = false;
        RenderizarCarrinho();
    }

});

btnFecharPix.addEventListener('click', function(){

    modalPix.style.display = 'none';

});

function RenderizarCarrinho(){

    if(carrinho.length === 0){
        desconto = 0;
    }

     CalcularTotal()

    const listarItens = document.getElementById('lista-itens-venda');
    listarItens.innerHTML = "";
    if(carrinho.length === 0){

        const carrinhoVazio = document.createElement('div');
        carrinhoVazio.className = 'carrinho-vazio';
        
        listarItens.appendChild(carrinhoVazio);

        const iconeCarrinho = document.createElement('i');
        iconeCarrinho.setAttribute('data-lucide', 'shopping-cart');
        carrinhoVazio.appendChild(iconeCarrinho);

        const mensagem = document.createElement('p');
        mensagem.className = 'mensagem-carrinho';
        mensagem.textContent = 'Nenhum produto adicionado a venda';
        carrinhoVazio.appendChild(mensagem);

        const mensagemSecundaria = document.createElement('p');
        mensagemSecundaria.className = 'mensagem-secundaria';
        mensagemSecundaria.textContent = 'Pesquise um produto para iniciar a venda.';
        carrinhoVazio.appendChild(mensagemSecundaria);

        lucide.createIcons();
        return;

    }

    carrinho.forEach((produto, index) =>{

        const itemVenda = document.createElement('div');
        itemVenda.className = 'item-venda';
        listarItens.appendChild(itemVenda);

        const colProduto = document.createElement('div');
        colProduto.className = 'col-produto';

        itemVenda.appendChild(colProduto);

        const itemNumero = document.createElement('span');
        itemNumero.className = 'item-numero'
        itemNumero.textContent = index + 1;
        colProduto.appendChild(itemNumero);

        const itemNome = document.createElement('span');
        itemNome.className = 'item-nome';
        itemNome.textContent = produto.nome;
        colProduto.appendChild(itemNome);

        const colQuantidade = document.createElement('div');
        colQuantidade.className = 'col-quantidade';
        itemVenda.appendChild(colQuantidade);

        const btnDiminuir = document.createElement('button');
        btnDiminuir.className = 'btn-qtd';
        btnDiminuir.textContent = '-';
        colQuantidade.appendChild(btnDiminuir);

        const valorQtd = document.createElement('span');
        valorQtd.className = 'valor-qtd';
        valorQtd.textContent = produto.quantidadeVenda;
        colQuantidade.appendChild(valorQtd);

        const btnAumentar = document.createElement('button');
        btnAumentar.className = 'btn-qtd';
        btnAumentar.textContent = '+';
        colQuantidade.appendChild(btnAumentar);

        const colPreco = document.createElement('div');
        colPreco.className = 'col-preco';
        colPreco.textContent = Number(produto.preco).toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'});
        itemVenda.appendChild(colPreco);

        const subTotal = Number(produto.preco) * produto.quantidadeVenda;
        const colSubtotal = document.createElement('div');
        colSubtotal.className = 'col-subtotal';
        colSubtotal.textContent = subTotal.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'});
        itemVenda.appendChild(colSubtotal);

        const colAcao = document.createElement('div');
        colAcao.className = 'col-acao';

        const btnRemover = document.createElement('button');
        btnRemover.className ='btn-remover';

        const iconeLixeira = document.createElement('i');
        iconeLixeira.setAttribute('data-lucide', 'trash-2');
        btnRemover.appendChild(iconeLixeira);
        colAcao.appendChild(btnRemover);
        itemVenda.appendChild(colAcao);

        btnDiminuir.addEventListener('click', function() {

            if(produto.quantidadeVenda > 1){
                produto.quantidadeVenda--;
                RenderizarCarrinho();
            }

        });

        btnAumentar.addEventListener('click', function(){

            if(produto.quantidadeVenda >= produto.quantidade){
                MostrarToast('Estoque insuficiente! ');
            }

            else{
                produto.quantidadeVenda++;
                RenderizarCarrinho();
            }

        });

        btnRemover.addEventListener('click', function(){

        carrinho.splice(index, 1);
        RenderizarCarrinho();

        });

    });

    lucide.createIcons();

}

function CalcularTotal(){

    const percentualDesconto = document.getElementById('percentual-desconto');
    percentualDesconto.value = desconto;

    const total = carrinho.reduce((acumulador, produto) => {

        const subTotal = Number(produto.preco) * produto.quantidadeVenda;

        return acumulador + subTotal;

    }, 0);

    const descontoCalculado = (total * desconto) / 100;
    const totalFinal = total - descontoCalculado;

    
    const valorSubtotal = document.getElementById('valor-subtotal');
    const valorTotal = document.getElementById('valor-total');
    const valorDesconto = document.getElementById('valor-desconto');
    const descontoFormatado = descontoCalculado.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });

    const totalFinalFormatado = totalFinal.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });

    const totalFormatado = total.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
    
    });

    valorSubtotal.textContent = totalFormatado;
    valorDesconto.textContent = '- ' + descontoFormatado;
    valorTotal.textContent = totalFinalFormatado;

    return totalFinal;

}

async function RegistrarVenda() {

    try {

        const valorTotalVenda = CalcularTotal();

        const idUsuario = Number(sessionStorage.getItem('id_usuario'));

        const dadosVenda = {
            valor_total: valorTotalVenda,
            id_usuario: idUsuario
        };

        const resposta = await fetch('/vendas', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(dadosVenda)
        });

        const mensagem = await resposta.text();

        if(resposta.ok){
            MostrarToast(mensagem);
            return true;
        }
        else{
            MostrarToast(mensagem);
            return false;
        }

    } catch (error) {

        console.error(error);
        MostrarToast('Erro ao conectar com o servidor!');
        return false;

    }

}


function MostrarToast(mensagem){

    const toast = document.getElementById('toast');

    toast.textContent = mensagem;
    toast.style.display = 'block';

    setTimeout(() => {
        toast.style.display = 'none';
    }, 3000);

}

RenderizarCarrinho();
