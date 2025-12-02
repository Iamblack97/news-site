import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { getArticleBySlug } from '../../lib/api';
import Header from '../../components/Header';
import Footer from '../../components/Footer';

const ArticlePage = () => {
    const router = useRouter();
    const { slug } = router.query;
    const [article, setArticle] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (slug) {
            const fetchArticle = async () => {
                try {
                    const data = await getArticleBySlug(slug);
                    setArticle(data);
                } catch (err) {
                    setError('Failed to load article');
                } finally {
                    setLoading(false);
                }
            };
            fetchArticle();
        }
    }, [slug]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div>
            <Header />
            <main>
                <h1>{article.title}</h1>
                <div dangerouslySetInnerHTML={{ __html: article.content }} />
            </main>
            <Footer />
        </div>
    );
};

export default ArticlePage;