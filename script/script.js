document.addEventListener('DOMContentLoaded', () => {
    const diceResultElement = document.getElementById('dice-result');
    const rollButton = document.getElementById('roll-button');
    const questionCodeInput = document.getElementById('question-code');
    const lookupButton = document.getElementById('lookup-button');
    const videoDisplay = document.getElementById('video-display');

    // --- LOGIQUE DU DÉ NUMÉRIQUE ---
    rollButton.addEventListener('click', () => {
        // Simule un lancer de dé à 6 faces (résultat entre 1 et 6)
        const result = Math.floor(Math.random() * 6) + 1;
        
        // Affiche le résultat
        diceResultElement.textContent = result;
        
        // Ajoute une petite animation (optionnel)
        diceResultElement.classList.add('roll-animation');
        setTimeout(() => {
            diceResultElement.classList.remove('roll-animation');
        }, 500);
    });

    // --- LOGIQUE D'AFFICHAGE DES VIDÉOS ---
    
    // Définissez ici la correspondance entre votre code de question et l'ID de la vidéo YouTube.
    // L'ID est la partie après "v=" dans l'URL (ex: https://www.youtube.com/watch?v=dQw4w9WgXcQ -> ID est dQw4w9WgXcQ)
    const videoMap = {
        'Q1': 'VIDEO_ID_POUR_Q1',
        'Q2': 'VIDEO_ID_POUR_Q2',
        'Q3': 'dQw4w9WgXcQ' // Exemple: Remplacez par vos IDs réels
        // Ajoutez toutes vos questions/IDs ici
    };

    lookupButton.addEventListener('click', () => {
        const code = questionCodeInput.value.trim().toUpperCase(); // Nettoie et met en majuscules

        if (videoMap[code]) {
            const videoId = videoMap[code];
            // Crée le code d'intégration (iframe) pour la vidéo YouTube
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