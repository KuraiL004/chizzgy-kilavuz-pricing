# UI Önerileri — Kılavuz teklif sayfası

Bu dosya yalnızca öneri içerir; kodda hiçbir şey değiştirilmedi. Öneriler önem sırasına göre dizildi. Her biri için: ne, neden (müşteri psikolojisi), zorluk ve etkilenecek dosyalar.

Zorluk: **kolay** (birkaç saat), **orta** (1–2 gün), **zor** (içerik, varlık ya da dış servis gerektirir).

---

## Öncelik 1 — Karar anını kolaylaştıranlar

### 1. "Onayla & Başla" ve "Görüşme planla" butonlarını gerçekten çalışır hale getir

- **Ne:**
  - "Onayla & Başla" şu an bir `mailto:` bağlantısı açıyor. Telefonda ya da e-posta uygulaması kurulu olmayan bilgisayarda hiçbir şey olmayabilir. Yerine iki seçenek önerilir:
    - önceden doldurulmuş bir WhatsApp mesajı (`wa.me/...?text=`);
    - ya da tek alanlı kısa bir onay formu.
  - "Görüşme planla" etiketi bir `tel:` bağlantısı; yani randevu değil, doğrudan arama. Bir takvim bağlantısına (Google Takvim randevu sayfası vb.) yönlendirilmeli ya da etiketi "Hemen arayın" olmalı.
  - Aynı iki buton Yatırım bölümündeki toplam kartının altına da konmalı. Müşteri rakamı gördüğü anda karar verebilmeli; sayfanın sonuna kadar kaydırmak zorunda kalmamalı.
- **Neden:** Karar anında yaşanan her sürtünme (çalışmayan bağlantı, beklenmedik telefon araması) "sonra bakarım"a dönüşür. Etiketin söylediği ile butonun yaptığı aynı olmalı; olmadığında güven zedelenir.
- **Zorluk:** kolay (WhatsApp ve etiket) / orta (form).
- **Dosyalar:**
  - [src/components/sections/NextSteps.tsx](src/components/sections/NextSteps.tsx)
  - [src/components/sections/Investment.tsx](src/components/sections/Investment.tsx) (TotalCard)
  - [src/components/layout/Header.tsx](src/components/layout/Header.tsx)

### 2. Tek ve sade bir ödeme zaman çizelgesi

- **Ne:**
  - Aşama toplamları şu an üç yerde görünüyor:
    - kalem tablosundaki aşama satırları;
    - toplam kartı;
    - ödeme akışı.
  - Öneri:
    - Toplam kartında yalnızca büyük toplam rakam, geçerlilik tarihi ve CTA kalsın.
    - Aşama bazındaki dağılımı tek başına ödeme akışı göstersin.
    - Ödeme akışında her aşamanın iki ödemesi tek bir "Aşama 1: 3.980 + 3.980" kartında birleşebilir. Böylece 6 nokta yerine 3 adım olur.
- **Neden:** Aynı rakamı farklı yerlerde gören okuyucu, sayıların aynı olup olmadığını kontrol etmeye başlar. Bu da dikkati değerden fiyata çeker. Üç adım, altı ödemeden daha az "borç" hissi verir.
- **Zorluk:** kolay–orta.
- **Dosyalar:** [src/components/sections/Investment.tsx](src/components/sections/Investment.tsx) (TotalCard, PaymentFlow).

### 3. Yatırım tablosunda katlanabilir kalemler

