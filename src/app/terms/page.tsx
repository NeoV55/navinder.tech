"use client";

import React from "react";
import { LegalLayout } from "@/components/LegalLayout";

export default function TermsOfService() {
    return (
        <LegalLayout title="Terms of Service" lastUpdated="August 12, 2026">
            <section>
                <h2>1. Acceptance of Terms</h2>
                <p>
                    By accessing and using <strong>navinder.tech</strong> (the "Site"), you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this Site.
                </p>
            </section>

            <section>
                <h2>2. Intellectual Property Rights</h2>
                <p>
                    The content, original features, 3D assets, source code, and design on this Site are owned by Navinder and are protected by international copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.
                </p>
                <p>
                    You are granted a limited, non-exclusive, non-transferable license to access and view the Site for personal, non-commercial purposes.
                </p>
            </section>

            <section>
                <h2>3. Professional Disclaimer</h2>
                <p>
                    The information provided on this Site is for general informational purposes only. While I strive for technical excellence, the Site content does not constitute binding professional advice. 
                </p>
                <p>
                    Formal professional relationships, including cybersecurity audits or architectural engagements, are only established through a signed, separate written agreement detailing the specific scope of work and liability terms.
                </p>
            </section>

            <section>
                <h2>4. Prohibited Uses</h2>
                <p>You agree not to:</p>
                <ul>
                    <li>Use the Site in any way that violates any applicable local or international law.</li>
                    <li>Attempt to bypass any security measures of the Site.</li>
                    <li>Engage in any automated data collection (scraping) without prior written consent.</li>
                    <li>Use the Site to transmit any spam, including any "junk mail," "chain letter," or similar solicitation.</li>
                    <li>Interfere with the real-time interactive features of the Site.</li>
                </ul>
            </section>

            <section>
                <h2>5. Limitation of Liability</h2>
                <p>
                    In no event shall Navinder or his service providers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on the Site.
                </p>
            </section>

            <section>
                <h2>6. External Links</h2>
                <p>
                    This Site contains links to external websites (GitHub, LinkedIn, etc.). We are not responsible for the content or privacy practices of these third-party sites.
                </p>
            </section>

            <section>
                <h2>7. Governing Law</h2>
                <p>
                    These terms and conditions are governed by and construed in accordance with the laws of Malaysia, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
                </p>
            </section>

            <section>
                <h2>8. Changes to Terms</h2>
                <p>
                    We reserve the right to revise these Terms of Service at any time without notice. By using this Site, you are agreeing to be bound by the then-current version of these Terms of Service.
                </p>
            </section>
        </LegalLayout>
    );
}
