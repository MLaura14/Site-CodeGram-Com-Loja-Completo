import { buscarUsuarios } from './api.js';

import { criarPosts } from './posts.js';

import { criarStories } from './stories.js';

import { configurarPesquisa } from './pesquisa.js';

import { carregarPulse } from './pulse.js';


async function iniciarCodeGram() {

    const dados =
        await buscarUsuarios();


    if (!dados.length) {

        console.error(
            'Nenhum usuário encontrado.'
        );

        return;

    }


    criarPosts(dados);

    criarStories(dados);

    configurarPesquisa(dados);

    carregarPulse(dados);

}


iniciarCodeGram();