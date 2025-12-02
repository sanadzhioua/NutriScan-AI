import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
            <h2 className="text-4xl font-bold mb-4">404</h2>
            <p className="text-xl text-gray-600 mb-8">Page Not Found</p>
            <Link href="/">
                <Button>Return Home</Button>
            </Link>
        </div>
    );
}
