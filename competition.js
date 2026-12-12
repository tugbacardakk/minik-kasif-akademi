import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getAuth, signInAnonymously, signInWithEmailAndPassword, signOut, setPersistence, browserSessionPersistence } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";
import { getDatabase, ref, get, set, update, remove, onValue } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-database.js";
import { firebaseConfig } from "./firebase-config.js?v=3";

const questions = [
  { id: "g1-1", grade: 1, topic: "Matematik · Sayılar", text: "Ece'nin 4 elması var. 3 elma daha alırsa kaç elması olur?", options: ["6", "7", "8"], answer: 1, explain: "4 elmaya 3 elma ekleriz: 4 + 3 = 7." },
  { id: "g1-2", grade: 1, topic: "Hayat Bilgisi · Ben ve Okulum", text: "Sınıfta arkadaşımız konuşurken ne yapmamız uygun olur?", options: ["Sözünü kesmek", "Onu dikkatle dinlemek", "Bağırmak"], answer: 1, explain: "Birbirimizi dinlemek sınıfta iletişimimizi ve birlikte öğrenmemizi kolaylaştırır." },
  { id: "g1-3", grade: 1, topic: "Hayat Bilgisi · Sağlığım ve Güvenliğim", text: "Yemekten önce hangi davranış sağlığımızı korur?", options: ["Ellerimizi yıkamak", "Ellerimizi toprağa sürmek", "Hiçbir şey yapmamak"], answer: 0, explain: "Ellerimizi sabunla yıkamak kir ve mikropların uzaklaşmasına yardım eder." },
  { id: "g1-4", grade: 1, topic: "Hayat Bilgisi · Doğa ve Çevre", text: "Parkta yere düşmüş bir kâğıt gördün. Ne yapabilirsin?", options: ["Yerde bırakmak", "Uygun çöp kutusuna atmak", "Suya atmak"], answer: 1, explain: "Çöpleri uygun kutuya atmak çevremizi temiz tutar." },
  { id: "g1-5", grade: 1, topic: "Matematik · Geometrik Şekiller", text: "Üç köşesi ve üç kenarı olan şekil hangisidir?", options: ["Üçgen", "Kare", "Daire"], answer: 0, explain: "Üçgenin üç köşesi ve üç kenarı vardır." },
  { id: "g2-1", grade: 2, topic: "Matematik · Toplama", text: "Bir sepette 12 mandalina var. 5 mandalina daha eklenirse kaç olur?", options: ["16", "17", "18"], answer: 1, explain: "12 + 5 = 17 mandalina olur." },
  { id: "g2-2", grade: 2, topic: "Matematik · Çıkarma", text: "Mert'in 15 çıkartması vardı, 6 tanesini arkadaşına verdi. Kaç çıkartması kaldı?", options: ["8", "9", "10"], answer: 1, explain: "15'ten 6 çıkarırız: 15 − 6 = 9." },
  { id: "g2-3", grade: 2, topic: "Hayat Bilgisi · Doğa ve Çevre", text: "Bir bitkinin sağlıklı büyümesi için hangisi gerekir?", options: ["Su ve ışık", "Plastik ve taş", "Yalnızca oyuncak"], answer: 0, explain: "Bitkiler büyümek için suya, ışığa ve uygun koşullara ihtiyaç duyar." },
  { id: "g2-4", grade: 2, topic: "Matematik · Zaman", text: "Saat 3'te başlayan kısa bir etkinlik 1 saat sonra biter. Saat kaç olur?", options: ["Saat 4", "Saat 5", "Saat 2"], answer: 0, explain: "3'ten bir saat sonrası 4'tür." },
  { id: "g2-5", grade: 2, topic: "Hayat Bilgisi · Sağlık", text: "Dişlerimizi korumaya hangisi yardımcı olur?", options: ["Dişleri düzenli fırçalamak", "Dişlerle sert cisim kırmak", "Fırçalamayı hiç yapmamak"], answer: 0, explain: "Dişleri düzenli ve doğru biçimde fırçalamak ağız sağlığını destekler." },
  { id: "g3-1", grade: 3, topic: "Matematik · Çarpma", text: "Her birinde 4 kalem olan 5 kutuda toplam kaç kalem vardır?", options: ["9", "20", "25"], answer: 1, explain: "5 kutunun her birinde 4 kalem var: 5 × 4 = 20." },
  { id: "g3-2", grade: 3, topic: "Matematik · Bölme", text: "18 kurabiye 3 tabağa eşit paylaştırılıyor. Her tabakta kaç kurabiye olur?", options: ["5", "6", "7"], answer: 1, explain: "18'i 3 eşit gruba böleriz: 18 ÷ 3 = 6." },
  { id: "g3-3", grade: 3, topic: "Fen Bilimleri · Madde", text: "Güneşte bekleyen bir buz parçasında zamanla ne gözlenir?", options: ["Eriyer ve su olur", "Taşa dönüşür", "Büyüyüp metal olur"], answer: 0, explain: "Buz ısı aldığında eriyerek sıvı suya dönüşür." },
  { id: "g3-4", grade: 3, topic: "Fen Bilimleri · Canlılar", text: "Bir bitkinin yaprakları ve gövdesi hangi canlı grubuna ait olduğunu gösterir?", options: ["Bitkiler", "Taşlar", "Makineler"], answer: 0, explain: "Bitkilerin kök, gövde ve yaprak gibi bölümleri bulunur." },
  { id: "g3-5", grade: 3, topic: "Hayat Bilgisi · Doğa ve Çevre", text: "Arıların çiçekleri ziyaret etmesi doğaya nasıl katkı sağlar?", options: ["Bitkilerin çoğalmasına yardım eder", "Güneşi söndürür", "Toprağı cama çevirir"], answer: 0, explain: "Arılar polenleri taşıyarak birçok bitkinin çoğalmasına yardımcı olur." },
  { id: "g4-1", grade: 4, topic: "Matematik · Doğal Sayılar", text: "Bir okul gezisine 6 otobüsün her birinde 24 öğrenci katılıyor. Toplam kaç öğrenci vardır?", options: ["124", "144", "164"], answer: 1, explain: "6 × 24 = 144 öğrenci vardır." },
  { id: "g4-2", grade: 4, topic: "Matematik · Kesirler", text: "Bir pizzanın 8 eş diliminden 3'ü yenmiş. Yenilen kısmı hangi kesir gösterir?", options: ["3/8", "5/8", "8/3"], answer: 0, explain: "8 eş parçanın 3'ü yenmiş; bu 3/8 olarak gösterilir." },
  { id: "g4-3", grade: 4, topic: "Fen Bilimleri · Madde", text: "Buzun suya dönüşmesi hangi değişime örnektir?", options: ["Erime", "Donma", "Yanma"], answer: 0, explain: "Katı hâldeki buz ısı alıp sıvı suya dönüşür; bu erimedir." },
  { id: "g4-4", grade: 4, topic: "Matematik · Zaman Ölçme", text: "Bir film 14.30'da başlayıp 16.00'da bitiyor. Film ne kadar sürmüştür?", options: ["1 saat 30 dakika", "2 saat 30 dakika", "30 dakika"], answer: 0, explain: "14.30'dan 16.00'ya 1 saat 30 dakika geçer." },
  { id: "g4-5", grade: 4, topic: "Sosyal Bilgiler · Sorumluluk", text: "Sınıf kitaplığındaki kitabı bitirince en uygun davranış hangisidir?", options: ["Kitabı yerine koymak", "Kitabı yere bırakmak", "Sayfalarını koparmak"], answer: 0, explain: "Ortak eşyaları özenli kullanıp yerine koymak sorumlu bir davranıştır." },
  { id: "g5-1", grade: 5, topic: "Fen Bilimleri · Gökyüzündeki Komşularımız ve Biz", text: "Ay'ın farklı şekillerde görünmesine en iyi açıklama hangisidir?", options: ["Ay'ın ışık üretip şeklini değiştirmesi", "Güneş'ten aydınlanan bölümünü farklı görmemiz", "Ay'ın her hafta küçülmesi"], answer: 1, explain: "Ay'ın Güneş'ten ışık alan bölümünü farklı zamanlarda farklı biçimlerde görürüz." },
  { id: "g5-2", grade: 5, topic: "Matematik · Sayılar ve Nicelikler", text: "Okul 3.250 plastik kapağı geri dönüşüme gönderdi. Bu sayı nasıl okunur?", options: ["Üç yüz yirmi beş", "Üç bin iki yüz elli", "Otuz iki bin elli"], answer: 1, explain: "3.250 sayısı üç bin iki yüz elli diye okunur." },
  { id: "g5-3", grade: 5, topic: "Fen Bilimleri · Kuvveti Tanıyalım", text: "Duran bir oyuncak arabaya elinle ittiğinde ne yapmış olursun?", options: ["Arabaya kuvvet uygulamış olursun", "Arabanın kütlesini yok edersin", "Işığını artırırsın"], answer: 0, explain: "İtme bir kuvvettir; cismin hareketini başlatabilir veya değiştirebilir." },
  { id: "g5-4", grade: 5, topic: "Fen Bilimleri · Işığın Dünyası", text: "Işığı geçirmeyen bir cisim ışığın önüne konursa ne oluşabilir?", options: ["Gölge", "Gökkuşağı her zaman", "Yeni bir ışık kaynağı"], answer: 0, explain: "Işığı geçirmeyen cisim ışığı engellediğinde arkasında gölge oluşabilir." },
  { id: "g5-5", grade: 5, topic: "Fen Bilimleri · Sürdürülebilir Yaşam", text: "Kullanılmış kâğıtları geri dönüşüm kutusuna atmak neye katkı sağlar?", options: ["Kaynakların daha verimli kullanılmasına", "Daha çok çöp oluşmasına", "Ağaçların daha hızlı kesilmesine"], answer: 0, explain: "Kâğıt geri dönüşümü ham madde ve enerji kullanımını azaltmaya yardımcı olur." }
];
const questionById = Object.fromEntries(questions.map((question) => [question.id, question]));
const $ = (id) => document.getElementById(id);
const createForm = $("create-race-form");
const joinForm = $("join-race-form");
const teacherPage = document.body.dataset.page === "teacher";
const teacherLoginForm = $("teacher-login-form");
const teacherLoginCard = $("teacher-login-card");
const teacherDashboard = $("teacher-dashboard");
const message = $("competition-message");
const livePanel = $("competition-live");
const hostPanel = $("host-room-panel");
const participantList = $("participant-list");
const leaderboardList = $("leaderboard-list");

