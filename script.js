const allQuestions = [
      {
        phrase_display: "À Noël, nous mangeons une...",
        answer_correct: "bûche de Noël",
        hints: [
          "C'est un dessert traditionnel.",
          "Il ressemble à un morceau de bois.",
          "Il est souvent au chocolat."
        ]
      },
      {
        phrase_display: "Le 6 janvier, on tire les...",
        answer_correct: "Rois",
        hints: [
          "C'est lié à l'Épiphanie.",
          "On mange une galette spéciale.",
          "Il y a trois personnages dans l'histoire biblique."
        ]
      },
      {
        phrase_display: "Le jour de l'An, on se souhaite une bonne...",
        answer_correct: "année",
        hints: [
          "Ça commence le 1er janvier.",
          "C'est une période de 365 jours.",
          "On dit 'Bonne ...' à minuit."
        ]
      },
      {
        phrase_display: "À Pâques, on cherche des...",
        answer_correct: "œufs",
        hints: [
          "Ils sont souvent en chocolat.",
          "Les poules les pondent normalement.",
          "On les cache dans le jardin."
        ]
      },
      {
        phrase_display: "Le 14 février, c'est la Saint-...",
        answer_correct: "Valentin",
        hints: [
          "C'est la fête de l'amour.",
          "On offre des roses rouges.",
          "C'est un prénom masculin."
        ]
      },
      {
        phrase_display: "Le 14 juillet, on regarde le feu d'...",
        answer_correct: "artifice",
        hints: [
          "Ça explose dans le ciel.",
          "C'est très coloré et bruyant.",
          "Ça illumine la nuit."
        ]
      },
      {
        phrase_display: "À la Chandeleur, on mange des...",
        answer_correct: "crêpes",
        hints: [
          "C'est plat et rond.",
          "On les fait sauter dans une poêle.",
          "On peut les garnir de sucre ou de confiture."
        ]
      },
      {
        phrase_display: "À Halloween, les enfants se...",
        answer_correct: "déguisent",
        hints: [
          "Ils mettent des costumes.",
          "Ils deviennent sorcières, vampires, etc.",
          "Ils changent d'apparence."
        ]
      },
      {
        phrase_display: "Le 1er mai, on offre du...",
        answer_correct: "muguet",
        hints: [
          "C'est une petite fleur blanche.",
          "Elle porte bonheur.",
          "Elle a de petites clochettes."
        ]
      },
      {
        phrase_display: "Pour Mardi Gras, il y a un...",
        answer_correct: "défilé",
        hints: [
          "C'est une parade dans la rue.",
          "Il y a des chars décorés.",
          "Les gens marchent en costume."
        ]
      },
      {
        phrase_display: "À Noël, le Père Noël descend par la...",
        answer_correct: "cheminée",
        hints: [
          "C'est par là que sort la fumée.",
          "C'est un passage étroit.",
          "Il y dépose les cadeaux."
        ]
      },
      {
        phrase_display: "Le 31 octobre, on dit 'des bonbons ou un...'",
        answer_correct: "sort",
        hints: [
          "C'est une menace magique.",
          "Les sorcières en lancent.",
          "Trick or treat en anglais."
        ]
      },
      {
        phrase_display: "À Pâques, les cloches apportent des...",
        answer_correct: "chocolats",
        hints: [
          "C'est sucré et marron.",
          "On en mange beaucoup ce jour-là.",
          "Ça fond dans la bouche."
        ]
      },
      {
        phrase_display: "Pour la Saint-Valentin, on offre des...",
        answer_correct: "fleurs",
        hints: [
          "Elles sont souvent rouges.",
          "Elles sentent bon.",
          "Les roses sont les plus populaires."
        ]
      },
      {
        phrase_display: "Le 25 décembre, on célèbre...",
        answer_correct: "Noël",
        hints: [
          "C'est une fête en hiver.",
          "Il y a un sapin décoré.",
          "Le Père Noël apporte des cadeaux."
        ]
      },
      {
        phrase_display: "À Noël, on décore le...",
        answer_correct: "sapin",
        hints: [
          "C'est un arbre vert.",
          "On y met des boules et des guirlandes.",
          "Il y a une étoile au sommet."
        ]
      },
      {
        phrase_display: "Pour le Nouvel An, à minuit on boit du...",
        answer_correct: "champagne",
        hints: [
          "C'est une boisson pétillante.",
          "Ça fait des bulles.",
          "C'est festif et élégant."
        ]
      },
      {
        phrase_display: "À Pâques, on dit que c'est un... qui apporte les œufs",
        answer_correct: "lapin",
        hints: [
          "C'est un animal à grandes oreilles.",
          "Il saute partout.",
          "Il aime les carottes."
        ]
      },
      {
        phrase_display: "Pour Halloween, on creuse une...",
        answer_correct: "citrouille",
        hints: [
          "C'est un gros légume orange.",
          "On y met une bougie à l'intérieur.",
          "On lui fait un visage effrayant."
        ]
      },
      {
        phrase_display: "À Noël, sous le sapin il y a des...",
        answer_correct: "cadeaux",
        hints: [
          "Ils sont emballés dans du papier.",
          "On les ouvre le 25 décembre.",
          "Tout le monde aime en recevoir."
        ]
      },
      {
        phrase_display: "Le 1er avril, on fait des...",
        answer_correct: "blagues",
        hints: [
          "C'est pour faire rire ou tromper.",
          "On colle un poisson dans le dos.",
          "C'est le jour des farces."
        ]
      },
      {
        phrase_display: "Pour la fête des Mères, les enfants offrent un...",
        answer_correct: "cadeau",
        hints: [
          "C'est pour faire plaisir.",
          "Ça peut être des fleurs ou un dessin.",
          "On l'offre avec amour."
        ]
      },
      {
        phrase_display: "Le 11 novembre, on porte un... en souvenir",
        answer_correct: "coquelicot",
        hints: [
          "C'est une petite fleur rouge.",
          "C'est un symbole du souvenir.",
          "On la porte à la boutonnière."
        ]
      },
      {
        phrase_display: "À la Toussaint, on va au...",
        answer_correct: "cimetière",
        hints: [
          "C'est un lieu de repos éternel.",
          "On y dépose des fleurs.",
          "C'est pour honorer les défunts."
        ]
      },
      {
        phrase_display: "Pour l'Épiphanie, dans la galette il y a une...",
        answer_correct: "fève",
        hints: [
          "C'est un petit objet caché.",
          "Celui qui la trouve devient roi.",
          "On porte une couronne si on la trouve."
        ]
      },
      {
        phrase_display: "Le 8 mai, on commémore la fin de la...",
        answer_correct: "guerre",
        hints: [
          "C'est un conflit entre pays.",
          "C'était en 1945.",
          "C'est la Seconde Guerre mondiale."
        ]
      },
      {
        phrase_display: "À Noël, les enfants accrochent leurs... près de la cheminée",
        answer_correct: "chaussettes",
        hints: [
          "On les porte aux pieds normalement.",
          "Le Père Noël y met des surprises.",
          "Elles sont souvent rouges et blanches."
        ]
      },
      {
        phrase_display: "Pour Mardi Gras, on porte un...",
        answer_correct: "masque",
        hints: [
          "Ça cache le visage.",
          "C'est souvent coloré et décoré.",
          "On le porte au carnaval."
        ]
      },
      {
        phrase_display: "Le dimanche de Pâques, on assiste à la...",
        answer_correct: "messe",
        hints: [
          "C'est une cérémonie religieuse.",
          "Ça se passe à l'église.",
          "Le prêtre y officie."
        ]
      },
      {
        phrase_display: "Pour la fête nationale, on chante La...",
        answer_correct: "Marseillaise",
        hints: [
          "C'est l'hymne de la France.",
          "Ça commence par 'Allons enfants'.",
          "C'est un chant patriotique."
        ]
      }
];

