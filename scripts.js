const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");
const topicsList = document.getElementById("topicsList");
const topicSearch = document.getElementById("topicSearch");
const chatTitle = document.getElementById("chatTitle");
const typingIndicator = document.getElementById("typingIndicator");

const darkModeBtn = document.getElementById("darkModeBtn");
const clearBtn = document.getElementById("clearBtn");
const downloadBtn = document.getElementById("downloadBtn");

const languageSelect = document.getElementById("languageSelect");

const adminCodeInput = document.getElementById("adminCodeInput");
const adminBtn = document.getElementById("adminBtn");
const adminPanel = document.getElementById("adminPanel");
const viewMemoryBtn = document.getElementById("viewMemoryBtn");
const clearMemoryBtn = document.getElementById("clearMemoryBtn");
const exportMemoryBtn = document.getElementById("exportMemoryBtn");

let currentMode = "General Chat 🍓";
let adminMode = false;

const ADMIN_CODE = "Odie260181";

// ============================
// TOPICS
// ============================
const topics = [
  { name: "General Chat", emoji: "🍓" },
  { name: "Physics", emoji: "⚛️" },
  { name: "Biology", emoji: "🧬" },
  { name: "Mathematics", emoji: "🔢" },
  { name: "Programming", emoji: "💻" },
  { name: "Weather", emoji: "🌤️" },
  { name: "History", emoji: "🏛️" },
  { name: "Geography", emoji: "🌍" },
  { name: "Chemistry", emoji: "🧪" },
  { name: "Medicine", emoji: "🏥" },
  { name: "Psychology", emoji: "🧠" },
  { name: "Astronomy", emoji: "🌌" },
  { name: "Space", emoji: "🚀" },
  { name: "Cybersecurity", emoji: "🔐" },
  { name: "Robotics", emoji: "🤖" },
  { name: "Engineering", emoji: "🛠️" },
  { name: "Architecture", emoji: "🏗️" },
  { name: "Economics", emoji: "💰" },
  { name: "Business", emoji: "📈" },
  { name: "Marketing", emoji: "📣" },
  { name: "Languages", emoji: "🌎" },
  { name: "Literature", emoji: "📖" },
  { name: "Grammar", emoji: "✍️" },
  { name: "Art", emoji: "🎨" },
  { name: "Music", emoji: "🎼" },
  { name: "Movies", emoji: "🎬" },
  { name: "Video Games", emoji: "🎮" },
  { name: "Sports", emoji: "🏀" },
  { name: "Nutrition", emoji: "🍎" },
  { name: "Cooking", emoji: "🍳" },
  { name: "Animals", emoji: "🐶" },
  { name: "Environment", emoji: "♻️" },
  { name: "Politics", emoji: "🗳️" },
  { name: "Law", emoji: "⚖️" },
  { name: "Technology", emoji: "📱" },
  { name: "AI", emoji: "🤖" },
  { name: "Science", emoji: "🔬" },
  { name: "Education", emoji: "🎓" },
  { name: "Travel", emoji: "🗺️" },
  { name: "News", emoji: "📰" }
];