let database;
let auth;
let user;
const teacherEmail = "fcardak0@gmail.com";
let activeRoomCode = "";
let activeRoomRef = null;
let currentRoom = null;
let isHost = false;
let unsubscribeRoom = null;
let answerPending = false;

function setMessage(text, type = "") {
  message.textContent = text;
  message.classList.remove("is-error", "is-success");
  if (type) message.classList.add(type);
}

function setFormsEnabled(enabled) {
  const createButton = createForm?.querySelector("button[type='submit']");
  const joinButton = joinForm?.querySelector("button[type='submit']");
  if (createButton) createButton.disabled = !enabled;
  if (joinButton) joinButton.disabled = !enabled;
}

function getScores(room) {
  const players = room.players || {};
  const answers = room.answers || {};
  const questionIds = room.questionIds || [];
  return Object.entries(players).map(([uid, player]) => {
    const stars = questionIds.reduce((total, questionId) => {
      const question = questionById[questionId];
      const answer = answers[uid]?.[questionId];
      return total + (question && answer && answer.optionIndex === question.answer ? 1 : 0);
    }, 0);
    return { uid, nickname: player.nickname, joinedAt: player.joinedAt || 0, stars };
  }).sort((a, b) => b.stars - a.stars || a.joinedAt - b.joinedAt);
}

