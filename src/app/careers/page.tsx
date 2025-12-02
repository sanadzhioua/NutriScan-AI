import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/Button";

export default function CareersPage() {
    return (
        <main className="min-h-screen flex flex-col">
            <Navbar />
            <div className="flex-1 container mx-auto px-4 py-20 text-center">
                <h1 className="text-4xl font-bold text-secondary mb-6">Join Our Team</h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-12">
                    We're on a mission to revolutionize nutrition tracking. If you're passionate about health, AI, and building great products, we'd love to hear from you.
                </p>
                <div className="space-y-4 max-w-md mx-auto text-left">
                    {["Senior Frontend Engineer", "AI Research Scientist", "Product Designer"].map((job) => (
                        <div key={job} className="p-6 bg-white rounded-xl border shadow-sm flex justify-between items-center hover:shadow-md transition-shadow">
                            <span className="font-semibold">{job}</span>
                            <Button variant="outline" size="sm">Apply</Button>
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </main>
    );
}
