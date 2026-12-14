async function CarregarTotalProdutos() {

   const resposta = await fetch('/produtos');
   const produtos = await resposta.json();
   const totalProdutos = produtos.length;
   const elementoTotal = document.getElementById('total-produtos');

   elementoTotal.textContent = totalProdutos;
    
}

async function CarregarVendasMes() {

    const resposta = await fetch('/vendas');
    const vendas = await resposta.json();
    const dataAtual = new Date();
    const mesAtual = dataAtual.getMonth();
    const anoAtual = dataAtual.getFullYear();

    const vendasMes = vendas.filter(venda => {
    const dataVenda = new Date(venda.data_venda);

    return (dataVenda.getMonth()  ===  mesAtual) && (dataVenda.getFullYear() === anoAtual);

    });

     const totalVendas = vendasMes.reduce((acumulador, venda) => {

        return acumulador + Number(venda.valor_total);

    }, 0);

    const totalFormatado = totalVendas.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
    });

    const elementoTotalVendas = document.getElementById('total-vendas');
    elementoTotalVendas.textContent = totalFormatado;
}

function CarregarSaudacao() {

    const nomeUsuario = sessionStorage.getItem('nome_usuario');
    const saudacao = document.getElementById('saudacao');

    if(nomeUsuario){
        saudacao.textContent = `Olá, ${nomeUsuario}`;
    }
}

async function CarregarAtividadesRecentes() {

    const resposta = await fetch('/movimentacoes');
    const movimentacoes = await resposta.json();

    movimentacoes.sort((a, b) => {
    return new Date(b.data_movimentacao) - new Date(a.data_movimentacao);

    });

    const atividadesRecentes = movimentacoes.slice(0, 5);
    const listaAtividades = document.getElementById('lista-atividades');
    listaAtividades.innerHTML = '';
    
    atividadesRecentes.forEach(atividade => {

        const linhaAtividade = document.createElement('div');
        linhaAtividade.classList.add('atividade');
        const iconeAtividade = document.createElement('div');
        iconeAtividade.classList.add('icone-atividades');
        const icone = document.createElement('i');

        if(atividade.tipo === 'entrada'){
            icone.setAttribute('data-lucide', 'package-plus');
        }

        else{
            icone.setAttribute('data-lucide', 'package-minus' );
        }

        iconeAtividade.appendChild(icone);
        linhaAtividade.appendChild(iconeAtividade);

        const descricaoAtividade = document.createElement('div');
        descricaoAtividade.classList.add('descricao-atividade');
        const tituloAtividade = document.createElement('p');

        if(atividade.tipo === 'entrada'){

            tituloAtividade.textContent = 'Entrada de estoque';
        }

        else{

            tituloAtividade.textContent = 'Saída de estoque';
        }
        descricaoAtividade.appendChild(tituloAtividade);
        const detalhesAtividade = document.createElement('span');

        detalhesAtividade.textContent = `${atividade.produto} - ${atividade.quantidade} un.`
        descricaoAtividade.appendChild(detalhesAtividade);
        linhaAtividade.appendChild(descricaoAtividade);

        const tempoAtividade = document.createElement('span');
        tempoAtividade.classList.add('tempo-atividade');
        const agora = new Date();
        const dataAtividade = new Date(atividade.data_movimentacao);
        const diferenca = agora - dataAtividade;
        const minutos = Math.floor(diferenca / 60000);
        const horas = Math.floor(minutos / 60);
        const dias = Math.floor(horas / 24);

        if(minutos < 1){
            tempoAtividade.textContent = 'Agora';
        }

        else if(minutos < 60){
            tempoAtividade.textContent = `há ${minutos} min`;
        }

        else if(horas < 24){
            tempoAtividade.textContent = `há ${horas} h`;
        }

        else{
            tempoAtividade.textContent = `há ${dias} dias`;
        }

        linhaAtividade.appendChild(tempoAtividade);
        listaAtividades.appendChild(linhaAtividade);
    });

    lucide.createIcons();

}

CarregarAtividadesRecentes();
CarregarSaudacao();
CarregarVendasMes();
CarregarTotalProdutos();