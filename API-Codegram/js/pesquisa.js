export function configurarPesquisa(dados) {

    const campo =
        document.querySelector('#campoPesquisa');

    if (!campo) return;


    campo.addEventListener(
        'input',
        () => {

            const pesquisa =
                campo.value
                    .trim()
                    .toLowerCase();


            const posts =
                document.querySelectorAll('.post');


            dados.forEach(
                (usuario, indice) => {

                    const nome =
                        `${usuario.name.firstname} ${usuario.name.lastname}`;

                    const username =
                        usuario.username;

                    const cidade =
                        usuario.address.city;


                    const encontrou =
                        nome.toLowerCase().includes(pesquisa) ||
                        username.toLowerCase().includes(pesquisa) ||
                        cidade.toLowerCase().includes(pesquisa);


                    if (posts[indice]) {

                        posts[indice].classList.toggle(
                            'post-escondido',
                            !encontrou
                        );

                    }

                }
            );

        }
    );

}