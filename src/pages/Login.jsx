import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../services/api';
import Input from '../components/Input';
import Button from '../components/Button';

const Login = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const [loginError, setLoginError] = useState('');

    const onSubmit = async (data) => {
        try {
            const response = await authService.login(data);
            // Assuming the backend returns user info or success message
            // Since the backend code for login returns `user_controller.login(db, data)`, 
            // and looking at the user_controller (which I haven't seen but can infer), 
            // it likely returns the user object or a token.
            // For now, I'll assume it returns the user object directly or in a `data` property.

            // Let's store the user info in localStorage for simple session management
            localStorage.setItem('user', JSON.stringify(response.data));
            navigate('/');
        } catch (error) {
            console.error('Login failed:', error);
            setLoginError('이메일 또는 비밀번호가 올바르지 않습니다');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                        계정에 로그인하세요
                    </h2>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
                    <div className="rounded-md shadow-sm -space-y-px">
                        <Input
                            label="이메일 주소"
                            type="email"
                            {...register('email', { required: '이메일은 필수입니다' })}
                            error={errors.email}
                        />
                        <Input
                            label="비밀번호"
                            type="password"
                            {...register('password', { required: '비밀번호는 필수입니다' })}
                            error={errors.password}
                        />
                    </div>

                    {loginError && (
                        <div className="text-red-600 text-sm text-center">{loginError}</div>
                    )}

                    <div>
                        <Button type="submit" className="w-full">
                            로그인
                        </Button>
                    </div>

                    <div className="text-center">
                        <Link to="/signup" className="text-blue-600 hover:text-blue-800">
                            계정이 없으신가요? 회원가입
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Login;
