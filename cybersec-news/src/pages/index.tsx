import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ArticleCard from '../components/ArticleCard';
import { fetchLatestArticles } from '../lib/api';

const HomePage = () => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    const getArticles = async () => {
      const latestArticles = await fetchLatestArticles();
      setArticles(latestArticles);
    };

    getArticles();
  }, []);

  return (
    <div>
      <Header />
      <main>
        <h1>Latest Cybersecurity News</h1>
        <div className="article-list">
          {articles.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;