function renderLeaderboard(room) {
  leaderboardList.replaceChildren();
  const scores = getScores(room);
  if (!scores.length) {
    const empty = document.createElement("li");
    empty.className = "leaderboard-empty";
    empty.textContent = "Öğrenciler odaya katılınca burada görünür.";
    leaderboardList.append(empty);
    return scores;
  }

  let previousScore = null;
  let previousRank = 0;
  scores.forEach((player, index) => {
    const rank = player.stars === previousScore ? previousRank : index + 1;
    previousScore = player.stars;
    previousRank = rank;
    const row = document.createElement("li");
    const rankText = document.createElement("span");
    rankText.className = "leaderboard-rank";
    rankText.textContent = `${rank}.`;
    const nameText = document.createElement("span");
    nameText.className = "leaderboard-name";
    nameText.textContent = player.nickname;
    const starText = document.createElement("span");
    starText.className = "leaderboard-stars";
    starText.textContent = `⭐ ${player.stars}`;
    row.append(rankText, nameText, starText);
    leaderboardList.append(row);
  });
  return scores;
}

function renderParticipantList(room) {
  participantList.replaceChildren();
  const players = Object.values(room.players || {});
  if (!players.length) {
    const empty = document.createElement("li");
    empty.textContent = "Henüz katılan yok";
    participantList.append(empty);
    return;
  }
  players.forEach((player) => {
    const item = document.createElement("li");
    item.textContent = player.nickname;
    participantList.append(item);
  });
}

