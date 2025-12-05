import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { authService } from '../services/api';
import Layout from '../components/Layout';
import Button from '../components/Button';
import Input from '../components/Input';

const Profile = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    const [profile, setProfile] = useState(null);
    const { register: registerProfile, handleSubmit: handleProfileSubmit } = useForm();
    const { register: registerPassword, handleSubmit: handlePasswordSubmit, reset: resetPassword } = useForm();
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        if (user) {
            // Assuming user object has id. If not, we might need to fetch it or store it differently.
            // Based on typical patterns, let's assume user.id exists.
            // If the login response didn't include ID, we might have trouble here.
            // But let's proceed assuming standard behavior.
            authService.getProfile(user.id || user.user_id).then(res => {
                setProfile(res.data);
            }).catch(err => console.error(err));
        }
    }, []);

    const onUpdateProfile = async (data) => {
        try {
            await authService.updateProfile(user.id || user.user_id, data);
            setMessage({ type: 'success', text: '프로필이 성공적으로 수정되었습니다' });
        } catch (error) {
            setMessage({ type: 'error', text: '프로필 수정에 실패했습니다' });
        }
    };

    const onUpdatePassword = async (data) => {
        try {
            await authService.updatePassword(user.id || user.user_id, data);
            setMessage({ type: 'success', text: '비밀번호가 성공적으로 수정되었습니다' });
            resetPassword();
        } catch (error) {
            setMessage({ type: 'error', text: '비밀번호 수정에 실패했습니다' });
        }
    };

    if (!user) return <Layout><div>프로필을 보려면 로그인하세요</div></Layout>;

    return (
        <Layout>
            <div className="max-w-4xl mx-auto space-y-8">
                <h1 className="text-3xl font-bold text-gray-900">사용자 프로필</h1>

                {message.text && (
                    <div className={`p-4 rounded-md ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                        {message.text}
                    </div>
                )}

                <div className="bg-white shadow rounded-lg p-6">
                    <h2 className="text-xl font-semibold mb-4">개인 정보</h2>
                    <form onSubmit={handleProfileSubmit(onUpdateProfile)} className="space-y-4">
                        <Input
                            label="이름"
                            defaultValue={profile?.name || user.name}
                            {...registerProfile('name')}
                        />
                        <Input
                            label="이메일"
                            defaultValue={profile?.email || user.email}
                            {...registerProfile('email')}
                        />
                        <Button type="submit">프로필 수정</Button>
                    </form>
                </div>

                <div className="bg-white shadow rounded-lg p-6">
                    <h2 className="text-xl font-semibold mb-4">비밀번호 변경</h2>
                    <form onSubmit={handlePasswordSubmit(onUpdatePassword)} className="space-y-4">
                        <Input
                            label="새 비밀번호"
                            type="password"
                            {...registerPassword('password', { required: true })}
                        />
                        <Button type="submit" variant="secondary">비밀번호 수정</Button>
                    </form>
                </div>
            </div>
        </Layout>
    );
};

export default Profile;
