import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
    return (
        <main className="min-h-screen flex flex-col">
            <Navbar />
            <div className="flex-1 container mx-auto px-4 py-20 max-w-3xl">
                <h1 className="text-4xl font-bold text-secondary mb-8">Privacy Policy</h1>
                <div className="prose prose-green max-w-none space-y-6 text-gray-600">
                    <p>Last updated: {new Date().toLocaleDateString()}</p>
                    <p>
                        At NutriScan AI, we take your privacy seriously. This Privacy Policy explains how we collect, use, and protect your personal information.
                    </p>
                    <h2 className="text-2xl font-bold text-gray-800">1. Information We Collect</h2>
                    <p>
                        We collect information you provide directly to us, such as when you create an account, upload photos, or contact support.
                    </p>
                    <h2 className="text-2xl font-bold text-gray-800">2. How We Use Your Information</h2>
                    <p>
                        We use your information to provide, maintain, and improve our services, including analyzing food images and generating nutrition data.
                    </p>
                </div>
            </div>
            <Footer />
        </main>
    );
}
