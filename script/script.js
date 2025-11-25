document.addEventListener('DOMContentLoaded', () => {
    const diceResultElement = document.getElementById('dice-result');
    const rollButton = document.getElementById('roll-button');
    const questionCodeInput = document.getElementById('question-code');
    const lookupButton = document.getElementById('lookup-button');
    const videoDisplay = document.getElementById('video-display');

    // --- LOGIQUE DU DÉ NUMÉRIQUE ---
    rollButton.addEventListener('click', () => {
        // Ajouter l'animation
        diceResultElement.classList.add('roll-animation');

        // Calculer le résultat final après l'animation
        setTimeout(() => {
            const result = Math.floor(Math.random() * 6) + 1;
            diceResultElement.textContent = result;
            diceResultElement.classList.remove('roll-animation');
        }, 800);
    });

    // --- LOGIQUE D'AFFICHAGE DES VIDÉOS ---
    const videoMap = {
        'Q1': 'VIDEO_ID_POUR_Q1',
        'Q2': 'VIDEO_ID_POUR_Q2',
        'Q3': 'dQw4w9WgXcQ' // Exemple
        // Ajoutez vos questions et IDs réels
    };

    lookupButton.addEventListener('click', () => {
        const code = questionCodeInput.value.trim().toUpperCase();
        if (videoMap[code]) {
            const videoId = videoMap[code];
            const embedHtml = `
                <iframe 
                    width="100%" 
                    height="315" 
                    src="https://www.youtube.com/embed/${videoId}" 
                    frameborder="0" 
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                    allowfullscreen>
                </iframe>
            `;
            videoDisplay.innerHTML = embedHtml;
        } else {
            videoDisplay.innerHTML = '<p style="color: red;">Code de question invalide ou vidéo non trouvée.</p>';
        }
    });
});