let questions = [];

const TIME_PER_QUESTION = 30000;
let currentQuestionIndex = 0;
let score = 0;
let timerInterval = null;
let timeRemaining = TIME_PER_QUESTION;
let hintsUsed = 0;
let currentHintIndex = 0;
let perfectScore = true;
let playerName = '';
let allScores = [];
let attemptCount = 0;
let totalTimeInterval = null;
let totalTimeElapsed = 0;
let gameStartTime = 0;

const defaultConfig = {
    game_title: "Le Mot Manquant Chrono",
    welcome_text: "Bienvenue ! Entrez votre nom pour commencer",
    instructions: "Complétez la phrase le plus vite possible",
    correct_message: "Bravo !",
    incorrect_message: "Essaie encore",
    timeout_message: "Temps écoulé !",
    hint_button_text: "Indice",
    verify_button_text: "Vérifier",
    next_button_text: "Suivant",
    restart_button_text: "Recommencer",
    start_button_text: "Commencer le jeu",
    leaderboard_button_text: "Voir le classement",
    background_color: "#667eea",
    card_color: "#ffffff",
    text_color: "#2d3748",
    primary_action_color: "#48bb78",
    secondary_action_color: "#667eea",
    font_family: "Segoe UI",
    font_size: 16
};

const dataHandler = {
    onDataChanged(data) {
        allScores = data;
        renderLeaderboard();
    }
};

