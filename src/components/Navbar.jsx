import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, User, Home, PlusSquare, Utensils } from 'lucide-react';

const Navbar = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <nav className="bg-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex">
                        <Link to="/" className="flex-shrink-0 flex items-center text-xl font-bold text-blue-600">
                            KTB 앱
                        </Link>
                        <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                            <Link to="/" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                                <Home className="w-4 h-4 mr-2" />
                                홈
                            </Link>
                            <Link to="/predict" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                                <Utensils className="w-4 h-4 mr-2" />
                                음식 예측
                            </Link>
                        </div>
                    </div>
                    <div className="flex items-center">
                        {user ? (
                            <div className="flex items-center space-x-4">
                                <Link to="/post/create" className="text-gray-500 hover:text-gray-700">
                                    <PlusSquare className="w-6 h-6" />
                                </Link>
                                <Link to="/profile" className="text-gray-500 hover:text-gray-700">
                                    <User className="w-6 h-6" />
                                </Link>
                                <button onClick={handleLogout} className="text-gray-500 hover:text-gray-700">
                                    <LogOut className="w-6 h-6" />
                                </button>
                            </div>
                        ) : (
                            <div className="flex space-x-4">
                                <Link to="/login" className=" bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300 font-medium">
                                    로그인
                                </Link>
                                <Link to="/signup" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 font-medium">
                                    회원가입
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
