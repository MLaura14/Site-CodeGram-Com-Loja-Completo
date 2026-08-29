import { imagensPerfis, imagensPosts } from './dados.js';

function escaparHTML(texto) {

    return String(texto)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#039;');

}


export function criarPosts(dados) {

    const containerPosts =
        document.querySelector('#posts');

    if (!containerPosts) return;

    containerPosts.innerHTML = '';

    dados.forEach((usuario, indice) => {

        const nome =
            `${usuario.name.firstname} ${usuario.name.lastname}`;

        const username =
            usuario.username;

        const cidade =
            usuario.address.city;

        const imagemPerfil =
            imagensPerfis[indice % imagensPerfis.length];

        const imagemPost =
            imagensPosts[indice % imagensPosts.length];

        const post =
            document.createElement('article');

        post.classList.add('post');

        post.innerHTML = `

            <div class="post-header">

                <div class="post-user">

                    <div class="avatar post-avatar">

                        <img
                            src="${imagemPerfil}"
                            alt="Foto de ${escaparHTML(nome)}"
                        >

                    </div>

                    <div>

                        <strong>
                            ${escaparHTML(nome)}
                        </strong>

                        <span>
                            @${escaparHTML(username)}
                        </span>

                    </div>

                </div>

                <button
                    class="post-more"
                    type="button"
                    aria-label="Mais opções"
                >
                    •••
                </button>

            </div>


            <div class="post-banner">

                <img
                    class="post-image"
                    src="${imagemPost}"
                    alt="Publicação de ${escaparHTML(nome)}"
                >

                <div class="post-overlay"></div>

                <span class="post-id">
                    #${usuario.id}
                </span>

            </div>


            <div class="post-info">

                <div class="post-actions">

                    <div>

                        <button
                            class="action-button like-button"
                            type="button"
                            aria-label="Curtir"
                        >
                            ♡
                        </button>

                        <button
                            class="action-button"
                            type="button"
                            aria-label="Comentar"
                        >
                            ♧
                        </button>

                        <button
                            class="action-button"
                            type="button"
                            aria-label="Compartilhar"
                        >
                            ↗
                        </button>

                    </div>

                    <button
                        class="action-button"
                        type="button"
                        aria-label="Salvar"
                    >
                        ♧
                    </button>

                </div>


                <div class="post-description">

                    <strong>
                        ${escaparHTML(nome)}
                    </strong>

                    <p>
                        conectado ao CodeGram através de
                        <b>${escaparHTML(cidade)}</b>.
                    </p>

                </div>


                <div class="post-location">

                    <span>◎</span>

                    <span>
                        ${escaparHTML(cidade)}
                    </span>

                </div>

                <div class="post-expanded">

    <div class="expanded-title">

        <span>CODEGRAM INFO</span>

        <small>Dados do JSON</small>

    </div>


    <div class="expanded-grid">

        <div class="expanded-item">

            <span>ID</span>

            <strong>
                #${usuario.id}
            </strong>

        </div>


        <div class="expanded-item">

            <span>Username</span>

            <strong>
                @${usuario.username}
            </strong>

        </div>


        <div class="expanded-item expanded-full">

            <span>E-mail</span>

            <strong>
                ${usuario.email}
            </strong>

        </div>


        <div class="expanded-item">

            <span>Telefone</span>

            <strong>
                ${usuario.phone}
            </strong>

        </div>


        <div class="expanded-item">

            <span>CEP</span>

            <strong>
                ${usuario.address.zipcode}
            </strong>

        </div>


        <div class="expanded-item">

            <span>Cidade</span>

            <strong>
                ${usuario.address.city}
            </strong>

        </div>


        <div class="expanded-item">

            <span>Rua</span>

            <strong>
                ${usuario.address.street}
            </strong>

        </div>


        <div class="expanded-item">

            <span>Número</span>

            <strong>
                ${usuario.address.number}
            </strong>

        </div>


        <div class="expanded-item">

            <span>Latitude</span>

            <strong>
                ${usuario.address.geolocation.lat}
            </strong>

        </div>


        <div class="expanded-item">

            <span>Longitude</span>

            <strong>
                ${usuario.address.geolocation.long}
            </strong>

        </div>


        <div class="expanded-item expanded-full">

            <span>Senha</span>

            <div class="password-area">

                <input
                    class="password-field"
                    type="password"
                    value="${usuario.password}"
                    readonly
                >

                <button
                    type="button"
                    class="password-toggle"
                >
                    👁
                </button>

            </div>

        </div>

    </div>

</div>


                <button
    class="view-profile"
    type="button"
>
    Ver mais →
</button>
            </div>

        `;

        containerPosts.appendChild(post);

    });

    ativarCurtidas();
    ativarExpansao()
    ativarSenhas()
}


function ativarCurtidas() {

    const botoes =
        document.querySelectorAll('.like-button');

    botoes.forEach(botao => {

        botao.addEventListener('click', () => {

            botao.classList.toggle('curtido');

            botao.textContent =
                botao.classList.contains('curtido')
                    ? '♥'
                    : '♡';

        });

    });

}

function ativarExpansao() {

    const botoes =
        document.querySelectorAll('.view-profile')

    botoes.forEach(botao => {

        botao.addEventListener('click', function () {

            const post =
                this.closest('.post')

            const expandido =
                post.classList.toggle('post-expandido')

            this.textContent =
                expandido
                    ? 'Ver menos ↑'
                    : 'Ver mais →'

        })

    })

}

function ativarSenhas() {

    const botoes =
        document.querySelectorAll('.password-toggle')

    botoes.forEach(botao => {

        botao.addEventListener('click', function () {

            const campo =
                this.parentElement.querySelector(
                    '.password-field'
                )

            if (campo.type === 'password') {

                campo.type = 'text'
                this.textContent = '🙈'

            } else {

                campo.type = 'password'
                this.textContent = '👁'

            }

        })

    })

}