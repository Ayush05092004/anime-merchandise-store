import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCart } from "@/contexts/CartContext";
import { Card, CardContent } from "@/components/ui/card";
import { sendOrderInvoice } from "@/utils/email";
import { toast } from "sonner";
import { PaymentSection } from "@/components/payment/PaymentSection";

// ✅ Define PaymentInfo type
type PaymentInfo = {
  method: string;
};

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
    phone: "",
    cardNumber: "",
    expiryDate: "",
    cvc: "",
    nameOnCard: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handlePaymentProcessing = (processing: boolean) => {
    setIsProcessing(processing);
    if (processing) {
      toast.info("Processing your payment...");
    }
  };

  // ✅ Now typed with PaymentInfo
  const handlePaymentComplete = async (paymentInfo: PaymentInfo) => {
    if (cartItems.length === 0) {
      navigate("/cart");
      return;
    }

    try {
      const orderId = `BANKAI-${Math.floor(10000000 + Math.random() * 90000000)}`;

      await sendOrderInvoice({
        email: "koushikprathu16@gmail.com",
        orderItems: cartItems,
        orderTotal: cartTotal,
        shippingDetails: {
          name: `${formData.firstName} ${formData.lastName}`,
          address: formData.address,
          city: formData.city,
          postalCode: formData.postalCode,
          country: formData.country,
          phone: formData.phone
        },
        orderId,
        orderDate: new Date().toISOString()
      });

      clearCart();
      toast.success(
        `Payment successful via ${paymentInfo.method?.toUpperCase() || "UNKNOWN"}! Email invoice sent to koushikprathu16@gmail.com`
      );
      navigate("/payment-success");
    } catch (error) {
      console.error("Error processing order:", error);
      toast.error("Error processing your order. Please try again.");
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-16">
        <div className="container px-4 mx-auto md:px-6 py-10">
          <h1 className="text-3xl font-bold mb-8">Checkout</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <form className="space-y-8">
                <Card>
                  <CardContent className="pt-6">
                    <h2 className="text-xl font-semibold mb-4">Shipping Information</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" required placeholder="Enter your first name" value={formData.firstName} onChange={handleChange} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" required placeholder="Enter your last name" value={formData.lastName} onChange={handleChange} />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" required placeholder="Enter your email address" value={formData.email} onChange={handleChange} />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                        <Label htmlFor="address">Street Address</Label>
                        <Input id="address" required placeholder="Enter your street address" value={formData.address} onChange={handleChange} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="city">City</Label>
                        <Input id="city" required placeholder="Enter your city" value={formData.city} onChange={handleChange} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="postalCode">Postal Code</Label>
                        <Input id="postalCode" required placeholder="Enter your postal code" value={formData.postalCode} onChange={handleChange} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="country">Country</Label>
                        <Input id="country" required placeholder="Enter your country" value={formData.country} onChange={handleChange} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input id="phone" required placeholder="Enter your phone number" value={formData.phone} onChange={handleChange} />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Payment Section - make sure to pass the required props here if needed */}
                <PaymentSection 
  onProcessing={handlePaymentProcessing}
  onComplete={handlePaymentComplete}
  formData={formData}
/>


              </form>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-20 bg-card border border-border p-6 rounded-lg">
                <h2 className="text-lg font-semibold mb-4">Order Summary</h2>

                <div className="max-h-64 overflow-y-auto divide-y divide-border mb-4">
                  {cartItems.map((item) => (
                    <div key={item.id} className="py-3 flex gap-3">
                      <div className="h-16 w-16 flex-shrink-0 rounded-md overflow-hidden bg-anime-darkgray">
                        <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium line-clamp-1">{item.name}</p>
                        <div className="flex justify-between mt-1">
                          <span className="text-xs text-muted-foreground">Qty: {item.quantity}</span>
                          <span className="text-xs font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal:</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping:</span>
                    <span>Free</span>
                  </div>
                  <div className="border-t border-border pt-3 flex justify-between font-semibold">
                    <span>Total:</span>
                    <span className="text-anime-red">${cartTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Checkout;
