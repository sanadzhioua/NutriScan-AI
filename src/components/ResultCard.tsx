import { Card, CardContent, CardHeader, CardTitle } from "./ui/Card";
import { Check, AlertCircle } from "lucide-react";

interface ResultCardProps {
    title: string;
    value: string | number;
    unit?: string;
    status?: "good" | "warning" | "neutral";
    icon?: React.ReactNode;
}

export default function ResultCard({
    title,
    value,
    unit,
    status = "neutral",
    icon,
}: ResultCardProps) {
    const statusColors = {
        good: "text-green-600 bg-green-50",
        warning: "text-orange-600 bg-orange-50",
        neutral: "text-gray-600 bg-gray-50",
    };

    return (
        <Card className="overflow-hidden hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-500">
                    {title}
                </CardTitle>
                {icon && <div className="text-gray-400">{icon}</div>}
            </CardHeader>
            <CardContent>
                <div className="flex items-baseline space-x-2">
                    <div className="text-2xl font-bold text-secondary">{value}</div>
                    {unit && <div className="text-sm text-gray-500">{unit}</div>}
                </div>
                {status !== "neutral" && (
                    <div className={`mt-2 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${statusColors[status]}`}>
                        {status === "good" ? (
                            <Check className="mr-1 h-3 w-3" />
                        ) : (
                            <AlertCircle className="mr-1 h-3 w-3" />
                        )}
                        {status === "good" ? "Optimal" : "Attention"}
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