- **Ne:**
  - Aşama satırları varsayılan olarak kapalı gelsin: yalnızca "Aşama 1 · Marka & Strateji Temeli · 7.960 ₼" görünsün.
  - Tıklayınca kalemler açılsın.
  - Masaüstünde ilk aşama açık, telefonda hepsi kapalı başlayabilir.
  - Mevcut `<details>` yapısı (Yol Haritası'ndaki gibi) yeniden kullanılabilir.
  - Baskıda hepsi açık çıkmalı (Yol Haritası'ndaki `usePrintOpenDetails` mantığı).
- **Neden:** 10 satırlık fiyat listesi ilk bakışta "pahalı ve karmaşık" izlenimi verir. Üç satır ise anlaşılır bir bütçe gibi okunur. Detay isteyen açar; açma eylemi kontrolün müşteride olduğunu hissettirir.
- **Zorluk:** orta.
- **Dosyalar:**
  - [src/components/sections/Investment.tsx](src/components/sections/Investment.tsx) (LineItems);
  - gerekirse `usePrintOpenDetails` ortak bir hook'a taşınır ([src/components/sections/Roadmap.tsx](src/components/sections/Roadmap.tsx)).

### 4. "Pakete dahil ekstralar" kutusu

- **Ne:** Fiyatı ayrı yazılmayan ama teklifte zaten olan değerler tek bir küçük kutuda toplansın. Hepsi mevcut verilerden, yeni iş eklemeden:
  - Hosting 1 yıl dahil: şu an "Dahil olmayanlar"da parantez içinde saklı.
  - Çekim gününde web sitesi için ürün ve mekân fotoğrafları: şu an yalnızca Aşama 2 haritasındaki bir ipucunda.
  - Görsel ve video kullanım rehberi.
  - Her aşamada teslim toplantısı ve ara onay görüşmeleri.

  Kutu, kalem tablosu ile ödeme akışının arasına konmalı.

- **Neden:** Bunlar şu an detaylara gömülü; müşteri bunları ancak satır satır okursa görür. Fiyatın hemen yanında görülen ekstralar algılanan değeri artırır ve "neye para veriyorum" sorusunu cevaplar.
- **Zorluk:** kolay.
- **Dosyalar:**
  - [src/components/sections/Investment.tsx](src/components/sections/Investment.tsx);
  - [src/data/project.ts](src/data/project.ts) ve [src/data/types.ts](src/data/types.ts): yeni bir `pricing.bonuses` listesi.

---

## Öncelik 2 — İlk izlenim ve güven

### 5. Hero'da kısa video / teaser

- **Ne:**
  - Hero'daki karakter dizisinin yanına (ya da arkasına) 6–10 saniyelik, sessiz, döngülü bir video konmalı. Konu: Chizzgy'nin geçmiş işlerinden bir kesit ya da Kılavuz için hazırlanmış bir moodboard animasyonu.
  - Teknik gereksinimler:
    - `autoplay muted loop playsinline`;
    - bir `poster` görseli;
    - telefonda daha küçük bir dosya;
    - `prefers-reduced-motion` açıkken yalnızca poster.
  - Baskıda gizlenmeli.
- **Neden:** Video stüdyosu olduğunu söylemek yerine göstermek, ilk 5 saniyede "bu ekip bunu yapabilir" güvenini kurar. Pilot video paketlerinin nasıl bir sonuç vereceğine dair somut bir ön izleme olur.
- **Zorluk:** zor (video içeriği gerekir; kod tarafı kolay).
- **Dosyalar:**
  - [src/components/sections/Hero.tsx](src/components/sections/Hero.tsx);
  - `public/` altında video ve poster dosyaları.

### 6. Önizlemelerde gerçek Kılavuz fotoğrafları

- **Ne:** Sayfa önizlemelerindeki yer tutucu görseller, Kılavuz'un gerçek ürün ve üretim fotoğraflarıyla değiştirilmeli: bayraklar, baskı işleri, tesis. Fotoğraflar müşteriden alınabilir ya da mevcut sitesinden izinle kullanılabilir.
- **Neden:** Müşteri kendi ürününü kendi gelecekteki sitesinde gördüğünde soyut bir şablona değil, kendi işine bakar. "Bu benim sitem" duygusu onay kararını ciddi biçimde hızlandırır.
- **Zorluk:** zor (görsel temini) / kolay (değiştirme).
- **Dosyalar:**
  - [src/previews/pages/](src/previews/pages/) (özellikle Home, Portfolio ve Category önizlemeleri);
  - `public/inspiration/`;
  - [src/data/project.ts](src/data/project.ts) (`screenshots`).

### 7. Referans / geçmiş iş şeridi

- **Ne:** Sonraki Adımlar'dan önce, 3–4 geçmiş Chizzgy işinin logo veya küçük görselinden oluşan sade bir şerit eklenmeli (yalnızca gerçek ve izinli işler).
- **Neden:** Teklif yalnızca "ne yapacağız"ı anlatıyor; "daha önce yaptık" kanıtı yok. Sosyal kanıt, karar öncesi son tereddüdü azaltır.
- **Zorluk:** orta (içerik seçimi).
- **Dosyalar:**
  - [src/components/sections/NextSteps.tsx](src/components/sections/NextSteps.tsx) ya da yeni küçük bir bölüm;
  - [src/data/project.ts](src/data/project.ts) (`agency`).

---

## Öncelik 3 — Mobil deneyim ve okunabilirlik

### 8. Kinetik harf başlıklarının okunabilirliği ve erişilebilirliği

- **Ne:**
  - `cube-roll.js` ekran okuyucu için metnin gizli bir kopyasını koyuyor ve azaltılmış hareket tercihinde çalışmıyor. Bunlar doğru. Ancak:
    - **Telefonda** dokununca dalga başlıyor. Kullanıcı başlığa kaydırma için dokunduğunda istemeden animasyon tetikleniyor. Telefonda yalnızca bir kez (ilk görünüşte) oynayıp sonra durması daha sakin olur.
    - **Çok büyük, tamamen büyük harf** başlıklar ("TASARIM, ALTYAPI PRODÜKSİYON.") telefonda iki satırı aşıyor. Uzun aşama başlıkları telefonda bir kademe küçültülebilir. Aşama 2 başlığındaki "ve" eksikliği de düzeltilebilir ("Tasarım, altyapı ve prodüksiyon.").
    - **Kontrast:** pembe (#ff71ab) ve turuncu vurgular koyu zeminde büyük boyutta yeterli. Küçük pill etiketlerinde ise kontrast ölçülmeli.
  - Kinetik efekt yalnızca 2–3 vurgu kelimede kalmalı (şu an öyle). Daha fazlası dikkat dağıtır.
- **Neden:** Hareket dikkat çeker, ama okuma sırasında kendiliğinden oynayan metin yorar ve "oyuncak" hissi verebilir. CEO okuyucu için önce okunurluk gelir.
- **Zorluk:**
  - kolay: başlık boyutları, "ve" düzeltmesi;
  - orta: cube-roll'un dokunma davranışı. Dosyaya dokunulmaması istendiği için bu ancak sizin onayınızla yapılabilir.
- **Dosyalar:**
  - [public/cube-roll.js](public/cube-roll.js);
  - [src/components/common/Brand.tsx](src/components/common/Brand.tsx) (BrandTitle);
  - [src/data/project.ts](src/data/project.ts) (`headline`).

### 9. Telefonda sabit alt CTA çubuğu

- **Ne:** Telefonda, Yatırım bölümüne gelindikten sonra ekranın altında ince bir çubuk belirsin: "18.390 ₼ · Onayla & Başla". Sonraki Adımlar bölümüne gelince kaybolsun.
- **Neden:** Telefonda başlıktaki CTA küçük kalıyor. Fiyatı gördükten sonra karar butonu hep el altında olmalı.
- **Zorluk:** orta.
- **Dosyalar:**
  - [src/App.tsx](src/App.tsx);
  - yeni küçük bir bileşen;
  - [src/components/layout/Header.tsx](src/components/layout/Header.tsx) (görünürlük mantığı).

### 10. Telefonda aşama haritaları: önce özet

- **Ne:**
  - Telefonda bir aşamanın detayı açıldığında tüm şeritler alt alta uzun bir liste oluyor. Önce yalnızca onay noktaları ("Sizin onayınız" adımları) gösterilsin; "Tüm adımları gör" ile geri kalanı açılsın.
  - "Detaylar" açıklamasındaki "adımların üzerine gelin" ifadesi telefonda "dokunun" olmalı. Bu metin cihaza göre değişebilir.
- **Neden:** Telefonda uzun liste, "çok iş var, çok karmaşık" hissi verir. Onay noktaları ise müşterinin "kontrol bende" duygusunu güçlendirir.
- **Zorluk:** orta.
- **Dosyalar:**
  - [src/components/roadmap/PhaseMap.tsx](src/components/roadmap/PhaseMap.tsx) (MobileMap);
  - [src/components/sections/Roadmap.tsx](src/components/sections/Roadmap.tsx).

### 11. Site Haritası'nda dokunma ipucu

- **Ne:** Daha önce istenen "hayalet dokunuş" ipucu henüz eklenmedi. Kartların tıklanabilir olduğunu gösteren bu ipucu (bir kez, sessizce) uygulanabilir.
- **Neden:** Önizlemeler sayfanın en etkileyici kısmı. Ancak kullanıcının site haritasındaki kartlara tıklanabildiğini fark etmesi gerekiyor.
- **Zorluk:** orta.
- **Dosyalar:** [src/components/sections/Sitemap.tsx](src/components/sections/Sitemap.tsx).

---

## Öncelik 4 — Paylaşım ve takip

### 12. "PDF olarak indir" butonu ve eksiksiz baskı

- **Ne:**
  - Yatırım bölümüne ya da başlığa küçük bir "PDF indir" (yazdır) butonu eklenmeli.
  - Baskıda şu an "Dahil olmayanlar" sekmesi gizli kalıyor, çünkü sekmeler baskıda yalnızca aktif olanı gösteriyor. Baskıda iki liste alt alta çıkmalı.
- **Neden:** Teklif çoğu zaman karar veren başka bir kişiye (ortak, muhasebe) iletilir. Eksiksiz bir PDF, "dahil olmayanlar" konusunda sonradan doğabilecek yanlış anlaşılmaları önler.
- **Zorluk:** kolay.
- **Dosyalar:**
  - [src/components/sections/Investment.tsx](src/components/sections/Investment.tsx) (Scope);
  - [src/styles/globals.css](src/styles/globals.css).

### 13. Geçerlilik tarihini fiyatın yanına taşı

- **Ne:**
  - "19 Aralık'a kadar geçerli · X gün kaldı" bilgisi şu an yalnızca en altta, Sonraki Adımlar'da tam olarak görünüyor. Toplam kartında yalnızca tarih var.
  - Kalan gün sayısı toplam kartına da eklenmeli.
- **Neden:** Nazik bir zaman sınırı, kararın ertelenmesini önler. Bilginin fiyatın yanında olması, rakamı okuyan kişinin onu da görmesini sağlar.
- **Zorluk:** kolay.
- **Dosyalar:** [src/components/sections/Investment.tsx](src/components/sections/Investment.tsx) (TotalCard).

### 14. Teklif görüntüleme takibi (isteğe bağlı)

- **Ne:**
  - Sayfaya gizliliğe saygılı, çerezsiz basit bir analitik eklenebilir (ör. Plausible).
  - Takip edilecekler:
    - hangi bölümlerin görüntülendiği;
    - "Onayla & Başla"ya tıklanıp tıklanmadığı;
    - kaç kez açıldığı.
- **Neden:** Bu, müşteri için değil, Chizzgy için. Müşteri Yatırım bölümünde uzun süre kaldıysa ama onaylamadıysa, takip görüşmesinde fiyat konuşulabilir.
- **Zorluk:** kolay (servis hesabı gerekir).
- **Dosyalar:**
  - [index.html](index.html);
  - [src/components/sections/NextSteps.tsx](src/components/sections/NextSteps.tsx) (tıklama olayı).
