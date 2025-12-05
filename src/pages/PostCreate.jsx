import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { postService } from '../services/api';
import Layout from '../components/Layout';
import Button from '../components/Button';
import Input from '../components/Input';

const PostCreate = () => {
    const { register, handleSubmit } = useForm();
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    const onSubmit = async (data) => {
        try {
            await postService.create({ ...data, author: user?.name || 'Anonymous' });
            navigate('/');
        } catch (error) {
            console.error('Failed to create post:', error);
        }
    };

    return (
        <Layout>
            <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
                <h1 className="text-2xl font-bold text-gray-900 mb-6">새 게시글 작성</h1>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <Input
                        label="제목"
                        {...register('title', { required: '제목은 필수입니다' })}
                    />
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">내용</label>
                        <textarea
                            {...register('content', { required: '내용은 필수입니다' })}
                            rows={6}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                            placeholder="게시글 내용을 작성하세요..."
                        />
                    </div>
                    <div className="flex justify-end space-x-4">
                        <Button variant="outline" onClick={() => navigate('/')}>취소</Button>
                        <Button type="submit">게시글 등록</Button>
                    </div>
                </form>
            </div>
        </Layout>
    );
};

export default PostCreate;
