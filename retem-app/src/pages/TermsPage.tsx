import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function TermsPage() {
    const navigate = useNavigate();
    const { t } = useLanguage();

    return (
        <div className="app-container">
            <div className="page-content" style={{ padding: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px 16px 12px', borderBottom: '1px solid #f1f5f9' }}>
                    <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
                        <ArrowLeft size={22} color="#334155" />
                    </button>
                    <h1 style={{ fontSize: 18, fontWeight: 700 }}>{t('settings.terms')}</h1>
                </div>
                <div style={{ padding: 20 }}>
                    <div style={{ fontSize: 13, color: '#475569', lineHeight: 1.8 }}>
                        <h2 style={{ fontSize: 16, fontWeight: 700, color: '#1e293b', marginBottom: 16 }}>Re;Tem Terms of Service</h2>
                        <p style={{ marginBottom: 16 }}><strong>Effective Date:</strong> February 12, 2026</p>

                        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#334155', marginTop: 20, marginBottom: 8 }}>1. Acceptance of Terms</h3>
                        <p style={{ marginBottom: 12 }}>By accessing or using the Re;Tem mobile application ("App"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, you may not use the App.</p>

                        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#334155', marginTop: 20, marginBottom: 8 }}>2. Eligibility</h3>
                        <p style={{ marginBottom: 12 }}>You must be at least 18 years old and legally capable of entering into a binding agreement. By using the App, you represent and warrant that you meet these requirements.</p>

                        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#334155', marginTop: 20, marginBottom: 8 }}>3. User Accounts</h3>
                        <p style={{ marginBottom: 12 }}>You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must immediately notify us of any unauthorized use of your account.</p>

                        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#334155', marginTop: 20, marginBottom: 8 }}>4. Listing and Trading</h3>
                        <p style={{ marginBottom: 12 }}>Users may list items for sale and purchase items through the App. Re;Tem is a platform that connects buyers and sellers; it does not take ownership of listed items and is not a party to any transaction between users.</p>

                        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#334155', marginTop: 20, marginBottom: 8 }}>5. Prohibited Conduct</h3>
                        <p style={{ marginBottom: 4 }}>You agree not to:</p>
                        <ul style={{ paddingLeft: 20, marginBottom: 12 }}>
                            <li>Post false, misleading, or fraudulent listings</li>
                            <li>Sell illegal or prohibited items</li>
                            <li>Harass, threaten, or discriminate against other users</li>
                            <li>Use the App for any unlawful purpose</li>
                            <li>Attempt to circumvent any security features</li>
                        </ul>

                        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#334155', marginTop: 20, marginBottom: 8 }}>6. Identity Verification</h3>
                        <p style={{ marginBottom: 12 }}>We may require identity verification to ensure trust and safety. Verification documents are processed securely and used solely for verification purposes.</p>

                        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#334155', marginTop: 20, marginBottom: 8 }}>7. Content Rights</h3>
                        <p style={{ marginBottom: 12 }}>You retain ownership of content you post. By posting content, you grant Re;Tem a non-exclusive, worldwide license to use, display, and distribute your content within the App.</p>

                        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#334155', marginTop: 20, marginBottom: 8 }}>8. Limitation of Liability</h3>
                        <p style={{ marginBottom: 12 }}>Re;Tem is provided "as is" without warranties. We are not liable for any damages arising from your use of the App or transactions between users.</p>

                        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#334155', marginTop: 20, marginBottom: 8 }}>9. Termination</h3>
                        <p style={{ marginBottom: 12 }}>We may suspend or terminate your account at our discretion if you violate these Terms or engage in prohibited conduct.</p>

                        <h3 style={{ fontSize: 14, fontWeight: 700, color: '#334155', marginTop: 20, marginBottom: 8 }}>10. Contact</h3>
                        <p style={{ marginBottom: 12 }}>For questions about these Terms, contact us at support@retem.app</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
