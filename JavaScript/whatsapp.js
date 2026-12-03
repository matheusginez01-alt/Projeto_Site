
// =========================================
// NÚMEROS DE WHATSAPP
// =========================================

// FALE CONOSCO - ANA / PCM
const numeroPCM = "5515996100635";

// TRABALHE CONOSCO - RICARDO / RH
const numeroRH = "5515998203752";

// FORNECEDORES - MARCIA
const numeroFornecedores = "5515998211545";

// PROJETOS - KLEBER
const numeroProjetos = "5515997399357";


// =========================================
// ÍCONES DAS REDES SOCIAIS
// =========================================

document.querySelectorAll(".rede-link").forEach(function(link) {

    link.addEventListener("click", function() {

        const icone = link.querySelector(".icone-rede");

        icone.innerHTML = `
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12l4 4L19 6"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="3"
                    stroke-linecap="round"
                    stroke-linejoin="round"/>
            </svg>
        `;

        link.classList.add("selecionado");

    });

});


// =========================================
// FUNÇÃO PARA ABRIR WHATSAPP
// =========================================

function enviarWhatsApp(numero, texto) {

    const link = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

    window.open(link, "_blank");

}


// =========================================
// 1 - FALE CONOSCO
// =========================================

document.getElementById("form-contato")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome-cliente").value.trim();
    const email = document.getElementById("email-cliente").value.trim();
    const empresa = document.getElementById("empresa-cliente").value.trim();
    const celular = document.getElementById("celular-cliente").value.trim();
    const mensagem = document.getElementById("mensagem-cliente").value.trim();

    const texto = `
NOVO CONTATO - MC MANUTENÇÃO INDUSTRIAL

Nome: ${nome}
E-mail: ${email}
Empresa: ${empresa || "Não informada"}
Celular: ${celular}

Solicitação:
${mensagem}

Enviado pelo site da MC Manutenção Industrial.
    `;

    enviarWhatsApp(numeroPCM, texto);

});


// =========================================
// 2 - TRABALHE CONOSCO
// =========================================

document.getElementById("form-curriculo")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome-candidato").value.trim();
    const vaga = document.getElementById("vaga").value.trim();
    const email = document.getElementById("email-candidato").value.trim();
    const celular = document.getElementById("celular-candidato").value.trim();

    const arquivo = document.getElementById("curriculo").files[0];

    const status = document.getElementById("status-curriculo");

    if (!arquivo) {
        status.textContent = "Selecione seu currículo em PDF.";
        return;
    }

    if (
        arquivo.type !== "application/pdf" ||
        !arquivo.name.toLowerCase().endsWith(".pdf")
    ) {
        status.textContent = "O arquivo precisa estar em formato PDF.";
        return;
    }

    const texto = `
NOVA CANDIDATURA - MC MANUTENÇÃO INDUSTRIAL

Nome: ${nome}
Vaga de interesse: ${vaga}
E-mail: ${email}
Celular: ${celular}

Nome do arquivo: ${arquivo.name}

Olá! Estou enviando meus dados para uma oportunidade na MC Manutenção Industrial.

Vou anexar meu currículo em PDF nesta conversa.
    `;

    status.textContent =
        "O WhatsApp será aberto. Anexe seu currículo em PDF antes de enviar.";

    enviarWhatsApp(numeroRH, texto);

});


// =========================================
// 3 - FORNECEDORES
// =========================================

document.getElementById("form-fornecedores")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome-fornecedor").value.trim();
    const empresa = document.getElementById("empresa-fornecedor").value.trim();
    const email = document.getElementById("email-fornecedor").value.trim();
    const celular = document.getElementById("celular-fornecedor").value.trim();
    const tipo = document.getElementById("tipo-fornecedor").value.trim();
    const mensagem = document.getElementById("mensagem-fornecedor").value.trim();

    const texto = `
NOVO CADASTRO DE FORNECEDOR
MC MANUTENÇÃO INDUSTRIAL

Nome: ${nome}
Empresa: ${empresa}
E-mail: ${email}
Celular: ${celular}

Produto ou serviço oferecido:
${tipo}

Apresentação da empresa:
${mensagem}

Enviado pelo site da MC Manutenção Industrial.
    `;

    enviarWhatsApp(numeroFornecedores, texto);

});


// =========================================
// 4 - PROJETOS
// =========================================

document.getElementById("form-projetos")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome-projeto").value.trim();
    const empresa = document.getElementById("empresa-projeto").value.trim();
    const email = document.getElementById("email-projeto").value.trim();
    const celular = document.getElementById("celular-projeto").value.trim();
    const servico = document.getElementById("servico-projeto").value;
    const mensagem = document.getElementById("mensagem-projeto").value.trim();

    const texto = `
NOVA SOLICITAÇÃO DE PROJETO
MC MANUTENÇÃO INDUSTRIAL

Nome: ${nome}
Empresa: ${empresa}
E-mail: ${email}
Celular: ${celular}

Serviço desejado:
${servico}

Descrição do projeto:
${mensagem}

Enviado pelo site da MC Manutenção Industrial.
    `;

    enviarWhatsApp(numeroProjetos, texto);

});