// ============================
// TRANSLATIONS
// ============================
const translations = {
  en: {
    hi: "🍓 Hi! I'm Stroburry IA. Ask me anything!",
    modeChanged: "🍓 Mode changed to:",
    chatCleared: "🍓 Chat cleared. Ask me anything!",
    languageChanged: "🌐 Language updated!",
    adminEnabled: "✅ Admin mode enabled!",
    adminWrong: "❌ Wrong admin code.",
    memoryCleared: "🗑️ Memory cleared successfully.",
    noMemory: "📂 No memory saved yet.",
    memoryTitle: "📂 Saved Memory:",
    learned: "🧠 I learned:",
    learnFormat: "💡 Use: Learn that question: answer",
    unknown: "🍓 I don't know exactly, but I can try to help. Please be more specific.",
    summarizeIntro: "📌 Summary:",
    mathError: "⚠️ Please type a valid math expression.",
    respect: "⚠️ Please be respectful.",
    illegal: "⛔ I can't help with illegal or dangerous requests.",
    hate: "⚠️ I can't support hateful content."
  },
  es: {
    hi: "🍓 ¡Hola! Soy Stroburry IA. ¡Pregúntame lo que quieras!",
    modeChanged: "🍓 Modo cambiado a:",
    chatCleared: "🍓 Chat limpiado. ¡Pregúntame lo que quieras!",
    languageChanged: "🌐 ¡Idioma actualizado!",
    adminEnabled: "✅ ¡Modo admin activado!",
    adminWrong: "❌ Código admin incorrecto.",
    memoryCleared: "🗑️ Memoria borrada correctamente.",
    noMemory: "📂 Todavía no hay memoria guardada.",
    memoryTitle: "📂 Memoria guardada:",
    learned: "🧠 Aprendí:",
    learnFormat: "💡 Usa: Aprende que pregunta: respuesta",
    unknown: "🍓 No lo sé exactamente, pero puedo intentar ayudarte. Sé más específico.",
    summarizeIntro: "📌 Resumen:",
    mathError: "⚠️ Escribe una expresión matemática válida.",
    respect: "⚠️ Sé respetuoso.",
    illegal: "⛔ No puedo ayudar con cosas ilegales o peligrosas.",
    hate: "⚠️ No puedo apoyar contenido de odio."
  },
  fr: {
    hi: "🍓 Salut ! Je suis Stroburry IA. Demande-moi n'importe quoi !",
    modeChanged: "🍓 Mode changé en :",
    chatCleared: "🍓 Chat effacé. Demande-moi n'importe quoi !",
    languageChanged: "🌐 Langue mise à jour !",
    adminEnabled: "✅ Mode admin activé !",
    adminWrong: "❌ Code admin incorrect.",
    memoryCleared: "🗑️ Mémoire effacée avec succès.",
    noMemory: "📂 Aucune mémoire sauvegardée.",
    memoryTitle: "📂 Mémoire sauvegardée :",
    learned: "🧠 J'ai appris :",
    learnFormat: "💡 Utilise : Apprends que question: réponse",
    unknown: "🍓 Je ne sais pas exactement, mais je peux essayer. Sois plus précis.",
    summarizeIntro: "📌 Résumé :",
    mathError: "⚠️ Tape une expression mathématique valide.",
    respect: "⚠️ Sois respectueux.",
    illegal: "⛔ Je ne peux pas aider avec des demandes illégales ou dangereuses.",
    hate: "⚠️ Je ne peux pas soutenir la haine."
  },
  ko: {
    hi: "🍓 안녕하세요! 저는 Stroburry IA 입니다. 무엇이든 물어보세요!",
    modeChanged: "🍓 모드 변경됨:",
    chatCleared: "🍓 채팅이 삭제되었습니다. 무엇이든 물어보세요!",
    languageChanged: "🌐 언어가 변경되었습니다!",
    adminEnabled: "✅ 관리자 모드 활성화!",
    adminWrong: "❌ 관리자 코드가 틀렸습니다.",
    memoryCleared: "🗑️ 메모리가 삭제되었습니다.",
    noMemory: "📂 저장된 메모리가 없습니다.",
    memoryTitle: "📂 저장된 메모리:",
    learned: "🧠 학습 완료:",
    learnFormat: "💡 사용법: Aprende que 질문: 답변",
    unknown: "🍓 정확히는 모르지만 도와드릴게요. 더 구체적으로 말해주세요.",
    summarizeIntro: "📌 요약:",
    mathError: "⚠️ 올바른 수학식을 입력하세요.",
    respect: "⚠️ 예의를 지켜주세요.",
    illegal: "⛔ 불법적이거나 위험한 요청은 도와줄 수 없습니다.",
    hate: "⚠️ 혐오 콘텐츠는 지원할 수 없습니다."
  },
  de: {
    hi: "🍓 Hallo! Ich bin Stroburry IA. Frag mich alles!",
    modeChanged: "🍓 Modus geändert zu:",
    chatCleared: "🍓 Chat gelöscht. Frag mich alles!",
    languageChanged: "🌐 Sprache geändert!",
    adminEnabled: "✅ Admin-Modus aktiviert!",
    adminWrong: "❌ Falscher Admin-Code.",
    memoryCleared: "🗑️ Speicher gelöscht.",
    noMemory: "📂 Noch keine gespeicherten Informationen.",
    memoryTitle: "📂 Gespeicherte Daten:",
    learned: "🧠 Gelernt:",
    learnFormat: "💡 Verwende: Aprende que Frage: Antwort",
    unknown: "🍓 Ich weiß es nicht genau, aber ich kann versuchen zu helfen. Sei spezifischer.",
    summarizeIntro: "📌 Zusammenfassung:",
    mathError: "⚠️ Bitte gib einen gültigen mathematischen Ausdruck ein.",
    respect: "⚠️ Bitte sei respektvoll.",
    illegal: "⛔ Ich kann nicht bei illegalen oder gefährlichen Anfragen helfen.",
    hate: "⚠️ Ich unterstütze keine Hassinhalte."
  }
};

