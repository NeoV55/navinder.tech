"use client";

import React from "react";
import { LegalLayout } from "@/components/LegalLayout";

export default function PrivacyPolicy() {
    return (
        <LegalLayout title="Privacy Policy" lastUpdated="August 12, 2026">
            <section>
                <h2>1. Overview</h2>
                <p>
                    This Privacy Policy describes how Navinder ("we," "us," or "our") collects, uses, and shares your personal information when you visit and interact with <strong>navinder.tech</strong> (the "Site"). We are committed to protecting your privacy and being transparent about our data practices.
                </p>
            </section>

            <section>
                <h2>2. Information We Collect</h2>
                <h3>A. Technical Engagement Form</h3>
                <p>
                    When you initiate an engagement through our form, we collect information including:
                </p>
                <ul>
                    <li><strong>Personal Details:</strong> Full name, work email, phone/WhatsApp number, job title.</li>
                    <li><strong>Professional Details:</strong> Company/Organisation name, country/region.</li>
                    <li><strong>Project Context:</strong> Technical requirements, project stage, technology stack, budget estimates, and success criteria.</li>
                </ul>
                
                <h3>B. Analytics (Umami)</h3>
                <p>
                    We use <strong>Umami</strong>, a privacy-focused analytics tool, to collect non-personally identifiable information about how you use the Site. This includes page views, referral sources, and basic device information. Umami does not track you across other websites.
                </p>

                <h3>C. Real-time Features (Socket.io)</h3>
                <p>
                    Our Site features real-time interactions (such as remote cursors). While these features are active, temporary technical identifiers and cursor positions may be transmitted to facilitate the real-time experience. This data is transient and not stored permanently.
                </p>
            </section>

            <section>
                <h2>3. How We Use Your Information</h2>
                <p>We use the information we collect to:</p>
                <ul>
                    <li>Review and respond to your technical engagement inquiries.</li>
                    <li>Provide professional consulting and engineering services.</li>
                    <li>Optimise and improve the Site's performance and user experience.</li>
                    <li>Communicate with you via your preferred method (Email, WhatsApp, Telegram, or Call).</li>
                </ul>
            </section>

            <section>
                <h2>4. Data Sharing and Third Parties</h2>
                <p>We do not sell your personal data. We share information only with trusted service providers necessary to operate the Site:</p>
                <ul>
                    <li><strong>Formspree:</strong> For processing and managing form submissions.</li>
                    <li><strong>Resend:</strong> For transactional email communications.</li>
                    <li><strong>Spline:</strong> For rendering 3D interactive assets.</li>
                </ul>
            </section>

            <section>
                <h2>5. Data Security</h2>
                <p>
                    As a security-focused professional, I implement industry-standard technical and organisational measures to protect your data. However, no method of transmission over the internet is 100% secure, and I cannot guarantee absolute security.
                </p>
            </section>

            <section>
                <h2>6. Your Rights</h2>
                <p>
                    Depending on your location, you may have rights regarding your personal data, including the right to access, correct, or delete the information you have provided to us. To exercise these rights, please contact us at <strong>navinder.tech@gmail.com</strong>.
                </p>
            </section>

            <section>
                <h2>7. Contact Us</h2>
                <p>
                    If you have any questions about this Privacy Policy, please reach out via email: <strong>navinder.tech@gmail.com</strong>.
                </p>
            </section>
        </LegalLayout>
    );
}
