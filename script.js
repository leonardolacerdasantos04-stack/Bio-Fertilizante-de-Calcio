document.addEventListener('DOMContentLoaded', () => {

    // 1. Mecanismo Condicional do Accordion
    const accordionTriggers = document.querySelectorAll('.accordion-trigger');
    
    // Abrir o primeiro item por padrão de usabilidade
    if(accordionTriggers.length > 0) {
        accordionTriggers[0].parentElement.classList.add('active');
    }

    accordionTriggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const currentItem = trigger.parentElement;
            const isActive = currentItem.classList.contains('active');
            
            // Fecha todos antes de alternar para visual clean
            document.querySelectorAll('.accordion-item').forEach(item => {
                item.classList.remove('active');
            });

            if (!isActive) {
                currentItem.classList.add('active');
            }
        });
    });

    // 2. Sistema de Acessibilidade: Controle de Fontes
    let currentScale = 100; 
    const fontIncrement = 10;
    
    document.getElementById('btn-increase-font').addEventListener('click', () => {
        if(currentScale < 140) {
            currentScale += fontIncrement;
            document.documentElement.style.setProperty('--font-scale', `${currentScale / 100}rem`);
        }
    });

    document.getElementById('btn-decrease-font').addEventListener('click', () => {
        if(currentScale > 80) {
            currentScale -= fontIncrement;
            document.documentElement.style.setProperty('--font-scale', `${currentScale / 100}rem`);
        }
    });

    // 3. Sistema de Acessibilidade: Modo Claro/Escuro
    document.getElementById('btn-toggle-theme').addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
    });

    // 4. Sistema de Acessibilidade: Leitura Nativa por Voz (SpeechSynthesis API)
    const voiceEngine = window.speechSynthesis;
    let voiceUtterance = null;

    document.getElementById('btn-speak').addEventListener('click', () => {
        // Interrompe leituras correntes para evitar overlapping
        voiceEngine.cancel();

        // Alvos de captação isolados e estruturados (Apenas área principal)
        const textContainer = document.getElementById('main-text-content');
        if (!textContainer) return;

        // Limpeza simples para fluidez de fala contínua
        const textToRead = textContainer.innerText;

        voiceUtterance = new SpeechSynthesisUtterance(textToRead);
        voiceUtterance.lang = 'pt-BR';
        voiceUtterance.rate = 1.0; // Velocidade natural padrão

        voiceEngine.speak(voiceUtterance);
    });

    document.getElementById('btn-stop-speak').addEventListener('click', () => {
        if(voiceEngine.speaking) {
            voiceEngine.cancel();
        }
    });

    // 5. Envio Interativo do Formulário de Inscrição
    const seminarForm = document.getElementById('seminar-form');
    seminarForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nome = document.getElementById('name').value;
        alert(`Parabéns, ${nome}! Sua inscrição para o Seminário de Inteligência Artificial Aplicada ao Campo foi registrada com sucesso.`);
        seminarForm.reset();
    });

    // 6. Manipulação Dinâmica da Seção de Comentários
    const commentForm = document.getElementById('comment-form');
    const commentText = document.getElementById('comment-text');
    const commentsDisplay = document.getElementById('comments-display');

    commentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const textContent = commentText.value.trim();

        if(textContent !== "") {
            const commentNode = document.createElement('div');
            commentNode.className = 'comment-node';
            
            // Formatação de timestamp fictício
            const now = new Date();
            const timeString = now.toLocaleDateString('pt-BR') + ' às ' + now.toLocaleTimeString('pt-BR', {hour: '2-digit', minute:'2-digit'});

            commentNode.innerHTML = `
                <p style="font-size: 0.85rem; color: var(--blue-celeste); margin-bottom: 0.25rem;"><strong>Pesquisador Anônimo</strong> • ${timeString}</p>
                <p style="color: var(--color-text); font-size: 0.95rem;">${textContent}</p>
            `;

            commentsDisplay.prepend(commentNode);
            commentText.value = "";
        }
    });
});