export interface Article {
    id: string;
    title: string;
    slug: string;
    content: string;
    excerpt: string;
    publishedAt: string;
    author: string;
}

export interface User {
    id: string;
    username: string;
    email: string;
    createdAt: string;
}

export interface AuthResponse {
    user: User;
    token: string;
}

export interface Pagination {
    currentPage: number;
    totalPages: number;
    totalItems: number;
}