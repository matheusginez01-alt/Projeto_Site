
// =========================================
// NÚMEROS DE WHATSAPP
// =========================================

const numeroPCM = "5515996100635";
const numeroRH = "5515998203752";
const numeroFornecedores = "5515998211545";
const numeroProjetos = "5515997399357";


// =========================================
// FUNÇÃO PARA ABRIR WHATSAPP
// =========================================

function enviarWhatsApp(numero, texto) {

    const mensagem = encodeURIComponent(texto);

    const link = `https://wa.me/${numero}?text=${mensagem}`;

    window.location.href = link;

}


// =========================================
// CONFIGURAÇÃO DOS FORMULÁRIOS
// =========================================

document.addEventListener("DOMContentLoaded", function() {


    // FALE CONOSCO

    const formContato = document.getElementById("form-contato");

    if (formContato) {

        formContato.addEventListener("submit", function(event) {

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
`;

            enviarWhatsApp(numeroPCM, texto);

        });

    }


    // TRABALHE CONOSCO

    const formCurriculo = document.getElementById("form-curriculo");

    if (formCurriculo) {

        formCurriculo.addEventListener("submit", function(event) {

            event.preventDefault();

            const nome = document.getElementById("nome-candidato").value.trim();
            const vaga = document.getElementById("vaga").value.trim();
            const email = document.getElementById("email-candidato").value.trim();
            const celular = document.getElementById("celular-candidato").value.trim();

            const arquivo = document.getElementById("curriculo").files[0];

            if (!arquivo || arquivo.type !== "application/pdf" ||
                !arquivo.name.toLowerCase().endsWith(".pdf")) {

                alert("Selecione um currículo válido em PDF.");
                return;

            }

            const texto = `
NOVA CANDIDATURA - MC MANUTENÇÃO INDUSTRIAL

Nome: ${nome}
Vaga: ${vaga}
E-mail: ${email}
Celular: ${celular}

Estou enviando meus dados para uma oportunidade na MC.
O currículo será anexado nesta conversa.
`;

            enviarWhatsApp(numeroRH, texto);

        });

    }


    // FORNECEDORES

    const formFornecedores = document.getElementById("form-fornecedores");

    if (formFornecedores) {

        formFornecedores.addEventListener("submit", function(event) {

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

Produto ou serviço:
${tipo}

Apresentação:
${mensagem}
`;

            enviarWhatsApp(numeroFornecedores, texto);

        });

    }


    // PROJETOS

    const formProjetos = document.getElementById("form-projetos");

    if (formProjetos) {

        formProjetos.addEventListener("submit", function(event) {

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

Serviço:
${servico}

Descrição:
${mensagem}
`;

            enviarWhatsApp(numeroProjetos, texto);

        });

    }


    // ÍCONES DAS REDES SOCIAIS

    document.querySelectorAll(".rede-link").forEach(function(link) {

        link.addEventListener("click", function() {

            const icone = link.querySelector(".icone-rede");

            if (icone) {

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

            }

        });

    });

});
