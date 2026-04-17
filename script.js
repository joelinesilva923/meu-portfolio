// 1. Dados dos Projetos
const meusProjetos = [
    {
        nome: "Meu Portfolio",
        imagem: './projeto.png',
        techs: ["HTML","CSS","JS"],
        repo: "https://github.com/joelinesilva923/meu-portfolio"
    },
    {
        nome: "Meu Portfolio React",
        imagem: './projeto.png',
        techs: ["REACT","Vite"],
        repo: "https://github.com/joelinesilva923/meu-portfolio-react"
    }
];

// 2. Renderização Dinâmica
function renderizarProjetos() {
    const grid = document.getElementById('projects-grid');
    
    grid.innerHTML = meusProjetos.map(projeto => `
        <div class="project-card">
            <img src="${projeto.imagem}" alt="${projeto.nome}">
            <h3>${projeto.nome}</h3>
            <div class="tech-tags">
                ${projeto.techs.map(t => `<span>${t}</span>`).join('')}
            </div>
            <a href="${projeto.repo}" class="btn-repo" target="_blank">Repositório</a>
        </div>
    `).join('');
}

// 3. Controle de Tema
function initTema() {
    const btn = document.getElementById('theme-toggle');
    const icon = btn.querySelector('i');
    
    btn.addEventListener('click', () => {
        document.body.classList.toggle('dark-theme');
        const isDark = document.body.classList.contains('dark-theme');
        
        icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
        localStorage.setItem('tema', isDark ? 'dark' : 'light');
    });

    if (localStorage.getItem('tema') === 'dark') {
        document.body.classList.add('dark-theme');
        icon.className = 'fas fa-sun';
    }
}

// 4. Menu Hambúrguer
function initMenuMobile() {
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav-menu');
    const links = document.querySelectorAll('.nav-list a');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        nav.classList.toggle('active');
    });

    // Fecha o menu ao clicar em um link
    links.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            nav.classList.remove('active');
        });
    });
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    renderizarProjetos();
    initTema();
    initMenuMobile();
});
