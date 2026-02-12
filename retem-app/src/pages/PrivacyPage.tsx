import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function PrivacyPage() {
    const navigate = useNavigate();
    const { t } = useLanguage();

    return (
        <div className="app-container">
            <div className="page-content" style={{ padding: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px 16px 12px', borderBottom: '1px solid #f1f5f9' }}>
                    <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
                        <ArrowLeft size={22} color="#334155" />
                    </button>
                    <h1 style={{ fontSize: 18, fontWeight: 700 }}>{t('settings.privacy')}</h1>
                </div>
                <div style={{ padding: 20 }}>
                    <div style={{ fontSize: 13, color: '#475569', lineHeight: 1.8 }}>
                        <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1e293b', marginBottom: 16 }}>Re;Tem Privacy Policy</h2>
                        <p style={{ marginBottom: 16 }}><strong>Effective Date:</strong> February 12, 2026</p>

                        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#334155', marginTop: 20, marginBottom: 8 }}>1. Information We Collect</h3>
                        <p style={{ marginBottom: 4 }}>We collect the following types of information:</p>
                        <ul style={{ paddingLeft: 20, marginBottom: 12 }}>
                            <li><strong>Account Information:</strong> Name, email address, profile photo, language preference</li>
                            <li><strong>Verification Documents:</strong> Passport, alien registration card, or student ID (processed securely)</li>
                            <li><strong>Usage Data:</strong> Listings, messages, reviews, and community posts</li>
                            <li><strong>Device Data:</strong> Device type, operating system, app version</li>
                        </ul>

                        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#334155', marginTop: 20, marginBottom: 8 }}>2. How We Use Your Information</h3>
                        <ul style={{ paddingLeft: 20, marginBottom: 12 }}>
                            <li>To provide and maintain the App</li>
                            <li>To verify your identity and build trust</li>
                            <li>To facilitate communication between users</li>
                            <li>To improve our services and user experience</li>
                            <li>To detect and prevent fraud</li>
                        </ul>

                        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#334155', marginTop: 20, marginBottom: 8 }}>3. Data Sharing</h3>
                        <p style={{ marginBottom: 12 }}>We do not sell your personal information. We may share your data only: with your consent, to comply with legal obligations, or to protect our rights and safety.</p>

                        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#334155', marginTop: 20, marginBottom: 8 }}>4. Data Security</h3>
                        <p style={{ marginBottom: 12 }}>We implement industry-standard security measures to protect your personal information. However, no method of transmission over the internet is 100% secure.</p>

                        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#334155', marginTop: 20, marginBottom: 8 }}>5. Data Retention</h3>
                        <p style={{ marginBottom: 12 }}>We retain your data for as long as your account is active. Upon account deletion, we will delete your personal data within 30 days, except where retention is required by law.</p>

                        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#334155', marginTop: 20, marginBottom: 8 }}>6. Your Rights</h3>
                        <p style={{ marginBottom: 4 }}>You have the right to:</p>
                        <ul style={{ paddingLeft: 20, marginBottom: 12 }}>
                            <li>Access your personal data</li>
                            <li>Correct inaccurate data</li>
                            <li>Request deletion of your data</li>
                            <li>Export your data in a portable format</li>
                            <li>Withdraw consent at any time</li>
                        </ul>

                        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#334155', marginTop: 20, marginBottom: 8 }}>7. Children's Privacy</h3>
                        <p style={{ marginBottom: 12 }}>The App is not intended for children under 18. We do not knowingly collect information from children.</p>

                        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#334155', marginTop: 20, marginBottom: 8 }}>8. Changes to This Policy</h3>
                        <p style={{ marginBottom: 12 }}>We may update this Privacy Policy from time to time. We will notify you of any material changes through the App.</p>

                        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#334155', marginTop: 20, marginBottom: 8 }}>9. Contact Us</h3>
                        <p style={{ marginBottom: 12 }}>For privacy-related inquiries, contact us at privacy@retem.app</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
