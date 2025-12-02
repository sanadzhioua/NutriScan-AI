'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Ingredient {
    name: string;
    quantity: number;
}

export default function Analyze() {
    const [ingredients, setIngredients] = useState<Ingredient[]>([{ name: '', quantity: 100 }]);
    const [results, setResults] = useState<any>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const router = useRouter();

    // Auth check
    useEffect(() => {
        if (typeof window !== 'undefined' && !localStorage.getItem('token')) {
            router.push('/login');
        }
    }, [router]);

    const addIngredient = () => {
        setIngredients([...ingredients, { name: '', quantity: 100 }]);
    };

    const removeIngredient = (index: number) => {
        const newIngredients = [...ingredients];
        newIngredients.splice(index, 1);
        setIngredients(newIngredients);
    };

    const updateIngredient = (index: number, field: keyof Ingredient, value: string | number) => {
        const newIngredients = [...ingredients];
        newIngredients[index] = { ...newIngredients[index], [field]: value };
        setIngredients(newIngredients);
    };

    const handleAnalyze = async () => {
        if (ingredients.some(i => !i.name.trim())) {
            setError('Please fill in all ingredient names');
            return;
        }

        setLoading(true);
        setError('');
        setResults(null);

        try {
            const res = await api.post('/nutrition/analyze', { ingredients });
            setResults(res.data);
        } catch (err) {
            console.error(err);
            setError('Failed to analyze meal. Please ensure all ingredients are valid.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-teal-50">
            {/* Navbar / Header */}
            <nav className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">
                        <div className="flex items-center">
                            <Link href="/dashboard" className="text-emerald-600 hover:text-emerald-700 font-medium flex items-center transition-colors group">
                                <div className="bg-emerald-100 p-2 rounded-lg mr-3 group-hover:bg-emerald-200 transition-colors">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                    </svg>
                                </div>
                                <span className="text-gray-800 font-semibold">Back to Dashboard</span>
                            </Link>
                        </div>
                        <div className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-600">
                            NutriScan AI
                        </div>
                    </div>
                </div>
            </nav>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Hero Section */}
                <div className="text-center mb-16 animate-fade-in">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
                        Design Your <span className="text-emerald-600">Perfect Meal</span>
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Welcome to your personal nutrition lab. Simply add your ingredients below, and our AI will calculate the precise nutritional value and provide tailored health advice to optimize your diet.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Left Column: Builder */}
                    <div className="lg:col-span-7 space-y-8">
                        <div className="bg-white rounded-3xl shadow-xl shadow-emerald-100/50 border border-emerald-50 overflow-hidden">
                            <div className="bg-emerald-600 px-8 py-6">
                                <h2 className="text-2xl font-bold text-white flex items-center">
                                    <svg className="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                    </svg>
                                    Meal Ingredients
                                </h2>
                                <p className="text-emerald-100 text-sm mt-1">Add everything that goes into your dish</p>
                            </div>

                            <div className="p-8">
                                <div className="space-y-4">
                                    {ingredients.map((ing, index) => (
                                        <div key={index} className="flex gap-4 items-start group animate-fade-in">
                                            <div className="flex-1">
                                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">Ingredient</label>
                                                <div className="relative">
                                                    <input
                                                        type="text"
                                                        value={ing.name}
                                                        onChange={(e) => updateIngredient(index, 'name', e.target.value)}
                                                        placeholder="e.g. Avocado"
                                                        className="block w-full rounded-xl border-gray-200 bg-gray-50 pl-10 focus:border-emerald-500 focus:ring-emerald-500 transition-all py-3"
                                                    />
                                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                        <span className="text-gray-400">🥗</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="w-32">
                                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">Grams</label>
                                                <div className="relative">
                                                    <input
                                                        type="number"
                                                        value={ing.quantity}
                                                        onChange={(e) => updateIngredient(index, 'quantity', Number(e.target.value))}
                                                        className="block w-full rounded-xl border-gray-200 bg-gray-50 pl-3 pr-8 focus:border-emerald-500 focus:ring-emerald-500 transition-all py-3"
                                                    />
                                                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                                                        <span className="text-gray-400 text-xs font-bold">g</span>
                                                    </div>
                                                </div>
                                            </div>
                                            {ingredients.length > 1 && (
                                                <button
                                                    onClick={() => removeIngredient(index)}
                                                    className="mt-8 p-2 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                    </svg>
                                                </button>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                <div className="mt-8 flex gap-4">
                                    <button
                                        onClick={addIngredient}
                                        className="flex-1 py-3 px-4 border-2 border-dashed border-gray-200 rounded-xl text-gray-500 font-semibold hover:border-emerald-400 hover:text-emerald-600 hover:bg-emerald-50 transition-all flex items-center justify-center gap-2"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                                        </svg>
                                        Add Another Item
                                    </button>
                                    <button
                                        onClick={handleAnalyze}
                                        disabled={loading}
                                        className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-emerald-200 hover:shadow-emerald-300 hover:-translate-y-0.5 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                    >
                                        {loading ? (
                                            <>
                                                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                                Analyzing...
                                            </>
                                        ) : (
                                            <>
                                                <span>✨ Analyze Meal</span>
                                            </>
                                        )}
                                    </button>
                                </div>

                                {error && (
                                    <div className="mt-6 p-4 bg-red-50 text-red-700 rounded-xl border border-red-100 flex items-center gap-3 animate-shake">
                                        <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        {error}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Results */}
                    <div className="lg:col-span-5 space-y-8">
                        {results ? (
                            <div className="space-y-8 animate-fade-in-up">
                                {/* Nutrition Card */}
                                <div className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 p-8 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-emerald-100 rounded-full blur-2xl opacity-50"></div>

                                    <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                        <span className="text-2xl">📊</span> Nutritional Breakdown
                                    </h3>

                                    <div className="flex items-center justify-center mb-8">
                                        <div className="relative w-40 h-40 flex items-center justify-center">
                                            <svg className="w-full h-full transform -rotate-90">
                                                <circle cx="80" cy="80" r="70" stroke="#f3f4f6" strokeWidth="12" fill="transparent" />
                                                <circle cx="80" cy="80" r="70" stroke="#10b981" strokeWidth="12" fill="transparent" strokeDasharray="440" strokeDashoffset="110" className="drop-shadow-md" />
                                            </svg>
                                            <div className="absolute text-center">
                                                <span className="block text-4xl font-black text-gray-900">{results.totals.calories}</span>
                                                <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Calories</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-5">
                                        {/* Warnings for unknown items */}
                                        {results.ingredients.filter((i: any) => !i.found).length > 0 && (
                                            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-4">
                                                <h4 className="text-sm font-bold text-amber-800 mb-2 flex items-center">
                                                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                                    </svg>
                                                    Could not find nutrition data for:
                                                </h4>
                                                <ul className="list-disc list-inside text-sm text-amber-700 ml-1">
                                                    {results.ingredients.filter((i: any) => !i.found).map((i: any, idx: number) => (
                                                        <li key={idx} className="capitalize">{i.name}</li>
                                                    ))}
                                                </ul>
                                                <p className="text-xs text-amber-600 mt-2">Results for these items are estimated as 0.</p>
                                            </div>
                                        )}

                                        <div>
                                            <div className="flex justify-between text-sm font-medium mb-2">
                                                <span className="text-gray-600">Protein</span>
                                                <span className="text-blue-600">{results.totals.protein}g</span>
                                            </div>
                                            <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                                                <div className="bg-blue-500 h-full rounded-full" style={{ width: '45%' }}></div>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="flex justify-between text-sm font-medium mb-2">
                                                <span className="text-gray-600">Carbs</span>
                                                <span className="text-amber-600">{results.totals.carbs}g</span>
                                            </div>
                                            <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                                                <div className="bg-amber-500 h-full rounded-full" style={{ width: '60%' }}></div>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="flex justify-between text-sm font-medium mb-2">
                                                <span className="text-gray-600">Fat</span>
                                                <span className="text-rose-600">{results.totals.fat}g</span>
                                            </div>
                                            <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                                                <div className="bg-rose-500 h-full rounded-full" style={{ width: '30%' }}></div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Tips Card */}
                                <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl shadow-xl shadow-indigo-200 p-8 text-white relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-16 -mt-16 blur-3xl"></div>

                                    <h3 className="text-xl font-bold mb-6 flex items-center gap-2 relative z-10">
                                        <span className="text-2xl">💡</span> AI Health Insights
                                    </h3>

                                    <div className="space-y-4 relative z-10">
                                        {results.tips.map((tip: string, index: number) => (
                                            <div key={index} className="flex gap-4 bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/10">
                                                <div className="bg-white/20 p-1.5 rounded-lg h-fit">
                                                    <svg className="w-5 h-5 text-indigo-100" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                </div>
                                                <p className="text-indigo-50 text-sm leading-relaxed">{tip}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center bg-white rounded-3xl border-2 border-dashed border-gray-200 p-12 text-center opacity-75 hover:opacity-100 transition-opacity">
                                <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                                    <span className="text-4xl">🥗</span>
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">Ready to Analyze</h3>
                                <p className="text-gray-500 max-w-xs mx-auto">
                                    Your nutritional breakdown and personalized health tips will appear here once you analyze your meal.
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
