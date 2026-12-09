import { Link } from 'react-router-dom';
import PolicyDocument, { PolicyContact } from '../components/PolicyDocument';

const sections = [
  { id: 'introduction', title: 'Introduction' },
  { id: 'nature', title: 'Nature of our services' },
  { id: 'cancellation', title: 'Cancellation policy' },
  { id: 'eligibility', title: 'Refund eligibility' },
  { id: 'request-period', title: 'Refund request period' },
  { id: 'processing', title: 'Refund processing time' },
  { id: 'non-refundable', title: 'Non-refundable situations' },
  { id: 'donations', title: 'Charitable donations' },
  { id: 'shipping', title: 'Shipping and delivery' },
  { id: 'contact', title: 'Contact us' },
];

const related = [
  { to: '/payment-policy', label: 'Payment policy' },
  { to: '/privacy-policy', label: 'Privacy policy' },
  { to: '/terms-and-conditions', label: 'Terms & conditions' },
  { to: '/legal-identity', label: 'Legal identity' },
  { to: '/contact-us', label: 'Contact CAWS' },
];

export default function RefundPolicy() {
  return (
    <PolicyDocument
      title="Refund & cancellation policy"
      intro="How to cancel a Family Protection subscription on Cyber Help Desk, and when a refund of a paid digital service may be approved."
      sections={sections}
      related={related}
    >
      <h2 id="introduction">1. Introduction</h2>
      <p>Cyber Awareness Welfare Society (CAWS) is committed to providing transparent, reliable, and fair services to all users of its Cyber Help Desk platform.</p>
      <p>This refund and cancellation policy explains the conditions under which users may cancel paid digital subscriptions and request refunds.</p>
      <p>This policy applies primarily to paid digital services, including Family Protection subscriptions and automated digital protection features. How those payments are collected is described in the <Link to="/payment-policy">payment policy</Link>.</p>

      <h2 id="nature">2. Nature of our services</h2>
      <p>All paid services offered through Cyber Help Desk are digital services delivered electronically through our mobile application, website, and cloud-based infrastructure.</p>
      <p>These services may include:</p>
      <ul className="app-simple-list">
        <li>Family Protection subscriptions</li>
        <li>Automated child safety features</li>
        <li>Digital protection tools</li>
        <li>Automated safety alerts</li>
        <li>Cloud-based security utilities</li>
        <li>Other paid software services</li>
      </ul>
      <p>We do not sell or deliver physical products. Therefore, physical shipping and courier delivery policies are not applicable.</p>

      <h2 id="cancellation">3. Cancellation policy</h2>
      <p>Users may cancel their recurring Family Protection subscriptions at any time before the next billing cycle.</p>
      <p>Cancellation can be requested through:</p>
      <ul className="app-simple-list">
        <li>The user&apos;s account settings, where subscription cancellation is supported.</li>
        <li>Our official customer support email.</li>
      </ul>
      <p>After successful cancellation:</p>
      <ul className="app-simple-list">
        <li>Automatic renewal for future billing cycles will stop.</li>
        <li>No further recurring subscription charges will be applied.</li>
        <li>The user may continue accessing the paid services until the end of the already paid subscription period, subject to the applicable plan terms.</li>
      </ul>
      <p>Cancellation does not automatically result in a refund for an ongoing subscription period.</p>

      <h2 id="eligibility">4. Refund eligibility</h2>
      <p>Since our services are digital and may be activated immediately after successful payment, completed subscription payments are generally non-refundable once the service has been activated.</p>
      <p>However, CAWS may approve a full refund under the following circumstances:</p>
      <h3>A. Duplicate payments</h3>
      <p>If a user is charged more than once for the same subscription or transaction due to a technical error or payment gateway issue, the duplicate payment will be eligible for a full refund after verification.</p>
      <h3>B. Service activation failure</h3>
      <p>If a user successfully completes a payment but the purchased digital service or subscription is not activated due to a verified technical issue on our side, the user may be eligible for a full refund if the issue cannot be resolved within a reasonable period.</p>
      <h3>C. Technical service failure</h3>
      <p>If an already purchased digital service becomes unusable due to a verified technical issue originating from our systems and we are unable to resolve the issue within a reasonable period, the user may request a refund.</p>
      <h3>D. Unauthorized or incorrect billing</h3>
      <p>If a payment is processed incorrectly due to a verified billing error or unauthorized transaction, users may report the issue to our support team for investigation and possible reimbursement.</p>

      <h2 id="request-period">5. Refund request period</h2>
      <p>Users must submit their refund requests within 7 days from the original transaction date.</p>
      <p>To process a refund request, users should provide:</p>
      <ul className="app-simple-list">
        <li>Registered email address or account identifier</li>
        <li>Payment transaction ID</li>
        <li>Payment reference number</li>
        <li>Date of transaction</li>
        <li>Description of the issue</li>
      </ul>
      <p>Our support team will review the request and verify the transaction before making a refund decision.</p>

      <h2 id="processing">6. Refund processing time</h2>
      <p>Once a refund request has been verified and approved:</p>
      <ul className="app-simple-list">
        <li>The refund will generally be initiated within 5 to 7 business days.</li>
        <li>The refund will be sent to the original payment method.</li>
        <li>The time required for the amount to appear in the user&apos;s bank account or card statement may depend on the bank, payment gateway, or payment network.</li>
      </ul>
      <p>Refunds will not ordinarily be transferred to a different bank account or payment method.</p>

      <h2 id="non-refundable">7. Non-refundable situations</h2>
      <p>Refunds will generally not be provided in the following circumstances:</p>
      <ol className="app-simple-list">
        <li>The user has already accessed or used an activated digital subscription and requests a refund merely because they no longer wish to use the service.</li>
        <li>The user voluntarily cancels a subscription after the current billing cycle has started.</li>
        <li>The refund request is submitted after the applicable 7-day request period, except where required by applicable law.</li>
        <li>Service interruptions are caused by the user&apos;s internet connection, device incompatibility, incorrect device configuration, or other circumstances beyond our reasonable control.</li>
        <li>The service becomes unavailable because the user violates the platform&apos;s terms of service or applicable usage restrictions.</li>
      </ol>
      <p>All refund requests will be evaluated fairly and in accordance with applicable laws.</p>

      <h2 id="donations">8. Charitable donation refund policy</h2>
      <p>Charitable donations made voluntarily through the official donation channel are generally non-refundable once successfully processed.</p>
      <p>However, if a donor makes a duplicate donation, experiences an incorrect transaction, or reports an unauthorized payment, they may contact our support team.</p>
      <p>Each request will be reviewed individually, and any eligible refund will be processed in accordance with applicable laws and payment gateway procedures.</p>

      <h2 id="shipping">9. Shipping and delivery policy</h2>
      <p>Not applicable.</p>
      <p>All Cyber Help Desk services are delivered digitally through the internet and the organization&apos;s mobile application or website.</p>
      <p>No physical products, courier deliveries, or shipping services are involved.</p>

      <h2 id="contact">10. Contact us for refunds and cancellations</h2>
      <p>For refund requests, subscription cancellations, duplicate payments, or billing-related complaints, please contact:</p>
      <PolicyContact addressLabel="Registered and operational address" phoneLabel="Contact number" />
      <p>Please include your transaction ID and registered account details when contacting our support team so that we can investigate your request efficiently.</p>
      <div className="app-policy-signoff">
        <p><strong>Cyber Awareness Welfare Society (CAWS)</strong></p>
        <p><em>Protecting people. Preventing cybercrime. Building a safer digital world.</em></p>
      </div>
    </PolicyDocument>
  );
}