function renderAnswer(question, savedAnswer) {
  const options = $("race-options");
  const feedback = $("race-answer-feedback");
  options.replaceChildren();
  feedback.textContent = "";
  feedback.classList.remove("is-good", "is-try");

  if (isHost) {
    feedback.textContent = "Öğrenciler cevap verdikçe yıldızları tabloda güncellenir.";
  } else if (savedAnswer) {
    const correct = savedAnswer.optionIndex === question.answer;
    feedback.textContent = correct
      ? `Doğru! Bir yıldız kazandın. ${question.explain}`
      : `Yanlış. Doğru cevap: ${question.options[question.answer]}. ${question.explain}`;
    feedback.classList.add(correct ? "is-good" : "is-try");
  } else {
    feedback.textContent = "Cevabını bir kez seç. Seçtikten sonra değiştiremezsin.";
  }

  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "race-option";
    button.textContent = option;
    button.disabled = isHost || Boolean(savedAnswer) || answerPending;
    if (savedAnswer && index === question.answer) button.classList.add("correct-choice");
    if (savedAnswer && savedAnswer.optionIndex === index && savedAnswer.optionIndex !== question.answer) button.classList.add("wrong-choice");
    button.addEventListener("click", () => submitAnswer(question, index));
    options.append(button);
  });
}

function renderRoom(room) {
  currentRoom = room;
  if (!room) {
    setMessage("Bu yarışma odası kapatılmış. Yeni bir kod iste.", "is-error");
    leaveLocalRoom();
    return;
  }

  livePanel.hidden = false;
  if (isHost) {
    if (hostPanel) hostPanel.hidden = false;
    if (createForm) createForm.hidden = true;
    $("host-room-code").textContent = activeRoomCode;
    const count = Object.keys(room.players || {}).length;
    const status = room.status === "waiting" ? `Sınıf düzeyi: ${room.grade}. sınıf · ${count} öğrenci bekleniyor.`
      : room.status === "active" ? `Yarışma sürüyor · ${count} öğrenci`
        : room.status === "finished" ? "Yarışma tamamlandı. Sonuç tablosu aşağıda."
          : "Oda kapatıldı.";
    $("host-room-status").textContent = status;
    renderParticipantList(room);
    $("start-race-button").hidden = room.status !== "waiting";
    $("start-race-button").disabled = count === 0;
    $("next-race-question").hidden = room.status !== "active" || room.currentIndex >= room.questionIds.length - 1;
    $("finish-race-button").hidden = room.status !== "active";
    $("leave-race-button").textContent = "Odayı kapat";
  } else {
    if (joinForm) joinForm.hidden = true;
    if (hostPanel) hostPanel.hidden = true;
    setMessage(`${room.grade}. sınıf yarışmasına katıldın. Takma adın: ${room.players?.[user.uid]?.nickname || "Kaşif"}`, "is-success");
  }

  $("race-grade-label").textContent = `${room.grade}. sınıf`;
  const phase = room.status;
  $("race-waiting").hidden = phase !== "waiting";
  $("race-active-question").hidden = phase !== "active";
  $("race-finished").hidden = phase !== "finished";

  if (phase === "waiting") {
    $("race-waiting").textContent = isHost ? "Öğrenciler katılınca Yarışmayı başlat düğmesine bas." : "Öğretmenin yarışmayı başlatması bekleniyor.";
    $("race-question-number").textContent = `${room.questionIds.length} soru`;
  } else if (phase === "active") {
    const question = questionById[room.currentQuestionId];
    $("race-question-number").textContent = `Soru ${room.currentIndex + 1} / ${room.questionIds.length}`;
    if (question) {
      $("race-question-topic").textContent = question.topic;
      $("race-question-text").textContent = question.text;
      renderAnswer(question, room.answers?.[user.uid]?.[question.id]);
    }
  } else if (phase === "finished") {
    $("race-question-number").textContent = "Sonuçlar";
    const scores = getScores(room);
    const winners = scores.filter((player) => player.stars === scores[0]?.stars);
    $("race-winner-text").textContent = winners.length
      ? winners.length > 1
        ? `Berabere! ${winners.map((player) => player.nickname).join(", ")} ${scores[0].stars} yıldızla birinci oldu!`
        : `${winners[0].nickname} ${winners[0].stars} yıldızla yarışmayı kazandı!`
      : "Bu yarışmada henüz puan yok.";
  } else {
    $("race-waiting").hidden = false;
    $("race-waiting").textContent = "Öğretmen bu odayı kapattı.";
    $("race-question-number").textContent = "Oda kapalı";
  }

  renderLeaderboard(room);
}

