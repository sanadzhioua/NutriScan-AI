import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function BlogPage() {
    return (
        <main className="min-h-screen flex flex-col">
            <Navbar />
            <div className="flex-1 container mx-auto px-4 py-20">
                <h1 className="text-4xl font-bold text-secondary mb-6">Blog</h1>
                <p className="text-lg text-gray-600 mb-8">Latest news, nutrition tips, and updates from the NutriScan team.</p>
                <div className="grid gap-6 md:grid-cols-3">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="bg-white p-6 rounded-xl shadow-sm border">
                            <div className="h-40 bg-gray-100 rounded-lg mb-4"></div>
                            <h3 className="text-xl font-bold mb-2">Understanding Macros: A Guide</h3>
                            <p className="text-gray-500 text-sm">Learn the basics of macronutrients and how they affect your health.</p>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </main>
    );
}
