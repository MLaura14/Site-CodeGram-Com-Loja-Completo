export function carregarPulse(dados) {

    const totalUsuarios =
        document.querySelector('#totalUsuarios');

    const totalCidades =
        document.querySelector('#totalCidades');

    const totalLocalizacoes =
        document.querySelector('#totalLocalizacoes');


    if (totalUsuarios) {

        totalUsuarios.textContent =
            dados.length;

    }


    const cidades =
        [
            ...new Set(
                dados.map(
                    usuario =>
                        usuario.address.city
                )
            )
        ];


    const localizacoes =
        [
            ...new Set(
                dados.map(
                    usuario =>
                        `${usuario.address.geolocation.lat},${usuario.address.geolocation.long}`
                )
            )
        ];


    if (totalCidades) {

        totalCidades.textContent =
            cidades.length;

    }


    if (totalLocalizacoes) {

        totalLocalizacoes.textContent =
            localizacoes.length;

    }


    const lista =
        document.querySelector('#listaCidades');

    if (!lista) return;

    lista.innerHTML = '';


    cidades.forEach(cidade => {

        const quantidade =
            dados.filter(
                usuario =>
                    usuario.address.city === cidade
            ).length;


        const item =
            document.createElement('div');

        item.classList.add('city-item');

        item.innerHTML = `

            <span>${cidade}</span>

            <strong>${quantidade}</strong>

        `;

        lista.appendChild(item);

    });

}