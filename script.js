(() => {
  const TEACHER_EMAIL = ""; // Gerçek öğretmen e-posta adresi eklenince mesaj taslağı açılır.
  const gradeButtons = [...document.querySelectorAll(".grade-button")];
  const starCount = document.getElementById("star-count");
  const mathQuestion = document.getElementById("math-question");
  const mathFeedback = document.getElementById("math-feedback");
  const mathAnswerInput = document.getElementById("math-answer");
  const wordHint = document.getElementById("word-hint");
  const scrambledWord = document.getElementById("scrambled-word");
  const wordFeedback = document.getElementById("word-feedback");
  const wordAnswerInput = document.getElementById("word-answer");
  const quizQuestion = document.getElementById("quiz-question");
  const quizCategory = document.getElementById("quiz-category");
  const quizOptions = document.getElementById("quiz-options");
  const quizFeedback = document.getElementById("quiz-feedback");

  let grade = 1;
  let stars = 0;
  let answer = 0;
  let mathSolved = false;
  let currentWord = null;
  let wordSolved = false;
  let currentQuiz = null;
  let quizSolved = false;

  const wordBank = [
    { word: "okul", hint: "Her gün yeni şeyler öğrendiğimiz yer" },
    { word: "kedi", hint: "Miyav diyen sevimli hayvan" },
    { word: "kalem", hint: "Yazı yazmak için kullanırız" },
    { word: "güneş", hint: "Gündüz gökyüzünü aydınlatır" },
    { word: "yıldız", hint: "Gece gökyüzünde parlar" },
    { word: "doğa", hint: "Ağaçlar, hayvanlar ve bitkilerle dolu dünya" },
    { word: "macera", hint: "Heyecanlı ve yeni bir keşif" },
    { word: "gezegen", hint: "Dünya da onlardan biri" },
    { word: "öğretmen", hint: "Bize öğrenirken rehberlik eder" },
    { word: "meraklı", hint: "Soru sormayı ve keşfetmeyi çok sever" },
    { word: "keşif", hint: "Daha önce bilmediğin bir şeyi bulma" },
    { word: "bilim", hint: "Sorular sorup deneyerek öğrendiğimiz alan" }
  ];

  const quizBank = [
    { grade: 1, category: "DOĞA", question: "Bitkilerin büyümesine hangisi yardım eder?", options: ["Güneş ışığı", "Oyuncak", "Ayakkabı"], answer: 0, explain: "Bitkiler güneş ışığına, suya ve toprağa ihtiyaç duyar." },
    { grade: 1, category: "BİLİM", question: "Yağmur nereden yağar?", options: ["Bulutlardan", "Ağaçlardan", "Dağların içinden"], answer: 0, explain: "Bulutlardaki su damlaları birleşip yağmur olarak düşer." },
    { grade: 2, category: "DOĞA", question: "Bir kelebeğin yaşamı hangi canlıdan başlar?", options: ["Yumurtadan", "Taştan", "Yapraktan"], answer: 0, explain: "Kelebekler yumurtadan çıkar; sonra tırtıl olurlar." },
    { grade: 2, category: "UZAY", question: "Dünya hangi gök cisminin çevresinde döner?", options: ["Güneş", "Kutup Yıldızı", "Ay"], answer: 0, explain: "Dünya, Güneş'in çevresinde dolanır." },
    { grade: 3, category: "DOĞA", question: "Arılar çiçeklerden ne toplar?", options: ["Nektar", "Kum", "Kar"], answer: 0, explain: "Arılar çiçeklerden nektar toplar ve polenleri taşır." },
    { grade: 3, category: "BİLİM", question: "Buz ısınınca ne olur?", options: ["Suya dönüşür", "Taşa dönüşür", "Işık saçar"], answer: 0, explain: "Buz eriyince sıvı su olur." },
    { grade: 4, category: "UZAY", question: "Güneş Sistemi'ndeki en büyük gezegen hangisidir?", options: ["Jüpiter", "Mars", "Merkür"], answer: 0, explain: "Jüpiter, Güneş Sistemi'nin en büyük gezegenidir." },
    { grade: 4, category: "DOĞA", question: "Bitkiler havadaki hangi gazı kullanır?", options: ["Karbondioksit", "Helyum", "Neon"], answer: 0, explain: "Bitkiler fotosentez sırasında karbondioksit kullanır." },
    { grade: 5, category: "BİLİM", question: "Suyun buharlaşıp yeniden yağmur olması döngüsüne ne denir?", options: ["Su döngüsü", "Yaşam döngüsü", "Gölge oyunu"], answer: 0, explain: "Su buharlaşır, bulutlarda yoğunlaşır ve yağış olarak yeryüzüne döner." },
    { grade: 5, category: "UZAY", question: "Ay'ın kendi ışığı var mıdır?", options: ["Hayır, Güneş ışığını yansıtır", "Evet, kendi ışığını üretir", "Yalnız gündüz parlar"], answer: 0, explain: "Ay, Güneş'ten aldığı ışığı yansıtır." }
  ];

  function setFeedback(element, text, type = "") {
    element.textContent = text;
    element.classList.remove("is-good", "is-try");
    if (type) element.classList.add(type);
  }

  function addStar() {
    stars += 1;
    starCount.textContent = String(stars);
  }

  function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function newMathQuestion() {
    mathSolved = false;
    mathAnswerInput.value = "";
    mathAnswerInput.disabled = false;
    document.querySelector("#math-form button").disabled = false;

    let a;
    let b;
    let question;
    if (grade === 1) {
      a = randomInt(1, 5);
      b = randomInt(1, 10 - a);
      answer = a + b;
      question = `${a} + ${b} = ?`;
    } else if (grade === 2) {
      if (Math.random() < 0.5) {
        a = randomInt(5, 20);
        b = randomInt(1, a);
        answer = a - b;
        question = `${a} − ${b} = ?`;
      } else {
        a = randomInt(1, 12);
        b = randomInt(1, 12);
        answer = a + b;
        question = `${a} + ${b} = ?`;
      }
    } else if (grade === 3) {
      a = randomInt(2, 10);
      b = randomInt(2, 10);
      answer = a * b;
      question = `${a} × ${b} = ?`;
    } else if (grade === 4) {
      if (Math.random() < 0.5) {
        b = randomInt(2, 10);
        answer = randomInt(2, 10);
        a = b * answer;
        question = `${a} ÷ ${b} = ?`;
      } else {
        a = randomInt(3, 12);
        b = randomInt(3, 12);
        answer = a * b;
        question = `${a} × ${b} = ?`;
      }
    } else {
      a = randomInt(2, 9);
      b = randomInt(2, 9);
      const c = randomInt(2, 12);
      answer = a * b + c;
      question = `(${a} × ${b}) + ${c} = ?`;
    }
    mathQuestion.textContent = question;
    setFeedback(mathFeedback, "Hazır ol, kaşif!");
  }

  function chooseWord() {
    const pool = wordBank.filter((item) => grade <= 2 ? item.word.length <= 5 : true);
    let next = pool[randomInt(0, pool.length - 1)];
    if (pool.length > 1 && currentWord && next.word === currentWord.word) {
      next = pool[(pool.indexOf(next) + 1) % pool.length];
    }
    currentWord = next;
    wordSolved = false;
    wordAnswerInput.value = "";
    wordAnswerInput.disabled = false;
    document.querySelector("#word-form button").disabled = false;
    wordHint.textContent = `İpucu: ${currentWord.hint}`;
    const letters = Array.from(currentWord.word.toLocaleUpperCase("tr-TR"));
    for (let i = letters.length - 1; i > 0; i -= 1) {
      const j = randomInt(0, i);
      [letters[i], letters[j]] = [letters[j], letters[i]];
    }
    if (letters.join("").toLocaleLowerCase("tr-TR") === currentWord.word && letters.length > 1) {
      letters.push(letters.shift());
    }
    scrambledWord.textContent = letters.join("  ");
    setFeedback(wordFeedback, "Sence hangi kelime?");
  }

  function chooseQuiz() {
    const pool = quizBank.filter((item) => item.grade <= grade);
    let next = pool[randomInt(0, pool.length - 1)];
    if (pool.length > 1 && currentQuiz && next.question === currentQuiz.question) {
      next = pool[(pool.indexOf(next) + 1) % pool.length];
    }
    currentQuiz = next;
    quizSolved = false;
    quizCategory.textContent = currentQuiz.category;
    quizQuestion.textContent = currentQuiz.question;
    quizOptions.replaceChildren();
    setFeedback(quizFeedback, "Bir cevaba dokun!");

    currentQuiz.options.forEach((option, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "quiz-option";
      button.textContent = option;
      button.addEventListener("click", () => answerQuiz(index, button));
      quizOptions.append(button);
    });
  }

  function answerQuiz(selectedIndex, selectedButton) {
    if (quizSolved) return;
    quizSolved = true;
    [...quizOptions.querySelectorAll("button")].forEach((button) => { button.disabled = true; });
    if (selectedIndex === currentQuiz.answer) {
      selectedButton.classList.add("correct-choice");
      addStar();
      setFeedback(quizFeedback, `Harika! ${currentQuiz.explain}`, "is-good");
    } else {
      selectedButton.classList.add("wrong-choice");
      quizOptions.children[currentQuiz.answer].classList.add("correct-choice");
      setFeedback(quizFeedback, `Güzel deneme! ${currentQuiz.explain}`, "is-try");
    }
  }

  gradeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      grade = Number(button.dataset.grade);
      gradeButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      newMathQuestion();
      chooseWord();
      chooseQuiz();
    });
  });

  document.getElementById("math-form").addEventListener("submit", (event) => {
    event.preventDefault();
    if (mathSolved) return;
    if (Number(mathAnswerInput.value) === answer) {
      mathSolved = true;
      addStar();
      mathAnswerInput.disabled = true;
      document.querySelector("#math-form button").disabled = true;
      setFeedback(mathFeedback, "Süper! Bir yıldız kazandın! ⭐", "is-good");
    } else {
      setFeedback(mathFeedback, "Bir kez daha düşün; yapabilirsin!", "is-try");
      mathAnswerInput.select();
    }
  });

  document.getElementById("new-math").addEventListener("click", newMathQuestion);
  document.getElementById("word-form").addEventListener("submit", (event) => {
    event.preventDefault();
    if (wordSolved || !currentWord) return;
    const guess = wordAnswerInput.value.trim().toLocaleLowerCase("tr-TR");
    if (guess === currentWord.word.toLocaleLowerCase("tr-TR")) {
      wordSolved = true;
      addStar();
      wordAnswerInput.disabled = true;
      document.querySelector("#word-form button").disabled = true;
      setFeedback(wordFeedback, "Buldun! Bir yıldız senin! ⭐", "is-good");
    } else {
      setFeedback(wordFeedback, "Harfleri yeniden sırala, tekrar dene!", "is-try");
      wordAnswerInput.select();
    }
  });
  document.getElementById("new-word").addEventListener("click", chooseWord);
  document.getElementById("show-hint").addEventListener("click", () => {
    if (!currentWord) return;
    const firstLetter = Array.from(currentWord.word.toLocaleUpperCase("tr-TR"))[0];
    wordHint.textContent = `Bir ipucu daha: “${firstLetter}” harfiyle başlıyor.`;
  });
  document.getElementById("new-quiz").addEventListener("click", chooseQuiz);

  const messageForm = document.getElementById("teacher-message-form");
  const messageInput = document.getElementById("teacher-message");
  const messageCount = document.getElementById("message-count");
  const messageFeedback = document.getElementById("message-feedback");
  messageInput.addEventListener("input", () => {
    messageCount.textContent = `${messageInput.value.length} / 500`;
  });
  messageForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const message = messageInput.value.trim();
    if (!message) return;
    if (!TEACHER_EMAIL || !TEACHER_EMAIL.includes("@")) {
      messageFeedback.textContent = "Gönderim için script.js içindeki TEACHER_EMAIL alanına öğretmenin adresi eklenmeli.";
      return;
    }
    const subject = encodeURIComponent("Minik Kaşif Akademi - öğrenci notu");
    const body = encodeURIComponent(message);
    window.location.href = `mailto:${TEACHER_EMAIL}?subject=${subject}&body=${body}`;
    messageFeedback.textContent = "E-posta taslağı açıldı. Göndermek için e-posta uygulamasındaki Gönder düğmesine bas.";
  });

  newMathQuestion();
  chooseWord();
  chooseQuiz();
})();
