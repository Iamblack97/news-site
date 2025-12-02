import React from 'react';
import Link from 'next/link';

interface ArticleCardProps {
  title: string;
  excerpt: string;
  slug: string;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ title, excerpt, slug }) => {
  return (
    <div className="article-card">
      <h2>{title}</h2>
      <p>{excerpt}</p>
      <Link href={`/articles/${slug}`}>
        <a>Read more</a>
      </Link>
    </div>
  );
};

export default ArticleCard;