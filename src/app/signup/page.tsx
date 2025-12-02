'use client';

import { useState, useEffect, Suspense } from 'react';
import { useAuth } from '../../context/AuthContext';
import api from '../../lib/api';
import Link from 'next/link';
import { useSearchParams, useRouter } from 'next/navigation';
import { ScanLine, Check, ArrowRight } from 'lucide-react';

function SignupForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const searchParams = useSearchParams();
    const router = useRouter();

    const plan = searchParams.get('plan') || 'free';
    const planName = plan.charAt(0).toUpperCase() + plan.slice(1);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        // Map plan to enum
        let subscriptionTier = 'FREE';
        if (plan === 'enhanced') subscriptionTier = 'ENHANCED';
        if (plan === 'premium') subscriptionTier = 'PREMIUM';

        try {
            const res = await api.post('/auth/signup', {
                email,
                password,
                name,
                subscriptionTier
            });
            login(res.data.token, res.data.user);
            router.push('/dashboard');
        } catch (err: any) {
            setError(err.response?.data?.error || 'Signup failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex bg-gray-50">
            {/* Left Side - Form */}
            <div className="flex-1 flex flex-col justify-center py-12 px-4 sm:px-6 lg:flex-none lg:px-20 xl:px-24 bg-white border-r border-gray-100">
                <div className="mx-auto w-full max-w-sm lg:w-96">
                    <div className="mb-10">
                        <Link href="/" className="flex items-center gap-2 mb-8 group">
                            <div className="bg-emerald-100 p-2 rounded-lg group-hover:bg-emerald-200 transition-colors">
                                <ScanLine className="h-6 w-6 text-emerald-600" />
                            </div>
                            <span className="text-xl font-bold tracking-tight text-gray-900">
                                NutriScan AI
                            </span>
                        </Link>
                        <h2 className="text-3xl font-extrabold text-gray-900">
                            Create your account
                        </h2>
                        <p className="mt-2 text-sm text-gray-600">
                            Join thousands of users tracking their health with AI.
                        </p>
                    </div>

                    {plan !== 'free' && (
                        <div className="mb-8 bg-emerald-50 border border-emerald-100 rounded-xl p-4 flex items-center gap-3">
                            <div className="bg-emerald-100 p-2 rounded-full">
                                <Check className="w-4 h-4 text-emerald-600" />
                            </div>
                            <div>
                                <p className="text-sm font-medium text-emerald-900">Selected Plan: <span className="font-bold">{planName}</span></p>
                                <p className="text-xs text-emerald-700">You're one step away from premium features.</p>
                            </div>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="bg-red-50 border border-red-100 text-red-600 text-sm p-3 rounded-lg flex items-center gap-2">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                {error}
                            </div>
                        )}

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="appearance-none block w-full px-3 py-3 border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm transition-all"
                                placeholder="John Doe"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Email address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="appearance-none block w-full px-3 py-3 border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm transition-all"
                                placeholder="you@example.com"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="appearance-none block w-full px-3 py-3 border border-gray-300 rounded-xl shadow-sm placeholder-gray-400 focus:outline-none focus:ring-emerald-500 focus:border-emerald-500 sm:text-sm transition-all"
                                placeholder="••••••••"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                        >
                            {loading ? 'Creating account...' : 'Sign up'}
                        </button>
                    </form>

                    <div className="mt-8">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-gray-200" />
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-white text-gray-500">
                                    Already have an account?
                                </span>
                            </div>
                        </div>

                        <div className="mt-6 text-center">
                            <Link href="/login" className="font-medium text-emerald-600 hover:text-emerald-500">
                                Log in instead
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side - Image/Testimonial */}
            <div className="hidden lg:block relative flex-1 bg-emerald-900">
                <div className="absolute inset-0 overflow-hidden">
                    <img
                        className="absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-overlay"
                        src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop"
                        alt="Healthy food background"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/90 to-teal-900/90" />
                </div>
                <div className="relative h-full flex flex-col justify-center px-12 text-white">
                    <h2 className="text-4xl font-bold mb-6 leading-tight">
                        "The only app that actually made me understand what I'm eating."
                    </h2>
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center font-bold text-lg">
                            JD
                        </div>
                        <div>
                            <p className="font-semibold">Jane Doe</p>
                            <p className="text-emerald-200 text-sm">Lost 15lbs in 2 months</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function SignupPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <SignupForm />
        </Suspense>
    );
}
