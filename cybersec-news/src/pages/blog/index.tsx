import React, { useEffect, useState } from 'react';
import { fetchBlogs } from '../../../lib/api';
import ArticleCard from '../../../components/ArticleCard';
import Pagination from '../../../components/Pagination';

const BlogIndex = () => {
    const [blogs, setBlogs] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    useEffect(() => {
        const loadBlogs = async () => {
            const { data, total } = await fetchBlogs(currentPage);
            setBlogs(data);
            setTotalPages(Math.ceil(total / 10)); // Assuming 10 blogs per page
        };

        loadBlogs();
    }, [currentPage]);

    return (
        <div>
            <h1>Latest Blog Posts</h1>
            <div>
                {blogs.map(blog => (
                    <ArticleCard key={blog.id} article={blog} />
                ))}
            </div>
            <Pagination 
                currentPage={currentPage} 
                totalPages={totalPages} 
                onPageChange={setCurrentPage} 
            />
        </div>
    );
};

export default BlogIndex;