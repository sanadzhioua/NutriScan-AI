"use client";

import { motion } from "framer-motion";

export default function LoadingState() {
    return (
        <div className="flex flex-col items-center justify-center p-8 space-y-4">
            <div className="relative w-24 h-24">
                <motion.div
                    className="absolute inset-0 border-4 border-gray-200 rounded-full"
                    initial={{ opacity: 0.5 }}
                />
                <motion.div
                    className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl">🥗</span>
                </div>
            </div>
            <p className="text-lg font-medium text-gray-600 animate-pulse">
                Analyzing your meal...
            </p>
        </div>
    );
}
