import Link from "next/link";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface PricingCardProps {
  title: string;
  description: string;
  price: string;
  period: string;
  features: string[];
  buttonText: string;
  buttonHref: string;
  isPopular?: boolean;
}

const PricingCard = ({
  title,
  description,
  price,
  period,
  features,
  buttonText,
  buttonHref,
  isPopular = false,
}: PricingCardProps) => {
  return (
    <div
      className={cn(
        "glass flex flex-col rounded-2xl p-8 hover:glass-dark transition-colors",
        isPopular && "relative ring-2 ring-white/40"
      )}
    >
      {isPopular && (
        <span className="absolute -top-3 right-6 rounded-full border bg-white px-3 py-1 text-xs font-semibold text-black shadow ">
          Popular
        </span>
      )}

      <h3 className="text-xl font-semibold ">{title}</h3>
      <p className="mt-2 text-sm text-muted-foreground ">{description}</p>

      <div className="mt-6 flex items-end gap-1">
        <span className="text-4xl  font-medium">{price}</span>
        <span className="text-muted-foreground ">{period}</span>
      </div>

      <ul className="mt-6 flex-1 space-y-3 text-sm">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start gap-2 ">
            <Check className="mt-0.5 h-4 w-4" />
            {feature}
          </li>
        ))}
      </ul>

      <Link
        href={buttonHref}
        className="mt-8 rounded-md bg-white px-5 py-2.5 text-center text-sm font-semibold text-black hover:bg-gray-200 transition-colors "
      >
        {buttonText}
      </Link>
    </div>
  );
};

export default PricingCard;
