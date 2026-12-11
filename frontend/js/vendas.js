const carrinho = [];

async function BuscarProdutos(selecionarAutomaticamente = false) {

    try {
        
        const resposta = await fetch('http://localhost:3000/produtos');
        const produtos = await resposta.json();
        console.log(produtos);

        const pesquisa = document.getElementById('input-busca-produto').value.trim().toLowerCase()

        const resultados = document.getElementById('resultados-pesquisa');
        resultados.innerHTML = "";

        if(pesquisa === ""){
            MostrarToast('Digite o nome ou código do produto!');
            return;
        }

        const produtosFiltrados = produtos.filter((produto) =>{

            return produto.nome.toLowerCase().includes(pesquisa) || produto.codigo.toLowerCase().includes(pesquisa);

        });

        if(produtosFiltrados.length === 0){
            MostrarToast('Nenhum produto encontrado!');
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
                resultados.innerHTML = "";
                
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

function MostrarToast(mensagem) {

    const toast = document.getElementById('toast');
    toast.textContent = mensagem;
    toast.style.display = 'block';

    setTimeout(() => {

        toast.style.display = 'none'

    },3000);

}
