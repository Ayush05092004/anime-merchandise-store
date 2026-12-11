
import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UPIPayment } from "./UPIPayment";
import { CardPayment } from "./CardPayment";
import { CODPayment } from "./CODPayment";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { CreditCard, QrCode, ShoppingBag } from "lucide-react";

export function PaymentSection() {
  const [isProcessing, setIsProcessing] = useState(false);
  const navigate = useNavigate();
  const { clearCart } = useCart();

  const handlePayment = async () => {
    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    // Success
    toast.success("Payment successful!");
    clearCart();
    navigate("/payment-success");
    
    setIsProcessing(false);
  };

  return (
    <div className="w-full">
      <h2 className="text-xl font-bold mb-4">Payment Method</h2>
      
      <Tabs defaultValue="card" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="card" className="flex items-center gap-2">
            <CreditCard className="h-4 w-4" />
            <span>Card</span>
          </TabsTrigger>
          <TabsTrigger value="upi" className="flex items-center gap-2">
            <QrCode className="h-4 w-4" />
            <span>UPI</span>
          </TabsTrigger>
          <TabsTrigger value="cod" className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4" />
            <span>COD</span>
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="card" className="p-4 border rounded-md mt-4">
          <CardPayment onPayment={handlePayment} isProcessing={isProcessing} />
        </TabsContent>
        
        <TabsContent value="upi" className="p-4 border rounded-md mt-4">
          <UPIPayment onPayment={handlePayment} isProcessing={isProcessing} />
        </TabsContent>
        
        <TabsContent value="cod" className="p-4 border rounded-md mt-4">
          <CODPayment onPayment={handlePayment} />
        </TabsContent>
      </Tabs>
      
      <div className="mt-6 flex items-center gap-3">
        <div className="flex gap-2">
          <img src="/visa-logo.png" alt="Visa" className="h-6" />
          <img src="/mastercard-logo.png" alt="Mastercard" className="h-6" />
          <img src="/rupay-logo.png" alt="RuPay" className="h-6" />
        </div>
        <span className="text-xs text-muted-foreground">Secure Payment</span>
      </div>
    </div>
  );
}
