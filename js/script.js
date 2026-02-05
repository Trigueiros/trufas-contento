document.addEventListener('DOMContentLoaded', function() {
    // Exemplo de como configurar o botão do WhatsApp para cada trufa
    const whatsappButtons = document.querySelectorAll('.btn-whatsapp-pedido');

    whatsappButtons.forEach(button => {
        button.addEventListener('click', function(event) {
            event.preventDefault(); // Impede o comportamento padrão do link

            const trufaNome = this.dataset.trufaNome; // Pega o nome da trufa do atributo data-trufa-nome
            const numeroWhatsApp = '5571983769084'; // **Seu número de WhatsApp com código do país e DDD**
            const mensagem = `Olá! Gostaria de pedir a trufa: ${trufaNome}. Poderíamos conversar sobre o pedido?`;

            // Codifica a mensagem para URL
            const mensagemCodificada = encodeURIComponent(mensagem);

            // Abre o WhatsApp
            window.open(`https://api.whatsapp.com/send?phone=${numeroWhatsApp}&text=${mensagemCodificada}`, '_blank');
        });
    });

    // **Como você vai usar isso no HTML:**
    // Em cada item do seu catálogo, adicione um botão assim:
    // <a href="#" class="btn btn-whatsapp-pedido" data-trufa-nome="Trufa de Maracujá">Pedir via WhatsApp</a>
    // O 'data-trufa-nome' é fundamental para o JavaScript saber qual trufa o cliente quer.

    // Você também pode adicionar scripts para carrosséis de imagens, validação de formulários (se tiver um) etc.
});