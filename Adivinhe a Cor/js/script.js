class Game {
    constructor() {
        this.optionsCount = 4;
        this.colors = [];
        this.correctColor = null;
        this.score = 0;
        this.round = 1;
    }

    generateRandomColor() {
        const hex = Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, '0');
        return `#${hex.toUpperCase()}`;
    }

    startNewRound() {
        this.colors = [];
        for (let i = 0; i < this.optionsCount; i++) {
            this.colors.push(this.generateRandomColor());
        }
        const index = Math.floor(Math.random() * this.colors.length);
        this.correctColor = this.colors[index];
    }
}

const game = new Game();

// IDs corrigidos!
const colorCodeEl = document.getElementById("color-code");
const optionsContainer = document.getElementById("options-container");
const scoreEl = document.getElementById("score");
const roundEl = document.getElementById("round");
const feedbackEl = document.getElementById("feedback-message"); // Corrigido
const nextRoundBtn = document.getElementById("reset-button");   // Corrigido

function renderGame() {
    colorCodeEl.textContent = game.correctColor;
    scoreEl.textContent = game.score;
    roundEl.textContent = game.round;

    optionsContainer.innerHTML = "";

    game.colors.forEach(color => {
        const div = document.createElement("div");
        div.classList.add("color-option");
        div.style.backgroundColor = color;
        div.dataset.color = color;
        optionsContainer.appendChild(div);
    });

    feedbackEl.textContent = "";
    nextRoundBtn.style.display = "none";
}

optionsContainer.addEventListener("click", (e) => {
    const clicked = e.target;
    if (clicked.classList.contains("color-option")) {
        const selectedColor = clicked.dataset.color;

        if (selectedColor === game.correctColor) {
            clicked.classList.add("correct");
            feedbackEl.textContent = "Correto!";
            game.score++;
        } else {
            clicked.classList.add("wrong");
            feedbackEl.textContent = `Incorreto! Era ${game.correctColor}`;

            document.querySelectorAll(".color-option").forEach(opt => {
                if (opt.dataset.color === game.correctColor) {
                    opt.classList.add("correct");
                }
            });
        }

        document.querySelectorAll(".color-option").forEach(opt => {
            opt.style.pointerEvents = "none";
        });

        nextRoundBtn.style.display = "inline-block";
    }
});

nextRoundBtn.addEventListener("click", () => {
    game.round++;
    game.startNewRound();
    renderGame();
});

game.startNewRound();
renderGame();