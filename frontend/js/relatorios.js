async function Relatorios() {
 
    const resposta = await fetch('/produtos');
    const produtos = await resposta.json();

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

    if(tipoSelecionado.value === 'estoque'){

        await RelatorioEstoque();
    }

    if(tipoSelecionado.value === 'vendas'){

        await RelatorioVendas();
    }

    if(tipoSelecionado.value === 'movimentacoes'){

        await RelatorioMovimentacoes();
    }
    
});

async function RelatorioEstoque() {

    const resposta = await fetch('/estoque');
    const estoque = await resposta.json();

    let linha = "";

    linha = `
    <h2>Resultado do relatório</h2>
    <table class="tabela-relatorio">
        <thead>
            <tr>
                <th>Produto</th>
                <th>Código</th>
                <th>Categoria</th>
                <th>Quantidade atual</th>
                <th>Estoque mínimo</th>
                <th>Situação</th>
            </tr>
        </thead>
        <tbody>
    `;

    estoque.forEach(item =>{

        let situacao = "";

        if(item.quantidade <= item.estoque_minimo){
            situacao = 'Estoque baixo';
        }
        else{
            situacao = 'Normal';
        }

        linha += `
        <tr>

            <td>${item.nome_produto}</td>
            <td>${item.codigo}</td>
            <td>${item.nome_categoria}</td>
            <td>${item.quantidade}</td>
            <td>${item.estoque_minimo}</td>
            <td>${situacao}</td>

        </tr>
        `
    });

        linha += `
            </tbody>
        </table>   
        `

        document.getElementById('area-resultados').innerHTML = linha;

}

async function RelatorioVendas() {

    const resposta = await fetch('/vendas');
    const vendas = await resposta.json();

    const dataInicial = document.getElementById('data-inicial').value;
    const dataFinal = document.getElementById('data-final').value;
    
    if(dataInicial && dataFinal && dataInicial > dataFinal){
        alert('A data inicial não pode ser maior que a data final!')
        return;
    }

    const vendasFiltradas = vendas.filter(venda => {
        const dataVenda = new Date(venda.data_venda).toLocaleDateString('sv-SE');

        return (!dataInicial || dataVenda >= dataInicial) && (!dataFinal || dataVenda <= dataFinal);
    });

    if(vendasFiltradas.length === 0){
        document.getElementById('area-resultados').innerHTML = 'Nenhum resultado encontrado';
        return;
    }

    let linha = "";

    linha = `
    <h2>Resultado do relatório</h2>
    <table class="tabela-relatorio">
        <thead>
            <tr>
                <th>Número da venda</th>
                <th>Data</th>
                <th>Cliente</th>
                <th>Funcionário</th>
                <th>Valor total</th>
            </tr>
        </thead>
        <tbody>
    `;
    
    vendasFiltradas.forEach(venda =>{
        const dataFormatada = new Date(venda.data_venda).toLocaleDateString('pt-BR');

        linha += `
        <tr>

            <td>${venda.id_venda}</td>
            <td>${dataFormatada}</td>
            <td>${venda.cliente ?? 'Não informado'}</td>
            <td>${venda.funcionario}</td>
            <td>R$ ${venda.valor_total}</td>

        </tr>
        `
    });

        linha += `
            </tbody>
        </table>   
        `

        document.getElementById('area-resultados').innerHTML = linha;

}

async function RelatorioMovimentacoes() {

    const resposta = await fetch('/movimentacoes');
    const movimentacoes = await resposta.json();

    const dataInicial = document.getElementById('data-inicial').value;
    const dataFinal = document.getElementById('data-final').value;

    if(dataInicial && dataFinal && dataInicial > dataFinal){
        alert('A data inicial não pode ser maior que a data final! ');
        return;
    }

    const movimentacoesFiltradas = movimentacoes.filter(movimentacao => {
        const dataMovimentacao = new Date(movimentacao.data_movimentacao).toLocaleDateString('sv-SE');

        return (!dataInicial || dataMovimentacao >= dataInicial) && (!dataFinal || dataMovimentacao <= dataFinal);
    });

    if(movimentacoesFiltradas.length === 0){
        document.getElementById('area-resultados').innerHTML = 'Nenhum resultado encontrado';
        return;
    }

    let linha = "";

    linha = `
    <h2>Resultado do relatório</h2>
    <table class="tabela-relatorio">
        <thead>
            <tr>
                <th>Produto</th>
                <th>Funcionário</th>
                <th>Tipo</th>
                <th>Quantidade</th>
                <th>Data</th>
            </tr>
        </thead>
        <tbody>
    `;
    
    movimentacoesFiltradas.forEach(movimentacao =>{
        const dataFormatada = new Date(movimentacao.data_movimentacao).toLocaleDateString('pt-BR');

        linha += `
        <tr>

            <td>${movimentacao.produto}</td>
            <td>${movimentacao.funcionario}</td>
            <td>${movimentacao.tipo}</td>
            <td>${movimentacao.quantidade}</td>
            <td>${dataFormatada}</td>

        </tr>
        `
    });

        linha += `
            </tbody>
        </table>   
        `

        document.getElementById('area-resultados').innerHTML = linha;
}

function CarregarRelatorioSemanal() {

    const parametro = new URLSearchParams(window.location.search);
    const periodo = parametro.get('periodo');

    if(periodo === 'semanal'){

        const hoje = new Date();
        const dataInicial = new Date();
        dataInicial.setDate(hoje.getDate() - 6);

        const inicioFormatado = dataInicial.toLocaleDateString('sv-SE'); 
        const fimFormatado = hoje.toLocaleDateString('sv-SE');

        const campoInicio = document.getElementById('data-inicial');
        const campoFim = document.getElementById('data-final');
        campoInicio.value = inicioFormatado;
        campoFim.value = fimFormatado;

        const opcaoVendas = document.querySelector('input[name="relatorio"][value="vendas"]');
        opcaoVendas.checked = true;

        document.getElementById('botao-gerar').click();

    }

}

CarregarRelatorioSemanal();