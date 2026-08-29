const url = 'https://fakestoreapi.com/products';

const resposta = await fetch(url);
const produtos = await resposta.json();

const produtosContainer = document.getElementById('produtos');
const pesquisa = document.querySelector('.search input');

function mostrarProdutos(lista) {

    produtosContainer.innerHTML = '';

    if (lista.length === 0) {
        produtosContainer.innerHTML = `
            <div class="nenhum-produto">
                <h2>Nenhum produto encontrado </h2>
                <p>Tente pesquisar por outro nome ou categoria.</p>
            </div>
        `;
        return;
    }

    lista.forEach(produto => {

        produtosContainer.innerHTML += `
            <div class="produto-card">

                <div class="produto-imagem">
                    <img
                        src="${produto.image}"
                        alt="${produto.title}"
                    >
                </div>

                <div class="produto-info">

                    <span class="produto-categoria">
                        ${produto.category}
                    </span>

                    <h2>${produto.title}</h2>

                    <p class="produto-descricao">
                        ${produto.description}
                    </p>

                    <div class="produto-rodape">

                        <strong>
                            US$ ${produto.price.toFixed(2)}
                        </strong>

                        <button class="btn-comprar">
                            Comprar
                        </button>

                    </div>

                </div>

            </div>
        `;
    });
}


// Mostra todos os produtos quando a página abre
mostrarProdutos(produtos);


// Pesquisa
pesquisa.addEventListener('input', () => {

    const texto = pesquisa.value.toLowerCase().trim();

    const produtosFiltrados = produtos.filter(produto => {

        return (
            produto.title.toLowerCase().includes(texto) ||
            produto.category.toLowerCase().includes(texto) ||
            produto.description.toLowerCase().includes(texto)
        );

    });

    mostrarProdutos(produtosFiltrados);
});