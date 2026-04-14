/**
 * Interactive Quiz System
 * A modern, feature-rich quiz application
 */

// ========================================
// DATA: Question Bank
// ========================================
const questionBank = [
    // HTML Questions
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyper Transfer Markup Language",
            "Home Tool Markup Language"
        ],
        correct: 0,
        category: "html",
        difficulty: "easy"
    },
    {
        question: "Which HTML tag is used for the largest heading?",
        options: ["<h6>", "<h1>", "<heading>", "<head>"],
        correct: 1,
        category: "html",
        difficulty: "easy"
    },
    {
        question: "Which HTML attribute is used to define inline styles?",
        options: ["class", "styles", "style", "font"],
        correct: 2,
        category: "html",
        difficulty: "easy"
    },
    {
        question: "What is the correct way to link an external JavaScript file?",
        options: [
            "<script href='script.js'>",
            "<script src='script.js'>",
            "<js src='script.js'>",
            "<link js='script.js'>"
        ],
        correct: 1,
        category: "html",
        difficulty: "medium"
    },
    {
        question: "Which tag is used for creating a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        correct: 1,
        category: "html",
        difficulty: "easy"
    },
    {
        question: "What is the correct HTML for creating a checkbox?",
        options: [
            "<input type='check'>",
            "<checkbox>",
            "<input type='checkbox'>",
            "<check>"
        ],
        correct: 2,
        category: "html",
        difficulty: "easy"
    },
    {
        question: "What is the purpose of the 'alt' attribute in img tags?",
        options: [
            "Sets image size",
            "Provides alternative text for accessibility",
            "Adds animation",
            "Links to another page"
        ],
        correct: 1,
        category: "html",
        difficulty: "easy"
    },
    {
        question: "Which HTML element is used to define important text?",
        options: ["<b>", "<strong>", "<i>", "<em>"],
        correct: 1,
        category: "html",
        difficulty: "medium"
    },

    // CSS Questions
    {
        question: "Which CSS property is used to change text color?",
        options: ["text-color", "font-color", "color", "text-style"],
        correct: 2,
        category: "css",
        difficulty: "easy"
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheets",
            "Creative Style Sheets",
            "Cascading Style Sheets",
            "Colorful Style Sheets"
        ],
        correct: 2,
        category: "css",
        difficulty: "easy"
    },
    {
        question: "What is the correct CSS syntax?",
        options: [
            "body:color=black;",
            "body {color: black;}",
            "{body:color=black;}",
            "body {color: black}"
        ],
        correct: 1,
        category: "css",
        difficulty: "medium"
    },
    {
        question: "Which CSS property is used to make a flex container?",
        options: [
            "display: flexbox",
            "display: flex",
            "display: block",
            "display: inline"
        ],
        correct: 1,
        category: "css",
        difficulty: "medium"
    },
    {
        question: "Which CSS property controls the text size?",
        options: ["text-size", "font-style", "font-size", "text-style"],
        correct: 2,
        category: "css",
        difficulty: "easy"
    },
    {
        question: "What does the 'z-index' property do in CSS?",
        options: [
            "Changes text size",
            "Controls element stacking order",
            "Sets zoom level",
            "Adds animation"
        ],
        correct: 1,
        category: "css",
        difficulty: "medium"
    },
    {
        question: "Which CSS selector has the highest specificity?",
        options: ["element", "class", "id", "universal"],
        correct: 2,
        category: "css",
        difficulty: "medium"
    },
    {
        question: "What is the CSS Box Model?",
        options: [
            "A JavaScript framework",
            "Content + padding + border + margin",
            "A layout system",
            "An animation technique"
        ],
        correct: 1,
        category: "css",
        difficulty: "medium"
    },

    // JavaScript Questions
    {
        question: "What is JavaScript primarily used for?",
        options: [
            "Styling web pages",
            "Creating database schemas",
            "Adding interactivity to web pages",
            "Defining web page structure"
        ],
        correct: 2,
        category: "javascript",
        difficulty: "easy"
    },
    {
        question: "How do you declare a variable in JavaScript?",
        options: ["variable x = 5", "v x = 5", "let x = 5", "int x = 5"],
        correct: 2,
        category: "javascript",
        difficulty: "easy"
    },
    {
        question: "What is the output of: console.log(typeof [])?",
        options: ["array", "object", "list", "undefined"],
        correct: 1,
        category: "javascript",
        difficulty: "medium"
    },
    {
        question: "What does DOM stand for in web development?",
        options: [
            "Document Object Model",
            "Data Object Mode",
            "Digital Option Manager",
            "Document Orientation Model"
        ],
        correct: 0,
        category: "javascript",
        difficulty: "medium"
    },
    {
        question: "Which method is used to add an element to the end of an array?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        correct: 0,
        category: "javascript",
        difficulty: "easy"
    },
    {
        question: "What is a closure in JavaScript?",
        options: [
            "A way to close the browser",
            "A function with access to its outer scope",
            "A method to end loops",
            "A type of error"
        ],
        correct: 1,
        category: "javascript",
        difficulty: "hard"
    },
    {
        question: "What does 'async' do in JavaScript?",
        options: [
            "Makes code run synchronously",
            "Allows asynchronous execution",
            "Creates a new thread",
            "Disables error handling"
        ],
        correct: 1,
        category: "javascript",
        difficulty: "hard"
    },
    {
        question: "Which method creates a new array with filtered elements?",
        options: ["map()", "filter()", "reduce()", "forEach()"],
        correct: 1,
        category: "javascript",
        difficulty: "medium"
    }
];

