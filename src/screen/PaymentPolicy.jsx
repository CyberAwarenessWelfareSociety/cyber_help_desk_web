import { Link } from 'react-router-dom';
import PolicyDocument, { PolicyContact } from '../components/PolicyDocument';
import { organizationContact } from '../data/organizationContact';

const PNB_ACCOUNT_NUMBER = '0040102100000628';
const PNB_IFSC = 'PUNB0004010';
const SBI_ACCOUNT_NUMBER = '432633933489';
const SBI_IFSC = 'SBIN0014963';
const REGISTRATION_12A = 'AAGAC9732JE20251';

const accountFallback = 'Not published on this page. Confirm the current details with official support before a bank transfer.';
const registrationFallback = 'Certified under section 12A of the Income Tax Act. The registration number is available from official support.';

function published(value, fallback) {
  const text = value.trim();
  return text || fallback;
}

const sections = [
  { id: 'about', title: 'About our payment policy' },
  { id: 'categories', title: 'Payment categories' },
  { id: 'commercial-account', title: 'Commercial account – PNB' },
  { id: 'donation-account', title: 'Donation account – SBI' },
  { id: 'methods', title: 'Payment methods' },
  { id: 'confirmation', title: 'Confirmation and receipts' },
  { id: 'pricing', title: 'Pricing and taxes' },
  { id: 'security', title: 'Payment security' },
  { id: 'contact', title: 'Contact information' },
];

const related = [
  { to: '/refund-and-cancellation-policy', label: 'Refund & cancellation policy' },
  { to: '/privacy-policy', label: 'Privacy policy' },
  { to: '/terms-and-conditions', label: 'Terms & conditions' },
  { to: '/legal-identity', label: 'Legal identity' },
  { to: '/donate', label: 'Donate' },
  { to: '/contact-us', label: 'Contact CAWS' },
];