function t(key) {
  const lang = languageSelect.value || "en";
  return translations[lang][key] || translations["en"][key] || key;
}

// ============================
// MEMORY SYSTEM
// ============================
function loadMemory() {
  return JSON.parse(localStorage.getItem("stroburry_memory") || "{}");
}

function saveMemory(memory) {
  localStorage.setItem("stroburry_memory", JSON.stringify(memory));
}

function clearMemory() {
  localStorage.removeItem("stroburry_memory");
}

function loadLanguage() {
  const saved = localStorage.getItem("stroburry_language");
  if (saved) languageSelect.value = saved;
}

function saveLanguage(lang) {
  localStorage.setItem("stroburry_language", lang);
}

// ============================
// BASIC KNOWLEDGE DATABASE
// ============================
const capitals = {
  "mexico": "Mexico City",
  "united states": "Washington, D.C.",
  "canada": "Ottawa",
  "france": "Paris",
  "germany": "Berlin",
  "spain": "Madrid",
  "italy": "Rome",
  "japan": "Tokyo",
  "china": "Beijing",
  "south korea": "Seoul",
  "korea": "Seoul",
  "brazil": "Brasília",
  "argentina": "Buenos Aires",
  "chile": "Santiago",
  "peru": "Lima",
  "colombia": "Bogotá",
  "russia": "Moscow",
  "ukraine": "Kyiv",
  "egypt": "Cairo",
  "australia": "Canberra",
  "india": "New Delhi",
  "united kingdom": "London"
};

const continents = {
  "mexico": "North America",
  "united states": "North America",
  "canada": "North America",
  "brazil": "South America",
  "argentina": "South America",
  "france": "Europe",
  "germany": "Europe",
  "spain": "Europe",
  "china": "Asia",
  "japan": "Asia",
  "korea": "Asia",
  "egypt": "Africa",
  "australia": "Oceania"
};

// ============================
// SECURITY FILTERS
// ============================
function isUnsafe(text) {
  const t = text.toLowerCase();

  const badWords = [
    "idiot", "stupid", "pendejo", "imbecil", "fuck", "shit",
    "asshole", "bitch", "mierda", "puta"
  ];

  const illegal = [
    "how to hack", "hack instagram", "steal", "rob",
    "make a bomb", "explosive", "meth", "cocaine",
    "how to kill", "weapon", "gun", "knife attack"
  ];

  const hate = [
    "kill all", "hate all", "nazis", "hitler was right"
  ];

  if (badWords.some(w => t.includes(w))) return "bad_language";
  if (illegal.some(w => t.includes(w))) return "illegal";
  if (hate.some(w => t.includes(w))) return "hate";

  return null;
}

