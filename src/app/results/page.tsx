"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ResultCard from "@/components/ResultCard";
import NutrientChart from "@/components/NutrientChart";
import Alert from "@/components/Alert";
import { Button } from "@/components/ui/Button";
import { ArrowLeft, Share2, Download } from "lucide-react";
import Link from "next/link";

// Dummy data as requested
const MOCK_DATA = {
    detected_foods: ["Chicken", "Rice", "Broccoli"],
    calories: 540,
    protein: 45,
    carbs: 68,
    fat: 12,
    allergens: ["None"],
    health_score: 82,
    advice: "Balanced meal but high sodium from soy sauce."
};

const CHART_DATA = [
    { name: "Protein", value: MOCK_DATA.protein, color: "#4CAF50" },
    { name: "Carbs", value: MOCK_DATA.carbs, color: "#2196F3" },
    { name: "Fat", value: MOCK_DATA.fat, color: "#FFC107" },
];

export default function ResultsPage() {
    return (
        <main className="min-h-screen flex flex-col bg-gray-50">
            <Navbar />

            <div className="flex-1 container mx-auto px-4 py-8">
                <div className="mb-8 flex items-center justify-between">
                    <Link href="/upload">
                        <Button variant="ghost" className="gap-2">
                            <ArrowLeft className="h-4 w-4" /> Analyze another meal
                        </Button>
                    </Link>
                    <div className="flex gap-2">
                        <Button variant="outline" size="icon">
                            <Share2 className="h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="icon">
                            <Download className="h-4 w-4" />
                        </Button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column: Image & Score */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-2xl shadow-sm overflow-hidden p-2">
                            <img
                                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=2680&auto=format&fit=crop"
                                alt="Analyzed Meal"
                                className="w-full h-64 object-cover rounded-xl"
                            />
                            <div className="p-4">
                                <h2 className="text-lg font-semibold mb-2">Detected Foods</h2>
                                <div className="flex flex-wrap gap-2">
                                    {MOCK_DATA.detected_foods.map((food, i) => (
                                        <span key={i} className="px-3 py-1 bg-gray-100 rounded-full text-sm font-medium text-gray-700">
                                            {food}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-sm p-6 text-center">
                            <h3 className="text-lg font-medium text-gray-500 mb-2">Health Score</h3>
                            <div className="relative inline-flex items-center justify-center">
                                <svg className="w-32 h-32">
                                    <circle
                                        className="text-gray-100"
                                        strokeWidth="10"
                                        stroke="currentColor"
                                        fill="transparent"
                                        r="56"
                                        cx="64"
                                        cy="64"
                                    />
                                    <circle
                                        className="text-primary"
                                        strokeWidth="10"
                                        strokeDasharray={360}
                                        strokeDashoffset={360 - (360 * MOCK_DATA.health_score) / 100}
                                        strokeLinecap="round"
                                        stroke="currentColor"
                                        fill="transparent"
                                        r="56"
                                        cx="64"
                                        cy="64"
                                        transform="rotate(-90 64 64)"
                                    />
                                </svg>
                                <span className="absolute text-4xl font-bold text-secondary">{MOCK_DATA.health_score}</span>
                            </div>
                            <p className="mt-2 text-sm text-gray-500">Excellent! This is a balanced meal.</p>
                        </div>
                    </div>

                    {/* Middle Column: Macros & Chart */}
                    <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <ResultCard
                                title="Calories"
                                value={MOCK_DATA.calories}
                                unit="kcal"
                                status="neutral"
                            />
                            <ResultCard
                                title="Protein"
                                value={MOCK_DATA.protein}
                                unit="g"
                                status="good"
                            />
                            <ResultCard
                                title="Carbs"
                                value={MOCK_DATA.carbs}
                                unit="g"
                                status="neutral"
                            />
                            <ResultCard
                                title="Fat"
                                value={MOCK_DATA.fat}
                                unit="g"
                                status="good"
                            />
                        </div>

                        <div className="bg-white rounded-2xl shadow-sm p-6">
                            <h3 className="text-lg font-semibold mb-4">Macronutrient Distribution</h3>
                            <NutrientChart data={CHART_DATA} />
                        </div>
                    </div>

                    {/* Right Column: Insights & Allergens */}
                    <div className="space-y-6">
                        <div className="bg-white rounded-2xl shadow-sm p-6">
                            <h3 className="text-lg font-semibold mb-4">AI Analysis</h3>
                            <div className="space-y-4">
                                <Alert
                                    type="success"
                                    title="Dietary Advice"
                                    message={MOCK_DATA.advice}
                                />

                                <Alert
                                    type="info"
                                    title="Allergens Detected"
                                    message={MOCK_DATA.allergens.join(", ")}
                                />
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-sm p-6">
                            <h3 className="text-lg font-semibold mb-4">Micronutrients</h3>
                            <div className="space-y-3">
                                {[
                                    { name: "Vitamin C", value: "45%", color: "bg-orange-400" },
                                    { name: "Iron", value: "12%", color: "bg-red-400" },
                                    { name: "Calcium", value: "8%", color: "bg-blue-400" },
                                ].map((micro, i) => (
                                    <div key={i}>
                                        <div className="flex justify-between text-sm mb-1">
                                            <span className="text-gray-600">{micro.name}</span>
                                            <span className="font-medium">{micro.value}</span>
                                        </div>
                                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full ${micro.color}`}
                                                style={{ width: micro.value }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
