import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Globe, ShieldCheck, MapPin, Users, ChevronRight, ChevronLeft, Languages, MessageCircle, Star, AlertTriangle, Handshake, Eye } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const SLIDE_COLORS = [
    { bg: 'linear-gradient(135deg, #10b981 0%, #059669 50%, #047857 100%)', iconBg: 'rgba(255,255,255,0.2)' },
    { bg: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 50%, #1d4ed8 100%)', iconBg: 'rgba(255,255,255,0.2)' },
    { bg: 'linear-gradient(135deg, #f59e0b 0%, #d97706 50%, #b45309 100%)', iconBg: 'rgba(255,255,255,0.2)' },
    { bg: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 50%, #6d28d9 100%)', iconBg: 'rgba(255,255,255,0.2)' },
];

export default function OnboardingPage() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const { t } = useLanguage();
    const navigate = useNavigate();

    const slides = [
        {
            icon: Languages,
            subIcons: [Globe, MessageCircle],
            title: t('onboarding.slide1_title'),
            desc: t('onboarding.slide1_desc'),
            features: [
                t('onboarding.slide1_feature1'),
                t('onboarding.slide1_feature2'),
                t('onboarding.slide1_feature3'),
            ],
        },
        {
            icon: ShieldCheck,
            subIcons: [Star, Eye],
            title: t('onboarding.slide2_title'),
            desc: t('onboarding.slide2_desc'),
            features: [
                t('onboarding.slide2_feature1'),
                t('onboarding.slide2_feature2'),
                t('onboarding.slide2_feature3'),
            ],
        },
        {
            icon: AlertTriangle,
            subIcons: [MapPin, Handshake],
            title: t('onboarding.slide3_title'),
            desc: t('onboarding.slide3_desc'),
            features: [
                t('onboarding.slide3_feature1'),
                t('onboarding.slide3_feature2'),
                t('onboarding.slide3_feature3'),
            ],
        },
        {
            icon: Users,
            subIcons: [MessageCircle, Globe],
            title: t('onboarding.slide4_title'),
            desc: t('onboarding.slide4_desc'),
            features: [
                t('onboarding.slide4_feature1'),
                t('onboarding.slide4_feature2'),
                t('onboarding.slide4_feature3'),
            ],
        },
    ];

    const totalSlides = slides.length;
    const slide = slides[currentSlide];
    const colors = SLIDE_COLORS[currentSlide];
    const isLast = currentSlide === totalSlides - 1;

    const handleNext = () => {
        if (isLast) {
            localStorage.setItem('retem_onboarding_done', 'true');
            navigate('/language-select');
        } else {
            setCurrentSlide(prev => prev + 1);
        }
    };

    const handlePrev = () => {
        if (currentSlide > 0) setCurrentSlide(prev => prev - 1);
    };

    const handleSkip = () => {
        localStorage.setItem('retem_onboarding_done', 'true');
        navigate('/language-select');
    };

    const Icon = slide.icon;

    return (
        <div
            style={{
                minHeight: '100vh',
                background: colors.bg,
                display: 'flex',
                flexDirection: 'column',
                color: 'white',
                position: 'relative',
                overflow: 'hidden',
                transition: 'background 0.5s ease',
            }}
        >
            {/* Decorative circles */}
            <div style={{
                position: 'absolute', top: -80, right: -80,
                width: 250, height: 250, borderRadius: '50%',
                background: 'rgba(255,255,255,0.06)',
            }} />
            <div style={{
                position: 'absolute', bottom: -60, left: -60,
                width: 200, height: 200, borderRadius: '50%',
                background: 'rgba(255,255,255,0.04)',
            }} />
            <div style={{
                position: 'absolute', top: '35%', left: -30,
                width: 100, height: 100, borderRadius: '50%',
                background: 'rgba(255,255,255,0.03)',
            }} />

            {/* Skip button */}
            <div style={{ padding: '16px 20px', display: 'flex', justifyContent: 'flex-end' }}>
                <button
                    onClick={handleSkip}
                    style={{
                        background: 'rgba(255,255,255,0.15)',
                        border: 'none',
                        color: 'white',
                        fontSize: 13,
                        fontWeight: 600,
                        cursor: 'pointer',
                        padding: '8px 16px',
                        borderRadius: 20,
                        backdropFilter: 'blur(10px)',
                    }}
                >
                    {t('onboarding.skip')}
                </button>
            </div>

            {/* Content area */}
            <div style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0 32px',
                textAlign: 'center',
            }}>
                {/* Icon */}
                <div style={{
                    width: 120, height: 120,
                    borderRadius: '50%',
                    background: colors.iconBg,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 32,
                    boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
                    position: 'relative',
                    animation: 'pulse 2s ease-in-out infinite',
                }}>
                    <Icon size={56} strokeWidth={1.5} />
                    {/* Sub icons floating around */}
                    {slide.subIcons.map((SubIcon, i) => (
                        <div
                            key={i}
                            style={{
                                position: 'absolute',
                                top: i === 0 ? -8 : 'auto',
                                bottom: i === 1 ? -8 : 'auto',
                                right: i === 0 ? -8 : 'auto',
                                left: i === 1 ? -8 : 'auto',
                                width: 36, height: 36,
                                borderRadius: '50%',
                                background: 'rgba(255,255,255,0.25)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <SubIcon size={18} />
                        </div>
                    ))}
                </div>

                {/* Title */}
                <h1 style={{
                    fontSize: 26,
                    fontWeight: 800,
                    marginBottom: 12,
                    lineHeight: 1.3,
                    letterSpacing: '-0.5px',
                }}>
                    {slide.title}
                </h1>

                {/* Description */}
                <p style={{
                    fontSize: 15,
                    lineHeight: 1.6,
                    opacity: 0.9,
                    maxWidth: 340,
                    marginBottom: 28,
                }}>
                    {slide.desc}
                </p>

                {/* Feature list */}
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10,
                    width: '100%',
                    maxWidth: 320,
                }}>
                    {slide.features.map((feature, i) => (
                        <div
                            key={i}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 12,
                                background: 'rgba(255,255,255,0.12)',
                                borderRadius: 12,
                                padding: '12px 16px',
                                backdropFilter: 'blur(10px)',
                                textAlign: 'left',
                            }}
                        >
                            <div style={{
                                width: 28, height: 28,
                                borderRadius: '50%',
                                background: 'rgba(255,255,255,0.2)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: 13,
                                fontWeight: 700,
                                flexShrink: 0,
                            }}>
                                {i + 1}
                            </div>
                            <span style={{ fontSize: 13, fontWeight: 500, lineHeight: 1.4 }}>
                                {feature}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom controls */}
            <div style={{ padding: '24px 32px 40px', display: 'flex', flexDirection: 'column', gap: 20 }}>
                {/* Dots indicator */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>
                    {slides.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrentSlide(i)}
                            style={{
                                width: i === currentSlide ? 28 : 8,
                                height: 8,
                                borderRadius: 4,
                                background: i === currentSlide ? 'white' : 'rgba(255,255,255,0.35)',
                                border: 'none',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                padding: 0,
                            }}
                        />
                    ))}
                </div>

                {/* Navigation buttons */}
                <div style={{ display: 'flex', gap: 12 }}>
                    {currentSlide > 0 && (
                        <button
                            onClick={handlePrev}
                            style={{
                                flex: '0 0 52px',
                                height: 52,
                                borderRadius: 16,
                                border: '2px solid rgba(255,255,255,0.3)',
                                background: 'transparent',
                                color: 'white',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <ChevronLeft size={22} />
                        </button>
                    )}
                    <button
                        onClick={handleNext}
                        style={{
                            flex: 1,
                            height: 52,
                            borderRadius: 16,
                            border: 'none',
                            background: 'white',
                            color: currentSlide === 0 ? '#059669' : currentSlide === 1 ? '#2563eb' : currentSlide === 2 ? '#d97706' : '#7c3aed',
                            fontSize: 16,
                            fontWeight: 700,
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 8,
                            boxShadow: '0 4px 16px rgba(0,0,0,0.15)',
                        }}
                    >
                        {isLast ? t('onboarding.get_started') : t('onboarding.next')}
                        <ChevronRight size={18} />
                    </button>
                </div>
            </div>

            {/* Pulse animation */}
            <style>{`
                @keyframes pulse {
                    0%, 100% { transform: scale(1); }
                    50% { transform: scale(1.05); }
                }
            `}</style>
        </div>
    );
}
