import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-app.js";
import { getAuth, signInAnonymously, signInWithEmailAndPassword, signOut, setPersistence, browserSessionPersistence } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-auth.js";
import { getDatabase, ref, get, set, update, remove, onValue, push } from "https://www.gstatic.com/firebasejs/13.5.0/firebase-database.js";
import { firebaseConfig } from "./firebase-config.js?v=5";

const questions = [
  { id: "g1-1", grade: 1, topic: "Matematik · Sayılar", text: "Keşif haritasında 8 yıldız vardı. 7 yıldız daha çizildi. Kaç yıldız oldu?", options: ["14", "15", "16"], answer: 1, explain: "8 + 7 = 15." },
  { id: "g1-2", grade: 1, topic: "Matematik · Çıkarma", text: "17 yaprağın 9'u deftere yapıştırıldı. Kaç yaprak kaldı?", options: ["7", "8", "9"], answer: 1, explain: "17 − 9 = 8 yaprak kaldı." },
  { id: "g1-3", grade: 1, topic: "Matematik · Eşitlik", text: "12 + ? = 19 eşitliğinde eksik sayı kaçtır?", options: ["6", "7", "8"], answer: 1, explain: "12'nin üzerine 7 eklersek 19 olur." },
  { id: "g1-4", grade: 1, topic: "Matematik · Örüntü", text: "3, 5, 7, 9 örüntüsü aynı kuralla sürerse sıradaki sayı hangisidir?", options: ["10", "11", "12"], answer: 1, explain: "Örüntü her adımda 2 artıyor; sıradaki sayı 11." },
  { id: "g1-5", grade: 1, topic: "Matematik · Geometrik Şekiller", text: "Üçgen biçimindeki bir levhanın kaç kenarı ve kaç köşesi vardır?", options: ["3 kenar, 3 köşe", "4 kenar, 4 köşe", "3 kenar, köşesi yok"], answer: 0, explain: "Üçgenin üç kenarı ve üç köşesi vardır." },
  { id: "g1-6", grade: 1, topic: "Hayat Bilgisi · Güvenliğim", text: "Okul yolunda karşıya geçmek için en güvenli seçim hangisidir?", options: ["Araçların arasından geçmek", "Yaya geçidini kullanıp trafiği kontrol etmek", "Koşarak yolun ortasından geçmek"], answer: 1, explain: "Yaya geçidini kullanmalı, çevreyi kontrol etmeli ve gerekirse bir yetişkinden yardım istemeliyiz." },
  { id: "g1-7", grade: 1, topic: "Hayat Bilgisi · Doğa ve Çevre", text: "Sınıf bitkisinin toprağı kurumuş. Ona nasıl yardımcı olabilirsin?", options: ["İhtiyacı kadar sulayarak", "Yapraklarını kopararak", "Üzerini kapatarak"], answer: 0, explain: "Bitkiler yaşamak için suya ihtiyaç duyar; sulama ihtiyacına göre yapılır." },
  { id: "g1-8", grade: 1, topic: "Hayat Bilgisi · Ben ve Okulum", text: "Arkadaşın konuşurken onu dinleyip sıranı beklemek hangi davranışı gösterir?", options: ["Saygı", "İsraf", "Dikkatsizlik"], answer: 0, explain: "Birbirimizi dinlemek ve sırayla konuşmak saygılı iletişimdir." },
  { id: "g2-1", grade: 2, topic: "Matematik · Toplama", text: "Harita defteri 28 TL, kalem 17 TL. İkisini almak için kaç TL gerekir?", options: ["45", "46", "55"], answer: 0, explain: "28 + 17 = 45 TL." },
  { id: "g2-2", grade: 2, topic: "Matematik · Çıkarma", text: "83 boncuğun 47'si bilekliğe takıldı. Kaç boncuk kaldı?", options: ["36", "46", "40"], answer: 0, explain: "83 − 47 = 36 boncuk kalır." },
  { id: "g2-3", grade: 2, topic: "Matematik · Paralar", text: "Bir defter 18 TL, kalem 12 TL. 50 TL veren kaşif kaç TL para üstü alır?", options: ["20 TL", "30 TL", "32 TL"], answer: 0, explain: "18 + 12 = 30 TL; 50 − 30 = 20 TL para üstü." },
  { id: "g2-4", grade: 2, topic: "Matematik · Zaman", text: "Keşif 10.15'te başladı ve 11.00'de bitti. Kaç dakika sürdü?", options: ["30", "45", "60"], answer: 1, explain: "10.15 ile 11.00 arasında 45 dakika vardır." },
  { id: "g2-5", grade: 2, topic: "Matematik · Bütün ve Parça", text: "24 kartın önce yarısı seçildi. Seçilen kartların yarısı mavi. Kaç mavi kart seçildi?", options: ["6", "12", "18"], answer: 0, explain: "24'ün yarısı 12; 12'nin yarısı 6'dır." },
  { id: "g2-6", grade: 2, topic: "Matematik · Örüntü", text: "14, 19, 24, 29 örüntüsünde sıradaki sayı hangisidir?", options: ["32", "33", "34"], answer: 2, explain: "Her adımda 5 artıyor: 29 + 5 = 34." },
  { id: "g2-7", grade: 2, topic: "Matematik · Veriler", text: "Bir dalda 8 kuş, diğerinde 6 kuş var. İlk dalda kaç kuş daha fazla?", options: ["2", "6", "14"], answer: 0, explain: "Farkı bulmak için 8 − 6 = 2 hesaplarız." },
  { id: "g2-8", grade: 2, topic: "Hayat Bilgisi · Doğa ve Çevre", text: "Kâğıt ve meyve kabukları karışmış. Geri dönüşümü kolaylaştırmak için ne yapmalıyız?", options: ["Atıkları türlerine göre ayırmak", "Hepsini yere bırakmak", "Kâğıtları suya atmak"], answer: 0, explain: "Atıkları uygun türdeki kutulara ayırmak geri dönüşümü kolaylaştırır." },
  { id: "g3-1", grade: 3, topic: "Matematik · Çarpma", text: "6 kutunun her birinde 8 fosil kartı var. Toplam kaç kart var?", options: ["42", "48", "56"], answer: 1, explain: "6 × 8 = 48 kart." },
  { id: "g3-2", grade: 3, topic: "Matematik · Bölme", text: "72 doğa kartı 8 takıma eşit dağıtılıyor. Her takım kaç kart alır?", options: ["8", "9", "10"], answer: 1, explain: "72 ÷ 8 = 9 kart." },
  { id: "g3-3", grade: 3, topic: "Matematik · İki Adımlı Problem", text: "4 rafta 12'şer kitap vardı. 7 kitap daha kondu. Toplam kaç kitap oldu?", options: ["48", "55", "60"], answer: 1, explain: "Önce 4 × 12 = 48, sonra 48 + 7 = 55." },
  { id: "g3-4", grade: 3, topic: "Matematik · Kesirler", text: "20 metrelik parkurun dörtte biri kaç metredir?", options: ["4", "5", "10"], answer: 1, explain: "20'yi 4 eşit parçaya böleriz: 20 ÷ 4 = 5." },
  { id: "g3-5", grade: 3, topic: "Matematik · Veriler", text: "Pazartesi 12, salı 9 kitap okundu. Pazartesi kaç kitap daha fazla okunmuş?", options: ["3", "21", "108"], answer: 0, explain: "12 − 9 = 3 kitap fark vardır." },
  { id: "g3-6", grade: 3, topic: "Fen Bilimleri · Canlılar", text: "Arıların çiçekler arasında polen taşıması hangi sürece yardımcı olur?", options: ["Bitkilerin çoğalmasına", "Taşların büyümesine", "Gündüzün oluşmasına"], answer: 0, explain: "Polen taşınması birçok bitkinin çoğalmasına yardımcı olur." },
  { id: "g3-7", grade: 3, topic: "Fen Bilimleri · Madde", text: "Soğuk bardağın dışındaki su damlaları en iyi nasıl açıklanır?", options: ["Havadaki su buharı soğuyup sıvılaşır", "Bardak su üretir", "Cam eriyip su olur"], answer: 0, explain: "Su buharı soğuk yüzeyde yoğunlaşıp sıvı damlalara dönüşebilir." },
  { id: "g3-8", grade: 3, topic: "Matematik · Geometri", text: "Kenarları 8 m ve 5 m olan dikdörtgen bahçenin çevresi kaç metredir?", options: ["13", "26", "40"], answer: 1, explain: "Çevre 8 + 5 + 8 + 5 = 26 metredir." },
  { id: "g4-1", grade: 4, topic: "Matematik · İşlemler", text: "Kütüphanede 1.250 kitap vardı. 3 sınıfın her biri 125 kitap getirdi. Yeni toplam kaçtır?", options: ["1.625", "1.675", "1.725"], answer: 0, explain: "3 × 125 = 375; 1.250 + 375 = 1.625." },
  { id: "g4-2", grade: 4, topic: "Matematik · Çarpma", text: "Bir geziye 18 otobüsün her birinde 24 öğrenci katılıyor. Toplam kaç öğrenci vardır?", options: ["422", "432", "442"], answer: 1, explain: "18 × 24 = 432 öğrenci." },
  { id: "g4-3", grade: 4, topic: "Matematik · Bölme", text: "864 fidan 12 eşit sıraya dikiliyor. Her sırada kaç fidan olur?", options: ["62", "72", "82"], answer: 1, explain: "864 ÷ 12 = 72 fidan." },
  { id: "g4-4", grade: 4, topic: "Matematik · Kesirler", text: "Bir rotanın 2/8'i sabah, 3/8'i öğleden sonra yüründü. Kaçta kaçı kaldı?", options: ["3/8", "5/8", "6/8"], answer: 0, explain: "Yürünmüş kısım 5/8; kalan kısım 3/8'dir." },
  { id: "g4-5", grade: 4, topic: "Matematik · Zaman", text: "Gezi 09.35'te başlayıp 11.20'de bitti. Gezi kaç dakika sürdü?", options: ["95", "105", "115"], answer: 1, explain: "09.35'ten 11.20'ye 1 saat 45 dakika, yani 105 dakika geçer." },
  { id: "g4-6", grade: 4, topic: "Fen Bilimleri · Dünya ve Gökyüzü", text: "Güneş'in gün içinde yer değiştiriyor gibi görünmesinin temel nedeni nedir?", options: ["Dünya'nın kendi ekseni çevresinde dönmesi", "Güneş'in Dünya çevresinde dönmesi", "Ay'ın ışık vermesi"], answer: 0, explain: "Dünya kendi ekseni çevresinde döndüğü için Güneş'in konumu değişiyor gibi görünür." },
  { id: "g4-7", grade: 4, topic: "Fen Bilimleri · Kuvvet", text: "Duran topa vurunca top hareket ediyor. Kuvvetin hangi etkisi görülüyor?", options: ["Cismi hareket ettirmesi", "Cismin rengini değiştirmesi", "Cismin kütlesini yok etmesi"], answer: 0, explain: "Kuvvet, duran bir cismi hareket ettirebilir." },
  { id: "g4-8", grade: 4, topic: "Sosyal Bilgiler · Yönler", text: "Haritada kuzey yukarıyı gösteriyorsa doğu hangi taraftadır?", options: ["Sağ", "Sol", "Aşağı"], answer: 0, explain: "Kuzey yukarıdaysa doğu sağ tarafta kalır." },
  { id: "g5-1", grade: 5, topic: "Matematik · Basamak Değeri", text: "507.304 sayısında 7 rakamının basamak değeri kaçtır?", options: ["7.000", "70.000", "700"], answer: 0, explain: "7 binler basamağındadır; basamak değeri 7.000'dir." },
  { id: "g5-2", grade: 5, topic: "Matematik · Problem Çözme", text: "Her birinde 48 kitap olan 16 kolinin 275 kitabı dağıtıldı. Kaç kitap kaldı?", options: ["493", "503", "513"], answer: 0, explain: "16 × 48 = 768; 768 − 275 = 493." },
  { id: "g5-3", grade: 5, topic: "Matematik · Bölme", text: "2.400 litre su 6 depoya eşit paylaştırılıyor. Her depoda kaç litre olur?", options: ["400", "410", "440"], answer: 0, explain: "2.400 ÷ 6 = 400 litre." },
  { id: "g5-4", grade: 5, topic: "Fen Bilimleri · Ay", text: "Ay'ın evrelerinin düzenli biçimde tekrar etmesi en iyi hangi açıklamayla ilişkilidir?", options: ["Ay'ın Dünya çevresinde dolanıp Güneş'ten ışık alması", "Ay'ın kendi ışığını açıp kapatması", "Ay'ın her ay küçülmesi"], answer: 0, explain: "Ay, Güneş'ten aldığı ışıkla aydınlanır; dolanırken aydınlık bölümünü farklı görürüz." },
  { id: "g5-5", grade: 5, topic: "Fen Bilimleri · Kuvvet", text: "Oyuncak araba pürüzlü halıda kısa, düz zeminde daha uzun yol alıyor. En iyi çıkarım hangisidir?", options: ["Yüzeyin sürtünmesi hareketi etkiler", "Arabanın rengi değişti", "Düz zemin arabaya enerji üretti"], answer: 0, explain: "Yüzeylerin sürtünme özellikleri cismin hareketini etkiler." },
  { id: "g5-6", grade: 5, topic: "Fen Bilimleri · Işık", text: "Işık kaynağı ile duvar arasına opak cisim konursa duvarda ne oluşabilir?", options: ["Gölge", "Yeni bir ışık kaynağı", "Her zaman gökkuşağı"], answer: 0, explain: "Opak cisim ışığı engeller ve arkasında gölge oluşabilir." },
  { id: "g5-7", grade: 5, topic: "Fen Bilimleri · Maddenin Doğası", text: "Buz erirken çevresinden ısı alır. Bu sırada hangi hâl değişimi gerçekleşir?", options: ["Katıdan sıvıya", "Sıvıdan gaza", "Gazdan katıya"], answer: 0, explain: "Erime, katı maddenin ısı alarak sıvı hâle geçmesidir." },
  { id: "g5-8", grade: 5, topic: "Fen Bilimleri · Sürdürülebilir Yaşam", text: "Okul atık miktarını azaltmak istiyor. Hangi uygulama geri dönüşümü destekler?", options: ["Atıkları kaynağında türüne göre ayırmak", "Tüm atıkları karıştırmak", "Tek kullanımlık ürünleri artırmak"], answer: 0, explain: "Atıkları kaynağında ayırmak geri kazanımı kolaylaştırır." }
];
const questionById = Object.fromEntries(questions.map((question) => [question.id, question]));
const $ = (id) => document.getElementById(id);
const createForm = $("create-race-form");
const joinForm = $("join-race-form");
const teacherPage = document.body.dataset.page === "teacher";
const teacherLoginForm = $("teacher-login-form");
const teacherLoginCard = $("teacher-login-card");
const teacherDashboard = $("teacher-dashboard");
const noteForm = $("teacher-message-form");
const noteInput = $("teacher-message");
const noteCount = $("message-count");
const noteFeedback = $("message-feedback");
const noteSubmit = noteForm?.querySelector("button[type='submit']");
const teacherNotes = $("teacher-message-list");
const teacherNotesStatus = $("teacher-message-status");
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
let unsubscribeMessages = null;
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

