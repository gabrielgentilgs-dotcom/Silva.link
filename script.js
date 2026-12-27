
"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const foto = document.querySelector(".foto-imagem");
    const botoes = document.querySelectorAll(".blob-btn");
    const nome = document.querySelector(".perfil h1");

    // Confirma que os elementos principais foram encontrados.
    console.info("Página de links inicializada.");

    console.info("Botões encontrados:", botoes.length);

    if (nome) {
        console.info("Perfil:", nome.textContent.trim());
    }

    // Verifica se a foto foi carregada.
    if (foto) {
        foto.addEventListener("error", () => {
            console.error(
                "Não foi possível carregar a foto. " +
                "Confira o nome do arquivo e sua localização."
            );
        });

        foto.addEventListener("load", () => {
            console.info("Foto de perfil carregada.");
        });

        if (foto.complete && foto.naturalWidth === 0) {
            console.error(
                "A foto não foi encontrada. Verifique o caminho no HTML."
            );
        }
    }

    // Verifica se os links possuem endereços válidos.
    botoes.forEach((botao) => {
        const endereco = botao.getAttribute("href");

        if (!endereco || endereco === "#") {
            console.warn(
                "Botão sem endereço configurado:",
                botao.textContent.trim()
            );
        }
    });
});
