document.addEventListener('DOMContentLoaded', () => {

    const diceContainer = document.querySelector('.dice-container');
    const rollButton = document.getElementById('roll-button');

    // Mapping des faces 3D selon le design
    const faces = {
        1: document.querySelector('.front'),
        6: document.querySelector('.back'),
        3: document.querySelector('.right'),
        4: document.querySelector('.left'),
        5: document.querySelector('.top'),
        2: document.querySelector('.bottom')
    };

    // Layout des points
    const dotLayout = {
        1: ['center'],
        2: ['top-left', 'bottom-right'],
        3: ['top-left', 'center', 'bottom-right'],
        4: ['top-left', 'top-right', 'bottom-left', 'bottom-right'],
        5: ['top-left', 'top-right', 'center', 'bottom-left', 'bottom-right'],
        6: ['top-left', 'top-right', 'middle-left', 'middle-right', 'bottom-left', 'bottom-right']
    };

    // Fonction qui crée les points dynamiquement
    function applyDots() {
        for (let value = 1; value <= 6; value++) {
            const face = faces[value];
            face.innerHTML = ""; // reset

            dotLayout[value].forEach(position => {
                const dot = document.createElement("div");
                dot.classList.add("dot", position);
                face.appendChild(dot);
            });
        }
    }

    applyDots();

    // ROTATIONS exactes qui font apparaître chaque face devant
    const rotations = {
        1: "rotateX(0deg) rotateY(0deg)",
        2: "rotateX(90deg) rotateY(0deg)",
        3: "rotateX(0deg) rotateY(-90deg)",
        4: "rotateX(0deg) rotateY(90deg)",
        5: "rotateX(-90deg) rotateY(0deg)",
        6: "rotateX(180deg) rotateY(0deg)"
    };

    function rollDice() {
        rollButton.disabled = true;

        // active l'animation de rotation aléatoire
        diceContainer.classList.add('is-rolling');

        // génère un résultat après un court délai
        const result = Math.floor(Math.random() * 6) + 1;

        setTimeout(() => {

            // stop animation
            diceContainer.classList.remove('is-rolling');

            // rotation exacte vers la bonne face
            diceContainer.style.transform =
                `${rotations[result]} translateZ(0px)`;

            // mise en valeur de la face qui apparaît
            document.querySelectorAll('.dice-face')
                .forEach(f => f.classList.remove('active-face'));
            faces[result].classList.add('active-face');

            rollButton.disabled = false;

        }, 800);
    }

    rollButton.addEventListener('click', rollDice);

});