function setNoteFormEnabled(enabled) {
  if (noteSubmit) noteSubmit.disabled = !enabled;
}

function setTeacherNotesStatus(text, type = "") {
  if (!teacherNotesStatus) return;
  teacherNotesStatus.textContent = text;
  teacherNotesStatus.classList.remove("is-error", "is-success");
  if (type) teacherNotesStatus.classList.add(type);
}

function renderTeacherNotes(snapshot) {
  if (!teacherNotes) return;
  teacherNotes.replaceChildren();
  const entries = Object.entries(snapshot.val() || {}).sort((a, b) => (Number(b[1]?.createdAt) || 0) - (Number(a[1]?.createdAt) || 0));
  if (!entries.length) {
    setTeacherNotesStatus("Henüz öğrenci notu yok.");
    return;
  }
  setTeacherNotesStatus(`${entries.length} not listelendi. En yeni not en üstte.`);
  const dateFormatter = new Intl.DateTimeFormat("tr-TR", { dateStyle: "short", timeStyle: "short" });
  for (const [id, note] of entries) {
    if (typeof note?.text !== "string") continue;
    const card = document.createElement("article");
    card.className = "teacher-message-item";
    const header = document.createElement("div");
    header.className = "teacher-message-item-header";
    const date = document.createElement("time");
    const timestamp = Number(note.createdAt);
    if (Number.isFinite(timestamp) && timestamp > 0) {
      date.dateTime = new Date(timestamp).toISOString();
      date.textContent = dateFormatter.format(timestamp);
    } else {
      date.textContent = "Tarih bilgisi yok";
    }
    const removeButton = document.createElement("button");
    removeButton.className = "room-link-button teacher-note-delete";
    removeButton.type = "button";
    removeButton.textContent = "Sil";
    removeButton.setAttribute("aria-label", "Bu öğrenci notunu sil");
    removeButton.addEventListener("click", async () => {
      removeButton.disabled = true;
      try {
        await remove(ref(database, `messages/${id}`));
      } catch (error) {
        console.error(error);
        setTeacherNotesStatus("Not silinemedi. Firebase kurallarını kontrol et.", "is-error");
        removeButton.disabled = false;
      }
    });
    const text = document.createElement("p");
    text.className = "teacher-message-text";
    text.textContent = note.text;
    header.append(date, removeButton);
    card.append(header, text);
    teacherNotes.append(card);
  }
}

