
const API_URL = "http://127.0.0.1:8000";

const listaAnimais = document.getElementById("lista-animais");
const formulario = document.getElementById("form-animal");
const mensagem = document.getElementById("mensagem-formulario");
const filtroEspecie = document.getElementById("filtro-especie");
const botaoEnviar = formulario.querySelector('button[type="submit"]');
const botaoCancelar = document.getElementById("cancelar-edicao");

const campoEspecie = document.getElementById("especie");
const campoImagens = document.getElementById("campo-imagens");
const galeriaImagens = document.getElementById("galeria-imagens");
const campoTelefone = document.getElementById("telefone");

// Elementos do modal
const modalDetalhes = document.getElementById("modal-detalhes");
const botaoFecharModal = document.getElementById("fechar-modal");

let todosAnimais = [];
let animalEmEdicao = null;
let imagemSelecionada = "";

const imagens = {
    Gato: [
        "img/gato.webp",
        "img/gato-2.webp",
        "img/gato-3.webp",
        "img/gato-4.webp"
    ],

    Cachorro: [
        "img/cachorro.webp",
        "img/cachorro-2.webp",
        "img/cachorro-3.webp",
        "img/cachorro-5.webp"
    ]
};

const imagemPadrao = "img/cachorro.webp";


// GALERIA DE FOTOS
function atualizarGaleria(imagemAtual = "") {
    const especie = campoEspecie.value;

    galeriaImagens.innerHTML = "";
    imagemSelecionada = "";

    if (especie === "Outro") {
        campoImagens.hidden = true;
        imagemSelecionada = imagemPadrao;
        return;
    }

    if (!imagens[especie]) {
        campoImagens.hidden = true;
        return;
    }

    campoImagens.hidden = false;

    imagens[especie].forEach((caminho, indice) => {
        const etiqueta = document.createElement("label");
        etiqueta.className = "opcao-imagem";

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "imagem-animal";
        radio.value = caminho;

        const foto = document.createElement("img");
        foto.src = caminho;
        foto.alt = `Foto ${indice + 1} de ${especie}`;

        radio.addEventListener("change", () => {
            imagemSelecionada = caminho;

            document.querySelectorAll(".opcao-imagem").forEach(opcao => {
                opcao.classList.remove("selecionada");
            });

            etiqueta.classList.add("selecionada");
        });

        etiqueta.append(radio, foto);
        galeriaImagens.appendChild(etiqueta);

        // Ao editar, marcar a foto que já estava salva.
        if (caminho === imagemAtual) {
            radio.checked = true;
            etiqueta.classList.add("selecionada");
            imagemSelecionada = caminho;
        }
    });
}


// IMAGEM DOS CARDS
function obterImagem(animal) {
    return animal.imagem || imagemPadrao;
}


// ABRIR DETALHES DO ANIMAL
function abrirDetalhes(animal) {
    document.getElementById("detalhe-imagem").src =
        obterImagem(animal);

    document.getElementById("detalhe-imagem").alt =
        `Foto de ${animal.nome}`;

    document.getElementById("detalhe-nome").textContent =
        animal.nome;

    document.getElementById("detalhe-id").textContent =
        animal.id;

    document.getElementById("detalhe-especie").textContent =
        animal.especie;

    document.getElementById("detalhe-raca").textContent =
        animal.raca;

    document.getElementById("detalhe-idade").textContent =
        `${animal.idade} ${animal.idade === 1 ? "ano" : "anos"}`;

    document.getElementById("detalhe-porte").textContent =
        animal.porte;

    document.getElementById("detalhe-telefone").textContent =
        animal.telefone || "Não informado";

    const status = document.getElementById("detalhe-status");

    status.textContent = animal.status || "Disponível";

    modalDetalhes.hidden = false;
    document.body.style.overflow = "hidden";

    botaoFecharModal.focus();
}


// FECHAR DETALHES
function fecharDetalhes() {
    modalDetalhes.hidden = true;
    document.body.style.overflow = "";
}


// EVENTOS DO MODAL
botaoFecharModal.addEventListener("click", fecharDetalhes);

modalDetalhes.addEventListener("click", evento => {
    if (evento.target === modalDetalhes) {
        fecharDetalhes();
    }
});

document.addEventListener("keydown", evento => {
    if (evento.key === "Escape" && !modalDetalhes.hidden) {
        fecharDetalhes();
    }
});


