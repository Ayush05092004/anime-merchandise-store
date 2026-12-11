
import { useState } from "react";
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

interface Order {
  id: string;
  customer: string;
  email: string;
  date: string;
  items: number;
  total: number;
  status: "processing" | "shipped" | "delivered";
}

export function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([
    {
      id: "ORD-8721",
      customer: "Alex Johnson",
      email: "alex@example.com",
      date: "2025-04-27",
      items: 3,
      total: 89.97,
      status: "processing"
    },
    {
      id: "ORD-9641",
      customer: "Maria Garcia",
      email: "maria@example.com",
      date: "2025-04-24",
      items: 2,
      total: 49.98,
      status: "shipped"
    },
    {
      id: "ORD-3547",
      customer: "Taro Yamada",
      email: "taro@example.com",
      date: "2025-04-20",
      items: 5,
      total: 124.95,
      status: "delivered"
    },
    {
      id: "ORD-2189",
      customer: "Emma Wilson",
      email: "emma@example.com",
      date: "2025-04-18",
      items: 1,
      total: 29.99,
      status: "delivered"
    }
  ]);
  
  const { toast } = useToast();

  const handleStatusChange = (orderId: string, newStatus: "processing" | "shipped" | "delivered") => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
    
    toast({
      title: "Order status updated",
      description: `Order ${orderId} status changed to ${newStatus}`,
    });
  };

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
        return "bg-yellow-600";
      case "shipped":
        return "bg-blue-600";
      case "delivered":
        return "bg-green-600";
      default:
        return "bg-gray-600";
    }
  };

  const viewOrderDetails = (orderId: string) => {
    toast({
      title: "Order Details",
      description: `Viewing details for order ${orderId}`,
    });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Orders</h1>
      
      <div className="bg-background/30 backdrop-blur-sm border border-border rounded-lg shadow-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Order ID</TableHead>
              <TableHead>Customer</TableHead>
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
                <TableCell>
                  <div>
                    <p>{order.customer}</p>
                    <p className="text-xs text-muted-foreground">{order.email}</p>
                  </div>
                </TableCell>
                <TableCell>{order.date}</TableCell>
                <TableCell>{order.items}</TableCell>
                <TableCell>${order.total.toFixed(2)}</TableCell>
                <TableCell>
                  <Select 
                    defaultValue={order.status} 
                    onValueChange={(value: "processing" | "shipped" | "delivered") => 
                      handleStatusChange(order.id, value)
                    }
                  >
                    <SelectTrigger className="w-[130px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="processing">
                        <div className="flex items-center">
                          <Package className="mr-2 h-4 w-4" />
                          <span>Processing</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="shipped">
                        <div className="flex items-center">
                          <PackageOpen className="mr-2 h-4 w-4" />
                          <span>Shipped</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="delivered">
                        <div className="flex items-center">
                          <PackageCheck className="mr-2 h-4 w-4" />
                          <span>Delivered</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell className="text-right">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => viewOrderDetails(order.id)}
                  >
                    View Details
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
