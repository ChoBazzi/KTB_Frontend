import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { postService } from '../services/api';
import Layout from '../components/Layout';
import Button from '../components/Button';
import Input from '../components/Input';

const PostDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [post, setPost] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const { register, handleSubmit, reset } = useForm();
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const response = await postService.getOne(id);
                const data = extractPost(response.data);
                setPost(data);
                reset(data);
            } catch (error) {
                console.error('Failed to fetch post:', error);
            }
        };
        fetchPost();
    }, [id, reset]);

    const handleDelete = async () => {
        if (window.confirm('정말로 이 게시글을 삭제하시겠습니까?')) {
            try {
                await postService.delete(id);
                navigate('/');
            } catch (error) {
                console.error('Failed to delete post:', error);
            }
        }
    };

    const handleUpdate = async (data) => {
        try {
            const response = await postService.update(id, data);
            setPost(extractPost(response.data));
            setIsEditing(false);
        } catch (error) {
            console.error('Failed to update post:', error);
        }
    };

    if (!post) return <Layout><div>Loading...</div></Layout>;

    return (
        <Layout>
            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <div className="px-4 py-5 sm:px-6 flex justify-between items-center">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">게시글 상세</h3>
                    {user && (
                        <div className="flex space-x-2">
                            {!isEditing ? (
                                <>
                                    <Button onClick={() => setIsEditing(true)} variant="secondary">수정</Button>
                                    <Button onClick={handleDelete} variant="danger">삭제</Button>
                                </>
                            ) : (
                                <Button onClick={() => setIsEditing(false)} variant="outline">취소</Button>
                            )}
                        </div>
                    )}
                </div>
                <div className="border-t border-gray-200 px-4 py-5 sm:p-0">
                    {isEditing ? (
                        <form onSubmit={handleSubmit(handleUpdate)} className="p-6 space-y-6">
                            <Input
                                label="제목"
                                {...register('title', { required: true })}
                            />
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">내용</label>
                                <textarea
                                    {...register('content', { required: true })}
                                    rows={6}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                />
                            </div>
                            <Button type="submit">변경사항 저장</Button>
                        </form>
                    ) : (
                        <dl className="sm:divide-y sm:divide-gray-200">
                            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                                <dt className="text-sm font-medium text-gray-500">제목</dt>
                                <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{post?.title || '-'}</dd>
                            </div>
                            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                                <dt className="text-sm font-medium text-gray-500">작성자</dt>
                                <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{post?.author || '-'}</dd>
                            </div>
                            <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                                <dt className="text-sm font-medium text-gray-500">내용</dt>
                                <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2 whitespace-pre-wrap">{post?.content || '-'}</dd>
                            </div>
                        </dl>
                    )}
                </div>
            </div>
        </Layout>
    );
};

const extractPost = (raw) => {
    if (!raw) return null;
    if (raw.data && typeof raw.data === 'object' && !Array.isArray(raw.data)) return raw.data;
    if (raw.post && typeof raw.post === 'object') return raw.post;
    return raw;
};

export default PostDetail;