function subscribeToRoom(code, host) {
  if (unsubscribeRoom) unsubscribeRoom();
  activeRoomCode = code;
  activeRoomRef = ref(database, `rooms/${code}`);
  isHost = host;
  sessionStorage.setItem("mka-race-room", code);
  sessionStorage.setItem("mka-race-host", String(host));
  unsubscribeRoom = onValue(activeRoomRef, (snapshot) => renderRoom(snapshot.val()));
}

function leaveLocalRoom() {
  if (unsubscribeRoom) unsubscribeRoom();
  unsubscribeRoom = null;
  activeRoomRef = null;
  activeRoomCode = "";
  currentRoom = null;
  isHost = false;
  answerPending = false;
  sessionStorage.removeItem("mka-race-room");
  sessionStorage.removeItem("mka-race-host");
  if (createForm) createForm.hidden = false;
  if (joinForm) joinForm.hidden = false;
  if (hostPanel) hostPanel.hidden = true;
  if (livePanel) livePanel.hidden = true;
}

function makeRoomCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const random = new Uint8Array(6);
  crypto.getRandomValues(random);
  return [...random].map((number) => alphabet[number % alphabet.length]).join("");
}

function chooseQuestionIds(grade) {
  const pool = questions.filter((question) => question.grade === grade);
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, 5).map((question) => question.id);
}

async function createRoom(event) {
  event.preventDefault();
  setFormsEnabled(false);
  try {
    const grade = Number($("host-grade").value);
    for (let attempt = 0; attempt < 5; attempt += 1) {
      const code = makeRoomCode();
      const roomRef = ref(database, `rooms/${code}`);
      const existing = await get(roomRef);
      if (existing.exists()) continue;
      await set(roomRef, {
        hostUid: user.uid,
        grade,
        status: "waiting",
        questionIds: chooseQuestionIds(grade),
        currentIndex: -1,
        currentQuestionId: "",
        createdAt: Date.now(),
        players: {},
        answers: {}
      });
      subscribeToRoom(code, true);
      setMessage("Yarışma odası hazır. Kodu öğrencilerinle paylaş.", "is-success");
      return;
    }
    throw new Error("Oda kodu oluşturulamadı. Yeniden dene.");
  } catch (error) {
    console.error(error);
    setMessage("Oda açılamadı. Firebase bağlantı ayarlarını ve veritabanı kurallarını kontrol et.", "is-error");
  } finally {
    setFormsEnabled(true);
  }
}

async function joinRoom(event) {
  event.preventDefault();
  const nickname = $("student-nickname").value.trim();
  const code = $("student-room-code").value.trim().toUpperCase();
  const grade = Number($("student-grade").value);
  if (nickname.length < 2 || nickname.length > 18) {
    setMessage("Takma adın 2–18 karakter olmalı.", "is-error");
    return;
  }
  if (!/^[A-Z0-9]{6,8}$/.test(code)) {
    setMessage("Oda kodunu kontrol et; kod 6–8 harf veya rakamdan oluşur.", "is-error");
    return;
  }
  setFormsEnabled(false);
  try {
    const roomRef = ref(database, `rooms/${code}`);
    const snapshot = await get(roomRef);
    if (!snapshot.exists()) throw new Error("Bu kodla açık bir yarışma odası bulunamadı.");
    const room = snapshot.val();
    if (Number(room.grade) !== grade) throw new Error(`Bu oda ${room.grade}. sınıflar için. Sınıf seçimini kontrol et.`);
    if (room.status === "finished") throw new Error("Bu yarışma bitmiş. Öğretmeninden yeni bir oda kodu iste.");
    const existingPlayer = room.players?.[user.uid];
    if (!existingPlayer) {
      if (room.status !== "waiting") throw new Error("Yarışma başladı; yeni katılımcı alınmıyor.");
      await set(ref(database, `rooms/${code}/players/${user.uid}`), { nickname, joinedAt: Date.now() });
    }
    subscribeToRoom(code, false);
    setMessage("Yarışma odasına bağlandın!", "is-success");
  } catch (error) {
    console.error(error);
    setMessage(error.message || "Odaya katılınamadı. Oda kodunu tekrar kontrol et.", "is-error");
  } finally {
    setFormsEnabled(true);
  }
}

