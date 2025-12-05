import React, { useState } from 'react';
import { predictService } from '../services/api';
import Layout from '../components/Layout';
import Button from '../components/Button';
import { Upload, CheckCircle, AlertCircle } from 'lucide-react';

const Predict = () => {
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [prediction, setPrediction] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
            setPreview(URL.createObjectURL(selectedFile));
            setPrediction(null);
            setError(null);
        }
    };

    const handlePredict = async () => {
        if (!file) return;

        setLoading(true);
        setError(null);

        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await predictService.predict(formData);
            setPrediction(response.data);
        } catch (err) {
            console.error('Prediction failed:', err);
            setError('이미지 처리에 실패했습니다. 다시 시도해주세요.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Layout>
            <div className="max-w-3xl mx-auto">
                <div className="bg-white shadow-lg rounded-lg overflow-hidden">
                    <div className="p-8">
                        <h1 className="text-2xl font-bold text-gray-900 mb-6 text-center">음식 분류</h1>

                        <div className="flex flex-col items-center justify-center space-y-6">
                            <div className="w-full max-w-md">
                                <label
                                    htmlFor="file-upload"
                                    className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition-colors"
                                >
                                    {preview ? (
                                        <img src={preview} alt="Preview" className="w-full h-full object-contain rounded-lg" />
                                    ) : (
                                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                                            <Upload className="w-10 h-10 mb-3 text-gray-400" />
                                            <p className="mb-2 text-sm text-gray-500"><span className="font-semibold">클릭하여 업로드</span> 또는 드래그 앤 드롭</p>
                                            <p className="text-xs text-gray-500">PNG, JPG 또는 JPEG</p>
                                        </div>
                                    )}
                                    <input id="file-upload" type="file" className="hidden" onChange={handleFileChange} accept="image/*" />
                                </label>
                            </div>

                            <Button
                                onClick={handlePredict}
                                disabled={!file || loading}
                                className="w-full max-w-md"
                            >
                                {loading ? '분석 중...' : '음식 분류하기'}
                            </Button>

                            {error && (
                                <div className="flex items-center text-red-600 bg-red-50 p-4 rounded-md w-full max-w-md">
                                    <AlertCircle className="w-5 h-5 mr-2" />
                                    {error}
                                </div>
                            )}

                            {prediction && (
                                <div className="w-full max-w-md bg-green-50 border border-green-200 rounded-lg p-6">
                                    <div className="flex items-center mb-4">
                                        <CheckCircle className="w-6 h-6 text-green-600 mr-2" />
                                        <h3 className="text-lg font-semibold text-green-900">분석 결과</h3>
                                    </div>
                                    <div className="space-y-2">
                                        {/* Adjust based on actual response structure */}
                                        <p className="text-gray-700"><strong>예측 결과:</strong> {prediction.class_name || JSON.stringify(prediction)}</p>
                                        {prediction.confidence && (
                                            <p className="text-gray-700"><strong>정확도:</strong> {(prediction.confidence * 100).toFixed(2)}%</p>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </Layout>
    );
};

export default Predict;
