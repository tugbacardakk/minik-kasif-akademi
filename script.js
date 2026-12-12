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
  let currentMath = null;
  let currentWord = null;
  let wordSolved = false;
  let currentQuiz = null;
  let quizSolved = false;

  const mathBank = {
    1: [
      { id: "m1a", text: "Haritada 8 yıldız vardı. Kaşif 6 yıldız daha çizdi. Şimdi kaç yıldız var?", answer: 14 },
      { id: "m1b", text: "Çantadaki 17 yaprağın 8'i deftere yapıştırıldı. Kaç yaprak kaldı?", answer: 9 },
      { id: "m1c", text: "Roket 9 sayısındaydı. 7 basamak ilerledi. Hangi sayıya ulaştı?", answer: 16 },
      { id: "m1d", text: "12'ye kaç eklersek 19 olur?", answer: 7 },
      { id: "m1e", text: "20 taşın 9'u kırmızı. Geri kalan kaç taş mavidir?", answer: 11 },
      { id: "m1f", text: "Bir sırada 6 çocuk, diğer sırada 8 çocuk var. Toplam kaç çocuk var?", answer: 14 },
      { id: "m1g", text: "Kaşif 18 adımın 6'sını yürüdü. Bitirmesi için kaç adım kaldı?", answer: 12 },
      { id: "m1h", text: "Sayı örüntüsü 3, 6, 9 diye gidiyor. Sıradaki sayı kaç?", answer: 12 }
    ],
    2: [
      { id: "m2a", text: "Harita defteri 28 TL, kalem 17 TL. İkisini almak için kaç TL gerekir?", answer: 45 },
      { id: "m2b", text: "Kaşifin 72 boncuğu vardı, 38'ini kullandı. Kaç boncuğu kaldı?", answer: 34 },
      { id: "m2c", text: "Bir sepette 36 elma, diğerinde 27 elma var. Toplam kaç elma var?", answer: 63 },
      { id: "m2d", text: "50 TL'nin 18 TL'siyle defter alındı. Kaç TL kaldı?", answer: 32 },
      { id: "m2e", text: "Bir kurdele 40 cm, diğeri 35 cm. Toplam uzunluk kaç cm?", answer: 75 },
      { id: "m2f", text: "Saat 10.00'da başlayan gezi 2 saat sürdü. Saat kaçta bitti? (24 saat biçimi)", answer: 12 },
      { id: "m2g", text: "24 fındığın yarısı kaç fındıktır?", answer: 12 },
      { id: "m2h", text: "Sayı örüntüsü 15, 20, 25 diye artıyor. Sonraki sayı kaç?", answer: 30 }
    ],
    3: [
      { id: "m3a", text: "6 kutunun her birinde 8 fosil kartı var. Toplam kaç kart var?", answer: 48 },
      { id: "m3b", text: "56 keşif kartı 7 öğrenciye eşit paylaştırılıyor. Her öğrenci kaç kart alır?", answer: 8 },
      { id: "m3c", text: "4 rafta 12'şer kitap, masada da 7 kitap var. Toplam kaç kitap var?", answer: 55 },
      { id: "m3d", text: "20 metrelik parkurun dörtte biri kaç metredir?", answer: 5 },
      { id: "m3e", text: "Dikdörtgen bahçenin kenarları 8 m ve 5 m. Çevresi kaç metredir?", answer: 26 },
      { id: "m3f", text: "Çetelede pazartesi 9, salı 7 kitap okunmuş. İki günde toplam kaç kitap?", answer: 16 },
      { id: "m3g", text: "Bir otobüste 36 kişi vardı. 14 kişi indi, 9 kişi bindi. Şimdi kaç kişi var?", answer: 31 },
      { id: "m3h", text: "Bir deney için 5 şişenin her birine 6 ölçü su kondu. Kaç ölçü su kullanıldı?", answer: 30 }
    ],
    4: [
      { id: "m4a", text: "Okul 4 sınıfa 125'er kitap dağıttı, depoda 86 kitap kaldı. Başta kaç kitap vardı?", answer: 586 },
      { id: "m4b", text: "576 metre ip 8 eşit parçaya kesiliyor. Her parça kaç metredir?", answer: 72 },
      { id: "m4c", text: "Bir gezi 09.35'te başlayıp 11.20'de bitti. Kaç dakika sürdü?", answer: 105 },
      { id: "m4d", text: "Bir kutuda 24 kalem var. 15 kutuda toplam kaç kalem vardır?", answer: 360 },
      { id: "m4e", text: "960 fidan 12 sıraya eşit dikiliyor. Her sırada kaç fidan olur?", answer: 80 },
      { id: "m4f", text: "Dikdörtgen keşif alanı 18 m ve 12 m. Alanı kaç metrekaredir?", answer: 216 },
      { id: "m4g", text: "Kitabın 240 sayfasının önce 85'i, sonra 67'si okundu. Kaç sayfa kaldı?", answer: 88 },
      { id: "m4h", text: "3 km 250 m yürüyen kaşif, 1 km 750 m daha yürüdü. Toplam kaç metre yürüdü?", answer: 5000 }
    ],
    5: [
      { id: "m5a", text: "Okul kampanyası 2.485 kitap topladı, sonra 1.769 kitap daha geldi. Toplam kaç kitap oldu?", answer: 4254 },
      { id: "m5b", text: "12.000 metrelik parkurun 4.785 metresi geçildi. Kaç metre kaldı?", answer: 7215 },
      { id: "m5c", text: "24 kutunun her birinde 36 gözlem kartı var. Toplam kaç kart var?", answer: 864 },
      { id: "m5d", text: "2.400 litre su 6 depoya eşit paylaştırılıyor. Her depoda kaç litre olur?", answer: 400 },
      { id: "m5e", text: "125'er kitap bulunan 8 kolinin 275 kitabı dağıtıldı. Kaç kitap kaldı?", answer: 725 },
      { id: "m5f", text: "Okulun 50.000 TL bütçesinden 5 gezi için 7.500'er TL ayrıldı. Kaç TL kaldı?", answer: 12500 },
      { id: "m5g", text: "Bir sayıda 4 yüz binlik, 2 on binlik, 6 binlik ve 3 birlik var. Sayı kaçtır?", answer: 426003 },
      { id: "m5h", text: "Bir araştırma ekibi 15 günde her gün 48 gözlem kaydetti. Toplam kaç gözlem yaptı?", answer: 720 }
    ]
  };

  const wordBank = {
    1: [
      { word: "okul", hint: "Her gün öğrenmeye gittiğimiz yer" }, { word: "kalem", hint: "Yazı yazarken kullanırız" },
      { word: "güneş", hint: "Gündüz çevremizi aydınlatır" }, { word: "orman", hint: "Çok sayıda ağacın bulunduğu yer" },
      { word: "çiçek", hint: "Renkli yaprakları ve kokusu olabilir" }, { word: "yıldız", hint: "Gece gökyüzünde gördüğümüz ışıklı cisim" }
    ],
    2: [
      { word: "harita", hint: "Bir yerin kuş bakışı çizimi" }, { word: "pusula", hint: "Yönümüzü bulmaya yardım eder" },
      { word: "örüntü", hint: "Belirli kuralla tekrar eden sıra" }, { word: "tahmin", hint: "Sonucu bulmadan önce yapılan akıl yürütme" },
      { word: "takvim", hint: "Günleri ve ayları gösterir" }, { word: "ölçüm", hint: "Bir uzunluk ya da ağırlık için yapılan işlem" }
    ],
    3: [
      { word: "çarpma", hint: "Aynı sayıyı kısa yoldan tekrar tekrar toplama işlemi" }, { word: "bölme", hint: "Bir bütünü eşit gruplara ayırma işlemi" },
      { word: "kesir", hint: "Bir bütünün eş parçalarını anlatır" }, { word: "madde", hint: "Kütlesi ve hacmi olan her şey" },
      { word: "veriler", hint: "Araştırmada toplanan bilgiler" }, { word: "çevre", hint: "Bir şeklin kenar uzunluklarının toplamı" }
    ],
    4: [
      { word: "kesir", hint: "Bir bütünün eş parçalarından söz eder" }, { word: "kuvvet", hint: "İtme veya çekme etkisi" },
      { word: "karışım", hint: "Birden fazla maddenin bir araya gelmesi" }, { word: "pusula", hint: "Yönleri bulmak için kullanılan araç" },
      { word: "tasarruf", hint: "Kaynakları dikkatli ve gereği kadar kullanma" }, { word: "ölçüm", hint: "Standart birimle uzunluk ya da kütle bulma" }
    ],
    5: [
      { word: "milyon", hint: "Altı sıfırlı doğal sayı grubu" }, { word: "bölükler", hint: "Doğal sayılarda üçer basamaklı gruplar" },
      { word: "tanecik", hint: "Maddenin yapısını açıklarken kullanılan çok küçük parça" }, { word: "yansıma", hint: "Işığın bir yüzeye çarpıp geri dönmesi" },
      { word: "yörünge", hint: "Bir gök cisminin dolandığı iz" }, { word: "sürdürülebilir", hint: "Kaynakları gelecek kuşakları da düşünerek kullanma anlayışı" }
    ]
  };

  const quizBank = [
    { grade: 1, category: "MATEMATİK · SAYILAR", question: "8 + ? = 15 eşitliğinde soru işareti kaç olmalı?", options: ["6", "7", "8"], answer: 1, explain: "15'e ulaşmak için 8'in üzerine 7 ekleriz." },
    { grade: 1, category: "HAYAT BİLGİSİ · GÜVENLİK", question: "Okul yolunda karşıya geçerken en güvenli seçim hangisidir?", options: ["Park etmiş araçların arasından geçmek", "Yaya geçidini kullanıp trafiği kontrol etmek", "Koşarak yolun ortasından geçmek"], answer: 1, explain: "Yaya geçidini kullanmalı, çevreyi kontrol etmeli ve gerekirse bir yetişkinden yardım istemeliyiz." },
    { grade: 1, category: "HAYAT BİLGİSİ · DOĞA", question: "Sınıftaki bitkinin toprağı kurumuş ve yaprakları solmuş. İlk ne yapmalıyız?", options: ["Kontrollü biçimde sulamak", "Yapraklarını koparmak", "Üzerini örtmek"], answer: 0, explain: "Bitkilerin yaşaması için su gerekir; sulama ihtiyacına göre yapılmalıdır." },
    { grade: 1, category: "MATEMATİK · ŞEKİLLER", question: "Üçgen biçimindeki bir levhanın kaç kenarı ve kaç köşesi vardır?", options: ["3 kenar, 3 köşe", "4 kenar, 4 köşe", "3 kenar, köşesi yok"], answer: 0, explain: "Üçgenin üç kenarı ve üç köşesi bulunur." },
    { grade: 1, category: "HAYAT BİLGİSİ · OKUL", question: "Bir arkadaşın konuşurken ona saygı gösterdiğini hangi davranışın anlatır?", options: ["Sözünü kesmek", "Onu dinleyip sıramı beklemek", "Daha yüksek sesle konuşmak"], answer: 1, explain: "Dinlemek ve sırayla konuşmak birlikte öğrenmeyi kolaylaştırır." },
    { grade: 1, category: "MATEMATİK · ÖRÜNTÜ", question: "2, 4, 6, 8 örüntüsü aynı kuralla sürerse sıradaki sayı hangisidir?", options: ["9", "10", "12"], answer: 1, explain: "Sayılar her adımda 2 artıyor; 8'den sonra 10 gelir." },

    { grade: 2, category: "MATEMATİK · ÖRÜNTÜ", question: "14, 19, 24, 29 örüntüsünde sıradaki sayı hangisidir?", options: ["32", "33", "34"], answer: 2, explain: "Örüntü her adımda 5 artıyor: 29 + 5 = 34." },
    { grade: 2, category: "MATEMATİK · PARALAR", question: "Bir defter 18 TL, kalem 12 TL. 50 TL veren kaşif kaç TL para üstü alır?", options: ["20 TL", "30 TL", "32 TL"], answer: 0, explain: "Önce 18 + 12 = 30 TL tutar; 50 − 30 = 20 TL kalır." },
    { grade: 2, category: "MATEMATİK · ZAMAN", question: "Keşif 09.00'da başlayıp 1 saat 30 dakika sürdü. Bitiş saati hangisidir?", options: ["10.00", "10.30", "11.30"], answer: 1, explain: "09.00'a 1 saat ekleyince 10.00, 30 dakika ekleyince 10.30 olur." },
    { grade: 2, category: "MATEMATİK · BÜTÜN VE PARÇA", question: "24 kartın önce yarısı seçildi. Seçilen kartların yarısı da mavi. Kaç mavi kart seçildi?", options: ["6", "12", "18"], answer: 0, explain: "24'ün yarısı 12, 12'nin yarısı 6'dır." },
    { grade: 2, category: "HAYAT BİLGİSİ · ÇEVRE", question: "Sınıfın çöp kutusunda kâğıt ve meyve kabukları karışmış. Geri dönüşüm için ne yapmak gerekir?", options: ["Kâğıtları uygun geri dönüşüm kutusuna ayırmak", "Hepsini yere bırakmak", "Kâğıtları suya atmak"], answer: 0, explain: "Atıkları türüne göre ayırmak geri dönüşümü kolaylaştırır." },
    { grade: 2, category: "HAYAT BİLGİSİ · SAĞLIK", question: "Spor yaptıktan sonra susadın. Sağlıklı seçim hangisidir?", options: ["Su içmek", "Hiç sıvı almamak", "Yalnızca çok şekerli içecek içmek"], answer: 0, explain: "Su, vücudun sıvı ihtiyacını karşılamaya yardım eder." },

    { grade: 3, category: "MATEMATİK · ÇARPMA", question: "6 masanın her birinde 4 öğrenci oturuyor. 5 öğrenci daha gelirse toplam kaç öğrenci olur?", options: ["24", "29", "30"], answer: 1, explain: "Önce 6 × 4 = 24, sonra 24 + 5 = 29." },
    { grade: 3, category: "MATEMATİK · BÖLME", question: "72 doğa kartı 8 takıma eşit dağıtılıyor. Her takım kaç kart alır?", options: ["8", "9", "10"], answer: 1, explain: "72 ÷ 8 = 9 kart." },
    { grade: 3, category: "MATEMATİK · KESİRLER", question: "Bir kek 8 eş parçaya bölündü. 3 parçası yenirse kaç parçası kalır?", options: ["3", "5", "8"], answer: 1, explain: "8 parçanın 3'ü yenince 5 parça kalır; yenilen kısım 3/8'dir." },
    { grade: 3, category: "FEN BİLİMLERİ · MADDE", question: "Soğuk bir bardağın dış yüzeyinde su damlaları oluşuyor. En iyi açıklama hangisidir?", options: ["Havadaki su buharının soğuyup sıvılaşması", "Bardağın su üretmesi", "Camın erimesi"], answer: 0, explain: "Su buharı soğuk yüzeyde yoğunlaşıp sıvı damlalara dönüşebilir." },
    { grade: 3, category: "FEN BİLİMLERİ · CANLILAR", question: "Arılar çiçekten çiçeğe polen taşır. Bu durum en çok hangi olaya yardım eder?", options: ["Bitkilerin çoğalmasına", "Taşların büyümesine", "Güneş'in dönmesine"], answer: 0, explain: "Polenlerin taşınması birçok bitkinin üremesine yardımcı olur." },
    { grade: 3, category: "MATEMATİK · VERİ", question: "Bir grafikte pazartesi 12, salı 9 kitap okunmuş. Pazartesi kaç kitap daha fazla okunmuş?", options: ["3", "21", "108"], answer: 0, explain: "Farkı bulmak için çıkarırız: 12 − 9 = 3." },

    { grade: 4, category: "MATEMATİK · İŞLEMLER", question: "Kütüphanede 1.250 kitap vardı. 3 sınıfın her biri 125 kitap getirdi. Yeni toplam kaç kitaptır?", options: ["1.625", "1.675", "1.725"], answer: 0, explain: "3 × 125 = 375; 1.250 + 375 = 1.625." },
    { grade: 4, category: "MATEMATİK · KESİRLER", question: "Bir yürüyüş rotasının 2/8'i sabah, 3/8'i öğleden sonra yüründü. Rotanın kaçta kaçı kaldı?", options: ["3/8", "5/8", "6/8"], answer: 0, explain: "Yürünmüş kısım 2/8 + 3/8 = 5/8; kalan 3/8'dir." },
    { grade: 4, category: "FEN BİLİMLERİ · DÜNYA VE GÖKYÜZÜ", question: "Güneş'in gün içinde gökyüzünde yer değiştiriyor gibi görünmesinin temel nedeni nedir?", options: ["Dünya'nın kendi ekseni çevresinde dönmesi", "Güneş'in Dünya'nın çevresinde dönmesi", "Ay'ın ışık vermesi"], answer: 0, explain: "Dünya kendi ekseni çevresinde döndüğü için Güneş'in gökyüzündeki konumu değişiyor gibi görünür." },
    { grade: 4, category: "FEN BİLİMLERİ · KUVVET", question: "Duran bir topa vurulduğunda top hareket ediyor. Bu gözlem kuvvetin hangi etkisini gösterir?", options: ["Cismi hareket ettirebilmesini", "Cismin rengini değiştirmesini", "Cismin kütlesini yok etmesini"], answer: 0, explain: "Kuvvet, duran bir cismi hareket ettirebilir." },
    { grade: 4, category: "SOSYAL BİLGİLER · HARİTA", question: "Haritada kuzey oku yukarıyı gösteriyor. Doğu yönü haritanın hangi tarafındadır?", options: ["Sağ", "Sol", "Aşağı"], answer: 0, explain: "Kuzey yukarıdaysa doğu sağ tarafta kalır." },
    { grade: 4, category: "FEN BİLİMLERİ · MADDE", question: "Islak bir mendil güneşte daha hızlı kuruyor. Bu gözlem hangi değişimi destekler?", options: ["Suyun buharlaşmasını", "Suyun donmasını", "Mendilin erimesini"], answer: 0, explain: "Isı alan sıvı su buharlaşarak gaz hâline geçebilir." },

    { grade: 5, category: "MATEMATİK · BASAMAK DEĞERİ", question: "507.304 sayısında 7 rakamının basamak değeri kaçtır?", options: ["7.000", "70.000", "700"], answer: 0, explain: "7, binler basamağındadır; basamak değeri 7.000'dir." },
    { grade: 5, category: "MATEMATİK · PROBLEM ÇÖZME", question: "Her birinde 48 kitap olan 16 kolinin 275 kitabı dağıtıldı. Kaç kitap kaldı?", options: ["493", "503", "513"], answer: 0, explain: "16 × 48 = 768; 768 − 275 = 493." },
    { grade: 5, category: "FEN BİLİMLERİ · AY", question: "Ay'ın evrelerinin belirli aralıklarla tekrar etmesi hangi hareketleriyle ilişkilidir?", options: ["Dünya çevresinde dolanması ve Güneş'ten ışık alması", "Kendi ışığını üretmesi", "Dünya'nın çevresinde atmosfer oluşturması"], answer: 0, explain: "Ay, Güneş'ten aldığı ışıkla aydınlanır; dolanırken aydınlık bölümünü farklı görürüz." },
    { grade: 5, category: "FEN BİLİMLERİ · KUVVET", question: "Aynı oyuncak araba pürüzlü halıda kısa, düz zeminde daha uzun yol alıyor. En uygun çıkarım hangisidir?", options: ["Yüzeyin sürtünmesi hareketi etkiler", "Araba halıda daha hafif olur", "Düz zemin arabaya ışık verir"], answer: 0, explain: "Yüzeylerin sürtünme özellikleri cismin hareketini ve aldığı yolu etkileyebilir." },
    { grade: 5, category: "FEN BİLİMLERİ · IŞIK", question: "Bir ışık kaynağı ile duvar arasına opak cisim konunca duvarda ne oluşur?", options: ["Cismin ışığı engellediği bölgede gölge", "Yeni bir ışık kaynağı", "Cismin görüntüsü her zaman renkli"], answer: 0, explain: "Opak cisim ışığı geçirmediği için arkasında gölge oluşturabilir." },
    { grade: 5, category: "FEN BİLİMLERİ · MADDE", question: "Buz erirken çevresinden ısı alır. Erime sırasında buzun hâli nasıl değişir?", options: ["Katıdan sıvıya", "Sıvıdan gaza", "Gazdan katıya"], answer: 0, explain: "Erime, katı maddenin ısı alarak sıvı hâle geçmesidir." },
    { grade: 5, category: "FEN BİLİMLERİ · GERİ DÖNÜŞÜM", question: "Bir okul atık miktarını azaltmak istiyor. En etkili ilk adımlardan biri hangisidir?", options: ["Atıkları kaynağında türüne göre ayırmak", "Tüm atıkları karıştırmak", "Tek kullanımlık ürünleri artırmak"], answer: 0, explain: "Atıkları kaynağında ayırmak geri kazanımı ve sürdürülebilir kullanımı destekler." },
    { grade: 5, category: "MATEMATİK · ÇOK BASAMAKLI SAYILAR", question: "3.450 + 2.875 işleminin sonucu kaçtır?", options: ["6.225", "6.325", "6.425"], answer: 1, explain: "3.450 + 2.875 = 6.325." }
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

    const pool = mathBank[grade];
    const choices = pool.filter((item) => item.id !== currentMath?.id);
    currentMath = choices[randomInt(0, choices.length - 1)];
    answer = currentMath.answer;
    mathQuestion.textContent = currentMath.text;
    mathQuestion.classList.add("math-story");
    setFeedback(mathFeedback, "Hazır ol, kaşif!");
  }

  function chooseWord() {
    const pool = wordBank[grade];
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
    const pool = quizBank.filter((item) => item.grade === grade);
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
