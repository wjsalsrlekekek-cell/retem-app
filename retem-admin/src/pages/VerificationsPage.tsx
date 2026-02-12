import React, { useState, useMemo } from 'react';
import { Check, X, Clock, FileText, Camera } from 'lucide-react';

function getLS(key: string) {
    try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; }
}
function setLS(key: string, data: any) { localStorage.setItem(key, JSON.stringify(data)); }

export default function VerificationsPage() {
    const [filter, setFilter] = useState('all');
    const [refresh, setRefresh] = useState(0);

    const verifications = useMemo(() => {
        let list = getLS('retem_verifications');
        const users = getLS('retem_users');
        list = list.map((v: any) => ({ ...v, user: users.find((u: any) => u.id === v.userId) }));
        if (filter !== 'all') list = list.filter((v: any) => v.status === filter);
        return list.reverse();
    }, [filter, refresh]);

    const handleAction = (userId: string, action: 'approved' | 'rejected') => {
        // Update verification
        const verifs = getLS('retem_verifications');
        const vidx = verifs.findIndex((v: any) => v.userId === userId);
        if (vidx >= 0) { verifs[vidx].status = action; setLS('retem_verifications', verifs); }

        // Update user
        const users = getLS('retem_users');
        const uidx = users.findIndex((u: any) => u.id === userId);
        if (uidx >= 0) {
            users[uidx].verificationStatus = action;
            users[uidx].verified = action === 'approved';
            if (action === 'approved') users[uidx].trustScore = Math.max(users[uidx].trustScore, 50);
            setLS('retem_users', users);
        }
        setRefresh(r => r + 1);
    };

    const statusBadge = (status: string) => {
        const map: any = { pending: 'badge-yellow', approved: 'badge-green', rejected: 'badge-red' };
        const icons: any = { pending: Clock, approved: Check, rejected: X };
        const Icon = icons[status] || Clock;
        return (
            <span className={`badge ${map[status] || 'badge-gray'}`}>
                <Icon size={12} style={{ marginRight: 4 }} /> {status}
            </span>
        );
    };

    const idTypeLabel = (type: string) => {
        const map: any = {
            passport: '🛂 Passport',
            driver_license: '🪪 Driver License',
            national_id: '🆔 National ID',
            alien_registration: '📋 Alien Registration',
        };
        return map[type] || type;
    };

    const formatDate = (d: string) => {
        try { return new Date(d).toLocaleDateString('ko-KR', { year: 'numeric', month: 'short', day: 'numeric' }); }
        catch { return d; }
    };

    return (
        <div>
            <div className="page-header">
                <h1>Verifications</h1>
                <p>신원 인증 요청 관리</p>
            </div>

            <div className="flex items-center mb-4">
                <div className="filter-tabs">
                    {['all', 'pending', 'approved', 'rejected'].map(f => (
                        <button key={f} className={`filter-tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
                            {f.charAt(0).toUpperCase() + f.slice(1)}
                        </button>
                    ))}
                </div>
            </div>

            <div className="card">
                <table>
                    <thead>
                        <tr><th>User</th><th>ID Type</th><th>Submitted</th><th>Status</th><th>Actions</th></tr>
                    </thead>
                    <tbody>
                        {verifications.map((v: any, idx: number) => (
                            <tr key={idx}>
                                <td>
                                    <div className="flex items-center gap-2">
                                        <img src={v.user?.profileImage} alt="" className="user-avatar" />
                                        <div>
                                            <div style={{ fontWeight: 600, fontSize: 13 }}>{v.user?.fullName || 'Unknown'}</div>
                                            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{v.user?.email}</div>
                                        </div>
                                    </div>
                                </td>
                                <td style={{ fontSize: 13 }}>{idTypeLabel(v.idType)}</td>
                                <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{formatDate(v.submittedAt)}</td>
                                <td>{statusBadge(v.status)}</td>
                                <td>
                                    {v.status === 'pending' ? (
                                        <div className="flex gap-2">
                                            <button className="btn btn-sm btn-primary" onClick={() => handleAction(v.userId, 'approved')}>
                                                <Check size={13} /> Approve
                                            </button>
                                            <button className="btn btn-sm btn-outline" style={{ color: 'var(--danger)', borderColor: 'var(--danger)' }}
                                                onClick={() => handleAction(v.userId, 'rejected')}>
                                                <X size={13} /> Reject
                                            </button>
                                        </div>
                                    ) : (
                                        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Processed</span>
                                    )}
                                </td>
                            </tr>
                        ))}
                        {verifications.length === 0 && (
                            <tr><td colSpan={5} className="empty-state"><h3>No verification requests</h3></td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
