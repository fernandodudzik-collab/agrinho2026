// ==========================================================================
// 1. GESTÃO DE DADOS (CONTEÚDO DINÂMICO)
// ==========================================================================

const solucoesDados = [
    { title: "Drones de Precisão", desc: "Mapeamento aéreo detalhado com sensores térmicos e infravermelhos para detecção de pragas." },
    { title: "Sensores IoT de Solo", desc: "Análise em tempo real de umidade, pH e nutrientes diretamente no seu smartphone." },
    { title: "IA de Previsão Climática", desc: "Algoritmos avançados que preveem mudanças climáticas com precisão cirúrgica." }
];

const carrosselDados = [
    { metric: "+40%", text: "De aumento médio na produtividade dos clientes AgroTech." },
    { metric: "-30%", text: "De redução no consumo de água utilizando nossos sensores IoT." },
    { metric: "Zero", text: "Desperdício de fertilizantes com aplicação direcionada por IA." }
];

const faqDados = [
    { question: "Como os dados são enviados do campo?", answer: "Utilizamos tecnologia de rede de longo alcance (LoRaWAN) e satélite, garantindo conexão mesmo nas áreas mais isoladas." },
    { question: "É fácil integrar com o maquinário antigo?", answer: "Sim! Nossos sensores e adaptadores são universais e comunicam-se via APIs abertas com os principais softwares de gestão do mercado." }
];

// Renderizadores de Componentes
function renderizarComponentes() {
    // Grid Soluções
    const gridContainer = document.getElementById('grid-solucoes');
    if (gridContainer) {
        gridContainer.innerHTML = solucoesDados.map(item => `
            <article class="card">
                <h3>${item.title}</h3>
                <p>${item.desc}</p>
            </article>
        `).join('');
    }

    // Carrossel Slides
    const track = document.getElementById('carousel-track');
    if (track) {
        track.innerHTML = carrosselDados.map((item, index) => `
            <li class="carousel-slide" role="group" aria-roledescription="slide" aria-label="${index + 1} de ${carrosselDados.length}">
                <h3 style="font-size: 3rem; color: var(--primary-color);">${item.metric}</h3>
                <p>${item.text}</p>
            </li>
        `).join('');
    }

    // Accordion FAQ
    const accordionContainer = document.getElementById('accordion-container');
    if (accordionContainer) {
        accordionContainer.innerHTML = faqDados.map((item, index) => `
            <div class="accordion-item">
                <button class="accordion-trigger" aria-expanded="false" aria-controls="content-${index}">
                    ${item.question}
                    <span aria-hidden="true">+</span>
                </button>
                <div id="content-${index}" class="accordion-content">
                    <p>${item.answer}</p>
                </div>
            </div>
        `).join('');
    }
}

// ==========================================================================
// 2. ACESSIBILIDADE CORRETIVA (FONTES & CONTRASTE)
// ==========================================================================

function initAcessibilidade() {
    let currentFontSize = 100;
    const btnIncrease = document.getElementById('btn-font-increase');
    const btnDecrease = document.getElementById('btn-font-decrease');
    const btnContrast = document.getElementById('btn-high-contrast');
    const body = document.body;

    if (btnIncrease && btnDecrease) {
        btnIncrease.addEventListener('click', () => {
            if (currentFontSize < 130) {
                currentFontSize += 10;
                document.documentElement.style.setProperty('--base-font-size', `${currentFontSize}%`);
            }
        });

        btnDecrease.addEventListener('click', () => {
            if (currentFontSize > 80) {
                currentFontSize -= 10;
                document.documentElement.style.setProperty('--base-font-size', `${currentFontSize}%`);
            }
        });
    }

    if (btnContrast) {
        btnContrast.addEventListener('click', () => {
            const isHighContrast = body.classList.toggle('high-contrast');
            btnContrast.setAttribute('aria-pressed', isHighContrast);
        });
    }
}

// ==========================================================================
// 3. COMPONENTES INTERATIVOS (CARROSSEL & ACORDEÃO)
// ==========================================================================

function initCarrossel() {
    const track = document.getElementById('carousel-track');
    const nextBtn = document.getElementById('next-slide');
    const prevBtn = document.getElementById('prev-slide');
    
    if (!track || !nextBtn || !prevBtn) return;

    let currentIndex = 0;

    function moverParaSlide(index) {
        // Correção: Pega a largura do slide dinamicamente a cada clique para evitar bugs de redimensionamento
        const slideWidth = track.children[0].offsetWidth;
        track.style.transform = `translateX(-${index * slideWidth}px)`;
        currentIndex = index;
    }

    nextBtn.addEventListener('click', () => {
        if (currentIndex < track.children.length - 1) {
            moverParaSlide(currentIndex + 1);
        } else {
            moverParaSlide(0); // Volta ao início (Loop)
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0) {
            moverParaSlide(currentIndex - 1);
        } else {
            moverParaSlide(track.children.length - 1); // Vai ao último (Loop)
        }
    });

    // Ajusta o carrossel caso o usuário mude o tamanho da tela do navegador
    window.addEventListener('resize', () => moverParaSlide(currentIndex));
}

function initAccordion() {
    const triggers = document.querySelectorAll('.accordion-trigger');
    
    triggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const content = trigger.nextElementSibling;
            const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
            
            trigger.setAttribute('aria-expanded', !isExpanded);
            content.classList.toggle('open');
            trigger.querySelector('span').textContent = isExpanded ? '+' : '−';
        });
    });
}

// ==========================================================================
// 4. ANIMAÇÕES (SCROLL REVEAL VIA INTERSECTION OBSERVER)
// ==========================================================================

function initScrollReveal() {
    const elementos = document.querySelectorAll('.scroll-reveal');
    if (elementos.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Otimização: para de observar após animar
            }
        });
    }, { threshold: 0.15 });

    elementos.forEach(el => observer.observe(el));
}

// Inicialização completa com segurança no ciclo de vida do DOM
document.addEventListener('DOMContentLoaded', () => {
    renderizarComponentes();
    initAcessibilidade();
    initCarrossel();
    initAccordion();
    initScrollReveal();
});