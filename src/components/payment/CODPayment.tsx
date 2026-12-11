
import { Button } from "@/components/ui/button";
import { ShoppingBag } from "lucide-react";

interface CODPaymentProps {
  onPayment: () => void;
}

export function CODPayment({ onPayment }: CODPaymentProps) {
  return (
    <div className="space-y-4">
      <div className="bg-background/30 backdrop-blur-sm border border-border rounded-lg p-4">
        <p>You will pay for your order upon delivery.</p>
        <p className="text-sm text-muted-foreground mt-2">
          Our delivery partner will collect the payment when your package arrives.
        </p>
      </div>
      <Button 
        onClick={onPayment}
        className="w-full bg-anime-red hover:bg-red-600"
      >
        <ShoppingBag className="mr-2 h-4 w-4" />
        Confirm Order (Cash on Delivery)
      </Button>
    </div>
  );
}
