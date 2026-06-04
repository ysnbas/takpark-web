import type { Metadata } from "next";
import { LegalShell } from "../../_components/LegalShell";

const CONTACT_EMAIL = "takpark2020@gmail.com";

export const metadata: Metadata = {
  title: "takpark Account Deletion | Delete your account and data",
  description:
    "Learn how to delete your takpark account and all of your data: instant in-app deletion or an account deletion request by email.",
  alternates: {
    canonical: "/en/account-deletion",
    languages: {
      tr: "/tr/hesap-sil",
      en: "/en/account-deletion",
    },
  },
};

export default function Page() {
  return (
    <LegalShell
      currentLanguageLabel="EN"
      otherLanguageHref="/tr/hesap-sil"
      otherLanguageLabel="TR"
    >
      <h1>Account Deletion</h1>
      <p className="lead">
        You can delete your takpark account and all of your data in two ways.
      </p>

      <h2>1. From within the app (recommended)</h2>
      <ol>
        <li>Open the takpark app.</li>
        <li>
          Go to <strong>Settings → Delete Account</strong>.
        </li>
        <li>
          Tap the <strong>Confirm</strong> button.
        </li>
      </ol>
      <p>
        This action deletes all of your data <strong>INSTANTLY</strong> and{" "}
        <strong>IRREVERSIBLY</strong>.
      </p>

      <h2>2. By email</h2>
      <p>
        If you no longer have access to the app, send a message to{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with the subject{" "}
        <strong>&quot;Account Deletion Request&quot;</strong>. In your message,
        include the email address associated with your account. Your request
        will be processed within <strong>7 business days</strong>.
      </p>

      <h2>3. Data that is deleted</h2>
      <ul>
        <li>Profile information (name, email, Firebase Auth UID)</li>
        <li>Location history</li>
        <li>Match history</li>
        <li>All app data</li>
      </ul>
      <p>
        No data is retained. When the account is deleted, all data is
        permanently erased.
      </p>

      <h2>4. Backup retention period</h2>
      <p>
        None. All data is permanently deleted at the moment of deletion.
      </p>

      <hr />

      <h2>Contact</h2>
      <p>
        For any questions, reach out to us at:{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
    </LegalShell>
  );
}