async function submitAnswer(question, optionIndex) {
  if (isHost || answerPending || !activeRoomRef || !user) return;
  if (currentRoom?.answers?.[user.uid]?.[question.id]) return;
  answerPending = true;
  renderAnswer(question, null);
  try {
    await set(ref(database, `rooms/${activeRoomCode}/answers/${user.uid}/${question.id}`), {
      optionIndex,
      answeredAt: Date.now()
    });
  } catch (error) {
    console.error(error);
    setMessage("Cevabın kaydedilemedi. Oda hâlâ açık mı kontrol et.", "is-error");
  } finally {
    answerPending = false;
    if (currentRoom?.currentQuestionId === question.id) {
      renderAnswer(question, currentRoom.answers?.[user.uid]?.[question.id]);
    }
  }
}

async function startRace() {
  if (!currentRoom || Object.keys(currentRoom.players || {}).length === 0) return;
  const questionId = currentRoom.questionIds[0];
  try {
    await update(activeRoomRef, { status: "active", currentIndex: 0, currentQuestionId: questionId });
  } catch (error) {
    console.error(error);
    setMessage("Yarışma başlatılamadı. Veritabanı kurallarını kontrol et.", "is-error");
  }
}

async function nextQuestion() {
  if (!currentRoom) return;
  const nextIndex = currentRoom.currentIndex + 1;
  const questionId = currentRoom.questionIds[nextIndex];
  if (!questionId) return;
  try {
    await update(activeRoomRef, { currentIndex: nextIndex, currentQuestionId: questionId });
  } catch (error) {
    console.error(error);
    setMessage("Sonraki soru açılamadı. Veritabanı kurallarını kontrol et.", "is-error");
  }
}

async function finishRace() {
  if (!activeRoomRef) return;
  try {
    await update(activeRoomRef, { status: "finished" });
  } catch (error) {
    console.error(error);
    setMessage("Yarışma bitirilemedi. Veritabanı kurallarını kontrol et.", "is-error");
  }
}

async function leaveRoom() {
  if (isHost && activeRoomRef) {
    try {
      await remove(activeRoomRef);
    } catch (error) {
      console.error(error);
      setMessage("Oda kapatılamadı. Biraz sonra tekrar dene.", "is-error");
      return;
    }
  }
  leaveLocalRoom();
  setMessage("Odadan ayrıldın.");
}

async function restoreRoom() {
  const code = sessionStorage.getItem("mka-race-room");
  const storedHost = sessionStorage.getItem("mka-race-host") === "true";
  if (!code) return;
  try {
    const snapshot = await get(ref(database, `rooms/${code}`));
    if (!snapshot.exists()) {
      leaveLocalRoom();
      return;
    }
    const room = snapshot.val();
    const host = room.hostUid === user.uid;
    if (!host && !room.players?.[user.uid]) {
      leaveLocalRoom();
      return;
    }
    subscribeToRoom(code, host || storedHost && room.hostUid === user.uid);
    setMessage("Açık yarışma odana yeniden bağlandın.", "is-success");
  } catch (error) {
    console.error(error);
  }
}

createForm?.addEventListener("submit", createRoom);
joinForm?.addEventListener("submit", joinRoom);
$("start-race-button")?.addEventListener("click", startRace);
$("next-race-question")?.addEventListener("click", nextQuestion);
$("finish-race-button")?.addEventListener("click", finishRace);
$("leave-race-button")?.addEventListener("click", leaveRoom);

function setTeacherDashboard(visible) {
  if (teacherLoginCard) teacherLoginCard.hidden = visible;
  if (teacherDashboard) teacherDashboard.hidden = !visible;
  setFormsEnabled(visible);
}

