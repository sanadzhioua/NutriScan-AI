"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PricingCard from "@/components/PricingCard";
import { motion } from "framer-motion";

export default function PricingPage() {
    const plans = [
        {
            title: "Free",
            price: "$0",
            description: "Perfect for getting started with basic food analysis.",
            href: "/signup?plan=free",
            features: [
                { text: "5 AI Food Scans per day", included: true },
                { text: "Basic Calorie Counting", included: true },
                { text: "7-day History", included: true },
                { text: "Macronutrient Breakdown", included: false },
                { text: "Health Score & Advice", included: false },
                { text: "Personalized Meal Plans", included: false },
            ],
        },
        {
            title: "Enhanced",
            price: "$9.99",
            description: "Unlock detailed insights and unlimited tracking.",
            isPopular: true,
            href: "/signup?plan=enhanced",
            features: [
                { text: "Unlimited AI Food Scans", included: true },
                { text: "Advanced Calorie & Macro Tracking", included: true },
                { text: "Unlimited History", included: true },
                { text: "Detailed Micronutrient Analysis", included: true },
                { text: "AI Health Score & Advice", included: true },
                { text: "Personalized Meal Plans", included: false },
            ],
        },
        {
            title: "Premium",
            price: "$19.99",
            description: "The ultimate nutrition companion for serious goals.",
            href: "/signup?plan=premium",
            features: [
                { text: " rything in Enhanced", included: true },
                { text: "Personalized Meal Plans", included: true },
                { text: "Priority Support", included: true },
                { text: "Export Data to PDF/CSV", included: true },
                { text: "Ad-free Experience", included: true },
                { text: "Exclusive Healthy Recipes", included: true },
            ],
        },
    ];

    return (
        <main className="min-h-screen flex flex-col bg-gray-50">
            <Navbar />

            <section className="py-20 px-4">
                <div className="container mx-auto max-w-6xl">
                    <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-5xl font-bold text-secondary"
                        >
                            Choose Your Plan
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-xl text-gray-500"
                        >
                            Select the perfect plan to start your journey towards a healthier lifestyle.
                        </motion.p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                        {plans.map((plan, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 + 0.2 }}
                            >
                                <PricingCard {...plan} />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}