function normalizeAnswer(answer) {
    return answer.toLowerCase().trim().replace(/\s+/g, ' ')
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .replace(/oe/g, 'œ');
}

function startTimer() {
    timeRemaining = TIME_PER_QUESTION;
    updateTimerDisplay();

    timerInterval = setInterval(() => {
        timeRemaining -= 100;
        updateTimerDisplay();

        if (timeRemaining <= 0) {
            stopTimer();
            handleTimeout();
        }
    }, 100);
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function updateTimerDisplay() {
    const seconds = Math.ceil(timeRemaining / 1000);
    const percentage = (timeRemaining / TIME_PER_QUESTION) * 100;
    
    const timerSecondsEl = document.getElementById('timer-seconds');
    const timerFillEl = document.getElementById('timer-fill');
    
    timerSecondsEl.textContent = seconds;
    timerFillEl.style.width = percentage + '%';
    
    // Update colors based on time remaining
    timerSecondsEl.className = 'timer-seconds';
    timerFillEl.className = 'timer-fill';
    
    if (seconds <= 10) {
        timerSecondsEl.classList.add('danger');
        timerFillEl.classList.add('danger');
    } else if (seconds <= 20) {
        timerSecondsEl.classList.add('warning');
        timerFillEl.classList.add('warning');
    }
}

function startTotalTimer() {
    gameStartTime = Date.now();
    totalTimeElapsed = 0;
    updateTotalTimeDisplay();

    totalTimeInterval = setInterval(() => {
        totalTimeElapsed = Math.floor((Date.now() - gameStartTime) / 1000);
        updateTotalTimeDisplay();
    }, 1000);
}

function stopTotalTimer() {
    if (totalTimeInterval) {
        clearInterval(totalTimeInterval);
        totalTimeInterval = null;
    }
}

function updateTotalTimeDisplay() {
    const minutes = Math.floor(totalTimeElapsed / 60);
    const seconds = totalTimeElapsed % 60;
    document.getElementById('total-time').textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function loadQuestion() {
    if (currentQuestionIndex >= questions.length) {
        showGameOver();
        return;
    }

    const question = questions[currentQuestionIndex];
    hintsUsed = 0;
    currentHintIndex = 0;
    attemptCount = 0;

    const config = window.elementSdk ? window.elementSdk.config : defaultConfig;

    const questionSection = document.querySelector('.question-section');
    questionSection.style.background = '#f7fafc';
    questionSection.style.border = 'none';
    questionSection.style.minHeight = '120px';
    questionSection.style.padding = '25px';

    // Reset state and show elements
    document.getElementById('phrase-display').textContent = question.phrase_display;
    document.getElementById('answer-input').value = '';
    document.getElementById('answer-input').disabled = false;
    document.getElementById('verify-button').disabled = false;
    document.getElementById('hint-button').disabled = false;
    document.getElementById('feedback').classList.add('hidden');
    document.getElementById('hint-display-section').classList.add('hidden');
    document.getElementById('input-section').classList.remove('hidden');
    document.getElementById('verify-button-container').classList.remove('hidden');
    document.getElementById('hint-button-section').classList.remove('hidden'); // Show hint button section
    document.getElementById('next-button-container').classList.add('hidden');
    document.getElementById('current-question').textContent = `${currentQuestionIndex + 1}/${questions.length}`;
    
    // Reset hints text and count
    document.getElementById('hints-remaining').textContent = question.hints.length;
    
    // NOUVEAU: Démarre le timer immédiatement
    stopTimer();
    timeRemaining = TIME_PER_QUESTION;
    
    // Reset timer display before starting
    document.getElementById('timer-fill').style.width = '100%';
    document.getElementById('timer-seconds').textContent = Math.ceil(TIME_PER_QUESTION / 1000);
    document.getElementById('timer-seconds').className = 'timer-seconds';
    document.getElementById('timer-fill').className = 'timer-fill';

    setTimeout(() => {
        startTimer();
        document.getElementById('answer-input').focus();
    }, 100);
}

function showHint() {
    const question = questions[currentQuestionIndex];
    
    if (currentHintIndex >= question.hints.length) {
        return;
    }

    // Points are deducted only on successful answer, but we track usage
    hintsUsed++; 
    const hintSection = document.getElementById('hint-display-section');
    const hintText = document.getElementById('hint-text');
    
    hintText.textContent = question.hints[currentHintIndex];
    hintSection.classList.remove('hidden');
    
    currentHintIndex++;
    const hintsRemaining = question.hints.length - currentHintIndex;
    document.getElementById('hints-remaining').textContent = hintsRemaining;
    
    if (hintsRemaining === 0) {
        document.getElementById('hint-button').disabled = true;
    }
}

function verifyAnswer() {
    stopTimer();

    const userAnswer = document.getElementById('answer-input').value;
    const correctAnswer = questions[currentQuestionIndex].answer_correct;

    const normalizedUser = normalizeAnswer(userAnswer);
    const normalizedCorrect = normalizeAnswer(correctAnswer);

    const feedback = document.getElementById('feedback');
    const config = window.elementSdk ? window.elementSdk.config : defaultConfig;

    if (normalizedUser === normalizedCorrect) {
        let points = 1;
        
        // Deduce points for hints used (0.15 per hint)
        points = points - (hintsUsed * 0.15);
        if (points < 0) points = 0;
        
        score += points;
        document.getElementById('score').textContent = Math.round(score * 10) / 10;
        
        feedback.textContent = config.correct_message || defaultConfig.correct_message;
        feedback.className = 'feedback-section success';
        feedback.classList.remove('hidden');

        document.getElementById('answer-input').disabled = true;
        document.getElementById('verify-button').disabled = true;
        document.getElementById('hint-button').disabled = true;

        setTimeout(() => {
          currentQuestionIndex++;
          loadQuestion();
        }, 2000);
    } else {
        perfectScore = false;
        attemptCount++;
        
        feedback.textContent = config.incorrect_message || defaultConfig.incorrect_message;
        feedback.className = 'feedback-section error';
        feedback.classList.remove('hidden');

        document.getElementById('answer-input').value = '';
        document.getElementById('answer-input').focus();

        setTimeout(() => {
          feedback.classList.add('hidden');
        }, 2000);
    }
}

function handleTimeout() {
    perfectScore = false;
    
    const config = window.elementSdk ? window.elementSdk.config : defaultConfig;
    const correctAnswer = questions[currentQuestionIndex].answer_correct;
    
    const phraseDisplay = document.getElementById('phrase-display');
    const questionSection = document.querySelector('.question-section');
    
    questionSection.style.background = '#fed7d7';
    questionSection.style.border = '3px solid #f56565';
    questionSection.style.minHeight = 'auto';
    questionSection.style.padding = '30px';
    
    phraseDisplay.innerHTML = `
        <div style="text-align: center;">
          <div style="font-size: 3em; margin-bottom: 15px; animation: shake 0.5s ease-in-out;">⏰</div>
          <div style="font-size: 1.3em; font-weight: bold; color: #742a2a; margin-bottom: 15px;">${config.timeout_message || defaultConfig.timeout_message}</div>
          <div style="font-size: 1.5em; font-weight: bold; color: #2d3748; background: #fef5e7; padding: 15px; border-radius: 10px; border: 2px solid #f6ad55;">Réponse correcte : ${correctAnswer}</div>
        </div>
    `;

    // Ascunde toate elementele interactive
    
    // Caseta de completare a răspunsului
    document.getElementById('input-section').classList.add('hidden');
    
    // Butonul de verificare (ascunde containerul)
    document.getElementById('verify-button-container').classList.add('hidden');
    
    // Butonul de indiciu
    document.getElementById('hint-button-section').classList.add('hidden');
    
    document.getElementById('feedback').classList.add('hidden');
    document.getElementById('hint-display-section').classList.add('hidden');
    
    // Dezactivează forțat butoanele și inputul
    document.getElementById('answer-input').disabled = true;
    document.getElementById('verify-button').disabled = true;
    document.getElementById('hint-button').disabled = true;
    
    // Arată doar butonul Suivant
    document.getElementById('next-button-container').classList.remove('hidden');
}

function nextQuestion() {
    currentQuestionIndex++;
    loadQuestion();
}

async function showGameOver() {
    stopTotalTimer();
    
    if (perfectScore && score === questions.length) {
        score += 10;
    }
    
    document.getElementById('game-screen').classList.add('hidden');
    document.getElementById('game-over-screen').classList.remove('hidden');
    
    const finalScoreText = perfectScore && score > questions.length 
        ? `${Math.round(score * 10) / 10} (${questions.length} + 10 bonus)`
        : `${Math.round(score * 10) / 10}/${questions.length}`;
    
    document.getElementById('final-score').textContent = finalScoreText;

    if (window.dataSdk) {
        const result = await window.dataSdk.create({
            player_name: playerName,
            score: Math.round(score * 10) / 10,
            total_time: totalTimeElapsed,
            completed_at: new Date().toISOString()
        });

        if (!result.isOk) {
            console.error('Failed to save score');
        }
    }
}

function restartGame() {
    stopTotalTimer();
    currentQuestionIndex = 0;
    score = 0;
    perfectScore = true;
    totalTimeElapsed = 0;
    document.getElementById('score').textContent = score;
    document.getElementById('total-time').textContent = '0:00';
    document.getElementById('game-over-screen').classList.add('hidden');
    document.getElementById('welcome-screen').classList.remove('hidden');
    document.getElementById('player-name-input').value = '';
    document.getElementById('start-game-button').disabled = true;
}

function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function startGame() {
    playerName = document.getElementById('player-name-input').value.trim();
    if (!playerName) return;

    const shuffled = shuffleArray(allQuestions);
    questions = shuffled.slice(0, 10);

    document.getElementById('player-name-display').textContent = playerName;
    document.getElementById('welcome-screen').classList.add('hidden');
    document.getElementById('game-screen').classList.remove('hidden');
    
    currentQuestionIndex = 0;
    score = 0;
    perfectScore = true;
    document.getElementById('score').textContent = score;
    
    startTotalTimer();
    loadQuestion();
}

function showLeaderboard() {
    document.getElementById('welcome-screen').classList.add('hidden');
    document.getElementById('game-over-screen').classList.add('hidden');
    document.getElementById('leaderboard-screen').classList.remove('hidden');
    renderLeaderboard();
}

function hideLeaderboard() {
    document.getElementById('leaderboard-screen').classList.add('hidden');
    document.getElementById('welcome-screen').classList.remove('hidden');
}

function renderLeaderboard() {
    const content = document.getElementById('leaderboard-content');
    
    if (allScores.length === 0) {
        content.innerHTML = '<div class="no-data-message">Aucun score enregistré pour le moment. Soyez le premier à jouer !</div>';
        return;
    }

    const sortedScores = [...allScores].sort((a, b) => b.score - a.score);

    let tableHTML = `
        <table class="leaderboard-table">
            <thead>
                <tr>
                    <th>Rang</th>
                    <th>Joueur</th>
                    <th>Score</th>
                    <th>Temps</th>
                    <th>Date</th>
                </tr>
            </thead>
            <tbody>
    `;

    sortedScores.forEach((entry, index) => {
        const rank = index + 1;
        const rankClass = rank === 1 ? 'rank-1' : rank === 2 ? 'rank-2' : rank === 3 ? 'rank-3' : 'rank-other';
        const date = new Date(entry.completed_at);
        const dateStr = date.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' });
        const timeStr = entry.total_time ? formatTime(entry.total_time) : '-';

        tableHTML += `
            <tr>
                <td><span class="rank-badge ${rankClass}">${rank}</span></td>
                <td>${entry.player_name}</td>
                <td><strong>${entry.score}</strong></td>
                <td>${timeStr}</td>
                <td>${dateStr}</td>
            </tr>
        `;
    });

    tableHTML += '</tbody></table>';
    content.innerHTML = tableHTML;
}

function attachGameEventListeners() {
    const hintButton = document.getElementById('hint-button');
    hintButton.addEventListener('click', showHint);
    
    const verifyButton = document.getElementById('verify-button');
    verifyButton.addEventListener('click', verifyAnswer);
    
    const answerInput = document.getElementById('answer-input');
    answerInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !document.getElementById('verify-button').disabled) {
            verifyAnswer();
        }
    });
}

