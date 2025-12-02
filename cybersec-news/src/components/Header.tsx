import React from 'react';
import Link from 'next/link';

const Header: React.FC = () => {
    return (
        <header>
            <div className="logo">
                <Link href="/">CyberSec News</Link>
            </div>
            <nav>
                <ul>
                    <li>
                        <Link href="/">Home</Link>
                    </li>
                    <li>
                        <Link href="/articles">Articles</Link>
                    </li>
                    <li>
                        <Link href="/blog">Blog</Link>
                    </li>
                    <li>
                        <Link href="/auth/login">Login</Link>
                    </li>
                    <li>
                        <Link href="/auth/register">Register</Link>
                    </li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;