export default function PaymentPolicy() {
  return (
    <PolicyDocument
      title="Payment policy"
      intro="Cyber Help Desk keeps paid digital services and voluntary charitable donations in separate payment channels."
      sections={sections}
      related={related}
    >
      <h2 id="about">1. About our payment policy</h2>
      <p>Cyber Awareness Welfare Society (CAWS) is a registered non-profit organization based in Khekra, District Baghpat, Uttar Pradesh, India.</p>
      <p>Through our digital platform, Cyber Help Desk, we provide cybercrime awareness, victim assistance, online safety guidance, and digital protection services.</p>
      <p>To maintain financial transparency and ensure proper accounting, we operate separate payment channels for commercial digital services and voluntary charitable donations.</p>

      <h2 id="categories">2. Payment categories</h2>
      <p>Our organization accepts two categories of payments:</p>
      <h3>A. Paid digital services</h3>
      <p>Payments for Family Protection subscriptions, automated digital safety tools, and other paid software services are processed through Razorpay.</p>
      <h3>B. Charitable donations</h3>
      <p>Voluntary donations and charitable contributions are processed separately through PayU and are deposited into our designated charitable bank account.</p>
      <p>Commercial payments and charitable donations are maintained separately.</p>

      <h2 id="commercial-account">3. Commercial digital services account – PNB</h2>
      <dl className="app-identity">
        <div><dt>Bank name</dt><dd>Punjab National Bank (PNB)</dd></div>
        <div><dt>Branch</dt><dd>Khekra, Baghpat, Uttar Pradesh</dd></div>
        <div><dt>Account type</dt><dd>Current account</dd></div>
        <div><dt>Account holder name</dt><dd>Cyber Awareness Welfare Society</dd></div>
        <div><dt>Account number</dt><dd>{published(PNB_ACCOUNT_NUMBER, accountFallback)}</dd></div>
        <div><dt>IFSC code</dt><dd>{published(PNB_IFSC, accountFallback)}</dd></div>
        <div><dt>GSTIN</dt><dd>{organizationContact.gstin}</dd></div>
        <div><dt>Payment gateway</dt><dd>Razorpay</dd></div>
      </dl>
      <p>This account is exclusively designated for receiving payments related to paid digital subscriptions, Family Protection plans, and automated software services.</p>
      <p>Applicable GST will be charged and tax invoices will be issued in accordance with relevant Indian tax regulations.</p>
      <p>Charitable donations are not accepted through this account.</p>

      <h2 id="donation-account">4. Charitable donation account – SBI</h2>
      <dl className="app-identity">
        <div><dt>Bank name</dt><dd>State Bank of India (SBI)</dd></div>
        <div><dt>Branch</dt><dd>Khekra (14963), Phakar Maur Pathshala Road, Baghpat, Uttar Pradesh 250101</dd></div>
        <div><dt>Account type</dt><dd>Current account</dd></div>
        <div><dt>Account holder name</dt><dd>Cyber Awareness Welfare Society</dd></div>
        <div><dt>Account number</dt><dd>{published(SBI_ACCOUNT_NUMBER, accountFallback)}</dd></div>
        <div><dt>IFSC code</dt><dd>{published(SBI_IFSC, accountFallback)}</dd></div>
        <div><dt>12A registration</dt><dd>{published(REGISTRATION_12A, registrationFallback)}</dd></div>
        <div><dt>80G registration</dt><dd>Not yet granted. CAWS does not promise income-tax deductions under section 80G. This matches the certification status on our <Link to="/legal-identity">legal identity</Link> page.</dd></div>
        <div><dt>Payment gateway</dt><dd>PayU</dd></div>
      </dl>
      <p>This account is exclusively designated for receiving voluntary charitable donations and contributions to support the organization&apos;s charitable activities and public welfare initiatives.</p>
      <p>Donations are managed separately from commercial digital service payments.</p>
      <p>Eligible donors may receive donation receipts and applicable tax-benefit documentation subject to the organization&apos;s valid registrations and applicable income tax regulations.</p>

      <h2 id="methods">5. Payment methods</h2>
      <p>Depending on availability and payment gateway support, users may make payments through:</p>
      <ul className="app-simple-list">
        <li>UPI</li>
        <li>Credit cards</li>
        <li>Debit cards</li>
        <li>Net banking</li>
        <li>International cards and supported payment methods</li>
      </ul>
      <p>All payments are processed through authorized payment gateway infrastructure.</p>

      <h2 id="confirmation">6. Payment confirmation and receipts</h2>
      <p>Once a payment is successfully completed:</p>
      <ul className="app-simple-list">
        <li>A payment confirmation will be generated.</li>
        <li>Paid digital subscriptions will be activated in the user&apos;s account, subject to successful payment verification.</li>
        <li>Applicable GST invoices will be issued for taxable commercial services.</li>
        <li>Donation receipts will be provided for eligible charitable contributions.</li>
      </ul>
      <p>Users are advised to retain their transaction IDs and payment confirmations for future reference. Refund and cancellation conditions are set out in the <Link to="/refund-and-cancellation-policy">refund and cancellation policy</Link>.</p>

      <h2 id="pricing">7. Pricing and taxes</h2>
      <p>All subscription prices are displayed before payment.</p>
      <p>Applicable taxes, including GST, will be charged according to the prevailing Indian taxation laws.</p>
      <p>The final payable amount will be displayed before the user confirms the transaction.</p>

      <h2 id="security">8. Payment security</h2>
      <p>We use authorized payment gateway services to process transactions securely.</p>
      <p>CAWS does not request users to share their UPI PIN, ATM PIN, card CVV, OTP, or banking passwords with our support team.</p>
      <p>Users should never share confidential banking credentials with anyone claiming to represent our organization.</p>

      <h2 id="contact">9. Contact information</h2>
      <PolicyContact />
      <p>For payment-related questions, transaction verification, or donation receipts, please contact our official support team.</p>
    </PolicyDocument>
  );
}
