const menuButton = document.querySelector('.menu-button');
const navLinks = document.querySelector('.nav-links');

menuButton.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.textContent = isOpen ? 'Close' : 'Menu';
});

navLinks.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = 'Menu';
});

document.querySelector('#year').textContent = new Date().getFullYear();

const themeToggle = document.querySelector('.theme-toggle');
const savedTheme = localStorage.getItem('portfolio-theme');

if (savedTheme) {
  document.documentElement.dataset.theme = savedTheme;
}

function updateThemeButton() {
  const isLight = document.documentElement.dataset.theme === 'light';
  themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark theme' : 'Switch to light theme');
  themeToggle.title = isLight ? 'Switch to dark theme' : 'Switch to light theme';
  themeToggle.querySelector('.theme-icon').textContent = isLight ? '◑' : '◐';
}

updateThemeButton();

themeToggle.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  if (nextTheme === 'dark') {
    delete document.documentElement.dataset.theme;
  } else {
    document.documentElement.dataset.theme = 'light';
  }
  localStorage.setItem('portfolio-theme', nextTheme);
  updateThemeButton();
});

const chatbotToggle = document.querySelector('.chatbot-toggle');
const chatbotPanel = document.querySelector('.chatbot-panel');
const chatbotClose = document.querySelector('.chatbot-close');
const chatbotForm = document.querySelector('.chatbot-form');
const chatbotInput = document.querySelector('#chatbot-input');
const chatbotMessages = document.querySelector('.chatbot-messages');

function openChatbot() {
  chatbotPanel.hidden = false;
  chatbotToggle.setAttribute('aria-expanded', 'true');
  chatbotToggle.setAttribute('aria-label', 'Close chatbot');
  window.setTimeout(() => chatbotInput.focus(), 0);
}

function closeChatbot() {
  chatbotPanel.hidden = true;
  chatbotToggle.setAttribute('aria-expanded', 'false');
  chatbotToggle.setAttribute('aria-label', 'Open chatbot');
  chatbotToggle.focus();
}

chatbotToggle.addEventListener('click', () => {
  if (chatbotPanel.hidden) openChatbot();
  else closeChatbot();
});
chatbotClose.addEventListener('click', closeChatbot);

