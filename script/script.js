document.addEventListener('DOMContentLoaded', () => {

    const diceElement = document.querySelector('.dice');
    const rollButton = document.getElementById('roll-button');
    const resultOutput = document.getElementById('dice-value');

    // Mapping des faces
    const faces = {
        1: document.querySelector('.front'),
        6: document.querySelector('.back'),
        3: document.querySelector('.right'),
        4: document.querySelector('.left'),
        5: document.querySelector('.top'),
        2: document.querySelector('.bottom')
    };

    const dotLayout = {
        1: ['center'],
        2: ['top-left', 'bottom-right'],
        3: ['top-left', 'center', 'bottom-right'],
        4: ['top-left', 'top-right', 'bottom-left', 'bottom-right'],
        5: ['top-left', 'top-right', 'center', 'bottom-left', 'bottom-right'],
        6: ['top-left', 'top-right', 'middle-left', 'middle-right', 'bottom-left', 'bottom-right']
    };

    function applyDots() {
        for (let value = 1; value <= 6; value++) {
            const face = faces[value];
            face.innerHTML = "";
            dotLayout[value].forEach(pos => {
                const dot = document.createElement("div");
                dot.className = "dot " + pos;
                face.appendChild(dot);
            });
        }
    }
    applyDots();

    // Rotations exactes
    const rotations = {
        1: "rotateX(0deg) rotateY(0deg)",
        2: "rotateX(90deg)",
        3: "rotateY(-90deg)",
        4: "rotateY(90deg)",
        5: "rotateX(-90deg)",
        6: "rotateX(180deg)"
    };

    function rollDice() {
        const result = Math.floor(Math.random() * 6) + 1;

        // petite rotation aléatoire avant la vraie
        diceElement.style.transform =
            `rotateX(${Math.random()*360}deg) rotateY(${Math.random()*360}deg)`;

        setTimeout(() => {
            diceElement.style.transform = rotations[result];
            resultOutput.textContent = result;
        }, 500);
    }

    rollButton.addEventListener('click', rollDice);

});
