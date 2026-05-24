import type { Metadata } from "next";
import { LegalShell } from "../../_components/LegalShell";

const LAST_UPDATED = "2026-05-24";
const CONTACT_EMAIL = "takpark2020@gmail.com";

export const metadata: Metadata = {
  title: "Kullanım Koşulları — takpark",
  description:
    "takpark mobil uygulamasının kullanım koşulları; hizmet tanımı, kredi sistemi, kullanıcı sorumlulukları ve yasal hükümler.",
  alternates: {
    canonical: "/tr/terms-of-service",
    languages: {
      tr: "/tr/terms-of-service",
      en: "/en/terms-of-service",
    },
  },
};

export default function Page() {
  return (
    <LegalShell
      currentLanguageLabel="TR"
      otherLanguageHref="/en/terms-of-service"
      otherLanguageLabel="EN"
    >
      <h1>takpark — Kullanım Koşulları</h1>
      <p className="lead">
        <strong>Son güncellenme tarihi:</strong> {LAST_UPDATED}
      </p>

      <p>
        Bu Kullanım Koşulları (&quot;<strong>Koşullar</strong>&quot;), takpark
        mobil uygulamasının (&quot;<strong>Uygulama</strong>&quot;, &quot;
        <strong>Hizmet</strong>&quot;, &quot;<strong>takpark</strong>&quot;)
        kullanımınızı düzenler. Uygulamayı indirip kullanarak bu Koşulları ve{" "}
        <a href="/tr/privacy-policy">Gizlilik Politikası</a>&apos;nı kabul
        etmiş olursunuz.
      </p>
      <p>Bu Koşulları kabul etmiyorsanız Uygulamayı kullanmayın.</p>

      <h2>1. Hizmetin Tanımı</h2>
      <p>
        takpark,{" "}
        <strong>
          park yerinden ayrılan sürücüler ile park yeri arayan sürücüleri konum
          bazlı eşleştiren bir aracı platformdur
        </strong>
        . Eşleşme sonrası kullanıcılar Uygulama içi sesli arama özelliği ile
        birbirleriyle iletişim kurabilir.
      </p>
      <p>
        takpark, park yeri sağlamaz, sahipliğini üstlenmez, aracılık ettiği
        park yerinin{" "}
        <strong>
          uygunluğu, güvenliği, yasallığı veya doğruluğu hakkında herhangi bir
          garanti vermez
        </strong>
        . Park yeri bilgisi tamamen kullanıcılar tarafından sağlanır.
      </p>

      <h2>2. Hesap Oluşturma</h2>
      <ul>
        <li>
          Uygulamayı kullanabilmek için Apple Sign-In veya Google Sign-In ile
          bir hesap oluşturmanız gerekir.
        </li>
        <li>
          Hesap açabilmek için <strong>en az 13 yaşında</strong> olmalısınız.
        </li>
        <li>
          Verdiğiniz bilgilerin (ad, araç bilgisi vb.) doğru ve güncel olması
          sizin sorumluluğunuzdadır.
        </li>
        <li>Bir kişi yalnızca bir aktif hesaba sahip olabilir.</li>
      </ul>

      <h2>3. Kredi Sistemi</h2>
      <p>Hizmet, kötüye kullanımı önlemek için kredi tabanlı çalışır:</p>
      <ul>
        <li>
          Yeni kullanıcı kayıt sırasında <strong>10 kredi</strong> ile başlar.
        </li>
        <li>
          <strong>Park yeri aramak 1 kredi tüketir</strong> (eşleşme talebi
          başına).
        </li>
        <li>
          <strong>
            Başarılı bir &quot;park yerinden ayrılma&quot; işlemi 1 kredi
            kazandırır
          </strong>
          .
        </li>
        <li>
          Kredi sistemi e-posta bazlı bir kayıt defterine (ledger) bağlıdır;
          bu nedenle hesabı silip yeniden oluşturarak kredi açığı sıfırlanamaz.
        </li>
        <li>
          Krediler <strong>fiilî bir para birimi değildir</strong>;
          devredilemez, satılamaz, geri ödeme yapılmaz ve nakde çevrilemez.
        </li>
        <li>
          takpark, suistimal tespit ettiği hesapların kredi bakiyesini
          düzeltme veya sıfırlama hakkını saklı tutar.
        </li>
      </ul>

      <h2>4. Sesli Arama</h2>
      <ul>
        <li>
          Eşleşen kullanıcılar arasındaki sesli aramalar WebRTC üzerinden{" "}
          <strong>peer-to-peer (uçtan uca)</strong> gerçekleşir.
        </li>
        <li>
          takpark sesli arama içeriğini <strong>dinlemez, kaydetmez ve
          depolamaz</strong>.
        </li>
        <li>
          Aramalarda taciz, tehdit, spam veya hakaret yasaktır. Bu tür
          durumlarla karşılaşırsanız{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> adresine
          bildirim yapabilirsiniz.
        </li>
      </ul>

      <h2>5. Kabul Edilebilir Kullanım</h2>
      <p>Aşağıdaki davranışlar yasaktır:</p>
      <ul>
        <li>
          <strong>Otomasyon, bot veya scriptler</strong> ile Hizmete erişim
          ya da kredi üretimi.
        </li>
        <li>
          <strong>Sahte hesap</strong> açma, başka bir kişinin kimliğine
          bürünme veya çoklu hesap ile kredi sistemini istismar etme.
        </li>
        <li>
          Diğer kullanıcılara karşı <strong>taciz, tehdit, ayrımcılık veya
          spam</strong>.
        </li>
        <li>
          <strong>Ticari kullanım</strong>: ticari park yeri satışı, reklam,
          park yeri pazarı oluşturma vb.
        </li>
        <li>
          Konum bilgilerini manipüle etme (örn. sahte GPS) ya da sahte
          eşleşmeler üretme.
        </li>
        <li>
          Uygulamanın güvenliğini test etme, tersine mühendislik veya
          altyapımıza zarar verme girişimleri.
        </li>
        <li>
          Türkiye Cumhuriyeti yasaları veya bulunduğunuz yargı bölgesinin
          yasaları ile çelişen kullanım.
        </li>
      </ul>

      <h2>6. Hesap Sonlandırma</h2>
      <p>
        takpark, bu Koşulları ihlal eden hesapları{" "}
        <strong>önceden bildirimsiz olarak askıya alma veya kapatma</strong>{" "}
        hakkını saklı tutar. Hesabınızın haksız yere kapatıldığını
        düşünüyorsanız{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> adresinden
        itirazda bulunabilirsiniz.
      </p>
      <p>
        Siz de istediğiniz zaman Uygulama içinden{" "}
        <strong>Profile → &quot;Hesabı Sil&quot;</strong> seçeneği ile
        hesabınızı silebilirsiniz.
      </p>

      <h2>7. Fikri Mülkiyet</h2>
      <p>
        Uygulamanın tasarımı, logosu, marka adı, kaynak kodu ve içerik
        bütünüyle takpark&apos;a aittir veya takpark&apos;a lisanslanmıştır.
        Yazılı izin olmaksızın kopyalanamaz, türev çalışma oluşturulamaz veya
        ticari amaçla kullanılamaz.
      </p>
      <p>
        Uygulamayı kullanırken oluşturduğunuz içerikler (örn. araç bilgisi)
        size aittir; takpark&apos;a yalnızca Hizmeti sunabilmek için sınırlı
        bir kullanım lisansı verirsiniz.
      </p>

      <h2>8. Sorumluluk Reddi</h2>
      <p>
        Hizmet <strong>&quot;olduğu gibi&quot; (as is)</strong> ve{" "}
        <strong>&quot;kullanıma uygun olduğu kadarıyla&quot;</strong> sunulur.
        takpark, Hizmetin kesintisiz, hatasız veya her zaman erişilebilir
        olacağına dair açık veya zımni hiçbir garanti vermez.
      </p>
      <p>
        takpark <strong>aşağıdakilerden sorumlu değildir</strong>:
      </p>
      <ul>
        <li>Park yerinin gerçekten boş olup olmadığı.</li>
        <li>
          Yasak veya yasal olmayan bir alana park edilmesinden kaynaklanan
          trafik cezaları, çekme veya bağlama.
        </li>
        <li>
          Park sırasında veya sonrasında oluşan kaza, çalınma, vandalizm veya
          maddi zararlar.
        </li>
        <li>
          Eşleşen kullanıcılar arasındaki etkileşimler, sesli arama içeriği ya
          da uyuşmazlıklar.
        </li>
        <li>
          Üçüncü taraf hizmetlerin (Firebase, Apple, Google, Google Maps)
          kesintileri veya hataları.
        </li>
      </ul>

      <h2>9. Sorumluluğun Sınırlandırılması</h2>
      <p>
        Yürürlükteki hukukun izin verdiği azami ölçüde, takpark&apos;ın Hizmet
        nedeniyle doğabilecek her türlü doğrudan, dolaylı, arızi, özel veya
        sonuç olarak ortaya çıkan zararlardan toplam sorumluluğu, kullanıcı
        tarafından son <strong>12 ay içinde takpark&apos;a ödenen tutar</strong>{" "}
        ile (eğer böyle bir ödeme yapılmadıysa <strong>sıfır</strong> ile)
        sınırlıdır.
      </p>

      <h2>10. Tazminat</h2>
      <p>
        Bu Koşulları veya yürürlükteki yasaları ihlal etmenizden, ya da
        Uygulama üzerinden gerçekleştirdiğiniz davranışlardan kaynaklanan tüm
        üçüncü kişi talepleri, zararları ve masraflara (avukat ücretleri
        dahil) karşı takpark&apos;ı tazmin etmeyi kabul edersiniz.
      </p>

      <h2>11. Koşullarda Değişiklik</h2>
      <p>
        takpark, bu Koşulları zaman zaman güncelleyebilir. Önemli
        değişiklikler uygulama içi bildirim veya e-posta ile duyurulur.
        Güncellenmiş Koşullar yürürlüğe girdikten sonra Uygulamayı kullanmaya
        devam etmeniz, yeni Koşulları kabul ettiğiniz anlamına gelir.
      </p>

      <h2>12. Geçerli Hukuk ve Yetkili Mahkeme</h2>
      <p>
        Bu Koşullar <strong>Türkiye Cumhuriyeti kanunlarına</strong> tabidir.
        Bu Koşullardan veya Hizmet kullanımından doğabilecek uyuşmazlıklarda{" "}
        <strong>İstanbul Mahkemeleri ve İcra Daireleri</strong> yetkilidir.
      </p>
      <p>
        Tüketici niteliğindeki kullanıcılar için, ikamet ettikleri yerdeki
        tüketici hakem heyeti veya tüketici mahkemelerine başvurma hakkı saklı
        kalmak kaydıyla bu hüküm uygulanır.
      </p>

      <h2>13. Bölünebilirlik</h2>
      <p>
        Bu Koşulların herhangi bir hükmü geçersiz veya uygulanamaz bulunursa,
        diğer hükümler tam olarak yürürlükte kalmaya devam eder.
      </p>

      <h2>14. İletişim</h2>
      <p>
        <strong>E-posta:</strong>{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
    </LegalShell>
  );
}
