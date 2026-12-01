const API_URL = "http://localhost:3000";
const listarProdutos = document.getElementById("listarProdutos");

async function carregarProdutos() {
    try {
        const resposta = await fetch(`${API_URL}/listar`);
        if (!resposta.ok) {
            throw new Error("Erro ao carregar produtos.");
        }
        const produtos = await resposta.json();
        listarProdutos.innerHTML = "";
        if (produtos.length === 0) {
            listarProdutos.innerHTML = "<p>Nenhum produto cadastrado.</p>";
            return;
        }
        produtos.forEach(produto => {
            criarCard(produto);
        });
    } catch (erro) {
        console.error(erro);
        listarProdutos.innerHTML = "<p>Não foi possível carregar os produtos.</p>";
    }
}

function criarCard(produto) {
    const card = document.createElement("div");
    card.classList.add("card-produto");

    const imagem = document.createElement("img");
    imagem.src = produto.imagem_url;
    imagem.alt = produto.nome;

    const nome = document.createElement("h3");
    nome.textContent = produto.nome;

    const categoria = document.createElement("p");
    categoria.textContent = produto.categoria;

    const marca = document.createElement("p");
    marca.textContent = produto.marca;

    const preco = document.createElement("p");
    preco.textContent = Number(produto.preco).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    const condicao = document.createElement("p");
    condicao.textContent = produto.condicao;

    card.appendChild(imagem);
    card.appendChild(nome);
    card.appendChild(categoria);
    card.appendChild(marca);
    card.appendChild(preco);
    card.appendChild(condicao);

    if (produto.destaque) {
        const destaque = document.createElement("p");
        destaque.textContent = "Produto em destaque";
        card.appendChild(destaque);
    }

    listarProdutos.appendChild(card);
}

carregarProdutos();
    const condicao = document.createElement("p");
    condicao.textContent = produto.condicao;

    card.appendChild(imagem);
    card.appendChild(nome);
    card.appendChild(categoria);
    card.appendChild(marca);
    card.appendChild(preco);
    card.appendChild(condicao);

    if (produto.destaque) {
        const destaque = document.createElement("p");
        destaque.textContent = "Produto em destaque";
        card.appendChild(destaque);
    }

    listarProdutos.appendChild(card);

carregarProdutos();