// EXIBIR ANIMAIS
function exibirAnimais(animais) {
    listaAnimais.innerHTML = "";

    if (animais.length === 0) {
        listaAnimais.innerHTML =
            "<p>Nenhum animal encontrado. 🐾</p>";
        return;
    }

    animais.forEach(animal => {
        const card = document.createElement("article");
        card.className = "card-animal";

        const imagem = document.createElement("img");
        imagem.src = obterImagem(animal);
        imagem.alt = `Foto de ${animal.nome}`;

        const info = document.createElement("div");
        info.className = "card-info";

        const titulo = document.createElement("h3");
        titulo.textContent = `🐾 ${animal.nome}`;

        const detalhes = document.createElement("p");
        detalhes.textContent = `${animal.especie} • ${animal.raca}`;

        const idade = document.createElement("p");
        idade.textContent =
            `Idade: ${animal.idade} ${animal.idade === 1 ? "ano" : "anos"}`;

        const porte = document.createElement("p");
        porte.textContent = `Porte: ${animal.porte}`;

        const status = document.createElement("span");
        status.className = "status";
        status.textContent = animal.status || "Disponível";

        const acoesCard = document.createElement("div");
        acoesCard.className = "acoes-card";

        // BOTÃO VER DETALHES
        const botaoDetalhes = document.createElement("button");
        botaoDetalhes.type = "button";
        botaoDetalhes.textContent = "Ver detalhes";
        botaoDetalhes.className = "botao-detalhes";

        botaoDetalhes.addEventListener("click", () => {
            abrirDetalhes(animal);
        });

        // BOTÃO EDITAR
        const botaoEditar = document.createElement("button");
        botaoEditar.type = "button";
        botaoEditar.textContent = "Editar";
        botaoEditar.className = "botao-editar";

        botaoEditar.addEventListener("click", () => {
            editarAnimal(animal);
        });

        // BOTÃO EXCLUIR
        const botaoExcluir = document.createElement("button");
        botaoExcluir.type = "button";
        botaoExcluir.textContent = "Excluir";
        botaoExcluir.className = "botao-excluir";

        botaoExcluir.addEventListener("click", () => {
            excluirAnimal(animal);
        });

        acoesCard.append(
            botaoDetalhes,
            botaoEditar,
            botaoExcluir
        );

        info.append(
            titulo,
            detalhes,
            idade,
            porte,
            status,
            acoesCard
        );

        card.append(imagem, info);

        listaAnimais.appendChild(card);
    });
}


