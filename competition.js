import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getAuth, signInAnonymously } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";
import { getDatabase, ref, get, set, update, remove, onValue } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-database.js";
import { firebaseConfig } from "./firebase-config.js";

const questions = [
  { id: "g1-1", grade: 1, text: "4 + 3 kaç eder?", options: ["6", "7", "8"], answer: 1, explain: "4'ün üzerine 3 ekleyince 7 olur." },
  { id: "g1-2", grade: 1, text: "Gündüz gökyüzünü aydınlatan nedir?", options: ["Güneş", "Ay", "Yıldızlar"], answer: 0, explain: "Güneş gündüz Dünya'yı aydınlatır." },
  { id: "g1-3", grade: 1, text: "Miyavlayan hayvan hangisidir?", options: ["Kedi", "Tavşan", "Balık"], answer: 0, explain: "Kedi miyavlar." },
  { id: "g1-4", grade: 1, text: "Bir haftada kaç gün vardır?", options: ["5", "7", "9"], answer: 1, explain: "Bir hafta 7 gündür." },
  { id: "g1-5", grade: 1, text: "Bitkilerin büyümesine hangisi yardım eder?", options: ["Su ve güneş ışığı", "Oyuncak", "Plastik"], answer: 0, explain: "Bitkiler büyümek için suya ve ışığa ihtiyaç duyar." },
  { id: "g2-1", grade: 2, text: "9 − 4 kaç eder?", options: ["4", "5", "6"], answer: 1, explain: "9'dan 4 çıkınca 5 kalır." },
  { id: "g2-2", grade: 2, text: "Kelebeğin yaşamı hangi canlıdan başlar?", options: ["Yumurtadan", "Taştan", "Yapraktan"], answer: 0, explain: "Kelebekler yumurtadan çıkar; sonra tırtıl olurlar." },
  { id: "g2-3", grade: 2, text: "12 + 5 kaç eder?", options: ["16", "17", "18"], answer: 1, explain: "12'nin üzerine 5 ekleyince 17 olur." },
  { id: "g2-4", grade: 2, text: "Üç kenarı olan şekil hangisidir?", options: ["Üçgen", "Kare", "Daire"], answer: 0, explain: "Üçgenin üç kenarı vardır." },
  { id: "g2-5", grade: 2, text: "Su çok soğuyup donunca neye dönüşür?", options: ["Buhara", "Buz", "Kuma"], answer: 1, explain: "Su donunca buz olur." },
  { id: "g3-1", grade: 3, text: "Arılar çiçeklerden ne toplar?", options: ["Kum", "Nektar", "Kar"], answer: 1, explain: "Arılar çiçeklerden nektar toplar ve polenleri taşır." },
  { id: "g3-2", grade: 3, text: "5 × 4 kaç eder?", options: ["15", "20", "25"], answer: 1, explain: "5 kere 4, 20 eder." },
  { id: "g3-3", grade: 3, text: "Buz ısınınca ne olur?", options: ["Taşa dönüşür", "Suya dönüşür", "Işık saçar"], answer: 1, explain: "Buz eriyince sıvı su olur." },
  { id: "g3-4", grade: 3, text: "Kanı vücudumuza pompalayan organ hangisidir?", options: ["Mide", "Kalp", "Kulak"], answer: 1, explain: "Kalp kanı vücudumuza pompalar." },
  { id: "g3-5", grade: 3, text: "Dünya'nın şekli en çok neye benzer?", options: ["Küp kutuya", "Küreye", "Üçgene"], answer: 1, explain: "Dünya, kutuplardan biraz basık bir küreye benzer." },
  { id: "g4-1", grade: 4, text: "Güneş Sistemi'ndeki en büyük gezegen hangisidir?", options: ["Mars", "Jüpiter", "Merkür"], answer: 1, explain: "Jüpiter, Güneş Sistemi'nin en büyük gezegenidir." },
  { id: "g4-2", grade: 4, text: "48 ÷ 6 kaç eder?", options: ["7", "8", "9"], answer: 1, explain: "48'i 6 eşit gruba bölersek her grupta 8 olur." },
  { id: "g4-3", grade: 4, text: "Bitkiler fotosentez sırasında havadan hangi gazı kullanır?", options: ["Helyum", "Karbondioksit", "Neon"], answer: 1, explain: "Bitkiler fotosentez sırasında karbondioksit kullanır." },
  { id: "g4-4", grade: 4, text: "2 saat kaç dakikadır?", options: ["100", "120", "140"], answer: 1, explain: "Bir saat 60 dakikadır; 2 saat 120 dakikadır." },
  { id: "g4-5", grade: 4, text: "Bitkilerin kendi besinlerini üretme sürecine ne denir?", options: ["Donma", "Fotosentez", "Erozyon"], answer: 1, explain: "Bitkiler ışık yardımıyla fotosentez yaparak besin üretir." },
  { id: "g5-1", grade: 5, text: "Suyun buharlaşıp yeniden yağmur olması döngüsüne ne denir?", options: ["Uyku döngüsü", "Su döngüsü", "Gölge oyunu"], answer: 1, explain: "Su buharlaşır, bulutlarda yoğunlaşır ve yağış olarak yeryüzüne döner." },
  { id: "g5-2", grade: 5, text: "9 × 7 kaç eder?", options: ["56", "63", "72"], answer: 1, explain: "9 kere 7, 63 eder." },
  { id: "g5-3", grade: 5, text: "100 santimetre kaç metredir?", options: ["10 metre", "1 metre", "1000 metre"], answer: 1, explain: "100 santimetre, 1 metredir." },
  { id: "g5-4", grade: 5, text: "Dünya'nın en dışındaki katmana ne denir?", options: ["Manto", "Yer kabuğu", "Çekirdek"], answer: 1, explain: "Üzerinde yaşadığımız en dış katman yer kabuğudur." },
  { id: "g5-5", grade: 5, text: "Ay geceleri neden parlar?", options: ["Kendi ışığını ürettiği için", "Güneş ışığını yansıttığı için", "Ateşten olduğu için"], answer: 1, explain: "Ay kendi ışığını üretmez; Güneş'ten aldığı ışığı yansıtır." }
];
const questionById = Object.fromEntries(questions.map((question) => [question.id, question]));
const $ = (id) => document.getElementById(id);
const createForm = $("create-race-form");
const joinForm = $("join-race-form");
const message = $("competition-message");
const livePanel = $("competition-live");
const hostPanel = $("host-room-panel");
const participantList = $("participant-list");
const leaderboardList = $("leaderboard-list");

