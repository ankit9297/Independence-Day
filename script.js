// 1. Matrix Background Effect (Tricolor Matrix)
const canvas = document.getElementById('matrixCanvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const chars = '🇮🇳01🇮🇳 freedom 1947 2026 VANDE MATARAM JAI HIND';
const fontSize = 14;
const columns = canvas.width / fontSize;
const drops = Array(Math.floor(columns)).fill(1);
const matrixColors = ['#FF9933', '#FFFFFF', '#138808'];

function drawMatrix() {
  ctx.fillStyle = 'rgba(5, 7, 10, 0.1)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.font = fontSize + 'px monospace';
  for (let i = 0; i < drops.length; i++) {
    const text = chars.charAt(Math.floor(Math.random() * chars.length));
    ctx.fillStyle = matrixColors[Math.floor(Math.random() * matrixColors.length)];
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);

    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i]++;
  }
}
setInterval(drawMatrix, 40);

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});


// 2. Quiz Questions & State Tracking
const quizQuestions = [
  {
    q: "Who designed the original draft of the Indian Tricolor Flag in 1921?",
    options: ["1. Mahatma Gandhi", "2. Pingali Venkayya", "3. Bhikaiji Cama", "4. Rabindranath Tagore"],
    answer: "2"
  },
  {
    q: "In which year was the current 24-spoke Ashoka Chakra Tricolor adopted by the Constituent Assembly?",
    options: ["1. 1931", "2. 1942", "3. 1947", "4. 1950"],
    answer: "3"
  },
  {
    q: "What does the 24 spokes of the Ashoka Chakra represent?",
    options: ["1. 24 States", "2. 24 Hours of Progress & Duty", "3. 24 Freedom Fighters", "4. 24 Princely States"],
    answer: "2"
  },
  {
    q: "Who gave the iconic quote 'Swaraj is my birthright and I shall have it!'?",
    options: ["1. Bal Gangadhar Tilak", "2. Bhagat Singh", "3. Subhash Chandra Bose", "4. Jawaharlal Nehru"],
    answer: "1"
  }
];

let inQuizMode = false;
let currentQuestionIndex = 0;
let quizScore = 0;


// 3. Command Processor & Interactive Logic
const input = document.getElementById('cliInput');
const output = document.getElementById('output');
const terminalBody = document.getElementById('terminalBody');

const commands = {
  help: `Available Commands:
  • <span class="cmd-highlight">flags</span>       : Display evolution of Indian Flags (1906 - 2026)
  • <span class="cmd-highlight">flag [year]</span> : View detailed flag specs (e.g. 'flag 1947')
  • <span class="cmd-highlight">heroes</span>      : List freedom movement revolutionaries
  • <span class="cmd-highlight">quote</span>       : Print an inspirational freedom quote
  • <span class="cmd-highlight">quiz</span>        : Start interactive Freedom Struggle Quiz
  • <span class="cmd-highlight">clear</span>       : Clear terminal screen`,

  flags: `🇮🇳 Historical Flag Timeline:
  [1] 1906 — Calcutta Flag
  [2] 1907 — Berlin Committee Flag
  [3] 1917 — Home Rule Flag
  [4] 1921 — Pingali Venkayya Charkha Flag
  [5] 1931 — Swaraj Tricolor
  [6] 1947-2026 — Official Tiranga (National Flag)
  
  Type 'flag [year]' for detailed specifications.`,

  heroes: `⭐ Architects of Freedom:
  • Mahatma Gandhi      - Pioneer of Satyagraha & Non-Violence
  • Bhagat Singh        - Revolutionary Hero (Shaheed-e-Azam)
  • Netaji Subhash Bose - Commander of Indian National Army (INA)
  • Sardar Patel        - Unified 560+ Princely States into India
  • Sarojini Naidu      - Nightingale of India & Women Rights Champion`,

  quote: function() {
    const q = [
      '"Swaraj is my birthright and I shall have it!" — Bal Gangadhar Tilak',
      '"Give me blood, and I shall give you freedom!" — Subhash Chandra Bose',
      '"Inquilab Zindabad!" — Bhagat Singh',
      '"At the stroke of the midnight hour, India will awake to life and freedom." — Jawaharlal Nehru'
    ];
    return q[Math.floor(Math.random() * q.length)];
  }
};

