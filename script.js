/* Atividade Prática - Fundamentos da Programação Web
    Aluno: Guilherme Antunes de Campos
    Descrição: Scripts para controle de tema, menu responsivo e validação de formulário.
*/

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Alternância de Tema (Claro/Escuro) ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;
    const icon = themeToggleBtn.querySelector('i');

    // Função para alternar o tema
    themeToggleBtn.addEventListener('click', () => {
        // Alterna a classe 'dark-mode' no body
        body.classList.toggle('dark-mode');

        // Alterna o ícone entre Sol e Lua
        if (body.classList.contains('dark-mode')) {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        } else {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        }
    });

    // --- 2. Menu Responsivo (Mobile) ---
    const menuToggle = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.menu');

    // Mostra ou esconde o menu ao clicar no ícone de hambúrguer
    if(menuToggle) {
        menuToggle.addEventListener('click', () => {
            menu.classList.toggle('active');
        });
    }

    // --- 3. Validação do Formulário de Contato ---
    const form = document.getElementById('form-contato');

    form.addEventListener('submit', (event) => {
        // Previne o envio padrão do formulário (que recarregaria a página)
        event.preventDefault();

        // Captura os valores dos campos
        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim();

        // Validação simples: Verifica se há campos vazios
        if (nome === '' || email === '' || mensagem === '') {
            alert('Por favor, preencha todos os campos!');
            return;
        }

        // Validação de formato de E-mail (Regex simples)
        // Padrão: caracteres @ caracteres . caracteres
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Por favor, insira um e-mail válido (ex: usuario@dominio.com).');
            return;
        }

        // Se passar por todas as validações, simula o envio
        console.log('Dados enviados:', { nome, email, mensagem }); // Apenas para debug
        
        // Exibe mensagem de sucesso
        alert('Mensagem enviada com sucesso! Obrigado pelo contato, ' + nome + '.');

        // Limpa o formulário
        form.reset();
    });
});