let database;
let user;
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
  createForm.querySelector("button[type='submit']").disabled = !enabled;
  joinForm.querySelector("button[type='submit']").disabled = !enabled;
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
    hostPanel.hidden = false;
    createForm.hidden = true;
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
    joinForm.hidden = true;
    hostPanel.hidden = true;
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
  createForm.hidden = false;
  joinForm.hidden = false;
  hostPanel.hidden = true;
  livePanel.hidden = true;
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

createForm.addEventListener("submit", createRoom);
joinForm.addEventListener("submit", joinRoom);
$("start-race-button").addEventListener("click", startRace);
$("next-race-question").addEventListener("click", nextQuestion);
$("finish-race-button").addEventListener("click", finishRace);
$("leave-race-button").addEventListener("click", leaveRoom);

const requiredConfig = ["apiKey", "authDomain", "databaseURL", "projectId", "appId"];
const hasFirebaseConfig = requiredConfig.every((key) => typeof firebaseConfig[key] === "string" && firebaseConfig[key].trim() && !firebaseConfig[key].includes("BURAYA"));

if (!hasFirebaseConfig) {
  setFormsEnabled(false);
  setMessage("Yarışma henüz bağlanmadı. Firebase projesi oluşturulup firebase-config.js ayarları girilince etkinleşecek.");
} else {
  try {
    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);
    database = getDatabase(app);
    if (auth.currentUser) {
      user = auth.currentUser;
      setMessage("Yarışma sistemine bağlandın.", "is-success");
      restoreRoom();
    } else {
      signInAnonymously(auth).then((credential) => {
        user = credential.user;
        setMessage("Yarışma sistemine bağlandın.", "is-success");
        restoreRoom();
      }).catch((error) => {
        console.error(error);
        setFormsEnabled(false);
        const code = error?.code || "auth/unknown-error";
        const details = {
          "auth/operation-not-allowed": "Firebase Authentication içinde Anonymous sağlayıcısını kontrol et.",
          "auth/unauthorized-domain": "Sitenin kullandığı alan adını Authorized domains listesine ekle.",
          "auth/api-key-not-valid": "firebase-config.js içindeki apiKey değerini Firebase web yapılandırmasıyla karşılaştır.",
          "auth/network-request-failed": "Bağlantıyı ve tarayıcı engelleyicilerini kontrol et."
        };
        setMessage(`Firebase giriş hatası: ${code}. ${details[code] || "Firebase yapılandırmasını kontrol et."}`, "is-error");
      });
    }
  } catch (error) {
    console.error(error);
    setFormsEnabled(false);
    setMessage("Firebase ayarları okunamadı. firebase-config.js içindeki bilgileri kontrol et.", "is-error");
  }
}
