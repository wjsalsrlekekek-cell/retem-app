import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Star } from 'lucide-react';
import BottomNav from '../components/layout/BottomNav';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import * as storage from '../lib/storage';

function timeAgo(dateStr: string): string {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h`;
    const days = Math.floor(hrs / 24);
    if (days < 30) return `${days}d`;
    const months = Math.floor(days / 30);
    return `${months}mo`;
}

export default function MyReviewsPage() {
    const { user } = useAuth();
    const { t } = useLanguage();
    const navigate = useNavigate();

    const reviews = useMemo(() => {
        if (!user) return [];
        return storage.getReviewsByUserId(user.id).sort((a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
    }, [user]);

    const avgRating = useMemo(() => {
        if (reviews.length === 0) return 0;
        return reviews.reduce((a, r) => a + r.rating, 0) / reviews.length;
    }, [reviews]);

    const ratingDistribution = useMemo(() => {
        const dist = [0, 0, 0, 0, 0]; // 1-5 stars
        reviews.forEach(r => { if (r.rating >= 1 && r.rating <= 5) dist[r.rating - 1]++; });
        return dist;
    }, [reviews]);

    if (!user) return null;

    return (
        <div className="app-container">
            <div className="page-content" style={{ padding: 0 }}>
                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px 16px 12px', borderBottom: '1px solid #f1f5f9' }}>
                    <button onClick={() => navigate('/profile')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}>
                        <ArrowLeft size={22} color="#334155" />
                    </button>
                    <h1 style={{ fontSize: 18, fontWeight: 700 }}>{t('profile.my_reviews')}</h1>
                </div>

                <div style={{ padding: 16 }}>
                    {/* Rating summary */}
                    <div className="card" style={{ padding: 20, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 24 }}>
                        <div style={{ textAlign: 'center', minWidth: 80 }}>
                            <div style={{ fontSize: 36, fontWeight: 800, color: '#f59e0b' }}>{avgRating.toFixed(1)}</div>
                            <div style={{ display: 'flex', justifyContent: 'center', gap: 2, marginBottom: 4 }}>
                                {[1, 2, 3, 4, 5].map(s => (
                                    <Star key={s} size={14} fill={s <= Math.round(avgRating) ? '#f59e0b' : 'none'} color={s <= Math.round(avgRating) ? '#f59e0b' : '#e2e8f0'} />
                                ))}
                            </div>
                            <div style={{ fontSize: 12, color: '#94a3b8' }}>{reviews.length} {t('product.detail.reviews')}</div>
                        </div>

                        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }}>
                            {[5, 4, 3, 2, 1].map(star => {
                                const count = ratingDistribution[star - 1];
                                const pct = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
                                return (
                                    <div key={star} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                                        <span style={{ fontSize: 11, color: '#94a3b8', width: 8, textAlign: 'right' }}>{star}</span>
                                        <Star size={10} color="#f59e0b" fill="#f59e0b" />
                                        <div style={{ flex: 1, height: 6, borderRadius: 3, background: '#f1f5f9', overflow: 'hidden' }}>
                                            <div style={{ height: '100%', width: `${pct}%`, borderRadius: 3, background: '#f59e0b', transition: 'width 0.4s ease' }} />
                                        </div>
                                        <span style={{ fontSize: 11, color: '#94a3b8', width: 16, textAlign: 'right' }}>{count}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Reviews list */}
                    {reviews.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                            <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                                <Star size={28} color="#f59e0b" />
                            </div>
                            <p style={{ fontSize: 15, fontWeight: 600, color: '#334155', marginBottom: 4 }}>
                                {t('reviews.empty')}
                            </p>
                            <p style={{ fontSize: 13, color: '#94a3b8' }}>
                                {t('reviews.empty_desc')}
                            </p>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                            {reviews.map(review => {
                                const reviewer = storage.getUserById(review.reviewerId);
                                const product = storage.getProductById(review.productId);
                                return (
                                    <div key={review.id} className="card" style={{ padding: 16 }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                                            <img
                                                src={reviewer?.profileImage || ''}
                                                alt=""
                                                style={{ width: 36, height: 36, borderRadius: '50%', objectFit: 'cover' }}
                                            />
                                            <div style={{ flex: 1 }}>
                                                <p style={{ fontSize: 13, fontWeight: 600, color: '#334155' }}>{reviewer?.fullName || t('reviews.anonymous')}</p>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                                                    {[1, 2, 3, 4, 5].map(s => (
                                                        <Star key={s} size={12} fill={s <= review.rating ? '#f59e0b' : 'none'} color={s <= review.rating ? '#f59e0b' : '#e2e8f0'} />
                                                    ))}
                                                    <span style={{ fontSize: 11, color: '#94a3b8', marginLeft: 4 }}>{timeAgo(review.createdAt)}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <p style={{ fontSize: 13, color: '#475569', lineHeight: 1.5, marginBottom: 8 }}>{review.comment}</p>
                                        {product && (
                                            <div
                                                onClick={() => navigate(`/product/${product.id}`)}
                                                style={{
                                                    display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px',
                                                    borderRadius: 8, background: '#f8fafc', cursor: 'pointer',
                                                }}
                                            >
                                                <img src={product.images[0]} alt="" style={{ width: 32, height: 32, borderRadius: 6, objectFit: 'cover' }} />
                                                <span style={{ fontSize: 12, color: '#64748b', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{product.title}</span>
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>
            <BottomNav />
        </div>
    );
}