function showAuthError(error) {
  console.error(error);
  setFormsEnabled(false);
  const rawCode = error?.code || "auth/unknown-error";
  const code = rawCode.includes("api-key-not-valid") ? "auth/api-key-not-valid" : rawCode;
  const details = {
    "auth/operation-not-allowed": "Firebase Authentication içinde gereken giriş yöntemini etkinleştir.",
    "auth/unauthorized-domain": "Sitenin alan adını Firebase Authorized domains listesine ekle.",
    "auth/api-key-not-valid": "Firebase Web App config içindeki apiKey değerini aynen kopyala.",
    "auth/network-request-failed": "Bağlantıyı ve tarayıcı engelleyicilerini kontrol et.",
    "auth/invalid-credential": "E-posta veya parola hatalı. Firebase Authentication > Users bölümündeki öğretmen hesabını kontrol et.",
    "auth/user-not-found": "Bu e-postayla Firebase öğretmen hesabı oluşturulmamış.",
    "auth/wrong-password": "Öğretmen hesabı parolasını kontrol et."
  };
  setMessage(`Firebase giriş hatası: ${code}. ${details[code] || "Firebase ayarlarını kontrol et."}`, "is-error");
}

async function loginTeacher(event) {
  event.preventDefault();
  const email = $("teacher-email").value.trim().toLowerCase();
  const password = $("teacher-password").value;
  const submit = teacherLoginForm.querySelector("button[type='submit']");
  if (email !== teacherEmail) {
    setMessage("Bu e-posta öğretmen paneli için yetkili değil.", "is-error");
    return;
  }
  submit.disabled = true;
  try {
    if (auth.currentUser) await signOut(auth);
    const credential = await signInWithEmailAndPassword(auth, email, password);
    if (credential.user.email?.toLowerCase() !== teacherEmail) {
      await signOut(auth);
      throw new Error("Bu hesap öğretmen paneli için yetkili değil.");
    }
    user = credential.user;
    setTeacherDashboard(true);
    setMessage("Öğretmen hesabıyla giriş yapıldı. Oda kodunu yalnızca öğrencilerinle paylaş.", "is-success");
    await restoreRoom();
  } catch (error) {
    showAuthError(error);
  } finally {
    submit.disabled = false;
  }
}

async function logoutTeacher() {
  try {
    await signOut(auth);
    leaveLocalRoom();
    setTeacherDashboard(false);
    setMessage("Oturum kapatıldı.");
  } catch (error) {
    showAuthError(error);
  }
}

teacherLoginForm?.addEventListener("submit", loginTeacher);
$("teacher-logout-button")?.addEventListener("click", logoutTeacher);

const requiredConfig = ["apiKey", "authDomain", "databaseURL", "projectId", "appId"];
const hasFirebaseConfig = requiredConfig.every((key) => typeof firebaseConfig[key] === "string" && firebaseConfig[key].trim() && !firebaseConfig[key].includes("BURAYA"));

if (!hasFirebaseConfig) {
  setFormsEnabled(false);
  setMessage("Yarışma henüz bağlanmadı. Firebase projesi oluşturulup firebase-config.js ayarları girilince etkinleşecek.");
} else {
  try {
    const app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    database = getDatabase(app);
    await setPersistence(auth, browserSessionPersistence);
    if (teacherPage) {
      setTeacherDashboard(false);
      if (auth.currentUser?.email?.toLowerCase() === teacherEmail) {
        user = auth.currentUser;
        setTeacherDashboard(true);
        setMessage("Öğretmen hesabıyla giriş yapıldı.", "is-success");
        restoreRoom();
      } else {
        if (auth.currentUser) await signOut(auth);
        setMessage("Oda açmak için öğretmen hesabıyla giriş yap.");
      }
    } else {
      if (auth.currentUser && !auth.currentUser.isAnonymous) await signOut(auth);
      if (auth.currentUser?.isAnonymous) {
        user = auth.currentUser;
        setMessage("Yarışma sistemine bağlandın.", "is-success");
        restoreRoom();
      } else {
        signInAnonymously(auth).then((credential) => {
          user = credential.user;
          setMessage("Yarışma sistemine bağlandın.", "is-success");
          restoreRoom();
        }).catch(showAuthError);
      }
    }
  } catch (error) {
    console.error(error);
    setFormsEnabled(false);
    setMessage("Firebase ayarları okunamadı. firebase-config.js içindeki bilgileri kontrol et.", "is-error");
  }
}
