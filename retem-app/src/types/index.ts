export interface User {
    id: string;
    email: string;
    passwordHash: string;
    fullName: string;
    profileImage: string;
    language: Language;
    location: string;
    verified: boolean;
    verificationStatus: 'none' | 'pending' | 'approved' | 'rejected';
    trustScore: number;
    authProvider: 'email' | 'google';
    isActive: boolean;
    lastLoginAt: string;
    createdAt: string;
    updatedAt: string;
}

export interface Product {
    id: string;
    sellerId: string;
    title: string;
    description: string;
    price: number;
    currency: string;
    category: Category;
    condition: Condition;
    location: string;
    images: string[];
    dealTypes: DealType[];
    views: number;
    likes: number;
    status: 'active' | 'reserved' | 'sold' | 'deleted';
    createdAt: string;
    updatedAt: string;
}

export interface Chat {
    id: string;
    productId: string;
    buyerId: string;
    sellerId: string;
    lastMessage: string | null;
    lastMessageAt: string | null;
    unreadCountBuyer: number;
    unreadCountSeller: number;
    createdAt: string;
}

export interface Message {
    id: string;
    chatId: string;
    senderId: string;
    messageType: 'text' | 'image' | 'offer' | 'location';
    content: string;
    isRead: boolean;
    createdAt: string;
}

export interface OfferContent {
    productId: string;
    originalPrice: number;
    offerPrice: number;
    status: 'pending' | 'accepted' | 'rejected';
}

export interface Review {
    id: string;
    reviewerId: string;
    revieweeId: string;
    productId: string;
    rating: number;
    comment: string;
    createdAt: string;
}

export interface Post {
    id: string;
    authorId: string;
    content: string;
    images: string[];
    tags: string[];
    likes: number;
    commentsCount: number;
    language: string;
    createdAt: string;
    updatedAt: string;
}

export interface Comment {
    id: string;
    postId: string;
    authorId: string;
    content: string;
    createdAt: string;
}

export interface Favorite {
    userId: string;
    productId: string;
    createdAt: string;
}

export interface Notification {
    id: string;
    userId: string;
    type: 'message' | 'offer' | 'like' | 'sold' | 'review' | 'system';
    title: string;
    body: string;
    relatedId: string;
    isRead: boolean;
    createdAt: string;
}

export interface VerificationDocument {
    userId: string;
    idType: 'passport' | 'driver_license' | 'national_id' | 'alien_registration';
    idImage: string;
    selfieImage: string;
    status: 'pending' | 'approved' | 'rejected';
    submittedAt: string;
}

export interface Report {
    id: string;
    reporterId: string;
    targetType: 'user' | 'product' | 'post';
    targetId: string;
    reason: 'scam' | 'fake_listing' | 'inappropriate' | 'spam' | 'other';
    description: string;
    status: 'pending' | 'resolved' | 'dismissed';
    createdAt: string;
}

export type Language = 'en' | 'ko' | 'ja' | 'zh' | 'vi' | 'th' | 'tl' | 'id';

export type Category =
    | 'Electronics'
    | 'Fashion'
    | 'Home & Living'
    | 'Sports & Outdoors'
    | 'Books & Media'
    | 'Furniture'
    | 'Toys & Games'
    | 'Beauty & Health'
    | 'Others';

export type Condition = 'New' | 'Like New' | 'Good' | 'Fair' | 'Poor';

export type DealType = 'direct' | 'parcel';
