import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function TermsPage() {
    return (
        <main className="min-h-screen flex flex-col">
            <Navbar />
            <div className="flex-1 container mx-auto px-4 py-20 max-w-3xl">
                <h1 className="text-4xl font-bold text-secondary mb-8">Terms of Service</h1>
                <div className="prose prose-green max-w-none space-y-6 text-gray-600">
                    <p>Last updated: {new Date().toLocaleDateString()}</p>
                    <p>
                        Please read these Terms of Service carefully before using NutriScan AI.
                    </p>
                    <h2 className="text-2xl font-bold text-gray-800">1. Acceptance of Terms</h2>
                    <p>
                        By accessing or using our service, you agree to be bound by these Terms. If you disagree with any part of the terms, you may not use the service.
                    </p>
                    <h2 className="text-2xl font-bold text-gray-800">2. Use License</h2>
                    <p>
                        Permission is granted to temporarily download one copy of the materials (information or software) on NutriScan AI's website for personal, non-commercial transitory viewing only.
                    </p>
                </div>
            </div>
            <Footer />
        </main>
    );
}
