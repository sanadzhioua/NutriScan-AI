import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
    return (
        <main className="min-h-screen flex flex-col">
            <Navbar />
            <div className="flex-1 container mx-auto px-4 py-20">
                <h1 className="text-4xl font-bold text-secondary mb-6">About NutriScan AI</h1>
                <p className="text-lg text-gray-600 max-w-2xl">
                    NutriScan AI is dedicated to making nutrition tracking effortless and accessible to everyone.
                    By leveraging the power of advanced computer vision and artificial intelligence, we help you understand
                    what's on your plate instantly.
                </p>
            </div>
            <Footer />
        </main>
    );
}
