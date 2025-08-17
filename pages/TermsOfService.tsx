import React from 'react';
import { Home } from 'lucide-react';
import { Link } from 'react-router-dom';

function TermsOfService() {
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
          <h1 className="text-3xl font-light text-teal-900 mb-4">Terms of Service</h1>
          <p className="text-gray-600 mb-6">Effective date: 15 August 2025<br/>Last updated: 15 August 2025</p>
          
          <div className="space-y-6 text-gray-700">
            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">1. Acceptance of terms</h2>
              <p>By accessing or using https://sydneydpc.com and related services ("Services"), you agree to these Terms of Service ("Terms"). If you use the Services on behalf of an organisation, you represent that you are authorised to accept these Terms for that organisation.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">2. Changes to terms</h2>
              <p>We may update these Terms from time to time. The "Effective date" reflects the latest version. Continued use of the Services after changes take effect constitutes acceptance.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">3. Eligibility</h2>
              <p>You must be capable of entering a binding contract in your jurisdiction to use the Services.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">4. Accounts (if applicable)</h2>
              <p>If you create an account, you are responsible for maintaining the confidentiality of your credentials and for all activities under your account. Notify us promptly of any unauthorised use.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">5. Acceptable use</h2>
              <p>You must not:</p>
              <ul className="mt-2 space-y-2 list-disc list-inside">
                <li>Use the Services for unlawful, infringing, defamatory, deceptive, harmful, or abusive purposes.</li>
                <li>Interfere with or disrupt the Services, including attempting to bypass security or access non-public areas.</li>
                <li>Introduce malware, scrape without permission, or overload our infrastructure.</li>
                <li>Misrepresent your identity or affiliation, or violate others' rights (including privacy and intellectual property).</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">6. Content and intellectual property</h2>
              <p>Unless otherwise stated, all content on the Services (text, graphics, logos, design, software, and selections/arrangements) is owned by or licensed to Sydney Dream Property Connector and protected by intellectual property laws. You may view and use the site for lawful, personal, and internal business purposes. You may not reproduce, distribute, modify, or create derivative works without prior written consent, except as permitted by law.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">7. Submissions and feedback</h2>
              <p>If you submit content, feedback, or suggestions, you grant us a worldwide, non-exclusive, royalty-free, perpetual licence to use, reproduce, modify, and incorporate them into the Services without obligation to you.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">8. Third-party services and links</h2>
              <p>The Services may include integrations or links to third-party sites and services. We do not control and are not responsible for third-party content, policies, or practices. Use is at your own risk.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">9. Information only; no professional advice</h2>
              <p>The Services may provide general information. Unless explicitly agreed in writing, the content is not professional advice. You should obtain professional advice tailored to your circumstances before acting.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">10. Fees and payments (if applicable)</h2>
              <ul className="space-y-2 list-disc list-inside">
                <li>Pricing and payment terms will be presented at the point of purchase or in a separate agreement.</li>
                <li>Taxes may apply.</li>
                <li>Refunds are provided in accordance with our refund policy and the Australian Consumer Law (ACL).</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">11. Australian Consumer Law</h2>
              <p>Nothing in these Terms excludes, restricts, or modifies any consumer guarantees, rights, or remedies you may have under the ACL that cannot be excluded, restricted, or modified by contract. To the extent permitted by law, and except for the non-excludable guarantees, the Services are provided "as is" and "as available".</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">12. Limitation of liability</h2>
              <p>To the maximum extent permitted by law, we are not liable for indirect, incidental, special, consequential, or punitive damages, or for loss of profits, revenue, data, goodwill, or business interruption. Our aggregate liability for all claims arising out of or related to the Services or these Terms is limited to the greater of (a) AUD $100; or (b) the total fees you paid to us for the Services giving rise to the claim in the 3 months preceding the event. This clause is subject to Section 11 (ACL).</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">13. Indemnity</h2>
              <p>You agree to indemnify and hold Sydney Dream Property Connector, its officers, employees, and agents harmless from claims, damages, losses, liabilities, and expenses (including legal fees) arising from your breach of these Terms, unlawful conduct, or infringement of third-party rights.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">14. Termination</h2>
              <p>We may suspend or terminate access to the Services at any time with or without notice if we believe you have breached these Terms or to protect the Services. You may stop using the Services at any time. Sections that by their nature should survive termination will survive (e.g., IP, disclaimers, limitations, indemnity, governing law).</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">15. Privacy</h2>
              <p>Your use of the Services is also subject to our <Link to="/privacy" className="text-teal-600 hover:underline">Privacy Policy</Link>.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">16. Governing law and jurisdiction</h2>
              <p>These Terms are governed by the laws of New South Wales, Australia. You submit to the exclusive jurisdiction of the courts of New South Wales and courts able to hear appeals from them.</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">17. Contact</h2>
              <p>Email: info@sydneydpc.com</p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-teal-900 mb-3">18. Definitions</h2>
              <p>"Services" means our website and any related features, content, or offerings we make available.</p>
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

export default TermsOfService;