let produtosCadastrados = [];
let produtoEmEdicao = null;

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

    const acoesProduto = document.createElement('td');
    acoesProduto.classList.add('acoes-produto');

    const btnEditar = document.createElement('button');
    btnEditar.type = 'button';
    btnEditar.classList.add('btn-editar');
    btnEditar.title = 'Editar produto';
    btnEditar.innerHTML = '<i data-lucide="pencil"></i>';

    btnEditar.addEventListener('click', function(){

    EditarProduto(produto);

    });

    const btnExcluir = document.createElement('button');
    btnExcluir.type = 'button';
    btnExcluir.classList.add('btn-excluir');
    btnExcluir.title = 'Excluir produto';
    btnExcluir.innerHTML = '<i data-lucide="trash-2"></i>';

    btnExcluir.addEventListener('click', function(){

    ExcluirProduto(produto);

    });

    acoesProduto.appendChild(btnEditar);
    acoesProduto.appendChild(btnExcluir);

    linhaProduto.appendChild(acoesProduto);

    });

    lucide.createIcons();
}

function EditarProduto(produto){

    produtoEmEdicao = produto.id_produto;

    document.getElementById('nome-produto').value = produto.nome;
    document.getElementById('codigo-produto').value = produto.codigo;
    document.getElementById('categoria-produto').value = produto.id_categoria;
    document.getElementById('preco-produto').value = produto.preco;
    document.getElementById('quantidade-produto').value = produto.quantidade;
    document.getElementById('estoque-minimo').value = produto.estoque_minimo;

    document.getElementById('validade-produto').value =
        produto.validade ? produto.validade.slice(0, 10) : '';
    document.getElementById('titulo-modal-cadastro').innerHTML =
    '<i data-lucide="pencil"></i> Editar Produto';

    document.getElementById('btn-salvar-produto').textContent =
    'Salvar alterações';

    lucide.createIcons();

    modalCadastro.hidden = false;
}

async function ExcluirProduto(produto){

    const confirmar = confirm(
        `Deseja realmente excluir o produto "${produto.nome}"?`
    );

    if(!confirmar){
        return;
    }

    try{

        const resposta = await fetch(`/produtos/${produto.id_produto}`, {

            method: 'DELETE'

        });

        const mensagem = await resposta.text();

        if(resposta.ok){

            await CarregarProdutos();

            MostrarToast('Produto excluído com sucesso!');

        }
        else{

            MostrarToast(mensagem, true);

        }

    } catch(error){

        console.error(error);
        MostrarToast('Erro ao excluir produto!', true);

    }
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


const btnCadastrarProdutos = document.getElementById('btn-cadastrar-produtos');
const modalCadastro = document.getElementById('modal-cadastro');
const btnCancelarCadastro = document.getElementById('btn-cancelar-cadastro');
const formCadastroProduto = document.getElementById('form-cadastro-produto');

btnCadastrarProdutos.addEventListener('click', function(){

    produtoEmEdicao = null;

    formCadastroProduto.reset();

    document.getElementById('titulo-modal-cadastro').innerHTML =
        '<i data-lucide="package-plus"></i> Cadastrar Produto';

    document.getElementById('btn-salvar-produto').textContent =
        'Cadastrar';

    lucide.createIcons();

    modalCadastro.hidden = false;

    document.getElementById('nome-produto').focus();

});

btnCancelarCadastro.addEventListener('click', function(){

    modalCadastro.hidden = true;

    formCadastroProduto.reset();

});

async function CarregarCategorias(){

    const resposta = await fetch('/categorias');
    const categorias = await resposta.json();

    const selectCategoria = document.getElementById('categoria-produto');

    selectCategoria.innerHTML = '<option value="">Selecione uma categoria</option>';

    categorias.forEach(categoria => {

        const opcao = document.createElement('option');

        opcao.value = categoria.id_categoria;
        opcao.textContent = categoria.nome;

        selectCategoria.appendChild(opcao);

    });
}

let tempoToast;

function MostrarToast(mensagem, erro = false){

    const toast = document.getElementById('toast');

    clearTimeout(tempoToast);

    toast.textContent = mensagem;
    toast.classList.toggle('erro', erro);
    toast.classList.add('ativo');

    tempoToast = setTimeout(() => {

        toast.classList.remove('ativo');

    }, 3000);
}

async function CadastrarProduto(){

    const dadosProduto = {
        nome: document.getElementById('nome-produto').value.trim(),
        codigo: document.getElementById('codigo-produto').value.trim(),
        id_categoria: Number(document.getElementById('categoria-produto').value),
        preco: Number(document.getElementById('preco-produto').value),
        quantidade: Number(document.getElementById('quantidade-produto').value),
        estoque_minimo: Number(document.getElementById('estoque-minimo').value),
        validade: document.getElementById('validade-produto').value,
        id_usuario: Number(sessionStorage.getItem('id_usuario'))
    };

    try{

    const editando = produtoEmEdicao !== null;

    const url = editando
        ? `/produtos/${produtoEmEdicao}/detalhes`
        : '/produtos';

    const metodo = editando ? 'PUT' : 'POST';

    const resposta = await fetch(url, {

        method: metodo,

        headers: {
            'Content-Type': 'application/json'
        },

        body: JSON.stringify(dadosProduto)

    });

    const mensagem = await resposta.text();

    if(resposta.ok){

        modalCadastro.hidden = true;
        formCadastroProduto.reset();

        await CarregarProdutos();

        MostrarToast(editando
        ? 'Produto atualizado com sucesso!'
        : 'Produto cadastrado com sucesso!'
        );

        produtoEmEdicao = null;

        }
        else{

            MostrarToast(mensagem, true);

        }

    } catch(error){

    console.error(error);
    MostrarToast('Erro ao salvar produto!', true);

    }
}

formCadastroProduto.addEventListener('submit', function(event){

    event.preventDefault();

    CadastrarProduto();

});

CarregarProdutos();
CarregarCategorias();