document.getElementById('player-name-input').addEventListener('input', (e) => {
    const name = e.target.value.trim();
    document.getElementById('start-game-button').disabled = name.length === 0;
});

document.getElementById('player-name-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && e.target.value.trim().length > 0) {
        startGame();
    }
});

document.getElementById('start-game-button').addEventListener('click', startGame);
document.getElementById('view-leaderboard-button').addEventListener('click', showLeaderboard);
document.getElementById('view-leaderboard-final-button').addEventListener('click', showLeaderboard);
document.getElementById('leaderboard-link').addEventListener('click', showLeaderboard);
document.getElementById('back-to-welcome-button').addEventListener('click', hideLeaderboard);

attachGameEventListeners();
document.getElementById('next-button').addEventListener('click', nextQuestion);
document.getElementById('restart-button').addEventListener('click', restartGame);

async function onConfigChange(config) {
    const customFont = config.font_family || defaultConfig.font_family;
    const baseFontStack = 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif';
    const baseSize = config.font_size || defaultConfig.font_size;

    document.body.style.fontFamily = `${customFont}, ${baseFontStack}`;
    document.body.style.background = `linear-gradient(135deg, ${config.background_color || defaultConfig.background_color} 0%, ${config.secondary_action_color || defaultConfig.secondary_action_color} 100%)`;

    const container = document.querySelector('.container');
    container.style.background = config.card_color || defaultConfig.card_color;

    document.getElementById('game-title').textContent = config.game_title || defaultConfig.game_title;
    document.getElementById('game-title').style.color = config.text_color || defaultConfig.text_color;
    document.getElementById('game-title').style.fontSize = `${baseSize * 2}px`;

    document.getElementById('game-title-playing').textContent = config.game_title || defaultConfig.game_title;
    document.getElementById('game-title-playing').style.color = config.text_color || defaultConfig.text_color;
    document.getElementById('game-title-playing').style.fontSize = `${baseSize * 2}px`;

    document.getElementById('welcome-text').textContent = config.welcome_text || defaultConfig.welcome_text;
    document.getElementById('welcome-text').style.color = config.text_color || defaultConfig.text_color;
    document.getElementById('welcome-text').style.fontSize = `${baseSize * 1.8}px`;

    document.getElementById('instructions').textContent = config.instructions || defaultConfig.instructions;
    document.getElementById('instructions').style.fontSize = `${baseSize}px`;

    document.getElementById('start-button-text').textContent = config.start_button_text || defaultConfig.start_button_text;
    document.getElementById('leaderboard-button-text').textContent = config.leaderboard_button_text || defaultConfig.leaderboard_button_text;
    document.getElementById('leaderboard-button-text-final').textContent = config.leaderboard_button_text || defaultConfig.leaderboard_button_text;
    document.getElementById('verify-button-text').textContent = config.verify_button_text || defaultConfig.verify_button_text;
    document.getElementById('next-button-text').textContent = config.next_button_text || defaultConfig.next_button_text;
    document.getElementById('restart-button-text').textContent = config.restart_button_text || defaultConfig.restart_button_text;

    const startButton = document.getElementById('start-game-button');
    startButton.style.background = config.primary_action_color || defaultConfig.primary_action_color;
    startButton.style.fontSize = `${baseSize * 1.1}px`;

    const hintButton = document.getElementById('hint-button');
    hintButton.style.fontSize = `${baseSize * 1.1}px`;

    const verifyButton = document.getElementById('verify-button');
    verifyButton.style.background = config.primary_action_color || defaultConfig.primary_action_color;
    verifyButton.style.fontSize = `${baseSize * 1.1}px`;

    const nextButton = document.getElementById('next-button');
    nextButton.style.background = config.secondary_action_color || defaultConfig.secondary_action_color;
    nextButton.style.fontSize = `${baseSize * 1.1}px`;

    const leaderboardButtons = document.querySelectorAll('.leaderboard-button');
    leaderboardButtons.forEach(btn => {
        btn.style.background = config.secondary_action_color || defaultConfig.secondary_action_color;
        btn.style.fontSize = `${baseSize * 1.1}px`;
    });

    const phraseDisplay = document.getElementById('phrase-display');
    phraseDisplay.style.color = config.text_color || defaultConfig.text_color;
    phraseDisplay.style.fontSize = `${baseSize * 1.3}px`;

    const answerInput = document.getElementById('answer-input');
    answerInput.style.fontSize = `${baseSize * 1.1}px`;

    const nameInput = document.getElementById('player-name-input');
    nameInput.style.fontSize = `${baseSize * 1.1}px`;

    document.querySelectorAll('.score-label').forEach(el => {
        el.style.fontSize = `${baseSize * 0.85}px`;
    });

    document.querySelectorAll('.score-value').forEach(el => {
        el.style.color = config.secondary_action_color || defaultConfig.secondary_action_color;
        el.style.fontSize = `${baseSize * 1.5}px`;
    });
}

