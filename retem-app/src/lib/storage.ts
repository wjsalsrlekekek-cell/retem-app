import { User, Product, Chat, Message, Review, Post, Comment, Favorite, Notification, VerificationDocument, Report } from '../types';

const KEYS = {
    users: 'retem_users',
    products: 'retem_products',
    chats: 'retem_chats',
    messages: 'retem_messages',
    reviews: 'retem_reviews',
    posts: 'retem_posts',
    comments: 'retem_comments',
    favorites: 'retem_favorites',
    notifications: 'retem_notifications',
    verifications: 'retem_verifications',
    postLikes: 'retem_post_likes',
    authToken: 'retem_auth_token',
    currentUserId: 'retem_current_user_id',
    selectedLanguage: 'retem_selected_language',
    seeded: 'retem_seeded',
    reports: 'retem_reports',
};

function get<T>(key: string): T[] {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : [];
    } catch { return []; }
}

function set<T>(key: string, data: T[]): void {
    localStorage.setItem(key, JSON.stringify(data));
}

function getString(key: string): string | null {
    return localStorage.getItem(key);
}

function setString(key: string, value: string): void {
    localStorage.setItem(key, value);
}

export function uuid(): string {
    return crypto.randomUUID ? crypto.randomUUID() :
        'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
            const r = (Math.random() * 16) | 0;
            const v = c === 'x' ? r : (r & 0x3) | 0x8;
            return v.toString(16);
        });
}

// Users
export const getUsers = () => get<User>(KEYS.users);
export const setUsers = (users: User[]) => set(KEYS.users, users);
export const getUserById = (id: string) => getUsers().find(u => u.id === id);
export const getUserByEmail = (email: string) => getUsers().find(u => u.email === email);
export const addUser = (user: User) => { const users = getUsers(); users.push(user); setUsers(users); };
export const updateUser = (id: string, updates: Partial<User>) => {
    const users = getUsers().map(u => u.id === id ? { ...u, ...updates, updatedAt: new Date().toISOString() } : u);
    setUsers(users);
};

// Products
export const getProducts = () => get<Product>(KEYS.products);
export const setProducts = (products: Product[]) => set(KEYS.products, products);
export const getProductById = (id: string) => getProducts().find(p => p.id === id);
export const addProduct = (product: Product) => { const products = getProducts(); products.push(product); setProducts(products); };
export const updateProduct = (id: string, updates: Partial<Product>) => {
    const products = getProducts().map(p => p.id === id ? { ...p, ...updates, updatedAt: new Date().toISOString() } : p);
    setProducts(products);
};
export const deleteProduct = (id: string) => updateProduct(id, { status: 'deleted' });

// Chats
export const getChats = () => get<Chat>(KEYS.chats);
export const setChats = (chats: Chat[]) => set(KEYS.chats, chats);
export const getChatById = (id: string) => getChats().find(c => c.id === id);
export const getChatByParticipants = (productId: string, buyerId: string, sellerId: string) =>
    getChats().find(c => c.productId === productId && c.buyerId === buyerId && c.sellerId === sellerId);
export const addChat = (chat: Chat) => { const chats = getChats(); chats.push(chat); setChats(chats); };
export const updateChat = (id: string, updates: Partial<Chat>) => {
    const chats = getChats().map(c => c.id === id ? { ...c, ...updates } : c);
    setChats(chats);
};

// Messages
export const getMessages = () => get<Message>(KEYS.messages);
export const getMessagesByChatId = (chatId: string) => getMessages().filter(m => m.chatId === chatId).sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
export const addMessage = (message: Message) => { const messages = getMessages(); messages.push(message); set(KEYS.messages, messages); };

// Reviews
export const getReviews = () => get<Review>(KEYS.reviews);
export const getReviewsByUserId = (userId: string) => getReviews().filter(r => r.revieweeId === userId);
export const addReview = (review: Review) => { const reviews = getReviews(); reviews.push(review); set(KEYS.reviews, reviews); };

// Posts
export const getPosts = () => get<Post>(KEYS.posts);
export const addPost = (post: Post) => { const posts = getPosts(); posts.push(post); set(KEYS.posts, posts); };
export const updatePost = (id: string, updates: Partial<Post>) => {
    const posts = getPosts().map(p => p.id === id ? { ...p, ...updates } : p);
    set(KEYS.posts, posts);
};

// Comments
export const getComments = () => get<Comment>(KEYS.comments);
export const getCommentsByPostId = (postId: string) => getComments().filter(c => c.postId === postId);
export const addComment = (comment: Comment) => { const comments = getComments(); comments.push(comment); set(KEYS.comments, comments); };

