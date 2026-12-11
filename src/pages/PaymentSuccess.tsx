
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { CheckCircle, Mail, Loader2 } from "lucide-react";
import { toast } from "sonner";

const PaymentSuccess = () => {
  const [emailStatus, setEmailStatus] = useState<"sending" | "sent" | "error">("sending");

  useEffect(() => {
    // Simulate email sending with a short delay
    const timer = setTimeout(() => {
      console.log("Email invoice sent to koushikprathu16@gmail.com");
      setEmailStatus("sent");
      toast.success("Invoice email sent successfully!");
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-16">
        <div className="container px-4 mx-auto md:px-6 py-10">
          <div className="max-w-md mx-auto text-center">
            <div className="rounded-full h-20 w-20 bg-green-500/20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-10 w-10 text-green-500" />
            </div>
            
            <h1 className="text-3xl font-bold mb-4">Payment Successful!</h1>
            <p className="text-muted-foreground mb-8">
              Thank you for your purchase. Your order has been confirmed and will be shipped soon.
              You will receive an email confirmation shortly.
            </p>
            
            <div className="bg-card border border-border rounded-lg p-6 mb-8">
              <h2 className="text-lg font-semibold mb-2">Order Details</h2>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-muted-foreground">Order Number:</span>
                <span className="font-medium">BANKAI-{Math.floor(10000000 + Math.random() * 90000000)}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-muted-foreground">Date:</span>
                <span className="font-medium">{new Date().toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-muted-foreground">Status:</span>
                <span className="font-medium text-green-500">Confirmed</span>
              </div>
            </div>
            
            <div className={`bg-blue-950/30 border border-blue-900 rounded-lg p-5 mb-8 flex items-center ${emailStatus === "sending" ? "animate-pulse" : ""}`}>
              {emailStatus === "sending" ? (
                <>
                  <Loader2 className="h-6 w-6 text-blue-400 mr-3 flex-shrink-0 animate-spin" />
                  <p className="text-sm text-left text-blue-100">
                    Sending invoice to <span className="font-semibold">koushikprathu16@gmail.com</span>...
                  </p>
                </>
              ) : emailStatus === "sent" ? (
                <>
                  <Mail className="h-6 w-6 text-blue-400 mr-3 flex-shrink-0" />
                  <p className="text-sm text-left text-blue-100">
                    Invoice has been sent to <span className="font-semibold">koushikprathu16@gmail.com</span> with your order details.
                  </p>
                </>
              ) : (
                <>
                  <Mail className="h-6 w-6 text-red-400 mr-3 flex-shrink-0" />
                  <p className="text-sm text-left text-red-100">
                    There was an issue sending your invoice. Please check your order history for details.
                  </p>
                </>
              )}
            </div>
            
            <div className="space-y-4">
              <Button asChild className="w-full bg-anime-red hover:bg-red-600">
                <Link to="/orders">Track Your Order</Link>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <Link to="/products">Continue Shopping</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PaymentSuccess;
