import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/Button";

export default function ApiPage() {
    return (
        <main className="min-h-screen flex flex-col">
            <Navbar />
            <div className="flex-1 container mx-auto px-4 py-20">
                <div className="max-w-4xl mx-auto">
                    <div className="flex items-center justify-between mb-8">
                        <h1 className="text-4xl font-bold text-secondary">NutriScan API</h1>
                        <Button>Get API Key</Button>
                    </div>
                    <p className="text-lg text-gray-600 mb-12">
                        Integrate our powerful food recognition and nutrition analysis capabilities into your own applications.
                    </p>

                    <div className="bg-gray-900 text-gray-100 p-6 rounded-xl overflow-x-auto mb-8 font-mono text-sm">
                        <div className="mb-2 text-gray-400">// Example Request</div>
                        <pre>{`POST https://api.nutriscan.ai/v1/analyze
Content-Type: multipart/form-data
Authorization: Bearer YOUR_API_KEY

{
  "image": [BINARY_IMAGE_DATA]
}`}</pre>
                    </div>

                    <div className="space-y-8">
                        <section>
                            <h2 className="text-2xl font-bold mb-4">Endpoints</h2>
                            <div className="space-y-4">
                                <div className="p-4 border rounded-lg">
                                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded text-sm font-bold mr-3">POST</span>
                                    <span className="font-mono">/v1/analyze</span>
                                    <p className="text-gray-500 mt-2 text-sm">Analyze a food image and return nutrition data.</p>
                                </div>
                                <div className="p-4 border rounded-lg">
                                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-sm font-bold mr-3">GET</span>
                                    <span className="font-mono">/v1/foods/{'{id}'}</span>
                                    <p className="text-gray-500 mt-2 text-sm">Get details for a specific food item.</p>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
