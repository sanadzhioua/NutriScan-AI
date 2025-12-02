"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ArrowRight, Camera, Zap, Activity, Heart, ShieldCheck, Users } from "lucide-react";
import { motion } from "framer-motion";

const fadeInUp = {
    initial: { opacity: 1, y: 0 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 }
};

const staggerContainer = {
    animate: {
        transition: {
            staggerChildren: 0.1
        }
    }
};

export default function Home() {
    return (
        <main className="min-h-screen flex flex-col overflow-hidden">
            <Navbar />

            {/* Hero Section */}
            <section className="relative flex-1 flex flex-col items-center justify-center text-center px-4 py-20 md:py-32 bg-gradient-to-b from-white via-green-50/30 to-white overflow-hidden">
                {/* Background blobs */}
                <div className="absolute top-0 left-0 w-96 h-96 bg-green-200/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

                <motion.div
                    initial="initial"
                    animate="animate"
                    variants={staggerContainer}
                    className="max-w-5xl mx-auto space-y-8 relative z-10"
                >
                    <motion.div variants={fadeInUp} className="inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold transition-colors border-primary/20 bg-primary/5 text-primary">
                        <Zap className="w-3 h-3 mr-2 fill-current" />
                        Now with advanced AI recognition v2.0
                    </motion.div>

                    <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl font-extrabold tracking-tight text-secondary leading-tight">
                        Analyze Your Meal <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-green-600">
                            Powered by AI
                        </span>
                    </motion.h1>

                    <motion.p variants={fadeInUp} className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
                        Instant nutrition analysis powered by Computer Vision. Just snap a photo and get a detailed breakdown of calories, macros, and health insights in seconds.
                    </motion.p>

                    <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                        <Link href="/dashboard">
                            <Button size="lg" className="text-lg px-8 h-14 rounded-full shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all">
                                Get Started <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </Link>
                        <Link href="/vision">
                            <Button variant="outline" size="lg" className="text-lg px-8 h-14 rounded-full border-2 hover:bg-gray-50">
                                Try AI Scan
                            </Button>
                        </Link>
                    </motion.div>
                </motion.div>

                {/* Hero Image */}
                <motion.div
                    initial={{ opacity: 1, y: 0, scale: 1 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="mt-20 w-full max-w-5xl mx-auto relative z-10"
                >
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200/50 bg-white p-2">
                        <div className="aspect-[16/9] relative rounded-xl overflow-hidden bg-gray-100">
                            <img
                                src="/hero-image.png"
                                alt="AI analyzing healthy food"
                                className="w-full h-full object-cover"
                            />

                            {/* Floating UI Elements */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 1, duration: 0.5 }}
                                className="absolute top-8 left-8 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50 max-w-xs"
                            >
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="h-8 w-8 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                                        <Activity className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <div className="font-bold text-gray-900 text-sm">Healthy Bowl</div>
                                        <div className="text-xs text-gray-500">Detected with 99% confidence</div>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 1.2, duration: 0.5 }}
                                className="absolute bottom-8 right-8 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50"
                            >
                                <div className="flex gap-4 text-center">
                                    <div>
                                        <div className="text-xs text-gray-500 uppercase font-bold tracking-wider">Protein</div>
                                        <div className="font-bold text-secondary">24g</div>
                                    </div>
                                    <div className="w-px bg-gray-200"></div>
                                    <div>
                                        <div className="text-xs text-gray-500 uppercase font-bold tracking-wider">Carbs</div>
                                        <div className="font-bold text-secondary">45g</div>
                                    </div>
                                    <div className="w-px bg-gray-200"></div>
                                    <div>
                                        <div className="text-xs text-gray-500 uppercase font-bold tracking-wider">Fat</div>
                                        <div className="font-bold text-secondary">12g</div>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Our Goal Section */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="relative"
                        >
                            <div className="relative rounded-2xl overflow-hidden shadow-xl">
                                <img
                                    src="/goal-image.png"
                                    alt="Healthy lifestyle community"
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                                    <p className="text-white font-medium text-lg">"Health is the new wealth."</p>
                                </div>
                            </div>
                            {/* Decorative elements */}
                            <div className="absolute -z-10 top-[-20px] left-[-20px] w-full h-full border-2 border-primary/20 rounded-2xl"></div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="space-y-6"
                        >
                            <div className="inline-flex items-center rounded-full bg-green-50 px-3 py-1 text-sm font-medium text-green-700">
                                Our Mission
                            </div>
                            <h2 className="text-4xl font-bold text-secondary">Democratizing Nutrition for a Healthier World</h2>
                            <p className="text-lg text-gray-600 leading-relaxed">
                                At NutriScan AI, we believe that understanding what you eat shouldn't be complicated. Our goal is to empower millions of people to make better food choices through accessible, instant, and accurate AI technology.
                            </p>
                            <div className="space-y-4 pt-4">
                                {[
                                    { icon: Heart, text: "Promoting mindful eating habits" },
                                    { icon: ShieldCheck, text: "Ensuring food transparency" },
                                    { icon: Users, text: "Building a community of health enthusiasts" }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                            <item.icon className="h-5 w-5" />
                                        </div>
                                        <span className="font-medium text-gray-800">{item.text}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* How it works */}
            <section className="py-24 bg-gray-50/50">
                <div className="container mx-auto px-4">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">How it works</h2>
                        <p className="text-gray-500 text-lg">Three simple steps to better health. No complex logging required.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <Camera className="h-8 w-8 text-white" />,
                                title: "1. Snap a Photo",
                                description: "Take a picture of your meal or upload an existing photo directly from your gallery.",
                                color: "bg-blue-500"
                            },
                            {
                                icon: <Zap className="h-8 w-8 text-white" />,
                                title: "2. AI Analysis",
                                description: "Our advanced computer vision identifies ingredients and estimates portion sizes instantly.",
                                color: "bg-primary"
                            },
                            {
                                icon: <Activity className="h-8 w-8 text-white" />,
                                title: "3. Get Insights",
                                description: "View detailed nutritional information, health scores, and personalized advice.",
                                color: "bg-orange-500"
                            }
                        ].map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.2, duration: 0.5 }}
                                className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-xl transition-all duration-300 group"
                            >
                                <div className={`h-16 w-16 ${step.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                    {step.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3 text-secondary">{step.title}</h3>
                                <p className="text-gray-500 leading-relaxed">{step.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="py-24 bg-white">
                <div className="container mx-auto px-4">
                    <div className="bg-secondary rounded-3xl overflow-hidden shadow-2xl">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center p-8 md:p-16">
                            <div className="space-y-8">
                                <h2 className="text-3xl md:text-4xl font-bold text-white">Everything you need to track your nutrition</h2>
                                <div className="space-y-6">
                                    {[
                                        "Accurate calorie counting",
                                        "Macronutrient breakdown",
                                        "Micronutrient analysis",
                                        "Allergen detection",
                                        "Personalized health score"
                                    ].map((feature, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: index * 0.1 }}
                                            className="flex items-center gap-4"
                                        >
                                            <div className="h-8 w-8 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0 border border-green-500/30">
                                                <div className="h-2.5 w-2.5 rounded-full bg-green-500"></div>
                                            </div>
                                            <span className="text-lg text-gray-200">{feature}</span>
                                        </motion.div>
                                    ))}
                                </div>
                                <Link href="/signup">
                                    <Button size="lg" className="bg-white text-secondary hover:bg-gray-100 mt-4 h-12 px-8 rounded-full">
                                        Start Tracking Now
                                    </Button>
                                </Link>
                            </div>
                            <div className="relative">
                                {/* Abstract representation of features */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-4 mt-8">
                                        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10">
                                            <div className="text-3xl font-bold text-green-400 mb-1">540</div>
                                            <div className="text-sm text-gray-400">Calories</div>
                                        </div>
                                        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10">
                                            <div className="text-3xl font-bold text-blue-400 mb-1">45g</div>
                                            <div className="text-sm text-gray-400">Protein</div>
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10">
                                            <div className="text-3xl font-bold text-yellow-400 mb-1">A+</div>
                                            <div className="text-sm text-gray-400">Health Score</div>
                                        </div>
                                        <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10">
                                            <div className="text-3xl font-bold text-purple-400 mb-1">12g</div>
                                            <div className="text-sm text-gray-400">Fat</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
