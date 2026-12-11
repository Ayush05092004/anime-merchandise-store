import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { CreditCard } from "lucide-react";

interface CardPaymentProps {
  onPayment: () => void;
  isProcessing: boolean;
}

export function CardPayment({ onPayment, isProcessing }: CardPaymentProps) {
  const [cardData, setCardData] = useState({
    cardholderName: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    saveCard: false
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 16);
    let formattedValue = '';
    
    for (let i = 0; i < digits.length; i++) {
      if (i > 0 && i % 4 === 0) {
        formattedValue += ' ';
      }
      formattedValue += digits[i];
    }
    
    return formattedValue;
  };
  
  const formatExpiryDate = (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 4);
    if (digits.length > 2) {
      return `${digits.slice(0, 2)}/${digits.slice(2)}`;
    }
    return digits;
  };
  
  // Luhn algorithm for card validation
  const validateCardNumber = (number: string) => {
    const digits = number.replace(/\D/g, '');
    if (digits.length < 13 || digits.length > 19) return false;
    
    let sum = 0;
    let shouldDouble = false;
    
    for (let i = digits.length - 1; i >= 0; i--) {
      let digit = parseInt(digits.charAt(i));
      
      if (shouldDouble) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      
      sum += digit;
      shouldDouble = !shouldDouble;
    }
    
    return sum % 10 === 0;
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    let formattedValue = value;
    
    if (name === 'cardNumber') {
      formattedValue = formatCardNumber(value);
    } else if (name === 'expiryDate') {
      formattedValue = formatExpiryDate(value);
    } else if (name === 'cvv') {
      formattedValue = value.replace(/\D/g, '').slice(0, 4);
    }
    
    setCardData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : formattedValue
    }));
    
    // Clear error message for this field if exists
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };
  
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!cardData.cardholderName.trim()) {
      newErrors.cardholderName = 'Cardholder name is required';
    }
    
    const cardNumber = cardData.cardNumber.replace(/\s/g, '');
    if (!cardNumber) {
      newErrors.cardNumber = 'Card number is required';
    } else if (!validateCardNumber(cardNumber)) {
      newErrors.cardNumber = 'Invalid card number';
    }
    
    if (!cardData.expiryDate) {
      newErrors.expiryDate = 'Expiry date is required';
    } else {
      const [month, year] = cardData.expiryDate.split('/');
      const currentYear = new Date().getFullYear() % 100;
      const currentMonth = new Date().getMonth() + 1;
      
      const expiryMonth = parseInt(month, 10);
      const expiryYear = parseInt(year, 10);
      
      if (isNaN(expiryMonth) || isNaN(expiryYear) || expiryMonth < 1 || expiryMonth > 12) {
        newErrors.expiryDate = 'Invalid expiry date';
      } else if (expiryYear < currentYear || (expiryYear === currentYear && expiryMonth < currentMonth)) {
        newErrors.expiryDate = 'Card has expired';
      }
    }
    
    if (!cardData.cvv) {
      newErrors.cvv = 'CVV is required';
    } else if (cardData.cvv.length < 3) {
      newErrors.cvv = 'CVV is invalid';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      // Call onPayment without any arguments
      onPayment();
    }
  };
  
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="cardholderName">Cardholder Name</Label>
        <Input
          id="cardholderName"
          name="cardholderName"
          placeholder="Name on card"
          value={cardData.cardholderName}
          onChange={handleInputChange}
          className={errors.cardholderName ? "border-destructive" : ""}
        />
        {errors.cardholderName && (
          <p className="text-xs text-destructive">{errors.cardholderName}</p>
        )}
      </div>
      
      <div className="space-y-2">
        <Label htmlFor="cardNumber">Card Number</Label>
        <div className="relative">
          <Input
            id="cardNumber"
            name="cardNumber"
            placeholder="1234 5678 9012 3456"
            value={cardData.cardNumber}
            onChange={handleInputChange}
            className={`pl-10 ${errors.cardNumber ? "border-destructive" : ""}`}
          />
          <CreditCard className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        </div>
        {errors.cardNumber && (
          <p className="text-xs text-destructive">{errors.cardNumber}</p>
        )}
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="expiryDate">Expiry Date</Label>
          <Input
            id="expiryDate"
            name="expiryDate"
            placeholder="MM/YY"
            value={cardData.expiryDate}
            onChange={handleInputChange}
            className={errors.expiryDate ? "border-destructive" : ""}
          />
          {errors.expiryDate && (
            <p className="text-xs text-destructive">{errors.expiryDate}</p>
          )}
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="cvv">CVV</Label>
          <Input
            id="cvv"
            name="cvv"
            placeholder="123"
            value={cardData.cvv}
            onChange={handleInputChange}
            className={errors.cvv ? "border-destructive" : ""}
          />
          {errors.cvv && (
            <p className="text-xs text-destructive">{errors.cvv}</p>
          )}
        </div>
      </div>
      
      <div className="flex items-center space-x-2">
        <Checkbox 
          id="saveCard" 
          name="saveCard"
          checked={cardData.saveCard}
          onCheckedChange={(checked) => 
            setCardData(prev => ({ ...prev, saveCard: !!checked }))
          }
        />
        <label
          htmlFor="saveCard"
          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
        >
          Save card for future payments
        </label>
      </div>
      
      <div className="flex gap-2 justify-center mt-3">
        <img src="/visa-logo.png" alt="Visa" className="h-6 object-contain opacity-70" />
        <img src="/mastercard-logo.png" alt="Mastercard" className="h-6 object-contain opacity-70" />
        <img src="/rupay-logo.png" alt="RuPay" className="h-6 object-contain opacity-70" />
      </div>
      
      <Button 
        type="submit" 
        disabled={isProcessing}
        className="w-full bg-anime-red hover:bg-red-600"
      >
        {isProcessing ? "Processing Payment..." : "Pay Now"}
      </Button>
    </form>
  );
}
