document.addEventListener('DOMContentLoaded', () => {
    const dice = document.getElementById('dice');
    const rollButton = document.getElementById('roll-button');
    const questionCodeInput = document.getElementById('question-code');
    const lookupButton = document.getElementById('lookup-button');
    const videoDisplay = document.getElementById('video-display');

    // --- LOGIQUE DU DÉ NUMÉRIQUE ---
    rollButton.addEventListener('click', () => {
        dice.classList.add('roll-animation');

        setTimeout(() => {
            const result = Math.floor(Math.random() * 6) + 1;

            // Masquer tous les points
            document.querySelectorAll('#dice .dot').forEach(dot => dot.style.opacity = 0);

            // Afficher les points selon le résultat
            switch(result) {
                case 1: document.querySelector('.dot4').style.opacity = 1; break;
                case 2: document.querySelector('.dot1').style.opacity = 1;
                        document.querySelector('.dot7').style.opacity = 1; break;
                case 3: document.querySelector('.dot1').style.opacity = 1;
                        document.querySelector('.dot4').style.opacity = 1;
                        document.querySelector('.dot7').style.opacity = 1; break;
                case 4: document.querySelector('.dot1').style.opacity = 1;
                        document.querySelector('.dot3').style.opacity = 1;
                        document.querySelector('.dot5').style.opacity = 1;
                        document.querySelector('.dot7').style.opacity = 1; break;
                case 5: document.querySelector('.dot1').style.opacity = 1;
                        document.querySelector('.dot3').style.opacity = 1;
                        document.querySelector('.dot4').style.opacity = 1;
                        document.querySelector('.dot5').style.opacity = 1;
                        document.querySelector('.dot7').style.opacity = 1; break;
                case 6: document.querySelector('.dot1').style.opacity = 1;
                        document.querySelector('.dot2').style.opacity = 1;
                        document.querySelector('.dot3').style.opacity = 1;
                        document.querySelector('.dot5').style.opacity = 1;
                        document.querySelector('.dot6').style.opacity = 1;
                        document.querySelector('.dot7').style.opacity = 1; break;
            }

            dice.classList.remove('roll-animation');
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
