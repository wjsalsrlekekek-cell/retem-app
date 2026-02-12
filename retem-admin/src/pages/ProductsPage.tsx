import React, { useState, useMemo } from 'react';
import { Search, Trash2, Eye, EyeOff } from 'lucide-react';

function getLS(key: string) {
    try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; }
}
function setLS(key: string, data: any) { localStorage.setItem(key, JSON.stringify(data)); }

export default function ProductsPage() {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all');
    const [refresh, setRefresh] = useState(0);

    const products = useMemo(() => {
        let list = getLS('retem_products');
        const users = getLS('retem_users');
        list = list.map((p: any) => ({ ...p, seller: users.find((u: any) => u.id === p.sellerId) }));
        if (search) list = list.filter((p: any) =>
            p.title?.toLowerCase().includes(search.toLowerCase())
        );
        if (filter !== 'all') list = list.filter((p: any) => p.status === filter);
        return list;
    }, [search, filter, refresh]);

    const updateStatus = (productId: string, newStatus: string) => {
        const all = getLS('retem_products');
        const idx = all.findIndex((p: any) => p.id === productId);
        if (idx >= 0) {
            all[idx].status = newStatus;
            setLS('retem_products', all);
            setRefresh(r => r + 1);
        }
    };

    const statusBadge = (status: string) => {
        const map: any = { active: 'badge-green', reserved: 'badge-yellow', sold: 'badge-blue', deleted: 'badge-red' };
        return <span className={`badge ${map[status] || 'badge-gray'}`}>{status}</span>;
    };

    return (
        <div>
            <div className="page-header">
                <h1>Products</h1>
                <p>상품 관리 및 모니터링</p>
            </div>

            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className="search-bar">
                        <Search size={16} color="var(--text-muted)" />
                        <input placeholder="Search products..." value={search} onChange={e => setSearch(e.target.value)} />
                    </div>
                    <div className="filter-tabs">
                        {['all', 'active', 'reserved', 'sold', 'deleted'].map(f => (
                            <button key={f} className={`filter-tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
                                {f.charAt(0).toUpperCase() + f.slice(1)}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            <div className="card">
                <table>
                    <thead>
                        <tr><th>Product</th><th>Seller</th><th>Price</th><th>Category</th><th>Views</th><th>Status</th><th>Actions</th></tr>
                    </thead>
                    <tbody>
                        {products.map((p: any) => (
                            <tr key={p.id}>
                                <td>
                                    <div style={{ fontWeight: 600, fontSize: 13, maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                        {p.title}
                                    </div>
                                </td>
                                <td style={{ fontSize: 13, color: 'var(--text-secondary)' }}>{p.seller?.fullName || 'Unknown'}</td>
                                <td style={{ fontWeight: 600, fontSize: 13 }}>₩{p.price?.toLocaleString()}</td>
                                <td style={{ fontSize: 12, color: 'var(--text-muted)' }}>{p.category}</td>
                                <td style={{ fontSize: 13 }}>{p.views}</td>
                                <td>{statusBadge(p.status)}</td>
                                <td>
                                    <div className="flex gap-2">
                                        {p.status !== 'deleted' ? (
                                            <button className="btn btn-sm btn-outline" onClick={() => updateStatus(p.id, 'deleted')}>
                                                <Trash2 size={13} /> Hide
                                            </button>
                                        ) : (
                                            <button className="btn btn-sm btn-primary" onClick={() => updateStatus(p.id, 'active')}>
                                                <Eye size={13} /> Restore
                                            </button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {products.length === 0 && (
                            <tr><td colSpan={7} className="empty-state"><h3>No products found</h3></td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
