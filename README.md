# Minik Kaşif Akademi

1–5. sınıflar için renkli ve etkileşimli eğitici oyun sitesi. Matematik problem çözme, sınıfa göre kelime bulma, bilgi avı ve canlı yıldız yarışması içerir. Tek kişilik mini oyunların puanı öğrencinin tarayıcısında tutulur; canlı yarışma puanları Firebase Realtime Database ile eş zamanlı paylaşılır.

## Öğretmene not

Öğrencilerin gönderdiği notlar Firebase Realtime Database'e kaydedilir ve yalnızca yetkili öğretmen hesabıyla açılan `ogretmen.html` panelinde görüntülenebilir. Öğretmen notları panelden silebilir. Öğrenciden gerçek ad, e-posta veya telefon istenmez; not alanında da kişisel bilgi paylaşmaması hatırlatılır.

## Dosyaları düzenleme

- Metinleri ve oyun başlıklarını index.html içinde değiştirin.
- Renkleri, kartları ve mobil görünümü style.css içinden değiştirin.
- Oyunların sorularını ve seviyelerini script.js içindeki mathBank, wordBank ve quizBank bölümlerinden düzenleyin.
- Siteyi önizlemek için index.html dosyasını tarayıcıda açın.

## Ücretsiz yayınlama

GitHub'da public bir depo oluşturun. Bu klasörün içindeki `index.html`, `ogretmen.html`, `style.css`, `script.js`, `competition.js`, görselleri, `database.rules.json`, `README.md` ve `dosyalar` klasörünü depo köküne yükleyin. Çalışan Firebase ayarlarını içeren `firebase-config.js` dosyasını yalnızca yerel kopyanızdaki ayarların doğru olduğundan emin olduktan sonra ayrıca yükleyin. Depoda Settings → Pages bölümünden main dalı ve /(root) klasörünü yayın kaynağı olarak seçin. GitHub Pages herkese açık depolardaki statik dosyaları ücretsiz yayınlayabilir.

Özel domaini bağlamak için önce depoda Settings → Pages → Custom domain alanına domaini girin, sonra Name.com DNS kayıtlarını GitHub Pages'e yönlendirin. Rehberler: [GitHub Pages yayınlama](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) ve [özel domain ayarı](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).

## Canlı yıldız yarışı kurulumu

Yarışma özelliği, öğrencilerin ortak oda koduyla puan paylaşabilmesi için Firebase Realtime Database kullanır. Bu bölüm `firebase-config.js` doldurulup Firebase kurulana kadar devre dışı kalır.

