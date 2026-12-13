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

CarregarVendasMes();
CarregarTotalProdutos();