function addChatMessage(text, role) {
  const message = document.createElement('div');
  message.className = `chat-message ${role}`;
  message.textContent = text;
  chatbotMessages.appendChild(message);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function answerPortfolioQuestion(question) {
  const text = question.toLowerCase();

  if (/name|who (are|is) (you|he)|about gunal|tell.*about yourself/.test(text)) {
    return 'Gunal S is an entry-level AI / Machine Learning Engineer from Krishnagiri, Tamil Nadu.';
  }
  if (/email|mail|contact/.test(text)) {
    return 'Email Gunal at gunalsssg@gmail.com or call +91 63796 11874.';
  }
  if (/phone|mobile|number|call/.test(text)) {
    return 'Gunal’s phone number is +91 63796 11874.';
  }
  if (/linked.?in/.test(text)) {
    return 'Gunal’s LinkedIn profile is linkedin.com/in/gunal-ssg.';
  }
  if (/github|git hub|repository|repositories/.test(text)) {
    return 'Gunal’s GitHub is github.com/gunal1805. Featured projects include the AI Assessment Evaluator, PDF Document Q&A app, and Food Value Predictor.';
  }
  if (/project|portfolio|work/.test(text)) {
    return 'Featured projects are the AI Assessment Personalized Learning Evaluator using Gemini and RAG, a Streamlit PDF Document Q&A application, and a location-based Food Value Predictor.';
  }
  if (/assessment|evaluator|grading|rubric/.test(text)) {
    return 'The AI Assessment Evaluator grades descriptive answers against teacher rubrics, identifies learning gaps, provides criterion-level reasoning, and generates targeted practice questions.';
  }
  if (/document|pdf|chatbot|rag/.test(text)) {
    return 'Gunal built PDF document Q&A applications using Gemini embeddings, Retrieval-Augmented Generation, and Streamlit.';
  }
  if (/food|predictor/.test(text)) {
    return 'The Food Value Predictor is a JavaScript project that estimates food and everyday item values for a selected location.';
  }
  if (/skill|technology|tech stack|python|tensorflow|scikit|gemini|llm|machine learning/.test(text)) {
    return 'Gunal’s core skills include Python, Scikit-learn, TensorFlow, Machine Learning, Generative AI, LLMs, RAG, the Gemini API, IoT, and embedded systems.';
  }
  if (/education|degree|college|b\.e|ece|engineering|graduate/.test(text)) {
    return 'Gunal completed a B.E. in Electronics and Communication Engineering in 2026.';
  }
  if (/internship|experience|intern/.test(text)) {
    return 'Gunal has experience as a Machine Learning Developer intern and has built hands-on AI, RAG, IoT, and embedded systems projects.';
  }
  if (/location|where|based|live/.test(text)) {
    return 'Gunal is based in Krishnagiri, Tamil Nadu.';
  }
  if (/relocate|relocation|chennai|bengaluru|bangalore|hyderabad|remote/.test(text)) {
    return 'Gunal is open to relocation to Chennai, Bengaluru, Hyderabad, or remote positions.';
  }
  if (/available|join|notice|immediate/.test(text)) {
    return 'Gunal is available to join immediately and is open to entry-level AI / Machine Learning engineering opportunities.';
  }
  if (/hire|job|opportunity|role|career/.test(text)) {
    return 'Gunal is seeking entry-level AI / Machine Learning Engineer roles involving Python, Machine Learning, Generative AI, LLMs, RAG, or IoT.';
  }
  if (/hello|hi\b|hey|good morning|good evening/.test(text)) {
    return 'Hello! I can tell you about Gunal’s skills, projects, education, internship experience, contact details, and job availability.';
  }
  if (/thank/.test(text)) {
    return 'You’re welcome. You can also email Gunal at gunalsssg@gmail.com.';
  }

  return 'I can answer about Gunal’s background, degree, internship experience, AI and Python skills, Generative AI projects, RAG experience, location, relocation preferences, availability, and contact details.';
}

chatbotForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const question = chatbotInput.value.trim();
  if (!question) return;

  addChatMessage(question, 'user');
  chatbotInput.value = '';
  window.setTimeout(() => {
    addChatMessage(answerPortfolioQuestion(question), 'assistant');
  }, 320);
});

const terminalCommand = document.querySelector('#terminal-command');
const terminalOutput = document.querySelector('#terminal-output');

