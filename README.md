# Minik Kaşif Akademi

1–5. sınıflar için renkli ve etkileşimli eğitici oyun sitesi. HTML, CSS ve JavaScript kullanır. Tek kişilik mini oyunların puanı öğrencinin tarayıcısında tutulur; canlı yarışma puanları Firebase Realtime Database ile eş zamanlı paylaşılır.

## Öğretmene mesaj

Mesaj bölümü siteye veri kaydetmez. Öğrenci notu, cihazdaki e-posta uygulamasında bir taslak olarak açılır. Gerçek gönderim için script.js dosyasındaki TEACHER_EMAIL alanına öğretmenin e-posta adresi eklenmeli. Öğrenci e-posta uygulamasında Gönder'e basar. Ad/soyad gibi alanlar özellikle toplanmıyor.

## Dosyaları düzenleme

- Metinleri ve oyun başlıklarını index.html içinde değiştirin.
- Renkleri, kartları ve mobil görünümü style.css içinden değiştirin.
- Oyunların sorularını ve seviyelerini script.js içindeki wordBank ve quizBank bölümlerinden düzenleyin.
- Siteyi önizlemek için index.html dosyasını tarayıcıda açın.

## Ücretsiz yayınlama

GitHub'da public bir depo oluşturun. Bu klasörün içindeki `index.html`, `style.css`, `script.js`, `competition.js`, `firebase-config.js`, `database.rules.json`, `README.md` ve `dosyalar` klasörünü depo köküne yükleyin. Depoda Settings → Pages bölümünden main dalı ve /(root) klasörünü yayın kaynağı olarak seçin. GitHub Pages herkese açık depolardaki statik dosyaları ücretsiz yayınlayabilir.

Özel domaini bağlamak için önce depoda Settings → Pages → Custom domain alanına domaini girin, sonra Name.com DNS kayıtlarını GitHub Pages'e yönlendirin. Rehberler: [GitHub Pages yayınlama](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) ve [özel domain ayarı](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## Canlı yıldız yarışı kurulumu

Yarışma özelliği, öğrencilerin ortak oda koduyla puan paylaşabilmesi için Firebase Realtime Database kullanır. Bu bölüm `firebase-config.js` doldurulup Firebase kurulana kadar devre dışı kalır.

1. [Firebase Console](https://console.firebase.google.com/) üzerinden bir proje oluşturup Web uygulaması ekleyin. Firebase'in verdiği web uygulama yapılandırmasını alın.
2. Firebase Console → Authentication → Sign-in method bölümünden **Anonymous** girişini etkinleştirin. Authentication → Settings → Authorized domains bölümüne sitenin alan adını (`minikkasifakademi.studio`) ekleyin.
3. Realtime Database oluşturun. Veritabanı URL'siyle birlikte web yapılandırma alanlarını `firebase-config.js` içine kopyalayın. **Rules** sekmesine `database.rules.json` içeriğini yapıştırıp yayımlayın. Test modunda herkese açık kurallar kullanmayın.
4. Yeni dosyaları ve güncellenen `index.html`, `style.css`, `README.md` dosyalarını GitHub deposuna yükleyin.

Öğretmen sınıfı seçip oda kodu oluşturur; öğrenciler sınıfını, takma adını ve kodu girerek katılır. Öğretmen yarışı başlatıp sorular arasında ilerletir. Her öğrencinin her soru için yalnızca bir cevap kaydı tutulur; doğru cevap yıldız kazandırır ve puan tablosu canlı güncellenir. Yarışma bitince öğretmen **Odayı kapat** düğmesiyle oda verisini siler.

Çocuklardan gerçek ad, e-posta veya telefon istemeyin; takma ad kullanın. Firebase'in ücretsiz Spark planında Realtime Database için aynı anda 100 bağlantı sınırı vardır. Bu sürüm sınıf içi öğrenme oyunu içindir; doğru cevaplar tarayıcıdaki JavaScript dosyasında bulunduğundan resmî veya ödüllü yarışmalara karşı hile koruması sağlamaz. Ayrıntılar: [Firebase ücretsiz kullanım ve sınırlar](https://firebase.google.com/pricing), [Realtime Database güvenlik kuralları](https://firebase.google.com/docs/database/security).

## Örnek etkinlik dosyası

Dosya paylaşımını göstermek için dosyalar/evde-kesif-karti.txt örneği korunmuştur.
