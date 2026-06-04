import type { Metadata } from "next";
import { LegalShell } from "../../_components/LegalShell";

const CONTACT_EMAIL = "takpark2020@gmail.com";

export const metadata: Metadata = {
  title: "takpark Hesap Silme | Hesabınızı ve verilerinizi silin",
  description:
    "takpark hesabınızı ve tüm verilerinizi nasıl sileceğinizi öğrenin: uygulama içinden anında silme veya e-posta ile hesap silme talebi.",
  alternates: {
    canonical: "/tr/hesap-sil",
    languages: {
      tr: "/tr/hesap-sil",
      en: "/en/account-deletion",
    },
  },
};

export default function Page() {
  return (
    <LegalShell
      currentLanguageLabel="TR"
      otherLanguageHref="/en/account-deletion"
      otherLanguageLabel="EN"
    >
      <h1>Hesap Silme</h1>
      <p className="lead">
        takpark hesabınızı ve tüm verilerinizi iki yolla silebilirsiniz.
      </p>

      <h2>1. Uygulama içinden (önerilen)</h2>
      <ol>
        <li>takpark uygulamasını açın.</li>
        <li>
          <strong>Ayarlar → Hesabı Sil</strong> bölümüne gidin.
        </li>
        <li>
          <strong>Onayla</strong> butonuna basın.
        </li>
      </ol>
      <p>
        Bu işlem <strong>ANINDA</strong> ve <strong>GERİ ALINAMAZ</strong>{" "}
        şekilde tüm verilerinizi siler.
      </p>

      <h2>2. E-posta ile</h2>
      <p>
        Uygulamaya erişiminiz yoksa,{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> adresine{" "}
        <strong>&quot;Hesap Silme Talebi&quot;</strong> konusuyla mesaj atın.
        Mesajınızda hesabınızla ilişkili e-posta adresinizi belirtin. Talebiniz{" "}
        <strong>7 iş günü</strong> içinde işleme alınır.
      </p>

      <h2>3. Silinen veriler</h2>
      <ul>
        <li>Profil bilgileri (ad, e-posta, Firebase Auth UID)</li>
        <li>Konum geçmişi</li>
        <li>Eşleşme geçmişi</li>
        <li>Tüm uygulama verileri</li>
      </ul>
      <p>
        Hiçbir veri saklanmaz. Hesap silindiğinde tüm veriler kalıcı olarak
        silinir.
      </p>

      <h2>4. Yedek saklama süresi</h2>
      <p>
        Yoktur. Silme anında tüm veriler kalıcı olarak silinir.
      </p>

      <hr />

      <h2>İletişim</h2>
      <p>
        Sorularınız için bize ulaşın:{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
    </LegalShell>
  );
}
