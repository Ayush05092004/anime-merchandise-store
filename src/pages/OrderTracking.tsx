
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Package, PackageCheck, PackageOpen } from "lucide-react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface Order {
  id: string;
  date: string;
  total: number;
  items: number;
  status: "processing" | "shipped" | "delivered";
}

const OrderTracking = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();
  
  useEffect(() => {
    // Simulate fetching orders from API
    setTimeout(() => {
      const savedOrders = localStorage.getItem("user-orders");
      if (savedOrders) {
        setOrders(JSON.parse(savedOrders));
      } else {
        // Demo orders if none exist
        const demoOrders = [
          {
            id: "ORD-" + Math.floor(Math.random() * 10000),
            date: new Date().toLocaleDateString(),
            total: 89.97,
            items: 3,
            status: "delivered"
          },
          {
            id: "ORD-" + Math.floor(Math.random() * 10000),
            date: new Date().toLocaleDateString(),
            total: 59.99,
            items: 2,
            status: "shipped"
          },
          {
            id: "ORD-" + Math.floor(Math.random() * 10000),
            date: new Date().toLocaleDateString(),
            total: 24.99,
            items: 1,
            status: "processing"
          }
        ] as Order[];
        
        setOrders(demoOrders);
        localStorage.setItem("user-orders", JSON.stringify(demoOrders));
      }
      setLoading(false);
    }, 1000);
  }, []);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "processing":
        return <Package className="mr-2 h-4 w-4" />;
      case "shipped":
        return <PackageOpen className="mr-2 h-4 w-4" />;
      case "delivered":
        return <PackageCheck className="mr-2 h-4 w-4" />;
      default:
        return <Package className="mr-2 h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "processing":
        return "bg-yellow-600 hover:bg-yellow-700";
      case "shipped":
        return "bg-blue-600 hover:bg-blue-700";
      case "delivered":
        return "bg-green-600 hover:bg-green-700";
      default:
        return "bg-gray-600 hover:bg-gray-700";
    }
  };

  const handleViewDetails = (orderId: string) => {
    toast({
      title: "Order Details",
      description: `Viewing details for order ${orderId}`,
    });
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow pt-24 pb-16">
        <div className="container mx-auto px-4 md:px-6">
          <h1 className="text-3xl font-bold mb-6">My Orders</h1>
          
          {loading ? (
            <div className="flex justify-center items-center h-60">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-anime-red"></div>
            </div>
          ) : orders.length > 0 ? (
            <div className="bg-background/30 backdrop-blur-sm border border-border rounded-lg shadow-lg overflow-hidden">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Order ID</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">{order.id}</TableCell>
                      <TableCell>{order.date}</TableCell>
                      <TableCell>{order.items}</TableCell>
                      <TableCell>${order.total.toFixed(2)}</TableCell>
                      <TableCell>
                        <Badge className={`flex items-center w-fit ${getStatusColor(order.status)}`}>
                          {getStatusIcon(order.status)}
                          <span className="capitalize">{order.status}</span>
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleViewDetails(order.id)}
                        >
                          View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <div className="text-center py-16 bg-background/30 backdrop-blur-sm border border-border rounded-lg">
              <h3 className="text-xl font-medium mb-4">No orders found</h3>
              <p className="text-muted-foreground mb-8">You haven't placed any orders yet.</p>
              <Button className="bg-anime-red hover:bg-red-600">
                <Link to="/products">Start Shopping</Link>
              </Button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default OrderTracking;
