import type { Metadata } from "next";
import { LegalShell } from "../../_components/LegalShell";

const LAST_UPDATED = "2026-05-24";
const CONTACT_EMAIL = "takpark2020@gmail.com";

export const metadata: Metadata = {
  title: "Privacy Policy — takpark",
  description:
    "Privacy policy explaining how the takpark mobile app collects, uses, and protects personal data.",
  alternates: {
    canonical: "/en/privacy-policy",
    languages: {
      tr: "/tr/privacy-policy",
      en: "/en/privacy-policy",
    },
  },
};

export default function Page() {
  return (
    <LegalShell
      currentLanguageLabel="EN"
      otherLanguageHref="/tr/privacy-policy"
      otherLanguageLabel="TR"
    >
      <h1>takpark — Privacy Policy</h1>
      <p className="lead">
        <strong>Last updated:</strong> {LAST_UPDATED}
      </p>

      <p>
        This Privacy Policy explains how the takpark mobile application
        (&quot;<strong>App</strong>&quot;, &quot;<strong>Service</strong>
        &quot;, &quot;<strong>takpark</strong>&quot;) collects, uses, shares,
        and protects personal data. takpark is operated in the Republic of
        Türkiye and complies with both the Turkish{" "}
        <a
          href="https://www.mevzuat.gov.tr/MevzuatMetin/1.5.6698.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          Personal Data Protection Law No. 6698 (KVKK)
        </a>{" "}
        and the{" "}
        <a
          href="https://gdpr-info.eu/"
          target="_blank"
          rel="noopener noreferrer"
        >
          EU General Data Protection Regulation (GDPR)
        </a>
        .
      </p>

      <p>By using the App, you agree to the terms of this Policy.</p>

      <h2>1. Definitions</h2>
      <ul>
        <li>
          <strong>Service:</strong> A mobile application that matches drivers
          leaving a parking spot with drivers searching for one based on
          location, and enables matched users to talk via voice call.
        </li>
        <li>
          <strong>User:</strong> A natural person who has created a takpark
          account and uses the App.
        </li>
        <li>
          <strong>Personal Data:</strong> Any information relating to an
          identified or identifiable natural person.
        </li>
      </ul>

      <h2>2. Data We Collect</h2>
      <p>
        The table below uses terminology aligned with{" "}
        <strong>Apple App Store privacy nutrition labels</strong>.
      </p>
      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>Data Type</th>
              <th>Source</th>
              <th>Purpose</th>
              <th>Linked to Identity</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Name</td>
              <td>Apple Sign-In / Google Sign-In</td>
              <td>
                App Functionality — Profile display; visible to matched user
              </td>
              <td>
                <strong>Linked to identity</strong>
              </td>
            </tr>
            <tr>
              <td>Email address</td>
              <td>Apple Sign-In / Google Sign-In</td>
              <td>
                App Functionality — Account authentication, credit ledger
              </td>
              <td>
                <strong>Linked to identity</strong>
              </td>
            </tr>
            <tr>
              <td>Firebase User ID (UID)</td>
              <td>Firebase Authentication</td>
              <td>App Functionality — Account identifier</td>
              <td>
                <strong>Linked to identity</strong>
              </td>
            </tr>
            <tr>
              <td>Precise location</td>
              <td>Device location services</td>
              <td>
                App Functionality — Parking match and distance calculation
              </td>
              <td>
                <strong>Linked to identity</strong> (only during active match)
              </td>
            </tr>
            <tr>
              <td>Vehicle info (make, model, color)</td>
              <td>User-entered</td>
              <td>App Functionality — Identify vehicle to matched user</td>
              <td>
                <strong>Linked to identity</strong>
              </td>
            </tr>
            <tr>
              <td>Match history</td>
              <td>In-app activity</td>
              <td>App Functionality — Activity history and credit ledger</td>
              <td>
                <strong>Linked to identity</strong>
              </td>
            </tr>
            <tr>
              <td>Crash &amp; performance data</td>
              <td>Firebase Crashlytics</td>
              <td>Analytics — Error diagnosis and app stability</td>
              <td>
                <strong>Not linked to identity</strong> (anonymous)
              </td>
            </tr>
            <tr>
              <td>FCM device token</td>
              <td>Firebase Cloud Messaging</td>
              <td>App Functionality — Push notification delivery</td>
              <td>
                <strong>Linked to identity</strong>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        <strong>
          None of this data is shared with third parties for advertising or
          marketing purposes.
        </strong>{" "}
        takpark does not sell user data.
      </p>

      <h2>3. Voice Calls</h2>
      <p>
        Voice calls between matched users are conducted{" "}
        <strong>peer-to-peer</strong> via{" "}
        <a
          href="https://webrtc.org/"
          target="_blank"
          rel="noopener noreferrer"
        >
          WebRTC
        </a>
        .{" "}
        <strong>
          Audio data is never sent to, recorded by, or accessible to takpark
          servers.
        </strong>{" "}
        Only technical signaling data (SDP, ICE candidates) is briefly relayed
        through Firestore for connection setup and deleted once the call is
        established.
      </p>

      <h2>4. Third-Party Services</h2>
      <p>
        We rely on the following third parties to operate the Service. Their
        own privacy policies apply.
      </p>
      <ul>
        <li>
          <strong>Firebase (Google LLC)</strong> — Authentication, Cloud
          Firestore, Cloud Messaging (FCM), Crashlytics. Data is stored on
          Google infrastructure. See{" "}
          <a
            href="https://firebase.google.com/support/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Firebase Privacy
          </a>{" "}
          and{" "}
          <a
            href="https://policies.google.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Privacy Policy
          </a>
          .
        </li>
        <li>
          <strong>Google Sign-In</strong> — Only name and email are received.
        </li>
        <li>
          <strong>Apple Sign-In</strong> — Name and email are received. If you
          choose &quot;<strong>Hide My Email</strong>&quot;, Apple&apos;s{" "}
          <a
            href="https://support.apple.com/en-us/HT210318"
            target="_blank"
            rel="noopener noreferrer"
          >
            private relay email service
          </a>{" "}
          is used and your real email is never shared with takpark.
        </li>
        <li>
          <strong>Google Maps SDK</strong> — Used to display maps and
          visualize location.
        </li>
      </ul>

      <h2>5. International Data Transfers</h2>
      <p>
        Firebase and Google services may process your data on servers outside
        Türkiye (e.g., EU and US). Google LLC provides GDPR-compliant transfer
        guarantees through{" "}
        <a
          href="https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/standard-contractual-clauses-scc_en"
          target="_blank"
          rel="noopener noreferrer"
        >
          Standard Contractual Clauses (SCCs)
        </a>
        . Under KVKK, your explicit consent for these transfers is obtained
        upon account creation.
      </p>

      <h2>6. Legal Bases (GDPR Art. 6)</h2>
      <ul>
        <li>
          <strong>Performance of a contract</strong> — Providing the parking
          match service and operating the credit system.
        </li>
        <li>
          <strong>Legitimate interest</strong> — Ensuring app stability
          (Crashlytics).
        </li>
        <li>
          <strong>Explicit consent</strong> — Precise location access and push
          notification permissions. These can be revoked any time via device
          settings.
        </li>
      </ul>
      <p>
        Under KVKK, our processing bases are Art. 5/2(c) (contract
        performance), Art. 5/2(f) (legitimate interest), and Art. 5/1
        (explicit consent).
      </p>

      <h2>7. Data Retention</h2>
      <ul>
        <li>
          <strong>Location data:</strong> Shared in real time only while a
          match is active. No location history is retained after the match
          ends.
        </li>
        <li>
          <strong>Account and profile information:</strong> Retained as long
          as your account is active.
        </li>
        <li>
          <strong>Match history:</strong> Retained against your account for
          display in the activity history. Even if you delete your account, an{" "}
          <strong>anonymized reference</strong> is preserved so the other
          party&apos;s activity history remains intact (this reference contains
          no PII).
        </li>
        <li>
          <strong>Crashlytics data:</strong> Retained per Firebase defaults
          (up to 90 days).
        </li>
      </ul>

      <h2>8. Deleting Your Account</h2>
      <p>
        You can delete your account directly from the App via{" "}
        <strong>Profile → &quot;Delete Account&quot;</strong>. This triggers:
      </p>
      <ol>
        <li>Deletion of your Firebase Authentication user.</li>
        <li>
          Deletion of your <code>users/&#123;uid&#125;</code> Firestore
          document and all PII it contains (name, email, vehicle info).
        </li>
        <li>Invalidation of your FCM token.</li>
        <li>Conversion of your match history into an anonymous reference.</li>
      </ol>
      <p>
        To request full deletion of historical activity records as well,
        contact us at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>

      <h2>9. Your Rights (KVKK Art. 11 + GDPR Art. 15–22)</h2>
      <p>You have the right to:</p>
      <ul>
        <li><strong>Access</strong> your personal data</li>
        <li>Request <strong>correction</strong> or update</li>
        <li>
          Request <strong>erasure</strong> (&quot;right to be forgotten&quot;)
        </li>
        <li><strong>Object</strong> to processing</li>
        <li>Exercise <strong>data portability</strong></li>
        <li>Withdraw consent at any time</li>
      </ul>
      <p>
        To exercise these rights, write to{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. In Türkiye
        you may file a complaint with the{" "}
        <a
          href="https://www.kvkk.gov.tr/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Personal Data Protection Authority (KVKK)
        </a>
        ; in the EU, with your competent supervisory authority.
      </p>

      <h2>10. Children&apos;s Privacy</h2>
      <p>
        The App is intended for users aged <strong>13 and over</strong>. We do
        not knowingly collect data from anyone under 13. If you believe a
        child&apos;s data has been collected, please contact us and we will
        delete it.
      </p>

      <h2>11. Security</h2>
      <p>
        Your data is protected using Firebase&apos;s industry-standard
        encryption and security infrastructure. All traffic is transmitted
        over HTTPS/TLS. Firestore Security Rules ensure that only authorized
        users can access their own data.
      </p>
      <p>
        No system is 100% secure on the internet. In the event of a data
        breach we will notify the relevant authority and affected users within
        the timeframe required by KVKK (72 hours).
      </p>

      <h2>12. Policy Updates</h2>
      <p>
        We may update this Policy from time to time. Material changes will be
        announced via in-app notification or email. The current version is
        always published on this page; the &quot;Last updated&quot; date
        indicates the version in force.
      </p>

      <h2>13. Contact</h2>
      <p>
        <strong>Email:</strong>{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
    </LegalShell>
  );
}