// Favorites
export const getFavorites = () => get<Favorite>(KEYS.favorites);
export const getUserFavorites = (userId: string) => getFavorites().filter(f => f.userId === userId);
export const isFavorite = (userId: string, productId: string) => getFavorites().some(f => f.userId === userId && f.productId === productId);
export const toggleFavorite = (userId: string, productId: string): boolean => {
    const favorites = getFavorites();
    const idx = favorites.findIndex(f => f.userId === userId && f.productId === productId);
    if (idx >= 0) {
        favorites.splice(idx, 1);
        set(KEYS.favorites, favorites);
        const product = getProductById(productId);
        if (product) updateProduct(productId, { likes: Math.max(0, product.likes - 1) });
        return false;
    } else {
        favorites.push({ userId, productId, createdAt: new Date().toISOString() });
        set(KEYS.favorites, favorites);
        const product = getProductById(productId);
        if (product) updateProduct(productId, { likes: product.likes + 1 });
        return true;
    }
};

// Post Likes
export const getPostLikes = () => get<{ userId: string; postId: string }>(KEYS.postLikes);
export const isPostLiked = (userId: string, postId: string) => getPostLikes().some(l => l.userId === userId && l.postId === postId);
export const togglePostLike = (userId: string, postId: string): boolean => {
    const likes = getPostLikes();
    const idx = likes.findIndex(l => l.userId === userId && l.postId === postId);
    if (idx >= 0) {
        likes.splice(idx, 1);
        set(KEYS.postLikes, likes);
        const post = getPosts().find(p => p.id === postId);
        if (post) updatePost(postId, { likes: Math.max(0, post.likes - 1) });
        return false;
    } else {
        likes.push({ userId, postId });
        set(KEYS.postLikes, likes);
        const post = getPosts().find(p => p.id === postId);
        if (post) updatePost(postId, { likes: post.likes + 1 });
        return true;
    }
};

// Notifications
export const getNotifications = () => get<Notification>(KEYS.notifications);
export const getUserNotifications = (userId: string) => getNotifications().filter(n => n.userId === userId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
export const addNotification = (notification: Notification) => { const n = getNotifications(); n.push(notification); set(KEYS.notifications, n); };
export const markNotificationRead = (id: string) => {
    const notifications = getNotifications().map(n => n.id === id ? { ...n, isRead: true } : n);
    set(KEYS.notifications, notifications);
};
export const getUnreadNotificationCount = (userId: string) => getUserNotifications(userId).filter(n => !n.isRead).length;

// Verification
export const getVerifications = () => get<VerificationDocument>(KEYS.verifications);
export const getUserVerification = (userId: string) => getVerifications().find(v => v.userId === userId);
export const addVerification = (doc: VerificationDocument) => { const docs = getVerifications(); docs.push(doc); set(KEYS.verifications, docs); };
export const updateVerification = (userId: string, updates: Partial<VerificationDocument>) => {
    const docs = getVerifications();
    const idx = docs.findIndex(d => d.userId === userId);
    if (idx >= 0) { docs[idx] = { ...docs[idx], ...updates }; set(KEYS.verifications, docs); }
};

// Reports
export const getReports = () => get<Report>(KEYS.reports);
export const addReport = (report: Report) => { const reports = getReports(); reports.push(report); set(KEYS.reports, reports); };
export const updateReport = (id: string, updates: Partial<Report>) => {
    const reports = getReports();
    const idx = reports.findIndex(r => r.id === id);
    if (idx >= 0) { reports[idx] = { ...reports[idx], ...updates }; set(KEYS.reports, reports); }
};
export const getReportsByTarget = (targetType: string, targetId: string) => getReports().filter(r => r.targetType === targetType && r.targetId === targetId);

// Auth
export const getAuthToken = () => getString(KEYS.authToken);
export const setAuthToken = (token: string) => setString(KEYS.authToken, token);
export const removeAuthToken = () => localStorage.removeItem(KEYS.authToken);
export const getCurrentUserId = () => getString(KEYS.currentUserId);
export const setCurrentUserId = (id: string) => setString(KEYS.currentUserId, id);
export const removeCurrentUserId = () => localStorage.removeItem(KEYS.currentUserId);

// Language
export const getSelectedLanguage = () => getString(KEYS.selectedLanguage) || 'en';
export const setSelectedLanguage = (lang: string) => setString(KEYS.selectedLanguage, lang);

// Seed check
export const isSeeded = () => getString(KEYS.seeded) === 'true';
export const markSeeded = () => setString(KEYS.seeded, 'true');