// ========================================
// STATE MANAGEMENT
// ========================================
const state = {
    questions: [],
    currentIndex: 0,
    score: 0,
    streak: 0,
    maxStreak: 0,
    category: 'all',
    isAnswered: false,
    settings: {
        timeLimit: 15,
        questionCount: 5,
        soundEnabled: true
    }
};

// ========================================
// DOM ELEMENTS
// ========================================
const elements = {
    // Screens
    categoryScreen: document.getElementById('category-screen'),
    quizScreen: document.getElementById('quiz-screen'),
    resultsScreen: document.getElementById('results-screen'),
    
    // Quiz elements
    questionText: document.getElementById('question-text'),
    optionsContainer: document.getElementById('options-container'),
    currentNum: document.getElementById('current-num'),
    totalNum: document.getElementById('total-num'),
    progressFill: document.getElementById('quiz-progress'),
    liveScore: document.getElementById('live-score'),
    streakDisplay: document.getElementById('streak-display'),
    streakCount: document.getElementById('streak-count'),
    timer: document.getElementById('timer'),
    timerContainer: document.getElementById('timer-container'),
    difficultyTag: document.getElementById('difficulty-tag'),
    categoryTag: document.getElementById('category-tag'),
    skipBtn: document.getElementById('skip-btn'),
    
    // Results elements
    finalScore: document.getElementById('final-score'),
    totalQuestions: document.getElementById('total-questions'),
    resultsMessage: document.getElementById('results-message'),
    resultsIcon: document.getElementById('results-icon'),
    scoreCircle: document.getElementById('score-circle'),
    correctCount: document.getElementById('correct-count'),
    incorrectCount: document.getElementById('incorrect-count'),
    maxStreakResult: document.getElementById('max-streak-result'),
    leaderboardList: document.getElementById('leaderboard-list'),
    
    // Stats elements
    totalPlayed: document.getElementById('total-played'),
    bestStreak: document.getElementById('best-streak'),
    highScoreDisplay: document.getElementById('high-score-display'),
    
    // Settings
    settingsModal: document.getElementById('settings-modal'),
    settingsToggle: document.getElementById('settings-toggle'),
    closeSettings: document.getElementById('close-settings'),
    timeLimit: document.getElementById('time-limit'),
    timeValue: document.getElementById('time-value'),
    questionCount: document.getElementById('question-count'),
    countValue: document.getElementById('count-value'),
    soundToggle: document.getElementById('sound-toggle'),
    saveSettings: document.getElementById('save-settings'),
    clearData: document.getElementById('clear-data'),
    
    // Buttons
    playAgainBtn: document.getElementById('play-again-btn'),
    changeCategoryBtn: document.getElementById('change-category-btn'),
    
    // Toast
    toast: document.getElementById('toast')
};