if (terminalCommand && terminalOutput) {
  const terminalScenes = [
    {
      command: 'python train_assessment_model.py',
      output: ['Loading training dataset...', 'Vectorizing subject PDF with Gemini embeddings...', 'Retrieving relevant context with RAG...', '✓ Assessment pipeline ready']
    },
    {
      command: 'streamlit run document_qa.py',
      output: ['Starting Streamlit server...', 'Indexing PDF documents...', 'Ready for natural language questions...', '✓ Document chat is live']
    },
    {
      command: 'python predict_food_value.py --location',
      output: ['Reading location data...', 'Loading prediction model...', 'Comparing local item values...', '✓ Estimate generated: ₹1,240']
    }
  ];

  let sceneIndex = 0;

  function renderTerminalScene() {
    const scene = terminalScenes[sceneIndex];
    terminalCommand.textContent = '';
    terminalOutput.innerHTML = '';

    let characterIndex = 0;
    const typeCommand = window.setInterval(() => {
      terminalCommand.textContent += scene.command[characterIndex] || '';
      characterIndex += 1;
      if (characterIndex > scene.command.length) {
        window.clearInterval(typeCommand);
        scene.output.forEach((line, index) => {
          window.setTimeout(() => {
            const outputLine = document.createElement('p');
            outputLine.textContent = line;
            if (line.startsWith('✓')) outputLine.className = 'success';
            terminalOutput.appendChild(outputLine);
          }, index * 230);
        });
      }
    }, 32);

    sceneIndex = (sceneIndex + 1) % terminalScenes.length;
  }

  window.setInterval(renderTerminalScene, 5200);
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;

if (!reducedMotion) {
  document.querySelectorAll('.project, .section-heading, .about-content, .contact').forEach((element) => {
    element.classList.add('reveal');
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
}

if (finePointer && !reducedMotion) {
  const glow = document.querySelector('.cursor-glow');
  document.body.classList.add('pointer-active');

  window.addEventListener('pointermove', (event) => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  });

  document.querySelectorAll('.project').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${y * -3}deg) rotateY(${x * 3}deg) translateY(-2px)`;
    });

    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    });
  });
}

if (!reducedMotion) {
  const canvas = document.querySelector('#tech-field');
  const context = canvas.getContext('2d');
  const code = '0101<>/{}[]()=+*;constletdefreturnAIMLRAGLLMTENSORFLOWPYTHON';
  let columns = [];
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;

  window.addEventListener('pointermove', (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
  });

  function resizeField() {
    const ratio = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);

    const columnWidth = window.innerWidth < 760 ? 34 : 24;
    columns = Array.from({ length: Math.ceil(window.innerWidth / columnWidth) }, (_, index) => ({
      x: index * columnWidth + 8,
      y: Math.random() * window.innerHeight,
      speed: 0.55 + Math.random() * 1.25,
      length: 7 + Math.floor(Math.random() * 12),
      offset: Math.floor(Math.random() * 20)
    }));
  }

  function drawField() {
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);

    context.font = '10px Consolas, monospace';
    context.textAlign = 'left';

    for (const column of columns) {
      const mouseDistance = Math.abs(column.x - mouseX);
      const mouseInfluence = mouseDistance < 210 ? 1 - mouseDistance / 210 : 0;

      for (let index = 0; index < column.length; index += 1) {
        const y = column.y - index * 18;
        if (y < -20 || y > window.innerHeight + 20) continue;

        const symbolIndex = Math.abs(Math.floor(y / 18 + column.offset + index));
        const symbol = code[symbolIndex % code.length];
        const distanceToMouse = Math.hypot(column.x - mouseX, y - mouseY);
        const bright = distanceToMouse < 150;
        const alpha = (1 - index / column.length) * (bright ? 0.48 : 0.16 + mouseInfluence * 0.11);

        context.fillStyle = bright
          ? `rgba(182, 239, 112, ${Math.max(alpha, 0.36)})`
          : `rgba(100, 219, 232, ${alpha})`;
        context.fillText(symbol, column.x + mouseInfluence * 4, y);
      }

      column.y += column.speed;
      if (column.y - column.length * 18 > window.innerHeight) {
        column.y = -Math.random() * 260;
        column.speed = 0.55 + Math.random() * 1.25;
        column.length = 7 + Math.floor(Math.random() * 12);
      }
    }

    const glow = context.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, 220);
    glow.addColorStop(0, 'rgba(100, 219, 232, 0.075)');
    glow.addColorStop(0.48, 'rgba(100, 219, 232, 0.025)');
    glow.addColorStop(1, 'rgba(100, 219, 232, 0)');
    context.fillStyle = glow;
    context.fillRect(mouseX - 220, mouseY - 220, 440, 440);

    requestAnimationFrame(drawField);
  }

  resizeField();
  window.addEventListener('resize', resizeField);
  requestAnimationFrame(drawField);
}

if (finePointer && !reducedMotion) {
  const hero = document.querySelector('.hero');
  const codeStage = document.querySelector('.code-stage');

  hero.addEventListener('pointermove', (event) => {
    if (!codeStage) return;
    const rect = hero.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    codeStage.style.transform = `rotate(-2deg) translate(${x * 18}px, ${y * 12}px)`;
  });

  hero.addEventListener('pointerleave', () => {
    if (codeStage) codeStage.style.transform = 'rotate(-2deg)';
  });
}
