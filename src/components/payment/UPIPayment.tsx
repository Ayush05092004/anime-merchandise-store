import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

interface UPIPaymentProps {
  onPayment: () => void;
  isProcessing: boolean;
}

export function UPIPayment({ onPayment, isProcessing }: UPIPaymentProps) {
  const [upiId, setUpiId] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  
  const validateUpiFormat = (id: string) => {
    // UPI ID format: username@bank
    const upiRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9]+$/;
    return upiRegex.test(id);
  };
  
  const handleVerify = async () => {
    if (!upiId) {
      toast.error("Please enter your UPI ID");
      return;
    }
    
    if (!validateUpiFormat(upiId)) {
      toast.error("Invalid UPI ID format. Please use format: username@bank");
      return;
    }
    
    setIsVerifying(true);
    
    try {
      // In a real app, this would verify with the UPI provider API
      await new Promise(resolve => setTimeout(resolve, 800));
      setIsVerified(true);
      toast.success("UPI ID verified successfully!");
    } catch (error) {
      toast.error("Could not verify UPI ID. Please try again.");
    } finally {
      setIsVerifying(false);
    }
  };
  
  const handlePayViaUPI = () => {
    if (!isVerified) {
      toast.error("Please verify your UPI ID first");
      return;
    }
    
    // Call onPayment without any arguments
    onPayment();
  };
  
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="upiId">Enter UPI ID</Label>
        <div className="flex gap-2">
          <Input
            id="upiId"
            placeholder="yourname@bank"
            value={upiId}
            onChange={(e) => {
              setUpiId(e.target.value);
              setIsVerified(false);
            }}
            className={isVerified ? "border-green-500" : ""}
          />
          <Button 
            onClick={handleVerify} 
            disabled={isVerifying || !upiId || isVerified}
            variant="outline"
            className="whitespace-nowrap"
          >
            {isVerifying ? "Verifying..." : isVerified ? "Verified ✓" : "Verify UPI"}
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          Format example: yourname@okicici or yourname@okhdfc
        </p>
      </div>
      
      <Button 
        onClick={handlePayViaUPI} 
        disabled={!isVerified || isProcessing}
        className="w-full bg-anime-red hover:bg-red-600"
      >
        {isProcessing ? "Processing Payment..." : "Pay via UPI App"}
      </Button>
      
      <div className="bg-muted/50 p-3 rounded-md mt-2">
        <p className="text-sm text-muted-foreground">
          You'll receive a payment request notification on your UPI app (Google Pay, PhonePe, Paytm, etc.). 
          Please approve the request to complete your payment.
        </p>
      </div>
      
      <div className="flex gap-2 justify-center mt-3">
        <img src="/gpay-logo.png" alt="Google Pay" className="h-6 object-contain opacity-70" />
        <img src="/phonepe-logo.png" alt="PhonePe" className="h-6 object-contain opacity-70" />
        <img src="/paytm-logo.png" alt="Paytm" className="h-6 object-contain opacity-70" />
      </div>
    </div>
  );
}