// ========================================
// LOCAL STORAGE
// ========================================
const storage = {
    get(key) {
        return JSON.parse(localStorage.getItem(key) || 'null');
    },
    set(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    },
    getSettings() {
        const saved = this.get('quizSettings');
        if (saved) {
            state.settings = { ...state.settings, ...saved };
        }
    },
    saveSettings() {
        this.set('quizSettings', state.settings);
    },
    getStats() {
        return this.get('quizStats') || { totalPlayed: 0, bestStreak: 0, highScore: 0 };
    },
    saveStats(stats) {
        this.set('quizStats', stats);
    },
    getLeaderboard() {
        return this.get('quizLeaderboard') || [];
    },
    saveScore(score) {
        const leaderboard = this.getLeaderboard();
        leaderboard.push(score);
        leaderboard.sort((a, b) => b.score - a.score);
        if (leaderboard.length > 10) leaderboard.length = 10;
        this.set('quizLeaderboard', leaderboard);
    },
    clearAll() {
        localStorage.removeItem('quizSettings');
        localStorage.removeItem('quizStats');
        localStorage.removeItem('quizLeaderboard');
    }
};

// ========================================
// INITIALIZATION
// ========================================
function init() {
    storage.getSettings();
    updateStats();
    setupEventListeners();
    setupCategoryButtons();
    loadSettingsValues();
}

function setupEventListeners() {
    // Settings
    elements.settingsToggle.addEventListener('click', () => showModal(elements.settingsModal));
    elements.closeSettings.addEventListener('click', () => hideModal(elements.settingsModal));
    elements.settingsModal.addEventListener('click', (e) => {
        if (e.target === elements.settingsModal) hideModal(elements.settingsModal);
    });
    
    // Settings controls
    elements.timeLimit.addEventListener('input', (e) => {
        elements.timeValue.textContent = e.target.value + 's';
    });
    elements.questionCount.addEventListener('input', (e) => {
        elements.countValue.textContent = e.target.value;
    });
    
    elements.saveSettings.addEventListener('click', saveSettingsHandler);
    elements.clearData.addEventListener('click', clearDataHandler);
    
    // Quiz controls
    elements.skipBtn.addEventListener('click', skipQuestion);
    
    // Results
    elements.playAgainBtn.addEventListener('click', playAgain);
    elements.changeCategoryBtn.addEventListener('click', goToCategories);
}

function setupCategoryButtons() {
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            startQuiz(category);
        });
    });
}

function loadSettingsValues() {
    elements.timeLimit.value = state.settings.timeLimit;
    elements.timeValue.textContent = state.settings.timeLimit + 's';
    elements.questionCount.value = state.settings.questionCount;
    elements.countValue.textContent = state.settings.questionCount;
    elements.soundToggle.checked = state.settings.soundEnabled;
}

// ========================================
// QUIZ LOGIC
// ========================================
function startQuiz(category) {
    state.category = category;
    state.currentIndex = 0;
    state.score = 0;
    state.streak = 0;
    state.maxStreak = 0;
    state.isAnswered = false;
    
    // Filter and shuffle questions
    let questions = category === 'all' 
        ? [...questionBank] 
        : questionBank.filter(q => q.category === category);
    
    questions = shuffleArray(questions).slice(0, state.settings.questionCount);
    state.questions = questions;
    
    // Show quiz screen
    showScreen('quiz');
    elements.totalNum.textContent = questions.length;
    
    loadQuestion();
}

function loadQuestion() {
    const question = state.questions[state.currentIndex];
    state.isAnswered = false;
    
    // Update UI
    elements.currentNum.textContent = state.currentIndex + 1;
    elements.questionText.textContent = question.question;
    elements.liveScore.textContent = state.score;
    elements.categoryTag.textContent = question.category.toUpperCase();
    
    // Difficulty tag
    elements.difficultyTag.textContent = question.difficulty;
    elements.difficultyTag.className = `difficulty-tag ${question.difficulty}`;
    
    // Progress bar
    const progress = ((state.currentIndex + 1) / state.questions.length) * 100;
    elements.progressFill.style.width = progress + '%';
    
    // Clear and create options
    elements.optionsContainer.innerHTML = '';
    question.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option;
        btn.addEventListener('click', () => selectAnswer(index));
        elements.optionsContainer.appendChild(btn);
    });
    
    // Reset timer
    startTimer();
}