1. [Firebase Console](https://console.firebase.google.com/) üzerinden bir proje oluşturup Web uygulaması ekleyin. Firebase'in verdiği web uygulama yapılandırmasını alın.
2. Firebase Console → Authentication → Sign-in method bölümünden **Anonymous** ve **Email/Password** girişlerini etkinleştirin. Authentication → Users bölümünde öğretmen için (uygulamadaki izinli adresle aynı) bir hesap oluşturun. Öğretmen panelinde hesap oluşturma bağlantısı yoktur; öğretmen hesabı konsoldan yönetilir. Authentication → Settings → Authorized domains bölümüne sitenin alan adını (`minikkasifakademi.studio`) ekleyin.
3. Realtime Database oluşturun. Veritabanı URL'siyle birlikte web yapılandırma alanlarını `firebase-config.js` içine kopyalayın. **Rules** sekmesine `database.rules.json` içeriğini yapıştırıp yayımlayın. Test modunda herkese açık kurallar kullanmayın.
4. Güncel `database.rules.json` içeriğini Realtime Database → Rules bölümüne yapıştırıp **Publish** ile yayımlayın. Böylece anonim öğrenciler yeni not ekleyebilir; yalnızca `fcardak0@gmail.com` hesabı notları okuyup silebilir.
5. Yeni `ogretmen.html`, `favicon.png`, `hero-orman-kesfi.jpg`, `oyun-okul-kasifleri.jpg`, `oyun-kesif-sinif.jpg`, `oyun-doga-kasifleri.jpg` dosyalarını ve güncellenen `index.html`, `script.js`, `competition.js`, `style.css`, `database.rules.json` dosyalarını GitHub deposunun köküne yükleyin. Var olan ve çalışan `firebase-config.js` ayarlarını koruyun; bozuk ya da eski yerel kopyayla üzerine yazmayın.

Öğretmen, ana sayfadaki **Öğretmen paneline giriş yap** bağlantısından e-posta ve parola ile giriş yapar; sınıfı seçip oda kodu oluşturur. Öğrenciler ana sayfadan yalnızca sınıfını, takma adını ve kodu girerek katılır. Öğretmen yarışı başlatıp sorular arasında ilerletir. Her öğrencinin her soru için yalnızca bir cevap kaydı tutulur; doğru cevap yıldız kazandırır ve puan tablosu canlı güncellenir. Yarışma bitince öğretmen **Odayı kapat** düğmesiyle oda verisini siler.

Oda oluşturma yetkisi veritabanı kurallarında izinli öğretmen e-posta adresiyle kısıtlanır. Öğretmen e-postası değişirse `competition.js` ve `database.rules.json` içindeki izinli e-posta eşleşmeli; yeni `database.rules.json` kuralları Firebase Console'daki Realtime Database → Rules bölümünde yayımlanmalıdır. Arayüzü gizlemek tek başına erişim denetimi değildir; bu yüzden kuralları da güncelleyin.

Çocuklardan gerçek ad, e-posta veya telefon istemeyin; takma ad kullanın. Firebase'in ücretsiz Spark planında Realtime Database için aynı anda 100 bağlantı sınırı vardır. Bu sürüm sınıf içi öğrenme oyunu içindir; doğru cevaplar tarayıcıdaki JavaScript dosyasında bulunduğundan resmî veya ödüllü yarışmalara karşı hile koruması sağlamaz. Ayrıntılar: [Firebase ücretsiz kullanım ve sınırlar](https://firebase.google.com/pricing), [Realtime Database güvenlik kuralları](https://firebase.google.com/docs/database/security).

### Soru havuzu ve müfredat notu

Tek kişilik oyunlar ve yarışma soruları sınıf seçimine göre ayrıdır. Matematik oyununda her sınıf için sekiz bağlamlı problem bulunur; kelime oyununun sözcükleri sınıf seviyesine göre değişir; bilgi avında yalnızca seçilen sınıfa ait sorular çıkar. Yarışma her sınıf havuzundaki sekiz özgün sorudan beşini seçer. İçerikler 1–3. sınıflar için MEB Türkiye Yüzyılı Maarif Modeli Hayat Bilgisi, Matematik ve Fen Bilimleri öğrenme alanlarından, 5. sınıf için TYMM Matematik ve Fen Bilimleri temalarından esinlenmiştir. Bunlar MEB'in resmî soru/ölçme materyali değildir; öğretmen sınıfta işlenen konulara uygunluğunu gözden geçirmelidir. MEB'in 2026–2027 uygulama planında 1, 2, 3 ve 5. sınıflar TYMM kapsamındadır; 4. sınıf soruları o yılın yürürlükteki programına göre düzenlenmiştir.

Güncel resmi başvuru noktaları: [TYMM 2026–2027 temel eğitim çerçeve planları](https://tymm.meb.gov.tr/taslak-cerceve-planlari/temel-egitim), [MEB Talim ve Terbiye Kurulu öğretim programları](https://mufredat.meb.gov.tr/Programlar.aspx), [1. sınıf Hayat Bilgisi öğrenme alanları](https://tymm.meb.gov.tr/ogretim-programlari/hayat-bilgisi-dersi/2), [5. sınıf Fen Bilimleri temaları](https://tymm.meb.gov.tr/ogretim-programlari/fen-bilimleri-dersi/6).

## Örnek etkinlik dosyası

Dosya paylaşımını göstermek için dosyalar/evde-kesif-karti.txt örneği korunmuştur.
