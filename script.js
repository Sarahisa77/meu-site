document.getElementById('form-agendamento').addEventListener('submit', function(event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value;
    const data = document.getElementById('data').value;
    const hora = document.getElementById('hora').value;

    // Mensagem de confirmação
    const mensagem = `Olá, ${nome}! Seu agendamento para o dia ${data} às ${hora} foi realizado com sucesso!`;

    // Exibe a mensagem de confirmação
    const mensagemConfirmacao = document.getElementById('mensagem-confirmacao');
    mensagemConfirmacao.textContent = mensagem;
    mensagemConfirmacao.classList.remove('escondido');
});