// EDITAR ANIMAL
function editarAnimal(animal) {
    animalEmEdicao = animal.id;

    document.getElementById("nome").value = animal.nome;
    campoEspecie.value = animal.especie;

    atualizarGaleria(animal.imagem);

    document.getElementById("raca").value = animal.raca;
    document.getElementById("idade").value = animal.idade;
    document.getElementById("porte").value = animal.porte;

    // Preencher o telefone salvo
    campoTelefone.value = animal.telefone || "";

    botaoEnviar.textContent = "Salvar alterações";
    botaoCancelar.hidden = false;

    mensagem.textContent = `Editando os dados de ${animal.nome}.`;
    mensagem.style.color = "#9b687b";

    formulario.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


// CANCELAR EDIÇÃO
function cancelarEdicao() {
    animalEmEdicao = null;
    formulario.reset();

    imagemSelecionada = "";
    galeriaImagens.innerHTML = "";
    campoImagens.hidden = true;

    botaoEnviar.textContent = "Cadastrar animal";
    botaoCancelar.hidden = true;
    mensagem.textContent = "";
}


// EXCLUIR ANIMAL
async function excluirAnimal(animal) {
    const confirmar = confirm(
        `Tem certeza que deseja excluir ${animal.nome}?`
    );

    if (!confirmar) return;

    try {
        const resposta = await fetch(
            `${API_URL}/animais/${animal.id}`,
            { method: "DELETE" }
        );

        if (!resposta.ok) {
            throw new Error("Erro ao excluir animal.");
        }

        if (animalEmEdicao === animal.id) {
            cancelarEdicao();
        }

        mensagem.textContent =
            `${animal.nome} foi excluído com sucesso! 🐾`;

        mensagem.style.color = "green";

        await carregarAnimais();

    } catch (erro) {
        mensagem.textContent = "Erro ao excluir animal.";
        mensagem.style.color = "red";
        console.error(erro);
    }
}


// FILTRAR ANIMAIS
function filtrarAnimais() {
    const especieSelecionada = filtroEspecie.value;

    const resultado = todosAnimais.filter(animal => {
        return especieSelecionada === "Todos" ||
            animal.especie.toLowerCase() === especieSelecionada.toLowerCase();
    });

    exibirAnimais(resultado);
}


// CARREGAR ANIMAIS
async function carregarAnimais() {
    try {
        const resposta = await fetch(`${API_URL}/animais`);

        if (!resposta.ok) {
            throw new Error("Erro ao carregar animais.");
        }

        todosAnimais = await resposta.json();

        filtrarAnimais();

    } catch (erro) {
        listaAnimais.textContent =
            "Não foi possível conectar à API.";

        console.error(erro);
    }
}


// MUDAR ESPÉCIE E MOSTRAR FOTOS
campoEspecie.addEventListener("change", () => {
    atualizarGaleria();
});

filtroEspecie.addEventListener("change", filtrarAnimais);


// CADASTRAR OU SALVAR ALTERAÇÕES
formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const imagemEscolhida = campoEspecie.value === "Outro"
        ? imagemPadrao
        : imagemSelecionada;

    const idadeDigitada =
        document.getElementById("idade").value;

    const animal = {
        nome: document.getElementById("nome").value.trim(),
        especie: campoEspecie.value,
        raca: document.getElementById("raca").value.trim(),
        idade: Number(idadeDigitada),
        porte: document.getElementById("porte").value,
        telefone: campoTelefone.value.trim(),
        imagem: imagemEscolhida
    };

    // VALIDAR CAMPOS OBRIGATÓRIOS
    if (
        !animal.nome ||
        !animal.especie ||
        !animal.raca ||
        !animal.porte ||
        !animal.telefone ||
        idadeDigitada === "" ||
        !Number.isInteger(animal.idade) ||
        animal.idade < 0 ||
        !animal.imagem
    ) {
        mensagem.textContent =
            "Preencha todos os campos e escolha uma foto.";

        mensagem.style.color = "red";
        return;
    }

    const estaEditando = animalEmEdicao !== null;

    const url = estaEditando
        ? `${API_URL}/animais/${animalEmEdicao}`
        : `${API_URL}/animais`;

    const metodo = estaEditando ? "PUT" : "POST";

    mensagem.textContent = estaEditando
        ? "Salvando alterações..."
        : "Cadastrando...";

    mensagem.style.color = "#9b687b";

    try {
        const resposta = await fetch(url, {
            method: metodo,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(animal)
        });

        if (!resposta.ok) {
            const erro = await resposta.json();

            console.error("Detalhes do erro:", erro);

            throw new Error(
                "A API não aceitou os dados enviados."
            );
        }

        cancelarEdicao();

        await carregarAnimais();

        mensagem.textContent = estaEditando
            ? "Animal atualizado com sucesso! 🐾"
            : "Animal cadastrado com sucesso! 🐾";

        mensagem.style.color = "green";

    } catch (erro) {
        mensagem.textContent = erro.message;
        mensagem.style.color = "red";

        console.error(erro);
    }
});


// BOTÃO CANCELAR
botaoCancelar.addEventListener("click", cancelarEdicao);


// CONSULTAR ANIMAL PELO ID
async function consultarAnimalPorId() {
    const campoId = document.getElementById("consulta-id");
    const id = campoId.value.trim();

    if (!id || !Number.isInteger(Number(id)) || Number(id) <= 0) {
        mensagem.textContent = "Digite um ID válido.";
        mensagem.style.color = "red";
        return;
    }

    try {
        const resposta = await fetch(`${API_URL}/animais/${id}`);

        if (resposta.status === 404) {
            listaAnimais.innerHTML =
                "<p>Nenhum animal encontrado com esse ID. 🐾</p>";

            mensagem.textContent = "Animal não encontrado.";
            mensagem.style.color = "red";

            return;
        }

        if (!resposta.ok) {
            throw new Error("Erro ao consultar animal.");
        }

        const animal = await resposta.json();

        // Volta o filtro para todos os animais
        filtroEspecie.value = "Todos";

        exibirAnimais([animal]);

        mensagem.textContent =
            `Animal ${animal.nome} encontrado com sucesso!`;

        mensagem.style.color = "green";

    } catch (erro) {
        mensagem.textContent =
            "Não foi possível consultar o animal.";

        mensagem.style.color = "red";

        console.error(erro);
    }
}


// BOTÃO DE CONSULTA POR ID
document.getElementById("buscar-id").addEventListener(
    "click",
    consultarAnimalPorId
);


// PERMITIR CONSULTAR PRESSIONANDO ENTER
document.getElementById("consulta-id").addEventListener(
    "keydown",
    evento => {
        if (evento.key === "Enter") {
            consultarAnimalPorId();
        }
    }
);


// CARREGAR ANIMAIS AO ABRIR A PÁGINA
carregarAnimais();