function selectAnswer(index) {
    if (state.isAnswered) return;
    state.isAnswered = true;
    
    clearInterval(state.timer);
    
    const question = state.questions[state.currentIndex];
    const options = elements.optionsContainer.querySelectorAll('.option-btn');
    
    if (index === question.correct) {
        // Correct answer
        state.score++;
        state.streak++;
        if (state.streak > state.maxStreak) state.maxStreak = state.streak;
        
        options[index].classList.add('correct');
        elements.liveScore.textContent = state.score;
        
        if (state.streak >= 2) {
            elements.streakDisplay.classList.remove('hidden');
            elements.streakCount.textContent = state.streak;
        }
    } else {
        // Incorrect answer
        state.streak = 0;
        elements.streakDisplay.classList.add('hidden');
        
        options[index].classList.add('incorrect');
        options[question.correct].classList.add('correct');
    }
    
    // Disable all options
    options.forEach(opt => opt.disabled = true);
    
    // Next question after delay
    setTimeout(() => {
        nextQuestion();
    }, 1500);
}

function nextQuestion() {
    state.currentIndex++;
    
    if (state.currentIndex >= state.questions.length) {
        showResults();
    } else {
        loadQuestion();
    }
}

function skipQuestion() {
    if (state.isAnswered) return;
    
    clearInterval(state.timer);
    state.streak = 0;
    elements.streakDisplay.classList.add('hidden');
    
    // Show correct answer
    const question = state.questions[state.currentIndex];
    const options = elements.optionsContainer.querySelectorAll('.option-btn');
    options[question.correct].classList.add('correct');
    options.forEach(opt => opt.disabled = true);
    
    state.isAnswered = true;
    
    setTimeout(() => {
        nextQuestion();
    }, 1000);
}

// ========================================
// TIMER
// ========================================
let timerInterval;

function startTimer() {
    let timeLeft = state.settings.timeLimit;
    elements.timer.textContent = timeLeft;
    elements.timerContainer.classList.remove('warning');
    
    clearInterval(timerInterval);
    
    timerInterval = setInterval(() => {
        timeLeft--;
        elements.timer.textContent = timeLeft;
        
        if (timeLeft <= 5) {
            elements.timerContainer.classList.add('warning');
        }
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeUp();
        }
    }, 1000);
}

function handleTimeUp() {
    if (state.isAnswered) return;
    state.isAnswered = true;
    
    state.streak = 0;
    elements.streakDisplay.classList.add('hidden');
    
    const question = state.questions[state.currentIndex];
    const options = elements.optionsContainer.querySelectorAll('.option-btn');
    options[question.correct].classList.add('correct');
    options.forEach(opt => opt.disabled = true);
    
    setTimeout(() => {
        nextQuestion();
    }, 1500);
}

// ========================================
// RESULTS
// ========================================
function showResults() {
    clearInterval(timerInterval);
    
    const percentage = (state.score / state.questions.length) * 100;
    
    // Update stats
    const stats = storage.getStats();
    stats.totalPlayed++;
    if (state.maxStreak > stats.bestStreak) stats.bestStreak = state.maxStreak;
    if (state.score > stats.highScore) stats.highScore = state.score;
    storage.saveStats(stats);
    updateStats();
    
    // Save to leaderboard
    storage.saveScore({
        category: state.category,
        score: state.score,
        total: state.questions.length,
        date: Date.now()
    });
    
    // Update UI
    elements.finalScore.textContent = state.score;
    elements.totalQuestions.textContent = state.questions.length;
    elements.correctCount.textContent = state.score;
    elements.incorrectCount.textContent = state.questions.length - state.score;
    elements.maxStreakResult.textContent = state.maxStreak;
    
    // Message and icon
    if (percentage === 100) {
        elements.resultsMessage.textContent = "Perfect Score! You're Amazing! 🌟";
        elements.resultsIcon.textContent = "🏆";
        showConfetti();
    } else if (percentage >= 80) {
        elements.resultsMessage.textContent = "Great Job! Keep it up! 💪";
        elements.resultsIcon.textContent = "🎉";
    } else if (percentage >= 60) {
        elements.resultsMessage.textContent = "Good Effort! Keep Learning! 📚";
        elements.resultsIcon.textContent = "👍";
    } else {
        elements.resultsMessage.textContent = "Keep Practicing! You'll Get Better! 💯";
        elements.resultsIcon.textContent = "💪";
    }
    
    // Animate score circle
    const circumference = 2 * Math.PI * 45;
    const offset = circumference - (percentage / 100) * circumference;
    elements.scoreCircle.style.strokeDashoffset = offset;
    
    // Load leaderboard
    loadLeaderboard();
    
    showScreen('results');
}

