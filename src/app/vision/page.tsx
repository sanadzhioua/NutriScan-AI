'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Vision() {
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [results, setResults] = useState<any[]>([]);
    const [error, setError] = useState('');
    const router = useRouter();

    // Check auth on mount
    useEffect(() => {
        if (typeof window !== 'undefined') {
            const token = localStorage.getItem('token');
            if (!token) {
                router.push('/login');
            }
        }
    }, [router]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const selectedFile = e.target.files[0];
            setFile(selectedFile);
            setPreview(URL.createObjectURL(selectedFile));
            setResults([]);
            setError('');
        }
    };

    const handleUpload = async () => {
        if (!file) return;

        setLoading(true);
        setError('');
        const formData = new FormData();
        formData.append('image', file);

        try {
            const res = await api.post('/vision/detect-food', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });
            setResults(res.data.detected_foods);
        } catch (err) {
            console.error(err);
            setError('Failed to analyze image. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleLogFood = async (food: any) => {
        try {
            setError('');

            // 1. Create food item
            // Ensure numbers are passed as numbers and integers where required
            const foodPayload = {
                name: food.name,
                calories: Math.round(Number(food.calories)), // Ensure integer
                protein: Number(food.protein),
                carbs: Number(food.carbs),
                fat: Number(food.fat),
                servingSize: food.quantityEstimate || "1 serving"
            };

            const foodRes = await api.post('/foods', foodPayload);
            const foodId = foodRes.data.id;

            // 2. Log to history
            await api.post('/history', {
                foodId: foodId,
                quantity: 1,
                date: new Date().toISOString(),
                mealType: 'SNACK' // Default to SNACK or let user choose
            });

            // Success feedback
            alert('Meal logged successfully!');
            router.push('/dashboard');
        } catch (err: any) {
            console.error('Failed to log food', err);
            const errorMsg = err.response?.data?.error
                ? (typeof err.response.data.error === 'object' ? JSON.stringify(err.response.data.error) : err.response.data.error)
                : err.message;
            setError(`Failed to log food: ${errorMsg}`);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <div className="mb-8 flex items-center justify-between">
                    <Link href="/dashboard" className="text-emerald-600 hover:text-emerald-700 font-medium flex items-center transition-colors">
                        <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to Dashboard
                    </Link>
                    <h1 className="text-2xl font-bold text-gray-900">Scan Meal</h1>
                </div>

                <div className="card">
                    {!preview ? (
                        <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-emerald-500 transition-colors cursor-pointer relative bg-gray-50">
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                            />
                            <div className="space-y-2">
                                <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
                                    <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                                <p className="text-gray-600 font-medium">Click or drag to upload an image</p>
                                <p className="text-gray-400 text-sm">PNG, JPG, WEBP up to 5MB</p>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            <div className="relative rounded-xl overflow-hidden shadow-md aspect-video bg-gray-100">
                                <img src={preview} alt="Preview" className="object-contain w-full h-full" />
                                <button
                                    onClick={() => { setPreview(null); setFile(null); setResults([]); }}
                                    className="absolute top-2 right-2 bg-white/90 text-gray-700 p-2 rounded-full hover:bg-white shadow-sm transition-all"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            {error && (
                                <div className="p-4 bg-red-50 text-red-700 rounded-lg border border-red-100 flex items-center">
                                    <svg className="w-5 h-5 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    {error}
                                </div>
                            )}

                            {!results.length && !loading && (
                                <button
                                    onClick={handleUpload}
                                    className="w-full btn-primary py-3 text-lg shadow-md hover:shadow-lg"
                                >
                                    Analyze Image
                                </button>
                            )}
                        </div>
                    )}

                    {loading && (
                        <div className="mt-8 text-center py-8">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500 mx-auto mb-4"></div>
                            <p className="text-gray-600 font-medium">Analyzing your meal with AI...</p>
                            <p className="text-gray-400 text-sm">This might take a few seconds.</p>
                        </div>
                    )}

                    {results.length > 0 && (
                        <div className="mt-8 space-y-6 animate-fade-in">
                            <h2 className="text-xl font-bold text-gray-900 border-b pb-2">Detected Foods</h2>
                            <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
                                <table className="min-w-full divide-y divide-gray-300">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-gray-900 sm:pl-6">Food Name</th>
                                            <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Confidence</th>
                                            <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Calories</th>
                                            <th scope="col" className="px-3 py-3.5 text-left text-sm font-semibold text-gray-900">Macros (P/C/F)</th>
                                            <th scope="col" className="relative py-3.5 pl-3 pr-4 sm:pr-6">
                                                <span className="sr-only">Action</span>
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-200 bg-white">
                                        {results.map((food, index) => (
                                            <tr key={index}>
                                                <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-gray-900 sm:pl-6 capitalize">
                                                    {food.name}
                                                </td>
                                                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                                    <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                                                        {(food.confidence * 100).toFixed(0)}%
                                                    </span>
                                                </td>
                                                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                                    {food.calories} kcal
                                                </td>
                                                <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-500">
                                                    {food.protein}g / {food.carbs}g / {food.fat}g
                                                </td>
                                                <td className="relative whitespace-nowrap py-4 pl-3 pr-4 text-right text-sm font-medium sm:pr-6">
                                                    <button
                                                        onClick={() => handleLogFood(food)}
                                                        className="text-emerald-600 hover:text-emerald-900"
                                                    >
                                                        Log Meal<span className="sr-only">, {food.name}</span>
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
