import React from 'react';
import { Home } from 'lucide-react';
import { Link } from 'react-router-dom';

function PrivacyPolicy() {
  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white p-12 text-center border-b">
        <Link to="/" className="inline-block">
          <div className="relative">
            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
              <div className="w-12 h-6 border-t-2 border-teal-500 flex items-center justify-center">
                <Home className="w-4 h-4 text-teal-500" />
              </div>
            </div>
          </div>
          <h1 className="text-3xl font-light text-teal-900 mb-2">Dream Property Connector</h1>
        </Link>
      </header>

      {/* Content */}
      <main className="flex-1 bg-gray-50 py-12 px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-light text-teal-900 mb-4">Privacy Policy</h1>
          <p className="text-gray-600 mb-6">Effective date: 15 August 2025<br/>Last updated: 15 August 2025</p>
          
          <div className="space-y-6 text-gray-700">
            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">1. Who we are</h2>
              <p>Sydney DPC ("we", "us", "our") operates the website at https://sydneydpc.com and related services (collectively, the "Services").</p>
              <ul className="mt-2 space-y-1">
                <li>Legal entity: Sydney Dream Property Connector</li>
                <li>ABN: 58465658836</li>
                <li>Registered address: NSW, 2022</li>
                <li>Contact: info@sydneydpc.com</li>
              </ul>
              <p className="mt-2">We are committed to handling personal information in accordance with the Privacy Act 1988 (Cth) and the Australian Privacy Principles (APPs). If you are located outside Australia, local privacy rights may also apply.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">2. What we collect</h2>
              <p>We collect information to operate, improve, and secure our Services.</p>
              <ul className="mt-2 space-y-2 list-disc list-inside">
                <li><strong>Personal information you provide:</strong> name, email, phone, organisation, job title, enquiry details, and any content you submit (e.g., forms, emails).</li>
                <li><strong>Technical and usage data:</strong> IP address, device/browser type, operating system, pages viewed, referring URLs, time spent, interaction data, and approximate location.</li>
                <li><strong>Cookies and similar technologies:</strong> identifiers that help remember preferences, understand usage, and improve performance. See "Cookies" below.</li>
                <li><strong>Optional marketing data:</strong> your communication preferences and engagement with emails (opens/clicks).</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">3. How we collect it</h2>
              <ul className="space-y-2 list-disc list-inside">
                <li><strong>Directly from you:</strong> when you browse the site, submit forms, contact us, or opt in to communications.</li>
                <li><strong>Automatically:</strong> via our website and analytics tooling using cookies and similar technologies.</li>
                <li><strong>From third parties:</strong> where you have authorised disclosure to us (e.g., referral partners) or where the information is publicly available.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">4. Why we collect and use information</h2>
              <ul className="space-y-2 list-disc list-inside">
                <li><strong>Provide and operate:</strong> deliver the Services, respond to enquiries, and support users.</li>
                <li><strong>Improve and secure:</strong> enhance functionality, usability, and security; debug and prevent fraud/abuse.</li>
                <li><strong>Analytics:</strong> understand usage and performance.</li>
                <li><strong>Communications:</strong> send service-related and (where permitted) marketing communications; you can opt out anytime.</li>
                <li><strong>Compliance:</strong> meet legal obligations and enforce our Terms.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">5. Disclosure to third parties</h2>
              <ul className="space-y-2 list-disc list-inside">
                <li><strong>Service providers:</strong> hosting, infrastructure, analytics, email delivery, customer support, security, backup, and professional advisors. These providers process data under our instructions and confidentiality.</li>
                <li><strong>Legal and compliance:</strong> regulators, law enforcement, or others when required by law or to protect rights, safety, and security.</li>
                <li><strong>Business transfers:</strong> in connection with mergers, acquisitions, or restructuring, subject to confidentiality.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">6. Overseas disclosures</h2>
              <p>Some service providers may be located outside Australia. Where practicable, we list likely locations: [e.g., Australia, United States, European Union, Singapore]. We take reasonable steps to ensure overseas recipients comply with privacy standards comparable to the APPs.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">7. Data retention</h2>
              <p>We retain personal information only as long as needed for the purposes above, to comply with legal obligations, resolve disputes, and enforce agreements. When no longer required, we take reasonable steps to de-identify or securely destroy it.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">8. Security</h2>
              <p>We use administrative, technical, and physical safeguards designed to protect personal information, including access controls, encryption in transit (HTTPS), and least-privilege practices. No system is perfectly secure; take care when transmitting information online.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">9. Your rights and choices</h2>
              <ul className="space-y-2 list-disc list-inside">
                <li><strong>Access and correction:</strong> request access to personal information we hold about you and ask us to correct it if inaccurate, out-of-date, incomplete, or misleading.</li>
                <li><strong>Marketing preferences:</strong> opt out of marketing communications at any time via the unsubscribe link or by contacting us.</li>
                <li><strong>Cookies:</strong> manage cookies through your browser settings and (if available) our on-site cookie controls.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">10. Cookies</h2>
              <p>Cookies are small files placed on your device to operate the site and remember settings.</p>
              <ul className="mt-2 space-y-2 list-disc list-inside">
                <li><strong>Essential cookies:</strong> required for core functionality and security.</li>
                <li><strong>Analytics/performance cookies:</strong> help us understand usage to improve the Services.</li>
                <li><strong>Preference cookies:</strong> remember settings (e.g., language).</li>
              </ul>
              <p className="mt-2">You can adjust cookie preferences via your browser or our cookie banner/settings. Blocking some cookies may impact functionality.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">11. Third-party links</h2>
              <p>Our site may link to third-party websites or services. Their privacy practices are governed by their own policies; we are not responsible for their content or handling of personal information.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">12. Children</h2>
              <p>Our Services are not directed to children under 16. If you believe a child has provided us with personal information, contact us to request deletion.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">13. Complaints</h2>
              <p>If you have a privacy complaint, contact us at info@sydneydpc.com. We will respond promptly. If you are not satisfied, you may contact the Office of the Australian Information Commissioner (OAIC): www.oaic.gov.au.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">14. Changes to this policy</h2>
              <p>We may update this policy from time to time. The "Effective date" reflects the latest version. Material changes will be highlighted on this page and/or notified through the Services.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">15. Contact us</h2>
              <p>For privacy questions, access/correction requests, or complaints:</p>
              <ul className="mt-2 space-y-1">
                <li>Email: info@sydneydpc.com</li>
                <li>Address: [Postal address]</li>
              </ul>
            </section>
          </div>

          <div className="mt-12 pt-8 border-t text-center text-gray-600">
            <p className="mb-4">
              <Link to="/privacy" className="text-teal-600 hover:underline">Privacy Policy</Link> | 
              <Link to="/terms" className="text-teal-600 hover:underline ml-2">Terms of Service</Link>
            </p>
            <p>© 2025 Dream Property Connector</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default PrivacyPolicy;