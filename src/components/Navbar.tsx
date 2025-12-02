import Link from "next/link";
import { Button } from "./ui/Button";
import { ScanLine } from "lucide-react";

export default function Navbar() {
    return (
        <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                <Link href="/" className="flex items-center gap-2">
                    <ScanLine className="h-6 w-6 text-primary" />
                    <span className="text-xl font-bold tracking-tight text-secondary">
                        NutriScan AI
                    </span>
                </Link>
                <div className="hidden md:flex items-center gap-6">
                    <Link href="/" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">
                        Home
                    </Link>
                    <Link href="/pricing" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">
                        Pricing
                    </Link>
                    <Link href="/dashboard" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">
                        Dashboard
                    </Link>
                    <Link href="/vision" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">
                        Scan Meal
                    </Link>
                    <Link href="/analyze" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">
                        Analyze Meal
                    </Link>
                </div>
                <div className="flex items-center gap-4">
                    <Link href="/pricing">
                        <Button className="rounded-full px-6 shadow-md shadow-primary/20">Get Started</Button>
                    </Link>
                </div>
            </div>
        </nav>
    );
}
