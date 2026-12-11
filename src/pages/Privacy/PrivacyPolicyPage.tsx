import { Link } from "react-router-dom";

import { Footer } from "../../Home/components/Footer";
import { Header } from "../../Home/components/Header";
import "../Info/Info.css";
import "./Privacy.css";

const EMAIL = "[Official privacy support email]";

interface TableProps {
  head: string[];
  rows: string[][];
}

function Table({ head, rows }: TableProps) {
  return (
    <div className='lm-policy__table'>
      <table>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              {r.map((c, i) => (
                <td key={i}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <div className='lm-home'>
      <Header />
      <main className='lm-main'>
        <article className='lm-info lm-policy'>
          <h1>Privacy Policy – Local Mart (Customer App)</h1>
          <p>
            <strong>Effective date:</strong> [Publication date]
            <br />
            <strong>Operated by:</strong> Morang &amp; Morangs Private Limited
            (CIN: U68100AS2026PTC031376), trading as "Local Mart"
            <br />
            <strong>Website:</strong> https://localmart.live
          </p>

          <h2>1. About this policy</h2>
          <p>
            This policy explains what personal data the Local Mart customer app
            ("the App") collects, why, who it is shared with, and the choices you
            have. For the purposes of the Digital Personal Data Protection Act,
            2023 ("DPDP Act"), Morang &amp; Morangs Private Limited is the Data
            Fiduciary.
          </p>
          <p>
            By creating an account or using the App you confirm that you have read
            this policy and consent to the processing described in it. You can
            withdraw consent at any time (see Section 9).
          </p>

          <h2>2. What we collect</h2>
          <h3>Information you give us</h3>
          <Table
            head={["Data", "When", "Why"]}
            rows={[
              [
                "Mobile number",
                "Sign-in (one-time password)",
                "Create and secure your account, send OTPs, contact you about an order",
              ],
              [
                "Name, email address (optional)",
                "Profile",
                "Personalise the App, send receipts",
              ],
              [
                "Delivery addresses and area",
                "Checkout, saved addresses",
                "Deliver your order and show what is available in your area",
              ],
              [
                "Pinned door location (GPS coordinates)",
                "When you pin your door on the map",
                "Let the delivery partner find your door",
              ],
              [
                "Order details",
                "Placing an order",
                "Fulfil, track, support, refund",
              ],
              [
                "Messages to support",
                "When you contact us",
                "Resolve your query",
              ],
            ]}
          />
          <h3>Information collected automatically</h3>
          <ul>
            <li>
              <strong>Location.</strong> The App asks for your location only while
              it is open and only when you pin your door. It does not track you in
              the background. The coordinates are saved with the address and copied
              onto each order delivered there.
            </li>
            <li>
              <strong>Device and technical data:</strong> device model, operating
              system, app version, IP address, and crash or diagnostic data, used
              to keep the App secure and working.
            </li>
            <li>
              <strong>Sign-in tokens</strong> stored on your device in the
              operating system's secure storage, so you stay signed in.
            </li>
          </ul>
          <h3>Information from others</h3>
          <ul>
            <li>
              <strong>Payment status</strong> (success, failure, reference ID,
              method) from our payment provider. We never see or store your full
              card number, CVV, UPI PIN or net-banking credentials.
            </li>
          </ul>
          <p>
            <strong>What we do not collect:</strong> we do not access your
            contacts, photos, camera, microphone or SMS. We do not use your data
            for third-party advertising and we do not sell it.
          </p>

          <h2>3. How we use your data</h2>
          <ul>
            <li>To create and maintain your account and verify your phone number.</li>
            <li>
              To accept, pack, route, deliver, track and, where needed, cancel or
              refund your orders.
            </li>
            <li>To show shops and products that serve your area.</li>
            <li>To take online payments and confirm their status.</li>
            <li>
              To send order and delivery updates and service messages (including
              SMS OTPs).
            </li>
            <li>To provide support, handle complaints and disputes.</li>
            <li>
              To prevent fraud, abuse and unauthorised access, and to keep the
              service secure.
            </li>
            <li>To analyse and improve App performance.</li>
            <li>To comply with law, including tax and accounting rules.</li>
            <li>
              To send offers and promotions, only where you have agreed. You can
              opt out at any time.
            </li>
          </ul>

          <h2>4. Who we share it with</h2>
          <p>We share only what each party needs to do its job.</p>
          <Table
            head={["Recipient", "What they receive", "Purpose"]}
            rows={[
              [
                "Shops / merchants fulfilling your order",
                "Name, items ordered, and delivery area (and your phone number where needed to complete the order)",
                "Prepare your order",
              ],
              [
                "Delivery partners",
                "Name, phone number, delivery address and pinned door location, order contents",
                "Deliver your order",
              ],
              [
                "Google Firebase Authentication (Google LLC)",
                "Mobile number, device identifiers",
                "Send and verify OTPs and sign you in",
              ],
              [
                "Razorpay (payment gateway)",
                "Order amount, contact details and payment instrument details you enter on the payment screen",
                "Process online payments",
              ],
              [
                "Hosting, database, image and email/SMS providers",
                "Data needed to run the service",
                "Operate the platform on our behalf under contract",
              ],
              [
                "Authorities",
                "Data legally required",
                "Respond to lawful orders and obligations, or to protect rights and safety",
              ],
            ]}
          />
          <p>
            If Local Mart or its business is merged, acquired or restructured, your
            data may transfer to the successor, which must honour this policy.
          </p>
          <p>
            Service providers may process data on servers outside India (for
            example Google). We use providers that apply appropriate safeguards,
            and transfers are made in line with the DPDP Act.
          </p>

          <h2>5. Permissions the App asks for</h2>
          <Table
            head={["Permission", "Used for", "If you decline"]}
            rows={[
              [
                "Location (while in use)",
                "Pinning your door so the delivery partner can find it",
                "You can still browse and order, but you must enter your address in words and delivery may be harder",
              ],
              [
                "Network access",
                "Talking to our servers",
                "The App cannot work",
              ],
            ]}
          />
          <p>You can change permissions at any time in your device settings.</p>

          <h2>6. Security</h2>
          <p>
            Data is sent over encrypted connections (HTTPS). Sign-in tokens are
            kept in secure storage on your device, access to our systems is
            restricted by role, and we use trusted providers for sensitive steps
            (OTP and payments). No system is completely secure, so we cannot
            guarantee absolute security. If a personal data breach affects you, we
            will notify you and the Data Protection Board of India as the law
            requires.
          </p>

          <h2>7. How long we keep data</h2>
          <ul>
            <li>
              <strong>Account data:</strong> while your account is active.
            </li>
            <li>
              <strong>Order, payment and invoice records:</strong> as long as
              needed for tax, accounting and dispute purposes (generally up to 8
              years under Indian law).
            </li>
            <li>
              <strong>Support messages:</strong> [period, e.g. 2 years] after the
              query closes.
            </li>
            <li>
              <strong>Technical logs:</strong> [period, e.g. 90 days].
            </li>
          </ul>
          <p>
            When data is no longer needed, we delete it or make it anonymous.
          </p>

          <h2>8. Deleting your account</h2>
          <p>You can ask us to delete your account and personal data:</p>
          <ol>
            <li>
              <strong>In the App:</strong> Profile → Delete account
            </li>
            <li>
              <strong>On the web:</strong>{" "}
              <a href='https://localmart.live/account-deletion'>
                https://localmart.live/account-deletion
              </a>
            </li>
            <li>
              <strong>By email:</strong> {EMAIL}, from the email address or with
              the phone number linked to your account.
            </li>
          </ol>
          <p>
            We verify your identity first (by OTP to your registered number), then
            delete or anonymise your data within [30] days. We keep what the law
            requires us to keep (for example invoices and payment records) and
            delete it when that period ends. You can delete your account once any order in progress has been delivered.
          </p>

          <h2>9. Your rights</h2>
          <p>
            Under the DPDP Act and other applicable law you may:
          </p>
          <ul>
            <li>
              <strong>Access</strong> a summary of the personal data we hold about
              you and who we have shared it with.
            </li>
            <li>
              <strong>Correct or update</strong> inaccurate or incomplete data
              (most of it can be edited in the App).
            </li>
            <li>
              <strong>Erase</strong> your data (Section 8).
            </li>
            <li>
              <strong>Withdraw consent</strong> at any time. This does not affect
              processing already done, and may mean we can no longer provide the
              service.
            </li>
            <li>
              <strong>Opt out</strong> of promotional messages.
            </li>
            <li>
              <strong>Nominate</strong> another person to exercise your rights if
              you die or become incapacitated.
            </li>
            <li>
              <strong>Complain</strong> to us (Section 12). If we do not resolve
              it, you may approach the Data Protection Board of India.
            </li>
          </ul>
          <p>
            To exercise a right, write to the contact in Section 12. We aim to
            respond within [30] days.
          </p>

          <h2>10. Children</h2>
          <p>
            The App is for people aged 18 and over. We do not knowingly collect
            data from children. If you believe a child has given us data without a
            parent or guardian's consent, contact us and we will delete it.
          </p>

          <h2>11. Changes to this policy</h2>
          <p>
            We may update this policy as the App or the law changes. We will post
            the new version at https://localmart.live/privacy-policy and in the
            App, update the date above, and tell you in the App or by message if
            the change is significant. Continued use after a change means you
            accept the updated policy.
          </p>

          <h2>12. Contact and grievance officer</h2>
          <p>
            <strong>Morang &amp; Morangs Private Limited</strong> (Local Mart)
            <br />
            CIN: U68100AS2026PTC031376
            <br />
            Registered office: [Full registered office address]
          </p>
          <p>
            <strong>Grievance Officer:</strong> [Name]
            <br />
            <strong>Email:</strong> {EMAIL}
            <br />
            <strong>Phone:</strong> [Official contact number] ([days and hours])
            <br />
            <strong>Website:</strong> https://localmart.live
          </p>
          <p>
            We acknowledge complaints within [48 hours] and aim to resolve them
            within [15–30 days].
          </p>

          <p className='lm-policy__legal'>
            © 2026 Morang &amp; Morangs Private Limited. Local Mart – Shop Local.
            Support Local. Live Better.
          </p>
          <Link to='/'>Back to the homepage</Link>
        </article>
      </main>
      <Footer />
    </div>
  );
}
