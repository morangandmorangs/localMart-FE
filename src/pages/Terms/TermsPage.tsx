import { Link } from "react-router-dom";

import { Footer } from "../../Home/components/Footer";
import { Header } from "../../Home/components/Header";
import "../Info/Info.css";
import "../Privacy/Privacy.css";

// Placeholder until the support mailbox is decided; also in PrivacyPolicyPage.
const EMAIL = "[Official support email]";

export default function TermsPage() {
  return (
    <div className='lm-home'>
      <Header />
      <main className='lm-main'>
        <article className='lm-info lm-policy'>
          <h1>Terms of Use – Local Mart (Customer App)</h1>
          <p>
            <strong>Effective date:</strong> [Publication date]
            <br />
            <strong>Operated by:</strong> Morang &amp; Morangs Private Limited
            (CIN: U68100AS2026PTC031376), trading as "Local Mart"
            <br />
            <strong>Website:</strong> https://localmart.live
          </p>

          <h2>1. About these terms</h2>
          <p>
            These terms govern your use of the Local Mart customer app ("the
            App") and the website at https://localmart.live. By creating an
            account or placing an order you agree to them. If you do not agree,
            please do not use the App. Please read them together with our{" "}
            <Link to='/privacy-policy'>Privacy Policy</Link>.
          </p>

          <h2>2. Who we are and what Local Mart does</h2>
          <p>
            Local Mart is a local marketplace. It brings groceries, fresh
            produce, cooked food and medicine from nearby shops and kitchens to
            your door, with delivery by local delivery partners.
          </p>
          <ul>
            <li>
              Products listed as "Local Mart" are sold by Morang &amp; Morangs
              Private Limited from its own stock.
            </li>
            <li>
              Other products are sold by independent shops and kitchens
              ("Merchants") who set their own prices and stock. Where you buy
              from a Merchant, the Merchant is the seller and we provide the
              platform, order handling and delivery arrangements.
            </li>
            <li>
              A basket with items from several sellers is split into one order
              per seller. Each order is priced, packed and delivered separately.
            </li>
          </ul>

          <h2>3. Eligibility and your account</h2>
          <ul>
            <li>You must be 18 or older and able to enter a binding contract.</li>
            <li>
              You sign in with your mobile number and a one-time password (OTP).
              Give us a number you own and keep it up to date.
            </li>
            <li>
              Keep your device and OTPs to yourself. You are responsible for
              what happens under your account. Tell us at once if you think
              someone else is using it.
            </li>
            <li>
              Give true details. An account made with false information may be
              suspended.
            </li>
          </ul>

          <h2>4. Service area</h2>
          <p>
            We deliver only within the areas shown in the App (currently around
            Numaligarh). What you see, and the prices and stock, depend on the
            area of your delivery address. We may change or stop serving an area
            at any time.
          </p>

          <h2>5. Orders</h2>
          <ul>
            <li>
              Placing an order is an offer to buy. An order is accepted when the
              seller confirms it in the App. Until then we or the seller may
              decline it, for example if an item has run out or the address is
              outside our service area.
            </li>
            <li>
              Stock changes quickly. If an item is unavailable after you order,
              we will tell you and refund its price, and you may cancel the rest
              of that order.
            </li>
            <li>
              Check the address and the pinned door location before you pay.
              Delivery to the wrong place because of wrong details is at your
              risk.
            </li>
          </ul>

          <h2>6. Prices and payment</h2>
          <ul>
            <li>
              Prices are in Indian rupees and include applicable taxes unless the
              App says otherwise. Delivery or handling charges, if any, are shown
              before you place the order.
            </li>
            <li>
              Fresh produce, meat and fish may be sold by weight. The weight
              billed is the weight packed, and the final amount may differ
              slightly from the estimate.
            </li>
            <li>
              You can pay by the methods shown at checkout. Online payments are
              handled by our payment provider (currently Razorpay). We never see
              or store your full card number, CVV, UPI PIN or net-banking
              credentials.
            </li>
            <li>
              Prices and offers can change. The price shown when you place the
              order is the price you pay for that order. Obvious pricing errors
              may be corrected, and you may then cancel.
            </li>
          </ul>

          <h2>7. Delivery</h2>
          <ul>
            <li>
              The delivery time shown in the App is an estimate based on
              distance, traffic, the time of day and packing time. It is not a
              guarantee.
            </li>
            <li>
              Please be reachable by phone and ready to receive the order. If we
              cannot reach you or hand over the order after reasonable attempts,
              it may be cancelled. For perishable and cooked items we may not be
              able to refund an order that could not be delivered because of
              you.
            </li>
            <li>
              Delivery partners use your name, phone number, address and pinned
              door location only to deliver your order.
            </li>
          </ul>

          <h2>8. Cancellations, returns and refunds</h2>
          <ul>
            <li>
              You can cancel an order in the App before the seller has started
              preparing or packing it. After that, we may not be able to cancel.
            </li>
            <li>
              If an item is damaged, spoiled, wrong or missing, tell us through
              the App or support{" "}
              <strong>[within 24 hours / on the day]</strong> of delivery, with a
              photo where possible. We will replace the item or refund it.
            </li>
            <li>
              Fresh produce, meat, fish, cooked food and medicine are perishable
              or regulated goods. They are not returnable once delivered, except
              for the reasons in the point above.
            </li>
            <li>
              Refunds go back to the original payment method, normally within [5–7]
              working days of approval. Your bank or payment provider may take
              longer to show it.
            </li>
          </ul>

          <h2>9. Food, farm produce and medicine</h2>
          <ul>
            <li>
              Cooked food is prepared by independent kitchens. Tell the kitchen
              about any allergy before you order. We cannot guarantee that a dish
              is free of an allergen.
            </li>
            <li>
              Fresh produce, meat and fish vary naturally in size, colour and
              appearance. Photos are illustrative.
            </li>
            <li>
              Prescription medicine is checked by a licensed pharmacist before it
              is dispensed. You must upload a valid prescription where one is
              needed, and we may refuse or cancel an order if it is missing,
              unclear or invalid. The App does not give medical advice, and
              information on it is not a substitute for a doctor.
            </li>
            <li>
              Some products may be age-restricted. We may ask for proof of age
              and refuse the sale if it cannot be shown.
            </li>
          </ul>

          <h2>10. What you must not do</h2>
          <ul>
            <li>Use the App for anything unlawful, or give false orders or details.</li>
            <li>
              Abuse, threaten or harass delivery partners, Merchants or our staff.
            </li>
            <li>
              Misuse offers, referral codes or refunds, or open several accounts
              to do so.
            </li>
            <li>
              Interfere with the App or our systems, scrape them, reverse
              engineer them or try to get into other people's accounts.
            </li>
          </ul>
          <p>
            If you break these terms we may cancel orders, withhold offers,
            suspend or close your account, and take other steps the law allows.
          </p>

          <h2>11. Our content and licence to you</h2>
          <p>
            The App, the Local Mart name and logo, designs and content belong to
            Morang &amp; Morangs Private Limited or its licensors. We give you a
            personal, limited, non-transferable licence to use the App for your
            own household shopping. You may not copy, sell or reuse it for any
            other purpose.
          </p>

          <h2>12. Our responsibility to you</h2>
          <ul>
            <li>
              We work to keep the App available and accurate, but it is provided
              "as is". It may be interrupted for maintenance, network problems or
              reasons beyond our control.
            </li>
            <li>
              For orders from Merchants, the Merchant is responsible for the
              quality and description of what they sell. We help you raise and
              resolve a problem.
            </li>
            <li>
              To the extent the law allows, our liability for any one order is
              limited to what you paid for it, and we are not liable for indirect
              or consequential loss. Nothing in these terms limits any right you
              have under the Consumer Protection Act, 2019 or other law that
              cannot be excluded.
            </li>
            <li>
              We are not liable for delays or failures caused by events beyond
              our reasonable control, such as floods, strikes, road closures or
              network and power failure.
            </li>
          </ul>

          <h2>13. Closing your account</h2>
          <p>
            You can stop using the App at any time and ask us to delete your
            account (see the{" "}
            <Link to='/account-deletion'>account deletion page</Link>). We may
            suspend or close an account that breaks these terms or is used to
            commit fraud. Records we must keep by law are kept as described in the
            Privacy Policy.
          </p>

          <h2>14. Changes to these terms</h2>
          <p>
            We may update these terms as the App or the law changes. We will post
            the new version at https://localmart.live/terms, update the date
            above, and tell you in the App if the change is significant.
            Continuing to use the App after a change means you accept the updated
            terms.
          </p>

          <h2>15. Governing law and disputes</h2>
          <p>
            These terms are governed by the laws of India. Courts at [City],
            Assam have jurisdiction, subject to any right you have as a consumer
            to approach a consumer commission where you live or work. Please
            contact us first (Section 16) so we can try to resolve it.
          </p>

          <h2>16. Contact and grievance officer</h2>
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
