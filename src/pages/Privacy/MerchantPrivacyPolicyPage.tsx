import { Link } from "react-router-dom";

import { Footer } from "../../Home/components/Footer";
import { Header } from "../../Home/components/Header";
import "../Info/Info.css";
import { PolicyTable as Table } from "./PolicyTable";
import "./Privacy.css";

// Placeholder until the privacy support mailbox is decided; also in PrivacyPolicyPage.
const EMAIL = "[Official privacy support email]";

export default function MerchantPrivacyPolicyPage() {
  return (
    <div className='lm-home'>
      <Header />
      <main className='lm-main'>
        <article className='lm-info lm-policy'>
          <h1>Privacy Policy – Local Mart Merchant (Merchant App)</h1>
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
            This policy explains what personal data the Local Mart Merchant app
            ("the App") collects from shop owners and their staff, why, who it is
            shared with, and the choices you have. For the purposes of the
            Digital Personal Data Protection Act, 2023 ("DPDP Act"), Morang &amp;
            Morangs Private Limited is the Data Fiduciary.
          </p>
          <p>
            By creating an account or using the App you confirm that you have read
            this policy and consent to the processing described in it. You can
            withdraw consent at any time (see Section 10). Customers of the Local
            Mart shopping app are covered by the{" "}
            <Link to='/privacy-policy'>customer privacy policy</Link>.
          </p>

          <h2>2. What we collect</h2>
          <h3>Information you give us</h3>
          <Table
            head={["Data", "When", "Why"]}
            rows={[
              [
                "Name, mobile number, email address",
                "Sign-up and profile",
                "Create and secure your account, contact you about orders, payouts and your review",
              ],
              [
                "Password (stored only as a one-way hash)",
                "Email sign-up",
                "Sign you in",
              ],
              [
                "Google account name, email and account ID",
                "If you choose Sign in with Google",
                "Sign you in without a password",
              ],
              [
                "Shop name, business name, business types, area",
                "Sign-up and Shop tab",
                "Show your shop to customers in your area",
              ],
              [
                "Owner ID proof (Aadhaar, PAN or passport), shop licence, GST certificate (optional)",
                "When you submit documents for review",
                "Verify that you and your shop are genuine before you can sell, and meet legal obligations",
              ],
              [
                "Shop-front photo",
                "When you photograph your shop in the App",
                "Show customers and delivery partners your shop, and confirm where it is",
              ],
              [
                "Products, prices, stock and opening status",
                "Products and Shop tabs",
                "List what you sell and take orders",
              ],
              [
                "Bank account details for payouts",
                "When you give them to us for payouts",
                "Pay your earnings from delivered orders",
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
              <strong>Shop location.</strong> When you take your shop photo, the
              App reads your device's GPS position once, at the moment the photo
              is taken, and saves it with its accuracy and the time. That position
              is your shop's location on Local Mart. The App does not read your
              location at any other time and never tracks you in the background.
            </li>
            <li>
              <strong>Orders and earnings:</strong> the orders your shop receives,
              accepts, packs or rejects, and the earnings, holds and payouts in
              your wallet.
            </li>
            <li>
              <strong>Push notification token</strong> for your device, so we can
              alert you to new orders.
            </li>
            <li>
              <strong>App integrity check.</strong> Google Firebase App Check
              (using Google Play Integrity on Android) confirms that requests come
              from the genuine App on a genuine device.
            </li>
            <li>
              <strong>Device and technical data:</strong> device model, operating
              system, app version, IP address, sign-in times, and crash or
              diagnostic data, used to keep the App secure and working.
            </li>
            <li>
              <strong>Sign-in tokens</strong> stored on your device in the
              operating system's secure storage, so you stay signed in.
            </li>
          </ul>
          <h3>Information from others</h3>
          <ul>
            <li>
              <strong>Google</strong>, if you sign in with Google: your name, email
              address and Google account ID.
            </li>
            <li>
              <strong>Customer orders</strong> placed with your shop through the
              Local Mart shopping app.
            </li>
          </ul>
          <p>
            <strong>What we do not collect:</strong> we do not access your
            contacts, SMS, microphone, call logs or photo gallery. The camera is
            used only inside the App to take your shop photo, and documents are
            read only when you pick a file to upload. We do not use your data for
            third-party advertising and we do not sell it.
          </p>

          <h2>3. How we use your data</h2>
          <ul>
            <li>To create and maintain your account and verify your phone number.</li>
            <li>
              To review your documents and shop photo and approve, hold or reject
              your shop.
            </li>
            <li>
              To show your shop, products and prices to customers who are in your
              delivery area.
            </li>
            <li>
              To send you orders, alert you to new ones, and let delivery partners
              collect them from your shop.
            </li>
            <li>To estimate delivery trips from your shop to the customer.</li>
            <li>
              To calculate, hold and pay your earnings, and handle refunds and
              reversals.
            </li>
            <li>
              To send service messages, including OTPs and password-reset codes.
            </li>
            <li>To provide support and handle complaints and disputes.</li>
            <li>
              To prevent fraud, fake shops, abuse and unauthorised access, and to
              keep the service secure.
            </li>
            <li>To analyse and improve App performance.</li>
            <li>To comply with law, including tax and accounting rules.</li>
          </ul>

          <h2>4. Who we share it with</h2>
          <p>We share only what each party needs to do its job.</p>
          <Table
            head={["Recipient", "What they receive", "Purpose"]}
            rows={[
              [
                "Customers of the Local Mart app",
                "Shop name, area, shop photo, distance from them, opening status, products and prices",
                "Choose a shop and order from it",
              ],
              [
                "Delivery partners",
                "Shop name, shop photo, shop location and order contents",
                "Collect orders from your shop",
              ],
              [
                "Google Firebase (Google LLC)",
                "Mobile number, email, Google account ID, device identifiers, push token",
                "Sign-in, OTPs, app integrity checks and order notifications",
              ],
              [
                "Banks and payment providers",
                "Bank account details and payout amounts",
                "Pay your earnings",
              ],
              [
                "Hosting, database, image storage and email providers",
                "Data needed to run the service, including uploaded documents and photos",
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
            Your identity documents are seen only by authorised Local Mart staff
            reviewing your shop. They are never shown to customers or delivery
            partners.
          </p>
          <p>
            If Local Mart or its business is merged, acquired or restructured, your
            data may transfer to the successor, which must honour this policy.
          </p>
          <p>
            Service providers may process data on servers outside India (for
            example Google). We use providers that apply appropriate safeguards,
            and transfers are made in line with the DPDP Act.
          </p>

          <h2>5. Customer data you receive</h2>
          <p>
            To fulfil an order, the App shows you the customer's name, phone
            number and the items ordered. You may use this only to prepare that
            order and contact the customer about it. You must not copy, store
            outside the App, share or use it for marketing.
          </p>

          <h2>6. Permissions the App asks for</h2>
          <Table
            head={["Permission", "Used for", "If you decline"]}
            rows={[
              [
                "Camera",
                "Taking your shop-front photo inside the App",
                "You cannot add a shop photo, so your shop's location cannot be set and it may not be approved",
              ],
              [
                "Location (while in use)",
                "Recording where your shop is at the moment you take the photo",
                "Same as camera: the shop photo cannot be taken",
              ],
              [
                "Notifications",
                "Alerting you to new orders",
                "You can still see orders by opening the App",
              ],
              [
                "Network access",
                "Talking to our servers",
                "The App cannot work",
              ],
            ]}
          />
          <p>
            When you upload a document, your device's own file picker opens and the
            App receives only the file you choose. You can change permissions at
            any time in your device settings.
          </p>

          <h2>7. Security</h2>
          <p>
            Data is sent over encrypted connections (HTTPS). Passwords are stored
            only as one-way hashes, sign-in tokens are kept in secure storage on
            your device, access to documents and our systems is restricted by
            role, and we use trusted providers for sensitive steps (OTP and
            payouts). No system is completely secure, so we cannot guarantee
            absolute security. If a personal data breach affects you, we will
            notify you and the Data Protection Board of India as the law requires.
          </p>

          <h2>8. How long we keep data</h2>
          <ul>
            <li>
              <strong>Account, shop, listings and push tokens:</strong> while your
              account is active.
            </li>
            <li>
              <strong>Verification documents and shop photo:</strong> while your
              account is active, and afterwards only as long as the law requires.
            </li>
            <li>
              <strong>Order, earnings, payout and invoice records:</strong> as long
              as needed for tax, accounting and dispute purposes (generally up to 8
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

          <h2>9. Deleting your account</h2>
          <p>You can ask us to delete your account and personal data:</p>
          <ol>
            <li>
              <strong>In the App:</strong> Shop tab → Delete account
            </li>
            <li>
              <strong>By email:</strong> {EMAIL}, from the email address or with
              the phone number linked to your account.
            </li>
          </ol>
          <p>
            Deleting your account removes your shop, listings, push tokens and
            sign-in straight away. Products you proposed stay in the Local Mart
            catalogue without your name. We keep what the law requires us to keep
            (for example orders, earnings, payout and invoice records) and delete
            it when that period ends. You can delete your account once every order
            with your shop has been delivered or closed. Requests by email are
            verified first (by OTP to your registered number) and completed within
            [30] days.
          </p>

          <h2>10. Your rights</h2>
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
              <strong>Erase</strong> your data (Section 9).
            </li>
            <li>
              <strong>Withdraw consent</strong> at any time. This does not affect
              processing already done, and may mean we can no longer list your
              shop.
            </li>
            <li>
              <strong>Nominate</strong> another person to exercise your rights if
              you die or become incapacitated.
            </li>
            <li>
              <strong>Complain</strong> to us (Section 13). If we do not resolve
              it, you may approach the Data Protection Board of India.
            </li>
          </ul>
          <p>
            To exercise a right, write to the contact in Section 13. We aim to
            respond within [30] days.
          </p>

          <h2>11. Age</h2>
          <p>
            The App is for shop owners and staff aged 18 and over. We do not
            knowingly collect data from children. If you believe a child has given
            us data, contact us and we will delete it.
          </p>

          <h2>12. Changes to this policy</h2>
          <p>
            We may update this policy as the App or the law changes. We will post
            the new version at https://localmart.live/privacy-policy/merchant-app
            and in the App, update the date above, and tell you in the App or by
            message if the change is significant. Continued use after a change
            means you accept the updated policy.
          </p>

          <h2>13. Contact and grievance officer</h2>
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
