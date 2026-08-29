import { imagensPerfis } from './dados.js';

export function criarStories(dados) {

    const container =
        document.querySelector('#stories');

    if (!container) return;

    container.innerHTML = '';

    dados.forEach((usuario, indice) => {

        const nome =
            usuario.name.firstname;

        const imagem =
            imagensPerfis[indice % imagensPerfis.length];

        const story =
            document.createElement('div');

        story.classList.add('story');

        story.innerHTML = `

            <div class="story-avatar">

                <img
                    src="${imagem}"
                    alt="Perfil de ${nome}"
                >

            </div>

            <span>
                ${nome}
            </span>

            <small>
                @${usuario.username}
            </small>

        `;

        story.addEventListener(
            'click',
            () => {

                story.classList.toggle(
                    'story-visto'
                );

            }
        );

        container.appendChild(story);

    });

}