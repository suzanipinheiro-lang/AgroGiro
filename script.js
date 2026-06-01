// Estado do Jogo
let productivity = 50;
let environment = 20;
let currentRound = 1;

// Banco de dados dos desafios/cenários do agro
const gameEvents = [
    {
        title: "Ataque de Pragas na Lavoura!",
        desc: "Uma nuvem de insetos ameaça destruir sua plantação de soja. O que você vai fazer?",
        choices: [
            {
                text: "Aplicar defensivos químicos pesados (Rápido e agressivo)",
                prodEffect: 30,
                envEffect: 25
            },
            {
                text: "Utilizar manejo biológico e vespas predadoras (Mais lento)",
                prodEffect: 15,
                envEffect: -5
            }
        ]
    },
    {
        title: "Período de Seca Extrema",
        desc: "O nível dos reservatórios caiu drasticamente. Como gerenciar a água?",
        choices: [
            {
                text: "Bombear água do lençol freático sem restrições",
                prodEffect: 20,
                envEffect: 30
            },
            {
                text: "Instalar sistema de irrigação por gotejamento inteligente",
                prodEffect: 10,
                envEffect: 5
            }
        ]
    },
    {
        title: "Nutrição do Solo",
        desc: "O solo está perdendo nutrientes vitais para a próxima safra.",
        choices: [
            {
                text: "Usar fertilizantes sintéticos de alta concentração NPK",
                prodEffect: 25,
                envEffect: 20
            },
            {
                text: "Fazer rotação de culturas com leguminosas (Fixação natural)",
                prodEffect: 15,
                envEffect: -10
            }
        ]
    },
    {
        title: "Expansão da Produção",
        desc: "Sua fazenda precisa aumentar o faturamento este ano.",
        choices: [
            {
                text: "Desmatar uma pequena área de mata nativa para plantar mais",
                prodEffect: 30,
                envEffect: 35
            },
            {
                text: "Adotar a Integração Lavoura-Pecuária-Floresta (ILPF) na área atual",
                prodEffect: 20,
                envEffect: -15
            }
        ]
    }
];

// Elementos do DOM
const prodBar = document.getElementById('prod-bar');
const prodVal = document.getElementById('prod-val');
const envBar = document.getElementById('env-bar');
const envVal = document.getElementById('env-val');
const roundVal = document.getElementById('round-val');
const eventTitle = document.getElementById('event-title');
const eventDesc = document.getElementById('event-desc');
const choicesContainer = document.getElementById('choices');

// Atualiza a interface gráfica do jogo
function updateUI() {
    // Limita as variáveis entre 0 e 100
    productivity = Math.max(0, Math.min(100, productivity));
    environment = Math.max(0, Math.min(100, environment));

    // Atualiza barras e textos
    prodBar.style.width = `${productivity}%`;
    prodVal.innerText = `${productivity}%`;
    
    envBar.style.width = `${environment}%`;
    envVal.innerText = `${environment}%`;

    roundVal.innerText = `${currentRound}/4`;
}

// Carrega o cenário atual
function loadEvent() {
    updateUI();

    // Verifica condições de fim de jogo prematuras
    if (productivity <= 0) {
        endGame("FALÊNCIA! Sua produtividade chegou a zero e a fazenda quebrou.");
        return;
    }
    if (environment >= 100) {
        endGame("DESASTRE AMBIENTAL! O solo degradou completamente e o governo interditou sua fazenda.");
        return;
    }
    if (currentRound > 4) {
        evaluateVictory();
        return;
    }

    // Pega o evento da rodada atual (índice currentRound - 1)
    const currentEvent = gameEvents[currentRound - 1];
    eventTitle.innerText = currentEvent.title;
    eventDesc.innerText = currentEvent.desc;

    // Limpa escolhas anteriores
    choicesContainer.innerHTML = "";

    // Cria os botões de escolha
    currentEvent.choices.forEach(choice => {
        const button = document.createElement('button');
        button.innerText = choice.text;
        button.classList.add('btn-choice');
        button.onclick = () => makeChoice(choice.prodEffect, choice.envEffect);
        choicesContainer.appendChild(button);
    });
}

// Processa a escolha feita pelo usuário
function makeChoice(prodMod, envMod) {
    productivity += prodMod;
    environment += envMod;
    currentRound++;
    loadEvent();
}

// Tela final se o jogador perder antes da hora
function endGame(message) {
    eventTitle.innerText = "Fim de Jogo!";
    eventDesc.innerText = message;
    choicesContainer.innerHTML = `<button class="btn-choice" onclick="resetGame()">Jogar Novamente</button>`;
}

// Avaliação final após as 4 rodadas
function evaluateVictory() {
    eventTitle.innerText = "Safra Concluída!";
    choicesContainer.innerHTML = `<button class="btn-choice" onclick="resetGame()">Jogar Novamente</button>`;

    if (productivity >= 60 && environment <= 40) {
        eventDesc.innerText = `Parabéns! Você se tornou um Herói do Agro Sustentável. Conseguiu produzir muito (${productivity}%) mantendo a natureza protegida (${environment}% de impacto).`;
    } else if (productivity >= 50 && environment > 40) {
        eventDesc.innerText = `Você colheu bastante (${productivity}%), mas o custo para a natureza foi alto (${environment}% de impacto). Tente balancear melhor na próxima!`;
    } else {
        eventDesc.innerText = `Sua fazenda sobreviveu, mas a produtividade ficou baixa (${productivity}%). Pratique mais para otimizar seus recursos.`;
    }
}

// Reinicia as variáveis do jogo
function resetGame() {
    productivity = 50;
    environment = 20;
    currentRound = 1;
    loadEvent();
}

// Inicia o jogo ao carregar a página
window.onload = loadEvent;