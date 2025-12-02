"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FileUploader from "@/components/FileUploader";
import LoadingState from "@/components/LoadingState";
import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";

export default function UploadPage() {
    const router = useRouter();
    const [file, setFile] = useState<File | null>(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);

    const handleAnalyze = () => {
        if (!file) return;

        setIsAnalyzing(true);

        // Simulate API call
        setTimeout(() => {
            router.push("/results");
        }, 2000);
    };

    return (
        <main className="min-h-screen flex flex-col bg-gray-50">
            <Navbar />

            <div className="flex-1 container mx-auto px-4 py-12 flex flex-col items-center justify-center">
                <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8 md:p-12">
                    {isAnalyzing ? (
                        <LoadingState />
                    ) : (
                        <>
                            <div className="text-center mb-8">
                                <h1 className="text-3xl font-bold text-secondary mb-2">Upload Your Meal</h1>
                                <p className="text-gray-500">
                                    Take a photo or upload an image of your food to get instant nutritional analysis.
                                </p>
                            </div>

                            <FileUploader onFileSelect={setFile} />

                            <div className="mt-8 flex justify-center">
                                <Button
                                    size="lg"
                                    className="w-full md:w-auto px-12 text-lg"
                                    disabled={!file}
                                    onClick={handleAnalyze}
                                >
                                    Analyze this meal <ArrowRight className="ml-2 h-5 w-5" />
                                </Button>
                            </div>
                        </>
                    )}
                </div>
            </div>

            <Footer />
        </main>
    );
}
