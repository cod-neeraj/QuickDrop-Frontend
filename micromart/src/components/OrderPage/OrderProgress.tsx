import { Check, Package, Truck, Home } from "lucide-react";
import { cn } from "../../libs/utils";

interface Step {
  id: string;
  label: string;
  icon: React.ReactNode;
  completed: boolean;
  active: boolean;
}

interface OrderProgressProps {
  currentStep: number;
}

export const OrderProgress = ({ currentStep }: OrderProgressProps) => {
  const steps: Step[] = [
    {
      id: "placed",
      label: "Order Placed",
      icon: <Check className="w-5 h-5" />,
      completed: currentStep >= 1,
      active: currentStep === 1,
    },
    {
      id: "packed",
      label: "Packed",
      icon: <Package className="w-5 h-5" />,
      completed: currentStep >= 2,
      active: currentStep === 2,
    },
    {
      id: "shipped",
      label: "Shipped",
      icon: <Truck className="w-5 h-5" />,
      completed: currentStep >= 3,
      active: currentStep === 3,
    },
    {
      id: "delivered",
      label: "Delivered",
      icon: <Home className="w-5 h-5" />,
      completed: currentStep >= 4,
      active: currentStep === 4,
    },
  ];

  return (
    <div className="w-full py-8">
      <div className="flex items-center justify-between relative">
        {/* Progress Line */}
        <div className="absolute top-6 left-0 right-0 h-1 bg-border -z-10">
          <div
            className="h-full bg-primary transition-all duration-500 ease-in-out"
            style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
          />
        </div>

        {/* Steps */}
        {steps.map((step, index) => (
          <div key={step.id} className="flex flex-col items-center flex-1">
            <div
              className={cn(
                "w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 mb-3",
                step.completed
                  ? "bg-primary border-primary text-primary-foreground"
                  : step.active
                  ? "bg-secondary border-secondary text-secondary-foreground animate-pulse"
                  : "bg-card border-border text-muted-foreground"
              )}
            >
              {step.icon}
            </div>
            <p
              className={cn(
                "text-sm font-medium text-center",
                step.completed || step.active ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {step.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
