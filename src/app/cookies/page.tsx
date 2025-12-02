import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function CookiesPage() {
    return (
        <main className="min-h-screen flex flex-col">
            <Navbar />
            <div className="flex-1 container mx-auto px-4 py-20 max-w-3xl">
                <h1 className="text-4xl font-bold text-secondary mb-8">Cookie Policy</h1>
                <div className="prose prose-green max-w-none space-y-6 text-gray-600">
                    <p>
                        This Cookie Policy explains how NutriScan AI uses cookies and similar technologies to recognize you when you visit our website.
                    </p>
                    <h2 className="text-2xl font-bold text-gray-800">What are cookies?</h2>
                    <p>
                        Cookies are small data files that are placed on your computer or mobile device when you visit a website. Cookies are widely used by website owners in order to make their websites work, or to work more efficiently, as well as to provide reporting information.
                    </p>
                </div>
            </div>
            <Footer />
        </main>
    );
}