const flagDetails = {
  "1906": "1906 Flag: Three horizontal bands (Green, Yellow, Red) with eight lotus flowers and 'Vande Mataram'.",
  "1907": "1907 Flag: Hoisted in Stuttgart by Madame Cama; featured seven stars representing Saptarishi.",
  "1917": "1917 Flag: Home Rule flag with 5 red and 4 green stripes, Union Jack, and Saptarishi stars.",
  "1921": "1921 Flag: Designed by Pingali Venkayya featuring red/green stripes and Mahatma Gandhi's Charkha.",
  "1931": "1931 Flag: Official Swaraj tricolor (Saffron, White, Green) with central spinning wheel.",
  "1947": "1947-2026 Flag: Adopted July 22, 1947. Saffron, White, Green with 24-spoke navy blue Ashoka Chakra. Unchanged through 2026!"
};

// Start Quiz Session
function startQuiz() {
  inQuizMode = true;
  currentQuestionIndex = 0;
  quizScore = 0;
  printOutput(`<span class="gold-text">🎮 Freedom Struggle Quiz Started! Type option number (1-4) or 'exit' to quit.</span>`);
  showQuestion();
}

function showQuestion() {
  const item = quizQuestions[currentQuestionIndex];
  let text = `<br><strong style="color: #FF9933;">Question ${currentQuestionIndex + 1} of ${quizQuestions.length}:</strong> ${item.q}<br>`;
  item.options.forEach(opt => {
    text += `<div style="padding-left: 15px;">${opt}</div>`;
  });
  text += `<span class="cmd-highlight">Enter answer (1-4):</span>`;
  printOutput(text);
}

// Process Input Line
input.addEventListener('keydown', function(e) {
  if (e.key === 'Enter') {
    const rawVal = input.value.trim();
    const val = rawVal.toLowerCase();
    input.value = '';

    if (!rawVal) return;

    printOutput(`<span class="prompt">guest@india:~$</span> ${rawVal}`);

    // If currently inside quiz game mode
    if (inQuizMode) {
      if (val === 'exit') {
        inQuizMode = false;
        printOutput(`<span class="error-text">Quiz exited. Type 'help' for standard commands.</span>`);
        return;
      }

      const item = quizQuestions[currentQuestionIndex];
      if (val === item.answer) {
        quizScore++;
        printOutput(`<span class="success-text">✔ Correct Answer!</span>`);
      } else {
        printOutput(`<span class="error-text">✘ Wrong. Correct option was (${item.answer}).</span>`);
      }

      currentQuestionIndex++;
      if (currentQuestionIndex < quizQuestions.length) {
        showQuestion();
      } else {
        printOutput(`<br><span class="gold-text">🏆 Quiz Finished! Final Score: ${quizScore}/${quizQuestions.length}</span>`);
        if (quizScore === quizQuestions.length) {
          printOutput(`<span class="success-text">Perfect score! Jai Hind! 🇮🇳</span>`);
        }
        inQuizMode = false;
      }
      return;
    }

    // Standard CLI Commands
    if (val === 'clear') {
      output.innerHTML = '';
      return;
    }

    if (val === 'quiz') {
      startQuiz();
      return;
    }

    if (val.startsWith('flag ')) {
      const year = val.split(' ')[1];
      if (flagDetails[year]) {
        printOutput(`<span class="success-text">${flagDetails[year]}</span>`);
      } else {
        printOutput(`<span class="error-text">Unknown year. Available: 1906, 1907, 1917, 1921, 1931, 1947</span>`);
      }
      return;
    }

    if (commands[val]) {
      const res = typeof commands[val] === 'function' ? commands[val]() : commands[val];
      printOutput(res);
    } else {
      printOutput(`<span class="error-text">Command not recognized: '${rawVal}'. Type <span class="cmd-highlight">help</span> for commands.</span>`);
    }
  }
});

function printOutput(htmlContent) {
  const div = document.createElement('div');
  div.className = 'output-block';
  div.innerHTML = htmlContent;
  output.appendChild(div);
  terminalBody.scrollTop = terminalBody.scrollHeight;
}