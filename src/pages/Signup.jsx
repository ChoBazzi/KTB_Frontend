import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../services/api';
import Input from '../components/Input';
import Button from '../components/Button';

const Signup = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const [signupError, setSignupError] = useState('');

    const onSubmit = async (data) => {
        try {
            await authService.register(data);
            navigate('/login');
        } catch (error) {
            console.error('Signup failed:', error);
            setSignupError('회원가입에 실패했습니다. 다시 시도해주세요.');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
                        계정 만들기
                    </h2>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
                    <div className="rounded-md shadow-sm -space-y-px">
                        <Input
                            label="이름"
                            type="text"
                            {...register('name', { required: '이름은 필수입니다' })}
                            error={errors.name}
                        />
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

                    {signupError && (
                        <div className="text-red-600 text-sm text-center">{signupError}</div>
                    )}

                    <div>
                        <Button type="submit" className="w-full">
                            회원가입
                        </Button>
                    </div>

                    <div className="text-center">
                        <Link to="/login" className="text-blue-600 hover:text-blue-800">
                            이미 계정이 있으신가요? 로그인
                        </Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Signup;
