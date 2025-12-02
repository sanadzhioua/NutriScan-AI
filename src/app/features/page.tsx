import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Zap, Activity, ShieldCheck, Smartphone } from "lucide-react";

export default function FeaturesPage() {
    return (
        <main className="min-h-screen flex flex-col">
            <Navbar />
            <div className="flex-1 container mx-auto px-4 py-20">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="text-4xl font-bold text-secondary mb-6">Powerful Features</h1>
                    <p className="text-lg text-gray-600">
                        Everything you need to track your nutrition accurately and effortlessly.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {[
                        {
                            icon: Zap,
                            title: "Instant AI Analysis",
                            desc: "Get results in under 2 seconds. Our advanced computer vision model identifies thousands of foods instantly."
                        },
                        {
                            icon: Activity,
                            title: "Detailed Macro Tracking",
                            desc: "Track proteins, carbs, fats, and micronutrients with precision. Visualize your daily intake with beautiful charts."
                        },
                        {
                            icon: ShieldCheck,
                            title: "Health Score",
                            desc: "Receive a personalized health score for every meal, along with actionable advice to improve your diet."
                        },
                        {
                            icon: Smartphone,
                            title: "Mobile Optimized",
                            desc: "Use NutriScan on any device. Snap photos directly from your phone or upload from your desktop."
                        }
                    ].map((feature, i) => (
                        <div key={i} className="flex gap-6">
                            <div className="h-12 w-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0 text-primary">
                                <feature.icon className="h-6 w-6" />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                                <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </main>
    );
}
