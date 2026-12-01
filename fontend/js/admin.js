const API_URL = "http://localhost:3000";

const btnCadastrar = document.getElementById("btnCadastrar");
const btnCancelar = document.getElementById("btnCancelar");
const modalCadastro = document.getElementById("modalCadastro");
const formProduto = document.getElementById("formProduto");
const tituloModal = document.getElementById("tituloModal");
const listarProdutos = document.getElementById("listarProdutos");
const pesquisa = document.getElementById("pesquisa");

const nome = document.getElementById("nome");
const categoria = document.getElementById("categoria");
const descricao = document.getElementById("descricao");
const marca = document.getElementById("marca");
const preco = document.getElementById("preco");
const quantidade = document.getElementById("quantidade");
const imagem = document.getElementById("imagem");
const dataLancamento = document.getElementById("dataLancamento");
const novo = document.getElementById("novo");
const usado = document.getElementById("usado");
const destaque = document.getElementById("destaque");

let idEditando = null;
let produtosCadastrados = [];

btnCadastrar.addEventListener("click", () => {
    tituloModal.textContent = "Novo Produto";
    formProduto.reset();
    idEditando = null;
    modalCadastro.showModal();
});

btnCancelar.addEventListener("click", () => {
    modalCadastro.close();
});

modalCadastro.addEventListener("close", () => {
    formProduto.reset();
    idEditando = null;
});

async function carregarProdutos() {
    try {
        const resposta = await fetch(`${API_URL}/listar`);

        if (!resposta.ok) {
            throw new Error("Erro ao carregar produtos.");
        }

        produtosCadastrados = await resposta.json();
        listarProdutos.innerHTML = "";

        if (produtosCadastrados.length === 0) {
            listarProdutos.innerHTML = `<tr><td colspan="9">Nenhum produto cadastrado</td></tr>`;
            return;
        }

        produtosCadastrados.forEach(produto => {
            criarLinha(produto);
        });
    } catch (erro) {
        console.error(erro);
        listarProdutos.innerHTML = `<tr><td colspan="9">Não foi possível carregar os produtos.</td></tr>`;
    }
}

function criarLinha(produto) {
    const linha = document.createElement("tr");
    const id = document.createElement("td");
    id.textContent = produto.id;
    const nomeProduto = document.createElement("td");
    nomeProduto.textContent = produto.nome;
    const categoriaProduto = document.createElement("td");
    categoriaProduto.textContent = produto.categoria;
    const marcaProduto = document.createElement("td");
    marcaProduto.textContent = produto.marca;
    const precoProduto = document.createElement("td");
    precoProduto.textContent = Number(produto.preco).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    const quantidadeProduto = document.createElement("td");
    quantidadeProduto.textContent = produto.quantidade;
    const condicaoProduto = document.createElement("td");
    condicaoProduto.textContent = produto.condicao;
    const destaqueProduto = document.createElement("td");
    destaqueProduto.textContent = produto.destaque ? "Sim" : "Não";
    const acoes = document.createElement("td");
    const btnEditar = document.createElement("button");
    btnEditar.textContent = "Editar";
    btnEditar.addEventListener("click", () => {
        editarProduto(produto);
    });
    const btnExcluir = document.createElement("button");
    btnExcluir.textContent = "Excluir";
    btnExcluir.addEventListener("click", () => {
        excluirProduto(produto.id);
    });

    acoes.appendChild(btnEditar);
    acoes.appendChild(btnExcluir);

    linha.appendChild(id);
    linha.appendChild(nomeProduto);
    linha.appendChild(categoriaProduto);
    linha.appendChild(marcaProduto);
    linha.appendChild(precoProduto);
    linha.appendChild(quantidadeProduto);
    linha.appendChild(condicaoProduto);
    linha.appendChild(destaqueProduto);
    linha.appendChild(acoes);

    listarProdutos.appendChild(linha);
}

formProduto.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const produto = {
        nome: nome.value,
        categoria: categoria.value,
        descricao: descricao.value,
        marca: marca.value,
        preco: Number(preco.value),
        quantidade: Number(quantidade.value),
        imagem_url: imagem.value,
        data_lancamento: dataLancamento.value || null,
        condicao: novo.checked ? "Novo" : "Usado",
        destaque: destaque.checked
    };
    if (produto.preco < 0 || produto.quantidade < 0 || !Number.isInteger(produto.quantidade)) {
        alert("Confira o preço e a quantidade informados.");
        return;
    }

    try {
        let resposta;
        if (idEditando === null) {
            resposta = await fetch(`${API_URL}/cadastrar`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(produto)
            });
        } else {
            resposta = await fetch(`${API_URL}/atualizar/${idEditando}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(produto)
            });
        }

        if (!resposta.ok) {
            throw new Error("Erro ao salvar produto.");
        }

        alert(idEditando === null ? "Produto cadastrado com sucesso!" : "Produto atualizado com sucesso!");
        modalCadastro.close();
        carregarProdutos();
    } catch (erro) {
        console.error(erro);
        alert("Não foi possível salvar o produto.");
    }
});

function editarProduto(produto) {
    idEditando = produto.id;
    tituloModal.textContent = "Editar Produto";

    nome.value = produto.nome;
    categoria.value = produto.categoria;
    descricao.value = produto.descricao;
    marca.value = produto.marca;
    preco.value = produto.preco;
    quantidade.value = produto.quantidade;
    imagem.value = produto.imagem_url;
    dataLancamento.value = produto.data_lancamento ? String(produto.data_lancamento).slice(0, 10) : "";

    novo.checked = produto.condicao === "Novo";
    usado.checked = produto.condicao === "Usado";
    destaque.checked = Boolean(produto.destaque);

    modalCadastro.showModal();
}

async function excluirProduto(id) {
    const confirmar = confirm("Deseja realmente excluir este produto?");

    if (!confirmar) {
        return;
    }
    try {
        const resposta = await fetch(`${API_URL}/deletar/${id}`, {
            method: "DELETE"
        });

        if (!resposta.ok) {
            throw new Error("Erro ao excluir produto.");
        }
        alert("Produto excluído com sucesso!");
        carregarProdutos();
    } catch (erro) {
        console.error(erro);
        alert("Não foi possível excluir o produto.");
    }
}

pesquisa.addEventListener("input", () => {
    const texto = pesquisa.value.toLowerCase();
    const produtosFiltrados = produtosCadastrados.filter(produto =>
        produto.nome.toLowerCase().includes(texto)
    );

    listarProdutos.innerHTML = "";
    if (produtosFiltrados.length === 0) {
        listarProdutos.innerHTML = `<tr><td colspan="9">Nenhum produto encontrado.</td></tr>`;
        return;
    }
    produtosFiltrados.forEach(produto => {
        criarLinha(produto);
    });
});

carregarProdutos();