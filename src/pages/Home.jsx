import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { postService } from '../services/api';
import Layout from '../components/Layout';
import { MessageSquare } from 'lucide-react';

const Home = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await postService.getAll();
                setPosts(response.data);
            } catch (error) {
                console.error('Failed to fetch posts:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchPosts();
    }, []);

    if (loading) {
        return (
            <Layout>
                <div className="flex justify-center items-center h-64">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                </div>
            </Layout>
        );
    }

    return (
        <Layout>
            <div className="space-y-6">
                <h1 className="text-3xl font-bold text-gray-900">최신 게시글</h1>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {posts.map((post) => (
                        <Link
                            key={post.id}
                            to={`/post/${post.id}`}
                            className="block bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden"
                        >
                            <div className="p-6">
                                <h2 className="text-xl font-semibold text-gray-900 mb-2">{post.title}</h2>
                                <p className="text-gray-600 mb-4 line-clamp-3">{post.content}</p>
                                <div className="flex items-center text-sm text-gray-500">
                                    <MessageSquare className="w-4 h-4 mr-1" />
                                    <span>{post.author || '익명'}</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
                {posts.length === 0 && (
                    <div className="text-center text-gray-500 mt-10">
                        게시글이 없습니다. 첫 번째 게시글을 작성해보세요!
                    </div>
                )}
            </div>
        </Layout>
    );
};

export default Home;
