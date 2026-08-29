const abas = document.querySelectorAll('.aba');
const conteudos = document.querySelectorAll('.conteudo-aba');

abas.forEach(aba => {

    aba.addEventListener('click', () => {

        // Remove ativo de todas as abas
        abas.forEach(item => {
            item.classList.remove('ativo');
        });

        // Ativa a aba clicada
        aba.classList.add('ativo');

        // Esconde todos os conteúdos
        conteudos.forEach(conteudo => {
            conteudo.classList.remove('ativo');
        });

        // Descobre qual conteúdo mostrar
        const nomeAba = aba.dataset.aba;

        const conteudo = document.querySelector(
            `#aba-${nomeAba}`
        );

        // Mostra o conteúdo correspondente
        if (conteudo) {
            conteudo.classList.add('ativo');
        }
    });

});


// ===============================
// PEDIDOS DA API
// ===============================

const url = 'https://fakestoreapi.com/carts';

async function carregarPedidos() {

    try {

        const resposta = await fetch(url);
        const pedidos = await resposta.json();

        const container = document.getElementById('pedidos');

        if (!container) return;

        container.innerHTML = '';

        pedidos.forEach(pedido => {

            container.innerHTML += `
                <div class="pedido">

                    <h3>📦 Pedido #${pedido.id}</h3>

                    <p>
                        <strong>Usuário:</strong>
                        ${pedido.userId}
                    </p>

                    <p>
                        <strong>Data:</strong>
                        ${pedido.date}
                    </p>

                    <p>
                        <strong>Produtos:</strong>
                        ${pedido.products.length}
                    </p>

                </div>
            `;

        });

    } catch (erro) {

        console.error('Erro ao carregar pedidos:', erro);

    }

}

carregarPedidos();