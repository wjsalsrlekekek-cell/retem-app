import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Upload, Camera, CheckCircle, X, AlertCircle, FileText } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useToast } from '../contexts/ToastContext';
import * as storage from '../lib/storage';

export default function VerificationPage() {
    const [step, setStep] = useState<'form' | 'success'>('form');
    const [idType, setIdType] = useState('passport');
    const [idImage, setIdImage] = useState<string | null>(null);
    const [selfieImage, setSelfieImage] = useState<string | null>(null);
    const { user, refreshUser } = useAuth();
    const { t } = useLanguage();
    const { showToast } = useToast();
    const navigate = useNavigate();
    const idInputRef = useRef<HTMLInputElement>(null);
    const selfieInputRef = useRef<HTMLInputElement>(null);

    const idTypes = [
        { value: 'passport', label: t('auth.verification.type_passport') },
        { value: 'alien_registration', label: t('auth.verification.type_alien_card') },
        { value: 'student_id', label: t('auth.verification.type_student_id') },
    ];

    const handleIdUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (file.size > 5 * 1024 * 1024) {
            showToast(t('auth.verification.file_too_large'));
            return;
        }
        const reader = new FileReader();
        reader.onload = (ev) => {
            const result = ev.target?.result as string;
            if (result) setIdImage(result);
        };
        reader.readAsDataURL(file);
        if (idInputRef.current) idInputRef.current.value = '';
    };

    const handleSelfieUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (file.size > 5 * 1024 * 1024) {
            showToast(t('auth.verification.file_too_large'));
            return;
        }
        const reader = new FileReader();
        reader.onload = (ev) => {
            const result = ev.target?.result as string;
            if (result) setSelfieImage(result);
        };
        reader.readAsDataURL(file);
        if (selfieInputRef.current) selfieInputRef.current.value = '';
    };

    const handleSubmit = () => {
        if (!user) return;
        if (!idImage) {
            showToast(t('auth.verification.id_required'));
            return;
        }
        if (!selfieImage) {
            showToast(t('auth.verification.selfie_required'));
            return;
        }

        storage.addVerification({
            userId: user.id,
            idType: idType as any,
            idImage: idImage,
            selfieImage: selfieImage,
            status: 'approved',
            submittedAt: new Date().toISOString(),
        });
        storage.updateUser(user.id, { verified: true, verificationStatus: 'approved', trustScore: user.trustScore + 100 });
        refreshUser();
        setStep('success');
    };

    if (step === 'success') {
        return (
            <div className="app-container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 24, textAlign: 'center' }}>
                <div style={{ width: 100, height: 100, borderRadius: '50%', background: 'linear-gradient(135deg, #10b981, #059669)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24 }}>
                    <CheckCircle size={48} color="white" />
                </div>
                <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>{t('auth.verification.success')}</h1>
                <p style={{ color: '#64748b', fontSize: 15, marginBottom: 32 }}>{t('auth.verification.success_desc')}</p>
                <button className="btn-primary" onClick={() => navigate('/home')}>{t('auth.verification.go_home')}</button>
            </div>
        );
    }

    return (
        <div className="app-container" style={{ minHeight: '100vh', padding: 24 }}>
            <div style={{ textAlign: 'center', marginTop: 20, marginBottom: 32 }}>
                <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#ecfdf5', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                    <Shield size={36} color="#10b981" />
                </div>
                <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>{t('auth.verification.title')}</h2>
                <p style={{ color: '#64748b', fontSize: 14 }}>{t('auth.verification.subtitle')}</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {/* ID Type Selection */}
                <div>
                    <label style={{ fontSize: 14, fontWeight: 600, color: '#334155', display: 'block', marginBottom: 8 }}>{t('auth.verification.id_type')}</label>
                    <select className="input-field" value={idType} onChange={e => setIdType(e.target.value)}>
                        {idTypes.map(type => (
                            <option key={type.value} value={type.value}>{type.label}</option>
                        ))}
                    </select>
                </div>

                {/* ID Upload */}
                <div>
                    <label style={{ fontSize: 14, fontWeight: 600, color: '#334155', display: 'block', marginBottom: 8 }}>
                        {t('auth.verification.upload_id')}
                    </label>
                    <input
                        ref={idInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleIdUpload}
                        style={{ display: 'none' }}
                    />
                    {idImage ? (
                        <div style={{ position: 'relative', borderRadius: 16, overflow: 'hidden', border: '2px solid #10b981' }}>
                            <img src={idImage} alt="ID" style={{ width: '100%', maxHeight: 200, objectFit: 'cover', display: 'block' }} />
                            <div style={{
                                position: 'absolute', top: 0, left: 0, right: 0,
                                background: 'linear-gradient(to bottom, rgba(0,0,0,0.4), transparent)',
                                padding: '8px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                            }}>
                                <span style={{ color: 'white', fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
                                    <CheckCircle size={14} /> {t('auth.verification.uploaded')}
                                </span>
                                <button
                                    onClick={() => setIdImage(null)}
                                    style={{
                                        width: 24, height: 24, borderRadius: '50%',
                                        background: 'rgba(255,255,255,0.3)', border: 'none',
                                        color: 'white', cursor: 'pointer',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0,
                                    }}
                                >
                                    <X size={14} />
                                </button>
                            </div>
                            <button
                                onClick={() => idInputRef.current?.click()}
                                style={{
                                    position: 'absolute', bottom: 8, right: 8,
                                    padding: '6px 12px', borderRadius: 8,
                                    background: 'rgba(0,0,0,0.5)', border: 'none',
                                    color: 'white', fontSize: 12, cursor: 'pointer',
                                }}
                            >
                                {t('auth.verification.change')}
                            </button>
                        </div>
                    ) : (
                        <div
                            onClick={() => idInputRef.current?.click()}
                            style={{
                                border: '2px dashed #d1fae5', borderRadius: 16, padding: 32,
                                textAlign: 'center', cursor: 'pointer', background: '#f0fdf4',
                                transition: 'all 0.2s',
                            }}
                        >
                            <Upload size={32} color="#10b981" style={{ margin: '0 auto 8px' }} />
                            <p style={{ fontWeight: 600, color: '#059669', fontSize: 14 }}>{t('auth.verification.tap_upload_id')}</p>
                            <p style={{ color: '#94a3b8', fontSize: 12, marginTop: 4 }}>JPG, PNG (max 5MB)</p>
                        </div>
                    )}
                </div>

                {/* Selfie Upload */}
                <div>
                    <label style={{ fontSize: 14, fontWeight: 600, color: '#334155', display: 'block', marginBottom: 8 }}>
                        {t('auth.verification.upload_selfie')}
                    </label>

                    {/* Selfie guidance notice */}
                    <div style={{
                        display: 'flex', alignItems: 'flex-start', gap: 10,
                        padding: '12px 14px', borderRadius: 12,
                        background: '#fef3c7', border: '1px solid #fde68a',
                        marginBottom: 12,
                    }}>
                        <AlertCircle size={18} color="#d97706" style={{ flexShrink: 0, marginTop: 1 }} />
                        <div>
                            <p style={{ fontSize: 13, fontWeight: 600, color: '#92400e', marginBottom: 2 }}>
                                {t('auth.verification.selfie_notice_title')}
                            </p>
                            <p style={{ fontSize: 12, color: '#a16207', lineHeight: 1.5 }}>
                                {t('auth.verification.selfie_notice_desc')}
                            </p>
                        </div>
                    </div>

                    <input
                        ref={selfieInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleSelfieUpload}
                        style={{ display: 'none' }}
                    />
                    {selfieImage ? (
                        <div style={{ position: 'relative', borderRadius: 16, overflow: 'hidden', border: '2px solid #10b981' }}>
                            <img src={selfieImage} alt="Selfie" style={{ width: '100%', maxHeight: 200, objectFit: 'cover', display: 'block' }} />
                            <div style={{
                                position: 'absolute', top: 0, left: 0, right: 0,
                                background: 'linear-gradient(to bottom, rgba(0,0,0,0.4), transparent)',
                                padding: '8px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                            }}>
                                <span style={{ color: 'white', fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4 }}>
                                    <CheckCircle size={14} /> {t('auth.verification.uploaded')}
                                </span>
                                <button
                                    onClick={() => setSelfieImage(null)}
                                    style={{
                                        width: 24, height: 24, borderRadius: '50%',
                                        background: 'rgba(255,255,255,0.3)', border: 'none',
                                        color: 'white', cursor: 'pointer',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 0,
                                    }}
                                >
                                    <X size={14} />
                                </button>
                            </div>
                            <button
                                onClick={() => selfieInputRef.current?.click()}
                                style={{
                                    position: 'absolute', bottom: 8, right: 8,
                                    padding: '6px 12px', borderRadius: 8,
                                    background: 'rgba(0,0,0,0.5)', border: 'none',
                                    color: 'white', fontSize: 12, cursor: 'pointer',
                                }}
                            >
                                {t('auth.verification.change')}
                            </button>
                        </div>
                    ) : (
                        <div
                            onClick={() => selfieInputRef.current?.click()}
                            style={{
                                border: '2px dashed #d1fae5', borderRadius: 16, padding: 32,
                                textAlign: 'center', cursor: 'pointer', background: '#f0fdf4',
                                transition: 'all 0.2s',
                            }}
                        >
                            <Camera size={32} color="#10b981" style={{ margin: '0 auto 8px' }} />
                            <p style={{ fontWeight: 600, color: '#059669', fontSize: 14 }}>{t('auth.verification.tap_upload_selfie')}</p>
                            <p style={{ color: '#94a3b8', fontSize: 12, marginTop: 4 }}>JPG, PNG (max 5MB)</p>
                        </div>
                    )}
                </div>

                {/* Submit status */}
                <div style={{
                    display: 'flex', gap: 8, alignItems: 'center',
                    padding: '10px 14px', borderRadius: 10,
                    background: idImage && selfieImage ? '#ecfdf5' : '#f8fafc',
                    border: idImage && selfieImage ? '1px solid #a7f3d0' : '1px solid #e2e8f0',
                }}>
                    <FileText size={16} color={idImage && selfieImage ? '#10b981' : '#94a3b8'} />
                    <span style={{ fontSize: 13, color: idImage && selfieImage ? '#065f46' : '#64748b' }}>
                        {idImage && selfieImage
                            ? t('auth.verification.ready')
                            : t('auth.verification.upload_both')
                        }
                    </span>
                </div>

                <button
                    className="btn-primary"
                    onClick={handleSubmit}
                    disabled={!idImage || !selfieImage}
                    style={{
                        opacity: (!idImage || !selfieImage) ? 0.5 : 1,
                        cursor: (!idImage || !selfieImage) ? 'not-allowed' : 'pointer',
                    }}
                >
                    {t('auth.verification.submit')}
                </button>

                <button
                    onClick={() => navigate('/home')}
                    style={{ background: 'none', border: 'none', color: '#64748b', fontSize: 14, cursor: 'pointer', padding: 12 }}
                >
                    {t('auth.verification.skip')} →
                </button>
            </div>
        </div>
    );
}
