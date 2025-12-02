'use client';

import { useAuth } from '@/context/AuthContext';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
    const { user, logout, loading } = useAuth();
    const router = useRouter();
    const [stats, setStats] = useState({
        calories: 0,
        protein: 0,
        carbs: 0,
        fat: 0
    });

    useEffect(() => {
        if (!loading && !user) {
            router.push('/login');
        }
    }, [user, loading, router]);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await api.get('/stats/daily');
                setStats(res.data);
            } catch (error) {
                console.error('Failed to fetch stats', error);
            }
        };

        if (user) {
            fetchStats();
        }
    }, [user]);

    if (loading || !user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-500"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Navbar */}
            <nav className="bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <span className="text-2xl font-bold text-emerald-600">NutriScan AI</span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <span className="text-gray-700">Welcome, <span className="font-semibold">{user.name}</span></span>
                            <button
                                onClick={logout}
                                className="text-sm text-gray-500 hover:text-red-600 transition-colors"
                            >
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

                {/* Header Section */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Today's Overview</h1>
                    <p className="text-gray-500 mt-1">Track your nutrition and stay healthy.</p>
                </div>

                {/* Action Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <Link href="/vision" className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 p-6 text-white shadow-lg transition-all hover:shadow-xl hover:-translate-y-1">
                        <div className="relative z-10">
                            <div className="mb-4 inline-flex rounded-lg bg-white/20 p-3 backdrop-blur-sm">
                                <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold">Scan Meal</h3>
                            <p className="mt-2 text-emerald-50">Take a photo of your food for instant AI analysis.</p>
                        </div>
                        <div className="absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-2xl transition-all group-hover:scale-150"></div>
                    </Link>

                    <Link href="/analyze" className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 p-6 text-white shadow-lg transition-all hover:shadow-xl hover:-translate-y-1">
                        <div className="relative z-10">
                            <div className="mb-4 inline-flex rounded-lg bg-white/20 p-3 backdrop-blur-sm">
                                <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-bold">Analyze Meal</h3>
                            <p className="mt-2 text-blue-50">Manually enter ingredients for a detailed breakdown.</p>
                        </div>
                        <div className="absolute -right-6 -bottom-6 h-32 w-32 rounded-full bg-white/10 blur-2xl transition-all group-hover:scale-150"></div>
                    </Link>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <StatCard title="Calories" value={stats.calories} unit="kcal" color="bg-orange-50" textColor="text-orange-600" />
                    <StatCard title="Protein" value={stats.protein} unit="g" color="bg-blue-50" textColor="text-blue-600" />
                    <StatCard title="Carbs" value={stats.carbs} unit="g" color="bg-green-50" textColor="text-green-600" />
                    <StatCard title="Fat" value={stats.fat} unit="g" color="bg-purple-50" textColor="text-purple-600" />
                </div>

                {/* Recent Activity / Placeholder */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-6">
                        <div className="card">
                            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Meals</h3>
                            <div className="text-center py-12 text-gray-400 bg-gray-50 rounded-lg border-dashed border-2 border-gray-200">
                                <p>No meals logged today yet.</p>
                                <p className="text-sm mt-2">Scan your first meal to get started!</p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className="card bg-gradient-to-br from-emerald-500 to-teal-600 text-white border-none">
                            <h3 className="text-lg font-semibold mb-2">Pro Tip</h3>
                            <p className="text-emerald-50 text-sm">
                                Try to include a source of protein with every meal to maintain muscle mass and feel full longer.
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

function StatCard({ title, value, unit, color, textColor }: { title: string, value: number, unit: string, color: string, textColor: string }) {
    return (
        <div className="card hover:shadow-md transition-shadow duration-200">
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{title}</p>
            <div className="mt-2 flex items-baseline">
                <span className={`text-3xl font-extrabold ${textColor}`}>{value}</span>
                <span className="ml-2 text-sm text-gray-400">{unit}</span>
            </div>
        </div>
    );
}
