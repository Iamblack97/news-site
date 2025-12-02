export interface Article {
    id: string;
    title: string;
    slug: string;
    content: string;
    excerpt: string;
    author: string;
    publishedAt: Date;
    tags: string[];
}

export const createArticle = (data: Omit<Article, 'id' | 'publishedAt'>): Article => {
    return {
        ...data,
        id: generateId(),
        publishedAt: new Date(),
    };
};

const generateId = (): string => {
    return Math.random().toString(36).substr(2, 9);
};