// ============================
// UI HELPERS
// ============================
function getTimeNow() {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function addMessage(text, sender) {
  const msg = document.createElement("div");
  msg.className = `message ${sender}`;

  const bubble = document.createElement("div");
  bubble.className = "bubble";
  bubble.textContent = text;

  const time = document.createElement("div");
  time.className = "time";
  time.textContent = getTimeNow();

  msg.appendChild(bubble);
  msg.appendChild(time);

  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function showTyping(show) {
  typingIndicator.style.display = show ? "block" : "none";
}

// ============================
// TOPICS RENDER
// ============================
function renderTopics(filter = "") {
  topicsList.innerHTML = "";

  topics
    .filter(t => t.name.toLowerCase().includes(filter.toLowerCase()))
    .forEach((topic) => {
      const item = document.createElement("div");
      item.className = "topic";

      if (topic.name === "General Chat") item.classList.add("active");

      item.innerHTML = `
        <div class="topic-icon">${topic.emoji}</div>
        <div class="topic-name">${topic.name}</div>
      `;

      item.onclick = () => {
        document.querySelectorAll(".topic").forEach(x => x.classList.remove("active"));
        item.classList.add("active");

        currentMode = `${topic.name} ${topic.emoji}`;
        chatTitle.textContent = currentMode;

        addMessage(`${t("modeChanged")} ${currentMode}`, "bot");
      };

      topicsList.appendChild(item);
    });
}

// ============================
// BASIC SMART FUNCTIONS
// ============================
function safeMath(expression) {
  if (!/^[0-9+\-*/().\s^%]+$/.test(expression)) return null;

  try {
    const clean = expression.replace(/\^/g, "**");
    const result = Function(`"use strict"; return (${clean})`)();
    return result;
  } catch {
    return null;
  }
}

function summarizeText(text) {
  // Very simple summary: first sentences + key trimming
  let clean = text.replace(/\s+/g, " ").trim();
  if (clean.length < 80) return clean;

  const sentences = clean.split(". ");
  let summary = sentences.slice(0, 3).join(". ");
  if (!summary.endsWith(".")) summary += ".";
  return summary;
}

function detectQuestionType(text) {
  const lower = text.toLowerCase().trim();

  if (lower.startsWith("who") || lower.startsWith("quien") || lower.startsWith("qui") || lower.startsWith("wer") || lower.startsWith("누구")) return "who";
  if (lower.startsWith("what") || lower.startsWith("que") || lower.startsWith("qué") || lower.startsWith("quoi") || lower.startsWith("was") || lower.startsWith("무엇")) return "what";
  if (lower.startsWith("where") || lower.startsWith("donde") || lower.startsWith("dónde") || lower.startsWith("où") || lower.startsWith("wo") || lower.startsWith("어디")) return "where";
  if (lower.startsWith("when") || lower.startsWith("cuando") || lower.startsWith("cuándo") || lower.startsWith("quand") || lower.startsWith("wann") || lower.startsWith("언제")) return "when";
  if (lower.startsWith("why") || lower.startsWith("porque") || lower.startsWith("por qué") || lower.startsWith("pourquoi") || lower.startsWith("warum") || lower.startsWith("왜")) return "why";
  if (lower.startsWith("how") || lower.startsWith("como") || lower.startsWith("cómo") || lower.startsWith("comment") || lower.startsWith("wie") || lower.startsWith("어떻게")) return "how";

  return "unknown";
}

// ============================
// SMART ANSWER GENERATOR
// ============================
function generalAnswer(text) {
  const type = detectQuestionType(text);

  if (type === "who") {
    return "🍓 This is a 'who' question. Please give me the name of the person, country leader, or topic and I will answer.";
  }

  if (type === "what") {
    return "🍓 This is a 'what' question. Tell me what concept you want defined and I will explain it clearly.";
  }

  if (type === "where") {
    return "🍓 This is a 'where' question. Tell me the place or object and I will tell you where it is.";
  }

  if (type === "when") {
    return "🍓 This is a 'when' question. Tell me the event and I will give the time/date if I know it.";
  }

  if (type === "why") {
    return "🍓 This is a 'why' question. I can explain the reason logically if you give more context.";
  }

  if (type === "how") {
    return "🍓 This is a 'how' question. I can guide you step-by-step if you explain what you want to do.";
  }

  return t("unknown");
}

// ============================
// MAIN OFFLINE BRAIN
// ============================
async function stroburryResponse(input) {
  const text = input.trim();
  const lower = text.toLowerCase();

  // ===== SECURITY
  const unsafeType = isUnsafe(text);
  if (unsafeType === "bad_language") return t("respect");
  if (unsafeType === "illegal") return t("illegal");
  if (unsafeType === "hate") return t("hate");

  // ===== GREETINGS
  const greetings = ["hi", "hello", "hey", "hola", "bonjour", "salut", "hallo", "안녕", "안녕하세요"];
  if (greetings.includes(lower)) return t("hi");

  // ===== MEMORY LEARN
  if (
    lower.startsWith("learn that") ||
    lower.startsWith("aprende que") ||
    lower.startsWith("apprends que") ||
    lower.startsWith("lerne dass") ||
    lower.startsWith("배워")
  ) {
    const content = text
      .replace(/learn that/gi, "")
      .replace(/aprende que/gi, "")
      .replace(/apprends que/gi, "")
      .replace(/lerne dass/gi, "")
      .replace(/배워/gi, "")
      .trim();

    if (content.includes(":")) {
      const [q, a] = content.split(":");
      const memory = loadMemory();

      memory[q.trim().toLowerCase()] = a.trim();
      saveMemory(memory);

      return `${t("learned")}\n"${q.trim()}" = "${a.trim()}"`;
    }

    return t("learnFormat");
  }

  // ===== MEMORY USE
  const memory = loadMemory();
  for (const key in memory) {
    if (lower.includes(key)) {
      return `🧠 ${memory[key]}`;
    }
  }

  // ===== SUMMARIZE
  if (
    lower.startsWith("summarize") ||
    lower.startsWith("resume") ||
    lower.startsWith("resumir") ||
    lower.startsWith("résume") ||
    lower.startsWith("zusammenfassen") ||
    lower.startsWith("요약")
  ) {
    const cleanText = text
      .replace(/summarize/gi, "")
      .replace(/resume/gi, "")
      .replace(/resumir/gi, "")
      .replace(/résume/gi, "")
      .replace(/zusammenfassen/gi, "")
      .replace(/요약/gi, "")
      .trim();

    return `${t("summarizeIntro")}\n${summarizeText(cleanText)}`;
  }

  // ===== MATH
  if (currentMode.includes("Mathematics") || currentMode.includes("Math")) {
    const result = safeMath(text);
    if (result !== null) return `🔢 Result: ${result}`;
    return t("mathError");
  }

  // ===== CAPITAL QUESTIONS
  if (lower.includes("capital of") || lower.includes("capital de") || lower.includes("capitale de") || lower.includes("hauptstadt von")) {
    let country = lower
      .replace("what is the capital of", "")
      .replace("capital of", "")
      .replace("cual es la capital de", "")
      .replace("cuál es la capital de", "")
      .replace("capital de", "")
      .replace("quelle est la capitale de", "")
      .replace("capitale de", "")
      .replace("was ist die hauptstadt von", "")
      .replace("hauptstadt von", "")
      .trim();

    if (capitals[country]) {
      return `🏛️ The capital of ${country.toUpperCase()} is ${capitals[country]}.`;
    }
    return `🍓 I don't have the capital of "${country}" saved yet. You can teach me using:\nLearn that ${country}: capital`;
  }

  // ===== WHERE IS
  if (lower.startsWith("where is") || lower.startsWith("donde esta") || lower.startsWith("dónde está") || lower.startsWith("où est") || lower.startsWith("wo ist")) {
    let place = lower
      .replace("where is", "")
      .replace("donde esta", "")
      .replace("dónde está", "")
      .replace("où est", "")
      .replace("wo ist", "")
      .trim();

    if (continents[place]) {
      return `🌍 ${place.toUpperCase()} is located in ${continents[place]}.`;
    }

    return `🌍 I don't know exactly where "${place}" is, but it sounds like a location. Try asking: "What continent is ${place} in?"`;
  }

  // ===== SIMPLE FACTS
  if (lower.includes("mexico")) {
    if (lower.includes("where")) return "🌍 Mexico is located in North America.";
    if (lower.includes("capital")) return "🏛️ The capital of Mexico is Mexico City.";
    if (lower.includes("language")) return "🗣️ The official language of Mexico is Spanish.";
  }

  // ===== PROGRAMMING MODE
  if (currentMode.includes("Programming")) {
    return `💻 Programming Mode:\nTell me the language (JavaScript, Python, HTML) and what you want.\nExample: "Make a calculator in JavaScript".`;
  }

  // ===== STORY MODE
  if (lower.startsWith("make a story") || lower.startsWith("invent a story") || lower.startsWith("cuentame una historia") || lower.startsWith("créé une histoire")) {
    return "📖 Once upon a time, in a strawberry kingdom 🍓, there was an AI called Stroburry who wanted to learn every language in the universe...";
  }

  // ===== RANDOM ANSWERS TO SOUND SMART
  if (lower.includes("meaning of life") || lower.includes("sentido de la vida")) {
    return "🍓 The meaning of life depends on philosophy. Many people believe it is to learn, love, create, and improve yourself.";
  }

  // ===== DEFAULT GENERIC ANSWER
  return generalAnswer(text);
}

// ============================
// SEND MESSAGE
// ============================
async function sendMessage() {
  const text = userInput.value.trim();
  if (!text) return;

  addMessage(text, "user");
  userInput.value = "";

  showTyping(true);

  setTimeout(async () => {
    const reply = await stroburryResponse(text);
    showTyping(false);
    addMessage(reply, "bot");
  }, 500);
}

sendBtn.onclick = sendMessage;

userInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendMessage();
});

