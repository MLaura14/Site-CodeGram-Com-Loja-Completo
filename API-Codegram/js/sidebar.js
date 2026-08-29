document.addEventListener("DOMContentLoaded", function () {

    const botao = document.getElementById("sidebarToggle");

    console.log("BOTÃO ENCONTRADO:", botao);

    if (!botao) {
        console.log("❌ O botão NÃO foi encontrado!");
        return;
    }

    botao.addEventListener("click", function () {

        document.body.classList.toggle("sidebar-fechada");

        console.log(
            "Sidebar fechada:",
            document.body.classList.contains("sidebar-fechada")
        );

    });

});