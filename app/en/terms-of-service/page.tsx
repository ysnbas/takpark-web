import type { Metadata } from "next";
import { LegalShell } from "../../_components/LegalShell";

const LAST_UPDATED = "2026-05-24";
const CONTACT_EMAIL = "takpark2020@gmail.com";

export const metadata: Metadata = {
  title: "Terms of Service — takpark",
  description:
    "Terms of Service for the takpark mobile app — service description, credit system, user responsibilities, and legal provisions.",
  alternates: {
    canonical: "/en/terms-of-service",
    languages: {
      tr: "/tr/terms-of-service",
      en: "/en/terms-of-service",
    },
  },
};

export default function Page() {
  return (
    <LegalShell
      currentLanguageLabel="EN"
      otherLanguageHref="/tr/terms-of-service"
      otherLanguageLabel="TR"
    >
      <h1>takpark — Terms of Service</h1>
      <p className="lead">
        <strong>Last updated:</strong> {LAST_UPDATED}
      </p>

      <p>
        These Terms of Service (&quot;<strong>Terms</strong>&quot;) govern
        your use of the takpark mobile application (&quot;
        <strong>App</strong>&quot;, &quot;<strong>Service</strong>&quot;,
        &quot;<strong>takpark</strong>&quot;). By downloading and using the
        App, you accept these Terms and our{" "}
        <a href="/en/privacy-policy">Privacy Policy</a>.
      </p>
      <p>If you do not agree to these Terms, do not use the App.</p>

      <h2>1. Description of the Service</h2>
      <p>
        takpark is{" "}
        <strong>
          an intermediary platform that matches drivers leaving a parking spot
          with drivers searching for one based on location
        </strong>
        . Once matched, users can communicate with each other via the in-app
        voice call feature.
      </p>
      <p>
        takpark does not provide parking spaces, does not own them, and{" "}
        <strong>
          makes no warranty as to the availability, safety, legality, or
          accuracy of any parking spot
        </strong>{" "}
        brokered through the Service. Parking spot information is provided
        entirely by users.
      </p>

      <h2>2. Account Creation</h2>
      <ul>
        <li>
          To use the App you must create an account via Apple Sign-In or
          Google Sign-In.
        </li>
        <li>
          You must be at least <strong>13 years old</strong> to create an
          account.
        </li>
        <li>
          You are responsible for ensuring the information you provide (name,
          vehicle info, etc.) is accurate and up to date.
        </li>
        <li>A person may have only one active account.</li>
      </ul>

      <h2>3. Credit System</h2>
      <p>To prevent abuse, the Service operates on a credit system:</p>
      <ul>
        <li>
          New users start with <strong>10 credits</strong> upon registration.
        </li>
        <li>
          <strong>Searching for a parking spot costs 1 credit</strong> per
          match request.
        </li>
        <li>
          <strong>
            A successful &quot;leaving&quot; transaction earns 1 credit
          </strong>
          .
        </li>
        <li>
          The credit system is tied to an email-based ledger, so deleting and
          recreating an account does not reset a credit deficit.
        </li>
        <li>
          Credits are <strong>not actual currency</strong>; they are
          non-transferable, non-saleable, non-refundable, and have no cash
          value.
        </li>
        <li>
          takpark reserves the right to adjust or reset the credit balance of
          any account it identifies as abusive.
        </li>
      </ul>

      <h2>4. Voice Calls</h2>
      <ul>
        <li>
          Voice calls between matched users occur <strong>peer-to-peer</strong>{" "}
          via WebRTC.
        </li>
        <li>
          takpark does <strong>not listen to, record, or store</strong> voice
          call content.
        </li>
        <li>
          Harassment, threats, spam, or insults during calls are prohibited.
          You can report such incidents to{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </li>
      </ul>

      <h2>5. Acceptable Use</h2>
      <p>The following behaviors are prohibited:</p>
      <ul>
        <li>
          Accessing the Service or generating credits via{" "}
          <strong>automation, bots, or scripts</strong>.
        </li>
        <li>
          Creating <strong>fake accounts</strong>, impersonating others, or
          abusing the credit system via multiple accounts.
        </li>
        <li>
          <strong>Harassment, threats, discrimination, or spam</strong>{" "}
          targeting other users.
        </li>
        <li>
          <strong>Commercial use</strong>: selling parking spaces for profit,
          advertising, building a parking marketplace, etc.
        </li>
        <li>
          Manipulating location data (e.g., fake GPS) or generating fake
          matches.
        </li>
        <li>
          Probing the App&apos;s security, reverse engineering, or attempting
          to harm our infrastructure.
        </li>
        <li>
          Any use that violates the laws of the Republic of Türkiye or the
          jurisdiction in which you are located.
        </li>
      </ul>

      <h2>6. Account Termination</h2>
      <p>
        takpark reserves the right to{" "}
        <strong>suspend or terminate accounts without prior notice</strong>{" "}
        for violations of these Terms. If you believe your account was
        terminated in error, you may appeal at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
      <p>
        You may delete your account at any time from within the App via{" "}
        <strong>Profile → &quot;Delete Account&quot;</strong>.
      </p>

      <h2>7. Intellectual Property</h2>
      <p>
        The App&apos;s design, logo, brand name, source code, and content are
        owned by or licensed to takpark in their entirety. They may not be
        copied, used to create derivative works, or used commercially without
        written permission.
      </p>
      <p>
        Content you create while using the App (e.g., vehicle information)
        belongs to you; you grant takpark only a limited license to use it for
        the purpose of providing the Service.
      </p>

      <h2>8. Disclaimer of Warranties</h2>
      <p>
        The Service is provided <strong>&quot;as is&quot;</strong> and{" "}
        <strong>&quot;as available&quot;</strong>. takpark makes no
        warranties, express or implied, that the Service will be
        uninterrupted, error-free, or always accessible.
      </p>
      <p>
        takpark <strong>is not responsible for</strong>:
      </p>
      <ul>
        <li>Whether a parking spot is actually vacant.</li>
        <li>
          Traffic fines, towing, or clamping resulting from parking in
          prohibited or illegal areas.
        </li>
        <li>
          Accidents, theft, vandalism, or material damages occurring during or
          after parking.
        </li>
        <li>
          Interactions between matched users, voice call content, or disputes.
        </li>
        <li>
          Outages or failures of third-party services (Firebase, Apple,
          Google, Google Maps).
        </li>
      </ul>

      <h2>9. Limitation of Liability</h2>
      <p>
        To the maximum extent permitted by applicable law, takpark&apos;s
        total liability for any direct, indirect, incidental, special, or
        consequential damages arising out of the Service is limited to the
        amount you have paid to takpark in the last{" "}
        <strong>12 months</strong> (or <strong>zero</strong> if no such
        payment has been made).
      </p>

      <h2>10. Indemnification</h2>
      <p>
        You agree to indemnify takpark against all third-party claims,
        damages, and costs (including attorneys&apos; fees) arising out of
        your violation of these Terms or applicable laws, or out of your
        conduct on the App.
      </p>

      <h2>11. Changes to the Terms</h2>
      <p>
        takpark may update these Terms from time to time. Material changes
        will be announced via in-app notification or email. Continuing to use
        the App after the updated Terms take effect constitutes acceptance of
        the new Terms.
      </p>

      <h2>12. Governing Law and Jurisdiction</h2>
      <p>
        These Terms are governed by the laws of the{" "}
        <strong>Republic of Türkiye</strong>. Any dispute arising out of
        these Terms or your use of the Service shall be subject to the
        exclusive jurisdiction of the{" "}
        <strong>Istanbul Courts and Enforcement Offices</strong>.
      </p>
      <p>
        For users who qualify as consumers, this clause applies without
        prejudice to the consumer&apos;s right to apply to the consumer
        arbitration board or consumer courts in their place of residence.
      </p>

      <h2>13. Severability</h2>
      <p>
        If any provision of these Terms is held invalid or unenforceable, the
        remaining provisions will remain in full force and effect.
      </p>

      <h2>14. Contact</h2>
      <p>
        <strong>Email:</strong>{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </p>
    </LegalShell>
  );
}
