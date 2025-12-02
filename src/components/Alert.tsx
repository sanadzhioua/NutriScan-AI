import { AlertCircle, CheckCircle2, Info } from "lucide-react";
import { cn } from "@/lib/utils";

interface AlertProps {
    type?: "info" | "success" | "warning" | "error";
    title: string;
    message: string;
    className?: string;
}

export default function Alert({ type = "info", title, message, className }: AlertProps) {
    const styles = {
        info: "bg-blue-50 text-blue-800 border-blue-200",
        success: "bg-green-50 text-green-800 border-green-200",
        warning: "bg-yellow-50 text-yellow-800 border-yellow-200",
        error: "bg-red-50 text-red-800 border-red-200",
    };

    const icons = {
        info: <Info className="h-5 w-5" />,
        success: <CheckCircle2 className="h-5 w-5" />,
        warning: <AlertCircle className="h-5 w-5" />,
        error: <AlertCircle className="h-5 w-5" />,
    };

    return (
        <div
            className={cn(
                "flex items-start gap-3 p-4 rounded-lg border",
                styles[type],
                className
            )}
        >
            <div className="flex-shrink-0 mt-0.5">{icons[type]}</div>
            <div>
                <h3 className="text-sm font-medium">{title}</h3>
                <div className="mt-1 text-sm opacity-90">{message}</div>
            </div>
        </div>
    );
}
