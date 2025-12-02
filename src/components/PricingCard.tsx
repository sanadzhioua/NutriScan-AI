import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface PricingFeature {
    text: string;
    included: boolean;
}

interface PricingCardProps {
    title: string;
    price: string;
    description: string;
    features: PricingFeature[];
    isPopular?: boolean;
    buttonText?: string;
    href: string;
}

export default function PricingCard({
    title,
    price,
    description,
    features,
    isPopular = false,
    buttonText = "Get Started",
    href,
}: PricingCardProps) {
    return (
        <div
            className={cn(
                "relative flex flex-col p-6 bg-white rounded-2xl border transition-all duration-300 hover:shadow-xl",
                isPopular
                    ? "border-primary shadow-lg scale-105 z-10"
                    : "border-gray-200 shadow-sm"
            )}
        >
            {isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                    Most Popular
                </div>
            )}

            <div className="mb-5">
                <h3 className="text-xl font-bold text-secondary">{title}</h3>
                <p className="text-sm text-gray-500 mt-2 min-h-[40px]">{description}</p>
            </div>

            <div className="mb-6">
                <span className="text-4xl font-extrabold text-secondary">{price}</span>
                {price !== "Free" && <span className="text-gray-500">/month</span>}
            </div>

            <ul className="space-y-4 mb-8 flex-1">
                {features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                        <div
                            className={cn(
                                "h-5 w-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5",
                                feature.included ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-400"
                            )}
                        >
                            <Check className="h-3 w-3" />
                        </div>
                        <span
                            className={cn(
                                "text-sm",
                                feature.included ? "text-gray-700" : "text-gray-400 line-through"
                            )}
                        >
                            {feature.text}
                        </span>
                    </li>
                ))}
            </ul>

            <Link href={href} className="w-full">
                <Button
                    variant={isPopular ? "default" : "outline"}
                    className={cn("w-full rounded-full", isPopular ? "shadow-md shadow-primary/20" : "")}
                    size="lg"
                >
                    {buttonText}
                </Button>
            </Link>
        </div>
    );
}
