import { Button } from "@/components/ui/button";
import { Minus, Plus } from "lucide-react";

export default function Quantity({
  quantity,
  onHandleIncrease,
  onHandleDecrease,
  size = "normal",
  disabled = false,
}: {
  quantity: number;
  onHandleIncrease?: () => void;
  onHandleDecrease?: () => void;
  size?: "small" | "normal" | "large";
  disabled?: boolean;
}) {
  const sizeClasses = {
    small: {
      container: "gap-2",
      button: "h-8 w-8",
      icon: "h-3 w-3",
      text: "w-8 text-sm",
    },
    normal: {
      container: "gap-3",
      button: "h-10 w-10",
      icon: "h-4 w-4",
      text: "w-12 text-base",
    },
    large: {
      container: "gap-4",
      button: "h-12 w-12",
      icon: "h-5 w-5",
      text: "w-16 text-lg",
    },
  };

  const currentSize = sizeClasses[size];

  return (
    <div className={`flex items-center ${currentSize.container}`}>
      <div className="flex items-center rounded-xl bg-white ring-1 ring-gray-200">
        <Button
          variant="ghost"
          size="icon"
          onClick={onHandleDecrease}
          disabled={quantity <= 1 || disabled}
          className={`${currentSize.button} rounded-l-xl rounded-r-none`}
        >
          <Minus className={currentSize.icon} />
        </Button>
        <span
          className={`${currentSize.text} text-center font-semibold text-gray-900`}
        >
          {quantity}
        </span>
        <Button
          variant="ghost"
          size="icon"
          onClick={onHandleIncrease}
          disabled={disabled}
          className={`${currentSize.button} rounded-r-xl rounded-l-none`}
        >
          <Plus className={currentSize.icon} />
        </Button>
      </div>
    </div>
  );
}
