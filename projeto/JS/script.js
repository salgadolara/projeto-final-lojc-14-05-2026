// =====================
// CONTADOR DE PEDIDOS
// =====================

let contador = 0;

function incrementarContador() {

    contador++;

    document.getElementById("contador").innerText = contador;
}

// =====================
// FORMULÁRIO
// =====================

function enviar(event) {

    event.preventDefault();

    let nome = document.getElementById("nome").value;

    let email = document.getElementById("email").value;

    let mensagem = document.getElementById("mensagem").value;

    let msg = document.getElementById("msg");

    if (
        !nome.trim() ||
        !email.includes("@") ||
        !mensagem.trim()
    ) {

        msg.innerText =
            "Preencha todos os campos corretamente!";

        msg.style.color = "red";

        return;
    }

    msg.innerText =
        "Mensagem enviada com sucesso!";

    msg.style.color = "green";

    document.getElementById("nome").value = "";

    document.getElementById("email").value = "";

    document.getElementById("mensagem").value = "";
}

// =====================
// SLIDESHOW
// =====================

let slideIndex = 0;

function showSlides() {

    let slides =
        document.getElementsByClassName("mySlides");

    let dots =
        document.getElementsByClassName("dot");

    if (slides.length === 0) return;

    for (let i = 0; i < slides.length; i++) {

        slides[i].style.display = "none";
    }

    slideIndex++;

    if (slideIndex > slides.length) {

        slideIndex = 1;
    }

    for (let i = 0; i < dots.length; i++) {

        dots[i].classList.remove("active");
    }

    slides[slideIndex - 1].style.display = "block";

    if (dots.length > 0) {

        dots[slideIndex - 1].classList.add("active");
    }

    setTimeout(showSlides, 3000);
}

// =====================
// CARRINHO FUNCIONAL
// =====================

let carrinho = [];

// cria carrinho automaticamente
const cartUI = document.createElement("div");

cartUI.id = "cart";

cartUI.style.position = "fixed";
cartUI.style.right = "20px";
cartUI.style.bottom = "20px";
cartUI.style.width = "320px";
cartUI.style.maxHeight = "400px";
cartUI.style.overflowY = "auto";
cartUI.style.background = "#111";
cartUI.style.color = "#fff";
cartUI.style.padding = "20px";
cartUI.style.borderRadius = "15px";
cartUI.style.boxShadow = "0 0 20px rgba(0,0,0,0.5)";
cartUI.style.zIndex = "999";

cartUI.innerHTML = `
    <h3 style="margin-bottom:15px;">
        🛒 Carrinho
    </h3>

    <div id="cart-items"></div>

    <p id="total"
    style="
    margin-top:15px;
    font-size:18px;
    font-weight:bold;
    ">
        Total: R$ 0
    </p>

    <button
    onclick="finalizarPedido()"
    style="
        width:100%;
        padding:12px;
        margin-top:15px;
        background:green;
        color:white;
        border:none;
        border-radius:8px;
        cursor:pointer;
        font-weight:bold;
    ">
        Finalizar Pedido
    </button>
`;

// adiciona carrinho após carregar página
document.addEventListener("DOMContentLoaded", () => {

    document.body.appendChild(cartUI);

    showSlides();
});

// =====================
// ADICIONAR AO CARRINHO
// =====================

function adicionar() {

    const el = window.event.target;

    // pega card correto
    const card = el.closest(".card-servico");

    if (!card) return;

    // nome
    const nome =
        card.querySelector("h3").innerText;

    // preço
    const precoTexto =
        card.querySelector("span").innerText;

    // converte preço
    const preco = parseFloat(
        precoTexto
        .replace("A partir de R$", "")
        .replace(",", ".")
        .trim()
    );

    // adiciona no array
    carrinho.push({
        nome,
        preco
    });

    atualizarCarrinho();
}

// =====================
// REMOVER ITEM
// =====================

function remover(index) {

    carrinho.splice(index, 1);

    atualizarCarrinho();
}

// =====================
// ATUALIZAR CARRINHO
// =====================

function atualizarCarrinho() {

    const container =
        document.getElementById("cart-items");

    const totalEl =
        document.getElementById("total");

    container.innerHTML = "";

    let total = 0;

    carrinho.forEach((item, index) => {

        total += item.preco;

        const div =
            document.createElement("div");

        div.style.display = "flex";

        div.style.justifyContent =
            "space-between";

        div.style.alignItems = "center";

        div.style.marginBottom = "10px";

        div.style.background = "#222";

        div.style.padding = "10px";

        div.style.borderRadius = "8px";

        div.innerHTML = `
            <span>
                ${item.nome}
                <br>
                R$ ${item.preco.toFixed(2)}
            </span>

            <button
            onclick="remover(${index})"
            style="
                background:red;
                color:white;
                border:none;
                padding:6px 10px;
                border-radius:5px;
                cursor:pointer;
                font-weight:bold;
            ">
                X
            </button>
        `;

        container.appendChild(div);
    });

    totalEl.innerText =
        "Total: R$ " + total.toFixed(2);
}

// =====================
// FINALIZAR PEDIDO
// =====================

function finalizarPedido() {

    if (carrinho.length === 0) {

        alert("Seu carrinho está vazio!");

        return;
    }

    let mensagem =
        "Olá! Gostaria de solicitar:%0A%0A";

    let total = 0;

    carrinho.forEach(item => {

        mensagem +=
            `- ${item.nome} (R$ ${item.preco.toFixed(2)})%0A`;

        total += item.preco;
    });

    mensagem +=
        `%0ATotal: R$ ${total.toFixed(2)}`;

    // TROQUE PELO SEU NÚMERO
    const numeroWhatsApp =
        "5511965079365";

    const url =
        `https://wa.me/${numeroWhatsApp}?text=${mensagem}`;

    window.open(url, "_blank");

    // limpa carrinho
    carrinho = [];

    atualizarCarrinho();
}