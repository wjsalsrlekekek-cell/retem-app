import React, { useState, useMemo } from 'react';
import { Check, X, Flag, AlertTriangle } from 'lucide-react';

function getLS(key: string) {
    try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; }
}
function setLS(key: string, data: any) { localStorage.setItem(key, JSON.stringify(data)); }

export default function ReportsPage() {
    const [filter, setFilter] = useState('all');
    const [refresh, setRefresh] = useState(0);

    const reports = useMemo(() => {
        let list = getLS('retem_reports');
        const users = getLS('retem_users');
        list = list.map((r: any) => ({
            ...r,
            reporter: users.find((u: any) => u.id === r.reporterId),
        }));
        if (filter !== 'all') list = list.filter((r: any) => r.status === filter);
        return list.reverse();
    }, [filter, refresh]);

    const handleAction = (reportId: string, action: 'resolved' | 'dismissed') => {
        const all = getLS('retem_reports');
        const idx = all.findIndex((r: any) => r.id === reportId);
        if (idx >= 0) {
            all[idx].status = action;
            setLS('retem_reports', all);
            setRefresh(r => r + 1);
        }
    };

    const reasonLabel = (reason: string) => {
        const map: any = {
            scam: '🚨 Scam',
            fake_listing: '🏷️ Fake Listing',
            inappropriate: '⚠️ Inappropriate',
            spam: '📧 Spam',
            other: '📝 Other',
        };
        return map[reason] || reason;
    };

    const targetTypeLabel = (type: string) => {
        const map: any = { user: '👤 User', product: '📦 Product', post: '💬 Post' };
        return map[type] || type;
    };

    const statusBadge = (status: string) => {
        const map: any = { pending: 'badge-yellow', resolved: 'badge-green', dismissed: 'badge-gray' };
        return <span className={`badge ${map[status] || 'badge-gray'}`}>{status}</span>;
    };

    const formatDate = (d: string) => {
        try { return new Date(d).toLocaleDateString('ko-KR', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }); }
        catch { return d; }
    };

    return (
        <div>
            <div className="page-header">
                <div className="flex items-center gap-3">
                    <h1>Reports</h1>
                    {getLS('retem_reports').filter((r: any) => r.status === 'pending').length > 0 && (
                        <span className="badge badge-red" style={{ fontSize: 12, padding: '4px 12px' }}>
                            <AlertTriangle size={13} style={{ marginRight: 4 }} />
                            {getLS('retem_reports').filter((r: any) => r.status === 'pending').length} Pending
                        </span>
                    )}
                </div>
                <p>신고 접수 및 처리</p>
            </div>

            <div className="flex items-center mb-4">
                <div className="filter-tabs">
                    {['all', 'pending', 'resolved', 'dismissed'].map(f => (
                        <button key={f} className={`filter-tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
                            {f.charAt(0).toUpperCase() + f.slice(1)}
                        </button>
                    ))}
                </div>
            </div>

            <div className="card">
                <table>
                    <thead>
                        <tr><th>Reporter</th><th>Target</th><th>Reason</th><th>Description</th><th>Date</th><th>Status</th><th>Actions</th></tr>
                    </thead>
                    <tbody>
                        {reports.map((r: any) => (
                            <tr key={r.id}>
                                <td>
                                    <div className="flex items-center gap-2">
                                        <img src={r.reporter?.profileImage} alt="" className="user-avatar" />
                                        <span style={{ fontWeight: 600, fontSize: 13 }}>{r.reporter?.fullName || 'Unknown'}</span>
                                    </div>
                                </td>
                                <td style={{ fontSize: 13 }}>{targetTypeLabel(r.targetType)}</td>
                                <td style={{ fontSize: 13 }}>{reasonLabel(r.reason)}</td>
                                <td>
                                    <div style={{ fontSize: 12, maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: 'var(--text-secondary)' }}>
                                        {r.description || '-'}
                                    </div>
                                </td>
                                <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{formatDate(r.createdAt)}</td>
                                <td>{statusBadge(r.status)}</td>
                                <td>
                                    {r.status === 'pending' ? (
                                        <div className="flex gap-2">
                                            <button className="btn btn-sm btn-primary" onClick={() => handleAction(r.id, 'resolved')}>
                                                <Check size={13} /> Resolve
                                            </button>
                                            <button className="btn btn-sm btn-outline" onClick={() => handleAction(r.id, 'dismissed')}>
                                                <X size={13} /> Dismiss
                                            </button>
                                        </div>
                                    ) : (
                                        <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Processed</span>
                                    )}
                                </td>
                            </tr>
                        ))}
                        {reports.length === 0 && (
                            <tr><td colSpan={7} className="empty-state">
                                <Flag size={40} style={{ margin: '0 auto 12px', display: 'block', opacity: 0.3 }} />
                                <h3>No reports</h3>
                                <p style={{ fontSize: 13 }}>접수된 신고가 없습니다</p>
                            </td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