function loadLeaderboard() {
    const leaderboard = storage.getLeaderboard();
    
    if (leaderboard.length === 0) {
        elements.leaderboardList.innerHTML = '<li style="text-align: center; color: var(--text-muted);">No scores yet. Play a quiz!</li>';
        return;
    }
    
    elements.leaderboardList.innerHTML = leaderboard.slice(0, 5).map((entry, i) => `
        <li>
            <span class="leaderboard-rank">${i + 1}</span>
            <span class="leaderboard-category">${entry.category.toUpperCase()}</span>
            <span class="leaderboard-score">${entry.score}/${entry.total}</span>
        </li>
    `).join('');
}

// ========================================
// SCREEN NAVIGATION
// ========================================
function showScreen(screenName) {
    elements.categoryScreen.classList.add('hidden');
    elements.quizScreen.classList.add('hidden');
    elements.resultsScreen.classList.add('hidden');
    
    switch (screenName) {
        case 'category':
            elements.categoryScreen.classList.remove('hidden');
            break;
        case 'quiz':
            elements.quizScreen.classList.remove('hidden');
            break;
        case 'results':
            elements.resultsScreen.classList.remove('hidden');
            break;
    }
}

function updateStats() {
    const stats = storage.getStats();
    elements.totalPlayed.textContent = stats.totalPlayed;
    elements.bestStreak.textContent = stats.bestStreak;
    elements.highScoreDisplay.textContent = stats.highScore;
}

// ========================================
// SETTINGS HANDLERS
// ========================================
function saveSettingsHandler() {
    state.settings.timeLimit = parseInt(elements.timeLimit.value);
    state.settings.questionCount = parseInt(elements.questionCount.value);
    state.settings.soundEnabled = elements.soundToggle.checked;
    
    storage.saveSettings();
    hideModal(elements.settingsModal);
    showToast('Settings saved!');
}

function clearDataHandler() {
    if (confirm('Reset all data? This will clear your stats and scores.')) {
        storage.clearAll();
        state.settings = { timeLimit: 15, questionCount: 5, soundEnabled: true };
        loadSettingsValues();
        updateStats();
        elements.leaderboardList.innerHTML = '<li style="text-align: center; color: var(--text-muted);">No scores yet. Play a quiz!</li>';
        hideModal(elements.settingsModal);
        showToast('All data cleared!');
    }
}

// ========================================
// BUTTON HANDLERS
// ========================================
function playAgain() {
    startQuiz(state.category);
}

function goToCategories() {
    showScreen('category');
}

// ========================================
// UTILITIES
// ========================================
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

function showModal(modal) {
    modal.classList.remove('hidden');
}

function hideModal(modal) {
    modal.classList.add('hidden');
}

function showToast(message) {
    const toast = elements.toast;
    toast.querySelector('.toast-message').textContent = message;
    toast.classList.remove('hidden');
    
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 2500);
}

function showConfetti() {
    const colors = ['#6366f1', '#f472b6', '#22c55e', '#f59e0b', '#ef4444'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 4000);
        }, i * 30);
    }
}

// ========================================
// START APP
// ========================================
document.addEventListener('DOMContentLoaded', init);