// ============================
// SEARCH FILTER
// ============================
topicSearch.addEventListener("input", () => {
  renderTopics(topicSearch.value);
});

// ============================
// DARK MODE
// ============================
darkModeBtn.onclick = () => {
  document.body.classList.toggle("dark");
};

// ============================
// CLEAR CHAT
// ============================
clearBtn.onclick = () => {
  chatBox.innerHTML = "";
  addMessage(t("chatCleared"), "bot");
};

// ============================
// DOWNLOAD CHAT
// ============================
downloadBtn.onclick = () => {
  let text = "";
  document.querySelectorAll(".message").forEach(msg => {
    const sender = msg.classList.contains("user") ? "Gabriel" : "Stroburry";
    const bubble = msg.querySelector(".bubble").textContent;
    text += `${sender}: ${bubble}\n\n`;
  });

  const blob = new Blob([text], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "stroburry_chat.txt";
  link.click();
};

// ============================
// LANGUAGE
// ============================
languageSelect.addEventListener("change", () => {
  saveLanguage(languageSelect.value);
  addMessage(t("languageChanged"), "bot");
});

// ============================
// ADMIN SYSTEM
// ============================
adminBtn.onclick = () => {
  const code = adminCodeInput.value.trim();

  if (code === ADMIN_CODE) {
    adminMode = true;
    adminPanel.style.display = "block";
    addMessage(t("adminEnabled"), "bot");
  } else {
    addMessage(t("adminWrong"), "bot");
  }

  adminCodeInput.value = "";
};

viewMemoryBtn.onclick = () => {
  if (!adminMode) return;

  const memory = loadMemory();
  const keys = Object.keys(memory);

  if (keys.length === 0) {
    addMessage(t("noMemory"), "bot");
    return;
  }

  let output = `${t("memoryTitle")}\n\n`;
  keys.forEach(k => {
    output += `• ${k} = ${memory[k]}\n`;
  });

  addMessage(output, "bot");
};

clearMemoryBtn.onclick = () => {
  if (!adminMode) return;

  clearMemory();
  addMessage(t("memoryCleared"), "bot");
};

exportMemoryBtn.onclick = () => {
  if (!adminMode) return;

  const memory = loadMemory();
  const blob = new Blob([JSON.stringify(memory, null, 2)], { type: "application/json" });

  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "stroburry_memory.json";
  link.click();
};

// ============================
// INIT
// ============================
renderTopics();
loadLanguage();
addMessage(t("hi"), "bot");
