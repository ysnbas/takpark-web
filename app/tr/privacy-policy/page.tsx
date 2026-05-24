import type { Metadata } from "next";
import { LegalShell } from "../../_components/LegalShell";

const LAST_UPDATED = "2026-05-24";
const CONTACT_EMAIL = "takpark2020@gmail.com";

export const metadata: Metadata = {
  title: "Gizlilik Politikası — takpark",
  description:
    "takpark mobil uygulamasının kişisel verileri nasıl topladığını, kullandığını ve koruduğunu açıklayan gizlilik politikası.",
  alternates: {
    canonical: "/tr/privacy-policy",
    languages: {
      tr: "/tr/privacy-policy",
      en: "/en/privacy-policy",
    },
  },
};

export default function Page() {
  return (
    <LegalShell
      currentLanguageLabel="TR"
      otherLanguageHref="/en/privacy-policy"
      otherLanguageLabel="EN"
    >
      <h1>takpark — Gizlilik Politikası</h1>
      <p className="lead">
        <strong>Son güncellenme tarihi:</strong> {LAST_UPDATED}
      </p>

      <p>
        Bu Gizlilik Politikası, takpark mobil uygulaması (&quot;
        <strong>Uygulama</strong>&quot;, &quot;<strong>Hizmet</strong>&quot;,
        &quot;<strong>takpark</strong>&quot;) tarafından kişisel verilerin
        nasıl toplandığını, kullanıldığını, paylaşıldığını ve korunduğunu
        açıklar. takpark Türkiye Cumhuriyeti&apos;nde işletilir ve 6698
        sayılı{" "}
        <a
          href="https://www.mevzuat.gov.tr/MevzuatMetin/1.5.6698.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          Kişisel Verilerin Korunması Kanunu (KVKK)
        </a>{" "}
        ile{" "}
        <a
          href="https://gdpr-info.eu/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Avrupa Birliği Genel Veri Koruma Tüzüğü (GDPR)
        </a>{" "}
        hükümlerine uygun olarak hareket eder.
      </p>

      <p>
        Uygulamayı kullanarak bu politikanın koşullarını kabul etmiş
        sayılırsınız.
      </p>

      <h2>1. Tanımlar</h2>
      <ul>
        <li>
          <strong>Hizmet:</strong> Park yerinden ayrılan sürücülerle park yeri
          arayan sürücüleri konum bazlı eşleştiren ve eşleşen kullanıcılar
          arasında sesli iletişim sağlayan mobil uygulama.
        </li>
        <li>
          <strong>Kullanıcı:</strong> takpark hesabı oluşturmuş ve Uygulamayı
          kullanan gerçek kişi.
        </li>
        <li>
          <strong>Kişisel Veri:</strong> Kimliği belirli veya belirlenebilir
          gerçek kişiye ilişkin her türlü bilgi.
        </li>
      </ul>

      <h2>2. Topladığımız Veriler</h2>
      <p>
        Aşağıdaki tablo, Apple App Store gizlilik etiketleri (&quot;App Store
        privacy nutrition labels&quot;) ile uyumlu biçimde sunulmuştur.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Veri Türü</th>
              <th>Kaynak</th>
              <th>Kullanım Amacı</th>
              <th>Kimlikle İlişkili mi?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Ad ve soyad</td>
              <td>Apple Sign-In / Google Sign-In</td>
              <td>
                App Functionality — Profilde gösterim, eşleşen kullanıcıya
                görünür
              </td>
              <td>
                <strong>Linked to identity</strong>
              </td>
            </tr>
            <tr>
              <td>E-posta adresi</td>
              <td>Apple Sign-In / Google Sign-In</td>
              <td>
                App Functionality — Hesap kimlik doğrulaması ve kredi sistemi
                takibi
              </td>
              <td>
                <strong>Linked to identity</strong>
              </td>
            </tr>
            <tr>
              <td>Firebase User ID (UID)</td>
              <td>Firebase Authentication</td>
              <td>App Functionality — Hesap kimliği</td>
              <td>
                <strong>Linked to identity</strong>
              </td>
            </tr>
            <tr>
              <td>Hassas (precise) konum</td>
              <td>Cihaz konum servisleri</td>
              <td>
                App Functionality — Park yeri eşleştirmesi ve mesafe hesaplama
              </td>
              <td>
                <strong>Linked to identity</strong> (yalnızca eşleşme süresince)
              </td>
            </tr>
            <tr>
              <td>Araç bilgisi (marka, model, renk)</td>
              <td>Kullanıcı manuel girer</td>
              <td>App Functionality — Eşleşen kullanıcıya aracı tanıtmak</td>
              <td>
                <strong>Linked to identity</strong>
              </td>
            </tr>
            <tr>
              <td>Eşleşme geçmişi</td>
              <td>Uygulama içi aktivite</td>
              <td>App Functionality — Aktivite geçmişi ve kredi sistemi</td>
              <td>
                <strong>Linked to identity</strong>
              </td>
            </tr>
            <tr>
              <td>Çökme ve performans verileri</td>
              <td>Firebase Crashlytics</td>
              <td>Analytics — Hata tanılama ve uygulama stabilitesi</td>
              <td>
                <strong>Not linked to identity</strong> (anonim)
              </td>
            </tr>
            <tr>
              <td>FCM cihaz token&apos;ı</td>
              <td>Firebase Cloud Messaging</td>
              <td>App Functionality — Push bildirim gönderimi</td>
              <td>
                <strong>Linked to identity</strong>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        Bu verilerin{" "}
        <strong>
          hiçbiri reklam veya pazarlama amaçlı üçüncü taraflarla paylaşılmaz
        </strong>
        ; takpark kullanıcı verilerini satmaz.
      </p>

      <h2>3. Sesli Aramalar</h2>
      <p>
        Eşleşen kullanıcılar arasındaki sesli aramalar{" "}
        <a
          href="https://webrtc.org/"
          target="_blank"
          rel="noopener noreferrer"
        >
          WebRTC
        </a>{" "}
        protokolü üzerinden{" "}
        <strong>peer-to-peer (uçtan uca)</strong> gerçekleştirilir.{" "}
        <strong>
          Ses verisi takpark sunucularına gönderilmez, kaydedilmez ve
          dinlenmez.
        </strong>{" "}
        Sinyalleşme (signaling) amacıyla yalnızca bağlantı kurulumuna ait
        teknik veriler (SDP, ICE adayları) geçici olarak Firestore üzerinden
        iletilir; arama kurulduktan sonra silinir.
      </p>

      <h2>4. Üçüncü Taraf Hizmetler</h2>
      <p>
        Hizmetin sunulabilmesi için aşağıdaki üçüncü taraf hizmetlerini
        kullanırız. Bu hizmetler kendi gizlilik politikalarına tabidir.
      </p>
      <ul>
        <li>
          <strong>Firebase (Google LLC)</strong> — Authentication, Cloud
          Firestore, Cloud Messaging (FCM), Crashlytics. Veriler Google&apos;ın
          altyapısında saklanır. Bkz.{" "}
          <a
            href="https://firebase.google.com/support/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Firebase Gizlilik Politikası
          </a>{" "}
          ve{" "}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Gizlilik Politikası
          </a>
          .
        </li>
        <li>
          <strong>Google Sign-In</strong> — Yalnızca ad ve e-posta bilgisi
          alınır.
        </li>
        <li>
          <strong>Apple Sign-In</strong> — Ad ve e-posta bilgisi alınır.
          Kullanıcı &quot;<strong>Hide My Email</strong>&quot; seçerse
          Apple&apos;ın{" "}
          <a
            href="https://support.apple.com/tr-tr/HT210318"
            target="_blank"
            rel="noopener noreferrer"
          >
            özel relay e-posta sistemi
          </a>{" "}
          devreye girer ve gerçek e-posta adresi takpark ile paylaşılmaz.
        </li>
        <li>
          <strong>Google Maps SDK</strong> — Harita gösterimi ve konum
          görselleştirmesi için kullanılır.
        </li>
      </ul>

      <h2>5. Uluslararası Veri Aktarımı</h2>
      <p>
        Firebase ve Google hizmetleri verilerinizi Türkiye dışındaki
        sunucularda (örn. AB ve ABD) işleyebilir. Google LLC,{" "}
        <a
          href="https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/standard-contractual-clauses-scc_en"
          target="_blank"
          rel="noopener noreferrer"
        >
          Standart Sözleşme Maddeleri (SCC)
        </a>{" "}
        çerçevesinde GDPR uyumlu aktarım garantisi sunar. KVKK kapsamında bu
        aktarıma açık rızanız, hesap oluşturmanız ile alınmış sayılır.
      </p>

      <h2>6. Yasal Dayanaklar (GDPR md. 6)</h2>
      <ul>
        <li>
          <strong>Sözleşmenin ifası</strong> — Park eşleştirme hizmetinin
          sunulması, kredi sisteminin işletilmesi.
        </li>
        <li>
          <strong>Meşru menfaat</strong> — Uygulama stabilitesinin sağlanması
          (Crashlytics).
        </li>
        <li>
          <strong>Açık rıza</strong> — Hassas konum erişimi ve push bildirim
          izinleri. Bu rızalar cihaz ayarlarından her zaman geri alınabilir.
        </li>
      </ul>
      <p>
        KVKK kapsamında işleme dayanaklarımız md. 5/2(c) (sözleşmenin ifası),
        md. 5/2(f) (meşru menfaat) ve md. 5/1 (açık rıza) hükümleridir.
      </p>

      <h2>7. Veri Saklama Süreleri</h2>
      <ul>
        <li>
          <strong>Konum verisi:</strong> Eşleşme aktif olduğu sürece gerçek
          zamanlı paylaşılır. Eşleşme bittiğinde konum güncellemesi durur ve
          konum kaydı tutulmaz.
        </li>
        <li>
          <strong>Hesap ve profil bilgileri:</strong> Hesabınız aktif olduğu
          sürece saklanır.
        </li>
        <li>
          <strong>Eşleşme geçmişi:</strong> Aktivite geçmişi sayfasında
          gösterilmek üzere hesabınıza bağlı tutulur. Hesabınız silinse dahi,
          karşı tarafın aktivite geçmişinin bozulmaması için{" "}
          <strong>anonim referans</strong> olarak kalır (bu kayıt PII içermez).
        </li>
        <li>
          <strong>Crashlytics verileri:</strong> Firebase varsayılan saklama
          süresi (90 güne kadar) uygulanır.
        </li>
      </ul>

      <h2>8. Hesabınızı Silme</h2>
      <p>
        Uygulama içinden <strong>Profile</strong> ekranında bulunan &quot;
        <strong>Hesabı Sil</strong>&quot; seçeneği ile hesabınızı doğrudan
        silebilirsiniz. Bu işlem aşağıdakileri tetikler:
      </p>
      <ol>
        <li>Firebase Authentication kullanıcı kaydınız silinir.</li>
        <li>
          <code>users/&#123;uid&#125;</code> Firestore dokümanınız ve içerdiği
          PII (ad, e-posta, araç bilgisi) silinir.
        </li>
        <li>FCM token&apos;ınız geçersiz kılınır.</li>
        <li>Eşleşme geçmişi anonim referansa dönüştürülür.</li>
      </ol>
      <p>
        Geçmiş aktivite kayıtlarının da tamamen silinmesini talep ederseniz{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> adresinden
        bizimle iletişime geçin.
      </p>

      <h2>9. Haklarınız (KVKK md. 11 + GDPR md. 15-22)</h2>
      <p>Kişisel verileriniz üzerinde aşağıdaki haklara sahipsiniz:</p>
      <ul>
        <li>Verilerinize <strong>erişim</strong> talep etme</li>
        <li><strong>Düzeltme</strong> veya güncelleme isteme</li>
        <li>
          <strong>Silme</strong> (&quot;unutulma hakkı&quot;) talep etme
        </li>
        <li>İşlemeye <strong>itiraz</strong> etme</li>
        <li>
          <strong>Veri taşınabilirliği</strong> (verilerinizin makine
          okunabilir formatta sunulması)
        </li>
        <li>Açık rızanızı her zaman geri alma</li>
      </ul>
      <p>
        Bu hakları kullanmak için{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> adresine
        yazabilirsiniz. Türkiye&apos;de{" "}
        <a
          href="https://www.kvkk.gov.tr/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Kişisel Verileri Koruma Kurumu&apos;na (KVKK)
        </a>{" "}
        şikayette bulunabilirsiniz; AB&apos;de ikamet ediyorsanız ülkenizin
        yetkili veri koruma otoritesine başvurabilirsiniz.
      </p>

      <h2>10. Çocukların Gizliliği</h2>
      <p>
        Uygulama <strong>13 yaş ve üzeri</strong> kullanıcılar içindir. 13
        yaşın altındaki kişilerden bilerek veri toplamayız. Bir çocuğun
        verisinin toplanmış olabileceğini düşünüyorsanız lütfen derhal bizimle
        iletişime geçin; ilgili veriyi sileriz.
      </p>

      <h2>11. Güvenlik</h2>
      <p>
        Verileriniz, Firebase&apos;in sektör standardı şifreleme ve güvenlik
        altyapısı ile korunur. Tüm trafik HTTPS/TLS üzerinden taşınır.
        Firestore Security Rules ile yalnızca yetkili kullanıcıların kendi
        verilerine erişebilmesi sağlanır.
      </p>
      <p>
        Buna rağmen internet üzerinde %100 güvenlik garanti edilemez; veri
        ihlali tespit edersek KVKK&apos;nın öngördüğü süre içinde (72 saat)
        hem yetkili otoriteyi hem de etkilenen kullanıcıları bilgilendiririz.
      </p>

      <h2>12. Politika Güncellemeleri</h2>
      <p>
        Bu politikayı zaman zaman güncelleyebiliriz. Önemli değişiklikler
        uygulama içi bildirim veya e-posta ile duyurulur. Politika her durumda
        en güncel hâliyle bu sayfada yayımlanır; &quot;Son güncellenme
        tarihi&quot; alanı geçerli sürümü belirtir.
      </p>

      <h2>13. İletişim</h2>
      <p>
        <strong>E-posta:</strong>{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
    </LegalShell>
  );
}