if (window.elementSdk) {
    window.elementSdk.init({
        defaultConfig,
        onConfigChange,
        mapToCapabilities: (config) => ({
            recolorables: [
                {
                    get: () => config.background_color || defaultConfig.background_color,
                    set: (value) => {
                        config.background_color = value;
                        window.elementSdk.setConfig({ background_color: value });
                    }
                },
                {
                    get: () => config.card_color || defaultConfig.card_color,
                    set: (value) => {
                        config.card_color = value;
                        window.elementSdk.setConfig({ card_color: value });
                    }
                },
                {
                    get: () => config.text_color || defaultConfig.text_color,
                    set: (value) => {
                        config.text_color = value;
                        window.elementSdk.setConfig({ text_color: value });
                    }
                },
                {
                    get: () => config.primary_action_color || defaultConfig.primary_action_color,
                    set: (value) => {
                        config.primary_action_color = value;
                        window.elementSdk.setConfig({ primary_action_color: value });
                    }
                },
                {
                    get: () => config.secondary_action_color || defaultConfig.secondary_action_color,
                    set: (value) => {
                        config.secondary_action_color = value;
                        window.elementSdk.setConfig({ secondary_action_color: value });
                    }
                }
            ],
            borderables: [],
            fontEditable: {
                get: () => config.font_family || defaultConfig.font_family,
                set: (value) => {
                    config.font_family = value;
                    window.elementSdk.setConfig({ font_family: value });
                }
            },
            fontSizeable: {
                get: () => config.font_size || defaultConfig.font_size,
                set: (value) => {
                    config.font_size = value;
                    window.elementSdk.setConfig({ font_size: value });
                }
            }
        }),
        mapToEditPanelValues: (config) => new Map([
            ["game_title", config.game_title || defaultConfig.game_title],
            ["welcome_text", config.welcome_text || defaultConfig.welcome_text],
            ["instructions", config.instructions || defaultConfig.instructions],
            ["correct_message", config.correct_message || defaultConfig.correct_message],
            ["incorrect_message", config.incorrect_message || defaultConfig.incorrect_message],
            ["timeout_message", config.timeout_message || defaultConfig.timeout_message],
            ["hint_button_text", config.hint_button_text || defaultConfig.hint_button_text],
            ["verify_button_text", config.verify_button_text || defaultConfig.verify_button_text],
            ["next_button_text", config.next_button_text || defaultConfig.next_button_text],
            ["restart_button_text", config.restart_button_text || defaultConfig.restart_button_text],
            ["start_button_text", config.start_button_text || defaultConfig.start_button_text],
            ["leaderboard_button_text", config.leaderboard_button_text || defaultConfig.leaderboard_button_text]
        ])
    });
}

if (window.dataSdk) {
    window.dataSdk.init(dataHandler);
}