import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, Image, Tag, Check, X, Globe, Loader } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useToast } from '../contexts/ToastContext';
import * as storage from '../lib/storage';
import { Message, OfferContent } from '../types';
import { translateChatMessage, LANG_DISPLAY_NAMES } from '../lib/translate';

function formatPrice(price: number) { return '₩' + price.toLocaleString(); }
function timeStr(dateStr: string) {
    const d = new Date(dateStr);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function ChatRoomPage() {
    const { id } = useParams<{ id: string }>();
    const { user } = useAuth();
    const { t, language } = useLanguage();
    const { showToast } = useToast();
    const navigate = useNavigate();
    const [text, setText] = useState('');
    const [messages, setMessages] = useState<Message[]>([]);
    const endRef = useRef<HTMLDivElement>(null);

    // Translation state: map of messageId → translated text
    const [translations, setTranslations] = useState<Record<string, string>>({});
    const [translating, setTranslating] = useState<Record<string, boolean>>({});
    const [showTranslation, setShowTranslation] = useState<Record<string, boolean>>({});
    const [autoTranslate, setAutoTranslate] = useState(false);

    const chat = useMemo(() => id ? storage.getChatById(id) : null, [id]);
    const otherUserId = chat ? (chat.buyerId === user?.id ? chat.sellerId : chat.buyerId) : '';
    const otherUser = otherUserId ? storage.getUserById(otherUserId) : null;
    const product = chat ? storage.getProductById(chat.productId) : null;
    const otherLang = otherUser?.language || 'en';

    useEffect(() => {
        if (!id) return;
        setMessages(storage.getMessagesByChatId(id));
    }, [id]);

    useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

    // Auto-translate new messages from the other user
    useEffect(() => {
        if (!autoTranslate || !user) return;
        messages.forEach(async (msg) => {
            if (msg.senderId !== user.id && msg.messageType === 'text' && !translations[msg.id] && !translating[msg.id]) {
                await doTranslate(msg);
            }
        });
    }, [messages, autoTranslate]);

    const doTranslate = useCallback(async (msg: Message) => {
        if (translations[msg.id] || translating[msg.id]) return;
        setTranslating(prev => ({ ...prev, [msg.id]: true }));
        try {
            const result = await translateChatMessage(msg.content, otherLang, language);
            setTranslations(prev => ({ ...prev, [msg.id]: result }));
            setShowTranslation(prev => ({ ...prev, [msg.id]: true }));
        } catch {
            // Silently fail
        } finally {
            setTranslating(prev => ({ ...prev, [msg.id]: false }));
        }
    }, [translations, translating, otherLang, language]);

    const toggleTranslation = useCallback((msg: Message) => {
        if (translations[msg.id]) {
            setShowTranslation(prev => ({ ...prev, [msg.id]: !prev[msg.id] }));
        } else {
            doTranslate(msg);
        }
    }, [translations, doTranslate]);

    const send = (type: 'text' | 'image' = 'text') => {
        if (!id || !user || !text.trim()) return;
        const msg: Message = { id: storage.uuid(), chatId: id, senderId: user.id, messageType: type, content: text, isRead: false, createdAt: new Date().toISOString() };
        storage.addMessage(msg);
        storage.updateChat(id, { lastMessage: text, lastMessageAt: new Date().toISOString() });
        setMessages([...messages, msg]);
        setText('');
    };

    const handleOfferAction = (msg: Message, action: 'accepted' | 'rejected') => {
        try {
            const offer: OfferContent = JSON.parse(msg.content);
            const updated = { ...offer, status: action };
            const allMsgs = storage.getMessages();
            const idx = allMsgs.findIndex(m => m.id === msg.id);
            if (idx >= 0) {
                allMsgs[idx].content = JSON.stringify(updated);
                localStorage.setItem('retem_messages', JSON.stringify(allMsgs));
                setMessages(storage.getMessagesByChatId(id!));
                showToast(action === 'accepted' ? 'Offer accepted!' : 'Offer declined');
            }
        } catch { }
    };

    const renderMessage = (msg: Message) => {
        const isMine = msg.senderId === user?.id;
        const sender = storage.getUserById(msg.senderId);
        const isTranslated = showTranslation[msg.id] && translations[msg.id];
        const isLoading = translating[msg.id];

        if (msg.messageType === 'offer') {
            try {
                const offer: OfferContent = JSON.parse(msg.content);
                return (
                    <div key={msg.id} style={{ display: 'flex', justifyContent: isMine ? 'flex-end' : 'flex-start', marginBottom: 12 }}>
                        <div style={{ maxWidth: '85%', background: 'linear-gradient(135deg, #f0fdf4, #ecfdf5)', borderRadius: 16, padding: 16, border: '1px solid #d1fae5' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
                                <Tag size={14} color="#10b981" />
                                <span style={{ fontWeight: 600, fontSize: 14, color: '#059669' }}>Price Offer</span>
                                {offer.status === 'pending' && <span style={{ fontSize: 11, background: '#fef3c7', color: '#d97706', padding: '2px 8px', borderRadius: 10 }}>{t('chat.pending')}</span>}
                                {offer.status === 'accepted' && <span style={{ fontSize: 11, background: '#d1fae5', color: '#059669', padding: '2px 8px', borderRadius: 10 }}>{t('chat.accepted')}</span>}
                                {offer.status === 'rejected' && <span style={{ fontSize: 11, background: '#fee2e2', color: '#dc2626', padding: '2px 8px', borderRadius: 10 }}>{t('chat.rejected')}</span>}
                            </div>
                            <p style={{ fontSize: 12, color: '#64748b', textDecoration: 'line-through' }}>Original: {formatPrice(offer.originalPrice)}</p>
                            <p style={{ fontSize: 20, fontWeight: 700, color: '#10b981' }}>{formatPrice(offer.offerPrice)}</p>
                            {!isMine && offer.status === 'pending' && (
                                <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                                    <button onClick={() => handleOfferAction(msg, 'accepted')} style={{ flex: 1, padding: '8px', borderRadius: 8, background: '#10b981', color: 'white', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                                        <Check size={14} /> {t('chat.accept')}
                                    </button>
                                    <button onClick={() => handleOfferAction(msg, 'rejected')} style={{ flex: 1, padding: '8px', borderRadius: 8, background: '#fee2e2', color: '#dc2626', border: 'none', cursor: 'pointer', fontWeight: 600, fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4 }}>
                                        <X size={14} /> {t('chat.decline')}
                                    </button>
                                </div>
                            )}
                            <p style={{ fontSize: 10, color: '#94a3b8', marginTop: 6 }}>{timeStr(msg.createdAt)}</p>
                        </div>
                    </div>
                );
            } catch { return null; }
        }

        return (
            <div key={msg.id} style={{ display: 'flex', justifyContent: isMine ? 'flex-end' : 'flex-start', marginBottom: 8 }}>
                {!isMine && <img src={sender?.profileImage || ''} alt="" style={{ width: 28, height: 28, borderRadius: '50%', marginRight: 8, marginTop: 4 }} />}
                <div style={{ maxWidth: '70%' }}>
                    <div style={{
                        padding: '10px 14px',
                        borderRadius: isMine ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                        background: isMine ? 'linear-gradient(135deg, #10b981, #059669)' : '#f1f5f9',
                        color: isMine ? 'white' : '#0f172a',
                        fontSize: 14,
                        lineHeight: 1.5,
                    }}>
                        {isTranslated ? translations[msg.id] : msg.content}
                    </div>

                    {/* Translation indicator & toggle for other's messages */}
                    {!isMine && msg.messageType === 'text' && otherLang !== language && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 3 }}>
                            {isLoading ? (
                                <span style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 10, color: '#94a3b8' }}>
                                    <Loader size={10} style={{ animation: 'spin 1s linear infinite' }} />
                                    {t('chat.translating') || 'Translating...'}
                                </span>
                            ) : (
                                <button
                                    onClick={() => toggleTranslation(msg)}
                                    style={{
                                        background: 'none', border: 'none', cursor: 'pointer',
                                        display: 'flex', alignItems: 'center', gap: 3,
                                        fontSize: 10, color: isTranslated ? '#10b981' : '#94a3b8',
                                        padding: 0, fontWeight: isTranslated ? 600 : 400,
                                    }}
                                >
                                    <Globe size={10} />
                                    {isTranslated
                                        ? `${LANG_DISPLAY_NAMES[otherLang] || otherLang} → ${LANG_DISPLAY_NAMES[language] || language}`
                                        : (t('chat.translate') || 'Translate')
                                    }
                                </button>
                            )}
                            {isTranslated && (
                                <button
                                    onClick={() => setShowTranslation(prev => ({ ...prev, [msg.id]: false }))}
                                    style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 10, color: '#94a3b8', padding: 0 }}
                                >
                                    ({t('chat.showOriginal') || 'Original'})
                                </button>
                            )}
                        </div>
                    )}

                    <p style={{ fontSize: 10, color: '#94a3b8', marginTop: 2, textAlign: isMine ? 'right' : 'left' }}>{timeStr(msg.createdAt)}</p>
                </div>
            </div>
        );
    };

    if (!chat) return <div className="app-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>Chat not found</div>;

    return (
        <div className="app-container" style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
            {/* Header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', background: 'white', borderBottom: '1px solid #f1f5f9', flexShrink: 0 }}>
                <button onClick={() => navigate('/chat')} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><ArrowLeft size={22} /></button>
                <img src={otherUser?.profileImage || ''} alt="" style={{ width: 36, height: 36, borderRadius: '50%' }} />
                <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 600, fontSize: 15 }}>{otherUser?.fullName}</p>
                    {product && <p style={{ fontSize: 11, color: '#64748b', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>📦 {product.title}</p>}
                </div>
                {/* Auto-translate toggle */}
                {otherLang !== language && (
                    <button
                        onClick={() => {
                            setAutoTranslate(!autoTranslate);
                            showToast(autoTranslate ? (t('chat.autoTranslateOff') || 'Auto-translate OFF') : (t('chat.autoTranslateOn') || 'Auto-translate ON'));
                        }}
                        style={{
                            display: 'flex', alignItems: 'center', gap: 4,
                            padding: '6px 10px', borderRadius: 20, border: 'none', cursor: 'pointer',
                            background: autoTranslate ? 'linear-gradient(135deg, #10b981, #059669)' : '#f1f5f9',
                            color: autoTranslate ? 'white' : '#64748b',
                            fontSize: 11, fontWeight: 600,
                            transition: 'all 0.2s',
                        }}
                    >
                        <Globe size={14} />
                        {autoTranslate ? 'ON' : 'OFF'}
                    </button>
                )}
            </div>

            {/* Translation banner */}
            {otherLang !== language && (
                <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                    padding: '6px 16px', background: '#f0fdf4', borderBottom: '1px solid #d1fae5', flexShrink: 0,
                    fontSize: 11, color: '#059669',
                }}>
                    <Globe size={12} />
                    <span>
                        {t('chat.translationBanner') || `Messages from ${otherUser?.fullName} (${LANG_DISPLAY_NAMES[otherLang]}) will be translated to ${LANG_DISPLAY_NAMES[language]}`}
                    </span>
                </div>
            )}

            {/* product banner */}
            {product && (
                <div onClick={() => navigate(`/product/${product.id}`)} style={{ display: 'flex', gap: 10, padding: '10px 16px', background: '#f8fafc', borderBottom: '1px solid #f1f5f9', cursor: 'pointer', flexShrink: 0 }}>
                    <img src={product.images[0]} alt="" style={{ width: 40, height: 40, borderRadius: 8, objectFit: 'cover' }} />
                    <div style={{ flex: 1 }}>
                        <p style={{ fontSize: 13, fontWeight: 500 }}>{product.title}</p>
                        <p style={{ fontSize: 14, fontWeight: 700, color: '#10b981' }}>{formatPrice(product.price)}</p>
                    </div>
                </div>
            )}

            {/* Messages */}
            <div style={{ flex: 1, overflowY: 'auto', padding: 16 }}>
                {messages.map(renderMessage)}
                <div ref={endRef} />
            </div>

            {/* Input */}
            <div style={{ display: 'flex', gap: 8, padding: '12px 16px', background: 'white', borderTop: '1px solid #f1f5f9', flexShrink: 0 }}>
                <input
                    value={text}
                    onChange={e => setText(e.target.value)}
                    onKeyPress={e => e.key === 'Enter' && send()}
                    placeholder={t('chat.input')}
                    style={{ flex: 1, padding: '10px 16px', borderRadius: 20, border: '1px solid #e2e8f0', fontSize: 14, outline: 'none' }}
                />
                <button
                    onClick={() => send()}
                    disabled={!text.trim()}
                    style={{ width: 42, height: 42, borderRadius: '50%', background: text.trim() ? 'linear-gradient(135deg, #10b981, #059669)' : '#e2e8f0', border: 'none', cursor: text.trim() ? 'pointer' : 'default', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                    <Send size={18} color="white" />
                </button>
            </div>

            {/* Spinner animation */}
            <style>{`
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
}
