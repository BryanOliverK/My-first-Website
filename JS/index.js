const botoes = document.querySelectorAll(".botao");
const biografias = document.querySelectorAll(".biografia");
const luz = document.querySelector(".luz");

let indexAtual = 0;
let travado = false;

/* --- BOTÕES --- */
function removerSelecaoBotao(){
    const botaoSelecionado = document.querySelector(".botao.selecionado");
    if (botaoSelecionado){
        botaoSelecionado.classList.remove("selecionado");
    }
}

function selecionarBotao(indice) {
    if (botoes[indice]) {
        botoes[indice].classList.add("selecionado");
    }
}

/* --- BIOGRAFIAS --- */
function removerSelecaoBiografia(){
    const biografiaSelecionada = document.querySelector(".biografia.selecionada");
    if (biografiaSelecionada){
        biografiaSelecionada.classList.remove("selecionada");
    }
}

function selecionarBiografia(indice) {
    if (biografias[indice]) {
        biografias[indice].classList.add("selecionada");
        indexAtual = indice;
    }
}

/* --- CLIQUE NOS BOTÕES --- */
function initSelecaoBiografia() {
    botoes.forEach((botao, indice)=> {
        botao.addEventListener("click", () => {
            removerSelecaoBotao();
            selecionarBotao(indice);

            removerSelecaoBiografia();
            selecionarBiografia(indice);
        });
    });
}

/* --- SCROLL --- */
window.addEventListener("wheel", (e) => {
    if (travado) return;

    travado = true;

    if (e.deltaY > 0) {
        indexAtual = (indexAtual + 1) % biografias.length;
    } else {
        indexAtual = (indexAtual - 1 + biografias.length) % biografias.length;
    }

    removerSelecaoBotao();
    selecionarBotao(indexAtual);

    removerSelecaoBiografia();
    selecionarBiografia(indexAtual);

    setTimeout(() => {
        travado = false;
    }, 800);
});

/* --- LUZ SEGUINDO O MOUSE --- */
window.addEventListener("mousemove", (e) => {
    if (!luz) return;

    luz.style.left = e.clientX + "px";
    luz.style.top = e.clientY + "px";
});

/* --- INIT --- */
initSelecaoBiografia();