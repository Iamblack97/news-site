import React from 'react';
import { useAuth } from '../hooks/useAuth';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Dashboard: React.FC = () => {
    const { user } = useAuth();

    return (
        <div>
            <Header />
            <main>
                <h1>Welcome to Your Dashboard, {user?.name}!</h1>
                <p>Here you can find your personalized content and settings.</p>
                {/* Add links to articles, settings, etc. */}
            </main>
            <Footer />
        </div>
    );
};

export default Dashboard;