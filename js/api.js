const url = 'https://fakestoreapi.com/users';

export async function buscarUsuarios() {

    try {

        const resposta = await fetch(url);

        if (!resposta.ok) {
            throw new Error(
                `Erro HTTP: ${resposta.status}`
            );
        }

        const dados = await resposta.json();

        console.log('Dados recebidos:', dados);

        return dados;

    } catch (erro) {

        console.error(
            'Erro ao buscar usuários:',
            erro
        );

        return [];

    }

}