function subscribeToTeacherMessages() {
  if (!teacherNotes || !database || user?.email?.toLowerCase() !== teacherEmail) return;
  if (unsubscribeMessages) unsubscribeMessages();
  setTeacherNotesStatus("Notlar yükleniyor…");
  unsubscribeMessages = onValue(ref(database, "messages"), renderTeacherNotes, (error) => {
    console.error(error);
    setTeacherNotesStatus("Notlar alınamadı. Firebase Realtime Database kurallarını kontrol et.", "is-error");
  });
}

async function submitTeacherNote(event) {
  event.preventDefault();
  const text = noteInput.value.trim();
  if (!text) return;
  if (!user?.isAnonymous) {
    noteFeedback.textContent = "Not göndermek için bağlantının kurulmasını bekle.";
    return;
  }
  setNoteFormEnabled(false);
  noteFeedback.textContent = "Not gönderiliyor…";
  try {
    const noteRef = push(ref(database, "messages"));
    await set(noteRef, { text, createdAt: Date.now() });
    noteInput.value = "";
    noteCount.textContent = "0 / 500";
    noteFeedback.textContent = "Notun öğretmene ulaştı. Öğretmen panelinden görebilir.";
  } catch (error) {
    console.error(error);
    noteFeedback.textContent = "Not gönderilemedi. Biraz sonra tekrar dene.";
  } finally {
    setNoteFormEnabled(Boolean(user?.isAnonymous));
  }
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
    subscribeToTeacherMessages();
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
    if (unsubscribeMessages) unsubscribeMessages();
    unsubscribeMessages = null;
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
noteForm?.addEventListener("submit", submitTeacherNote);
setNoteFormEnabled(false);

const requiredConfig = ["apiKey", "authDomain", "databaseURL", "projectId", "appId"];
const hasFirebaseConfig = requiredConfig.every((key) => typeof firebaseConfig[key] === "string" && firebaseConfig[key].trim() && !firebaseConfig[key].includes("BURAYA"));

if (!hasFirebaseConfig) {
  setFormsEnabled(false);
  setNoteFormEnabled(false);
  setTeacherNotesStatus("Firebase bağlantısı kurulamadı.", "is-error");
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
        subscribeToTeacherMessages();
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
        setNoteFormEnabled(true);
        setMessage("Yarışma sistemine bağlandın.", "is-success");
        restoreRoom();
      } else {
        signInAnonymously(auth).then((credential) => {
          user = credential.user;
          setNoteFormEnabled(true);
          setMessage("Yarışma sistemine bağlandın.", "is-success");
          restoreRoom();
        }).catch(showAuthError);
      }
    }
  } catch (error) {
    console.error(error);
    setFormsEnabled(false);
    setNoteFormEnabled(false);
    setMessage("Firebase ayarları okunamadı. firebase-config.js içindeki bilgileri kontrol et.", "is-error");
  }
}
