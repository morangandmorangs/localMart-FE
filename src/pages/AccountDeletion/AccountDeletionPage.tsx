import { Link } from "react-router-dom";

import { Footer } from "../../Home/components/Footer";
import { Header } from "../../Home/components/Header";
import "../Info/Info.css";
import "../Privacy/Privacy.css";

// Placeholder until the privacy support mailbox is decided; also in PrivacyPolicyPage.
const EMAIL = "[Official privacy support email]";

const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent(
  "Local Mart account deletion request",
)}&body=${encodeURIComponent(
  "Please delete my Local Mart account.\n\nRegistered mobile number: \n",
)}`;

export default function AccountDeletionPage() {
  return (
    <div className='lm-home'>
      <Header />
      <main className='lm-main'>
        <article className='lm-info lm-policy'>
          <h1>Delete your Local Mart account</h1>
          <p>
            This page is for customers of the Local Mart app (developer: Morang
            &amp; Morangs Private Limited). You can ask us to delete your account
            and the personal data linked to it.
          </p>

          <h2>How to request deletion</h2>
          <ol>
            <li>
              <strong>In the app:</strong> Profile → Delete account
            </li>
            <li>
              <strong>By email:</strong>{" "}
              <a href={MAILTO}>send a deletion request to {EMAIL}</a>. Write from
              the email address on your account, and include the mobile number you
              sign in with.
            </li>
          </ol>
          <p>
            We confirm it is you by sending a one-time password to your registered
            mobile number. Once verified, we complete the deletion within [30]
            days.
          </p>

          <h2>What is deleted</h2>
          <ul>
            <li>Your name, email address and mobile number.</li>
            <li>Your saved addresses and pinned door locations.</li>
            <li>Your sign-in on all devices.</li>
            <li>Your support messages, after any open query is closed.</li>
          </ul>

          <h2>What we keep, and for how long</h2>
          <ul>
            <li>
              Order, invoice and payment records, which we must keep for tax and
              accounting (generally up to 8 years). They are kept without your
              profile details where we can, and deleted when the period ends.
            </li>
            <li>
              Records needed to deal with a dispute, fraud or a legal claim, until
              it is settled.
            </li>
          </ul>
          <p>
            Deleting your account cannot be undone. You can delete it once any order in progress has been delivered.
          </p>

          <p>
            Read how we handle your data in our{" "}
            <Link to='/privacy-policy'>Privacy Policy</Link>.
          </p>
          <Link to='/'>Back to the homepage</Link>
        </article>
      </main>
      <Footer />
    </div>
  );
}
