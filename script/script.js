document.addEventListener('DOMContentLoaded', () => {
    const diceContainer = document.querySelector('.dice-container');
    const rollButton = document.getElementById('roll-button');
    
    // Mappage des faces du dé à leurs éléments HTML.
    const faces = {
        1: document.querySelector('.front'),
        6: document.querySelector('.back'),
        3: document.querySelector('.right'),
        4: document.querySelector('.left'),
        5: document.querySelector('.top'),
        2: document.querySelector('.bottom')
    };

    // Définition de la position des points pour chaque résultat (1 à 6)
    const dotLayout = {
        1: ['center'],
        2: ['top-left', 'bottom-right'],
        3: ['top-left', 'center', 'bottom-right'],
        4: ['top-left', 'top-right', 'bottom-left', 'bottom-right'],
        5: ['top-left', 'top-right', 'center', 'bottom-left', 'bottom-right'],
        6: ['top-left', 'top-right', 'middle-left', 'middle-right', 'bottom-left', 'bottom-right']
    };

    /** Rend les points sur la face spécifiée. */
    function renderDots(faceElement, result) {
        faceElement.innerHTML = ''; 
        const dots = dotLayout[result];
        
        if (!dots) return; 
        
        dots.forEach(positionClass => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            dot.classList.add(positionClass); 
            faceElement.appendChild(dot);
        });
    }

    /** Applique la rotation 3D finale au dé pour afficher le résultat. */
    function applyFinalRotation(result) {
        let rotX = -20;
        let rotY = 30;
        
        // Calcul de la rotation pour amener la face 'result' en face (position de base)
        switch (result) {
            case 1: /* Front (1) est déjà la base */ break;
            case 6: rotY += 180; break; 
            case 3: rotY -= 90; break; 
            case 4: rotY += 90; break; 
            case 5: rotX -= 90; break; 
            case 2: rotX += 90; break; 
        }

        // Ajout d'un grand nombre de tours pour simuler le mouvement et garantir la transition
        const finalRotX = rotX + 720 + (Math.random() * 30); 
        const finalRotY = rotY + 720 + (Math.random() * 30); 
        
        diceContainer.style.transform = `rotateX(${finalRotX}deg) rotateY(${finalRotY}deg) translateZ(0px)`;
    }
    
    /** Gère l'opacité/contraste des faces. */
    function setFaceContrast(result) {
        // Supprime la classe active de toutes les faces
        Object.values(faces).forEach(face => {
            face.classList.remove('active-face');
        });

        // Ajoute la classe active à la face qui correspond au résultat
        const activeFace = faces[result];
        if (activeFace) {
            activeFace.classList.add('active-face');
        }
    }


    // --- LOGIQUE DE LANCER ---
    
    rollButton.addEventListener('click', () => {
        rollButton.disabled = true;

        // 1. Lance le dé
        const result = Math.floor(Math.random() * 6) + 1;

        // 2. Déclenche l'animation de rotation continue
        diceContainer.classList.add('is-rolling');
        diceContainer.style.transition = 'none'; 

        // 3. Arrête l'animation et affiche le résultat après un délai (1s)
        setTimeout(() => {
            diceContainer.classList.remove('is-rolling');
            diceContainer.style.transition = 'transform 1s ease-out'; 

            // Applique la rotation finale et le contraste
            applyFinalRotation(result);
            setFaceContrast(result); // <-- NOUVEL APPEL

            rollButton.disabled = false;
            console.log("Résultat du dé : " + result);

        }, 1000); 
    });
    
    // --- Initialisation ---
    Object.keys(faces).forEach(num => {
        renderDots(faces[num], parseInt(num));
    });
    
    // Position initiale et contraste
    diceContainer.style.transform = 'rotateX(-20deg) rotateY(30deg) translateZ(0px)';
    setFaceContrast(1); // Afficher la face '1' comme résultat initial
});