
import { User } from "lucide-react";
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

interface User {
  id: string;
  name: string;
  email: string;
  joinDate: string;
  orders: number;
  role: "customer" | "admin";
}

export function AdminUsers() {
  const users: User[] = [
    {
      id: "USR001",
      name: "Alex Johnson",
      email: "alex@example.com",
      joinDate: "2025-01-15",
      orders: 5,
      role: "customer"
    },
    {
      id: "USR002",
      name: "Maria Garcia",
      email: "maria@example.com",
      joinDate: "2025-02-21",
      orders: 3,
      role: "customer"
    },
    {
      id: "USR003",
      name: "Taro Yamada",
      email: "taro@example.com",
      joinDate: "2025-03-10",
      orders: 8,
      role: "customer"
    },
    {
      id: "USR004",
      name: "Emma Wilson",
      email: "emma@example.com",
      joinDate: "2025-03-28",
      orders: 1,
      role: "customer"
    },
    {
      id: "USR005",
      name: "Admin User",
      email: "admin@banbaibox.com",
      joinDate: "2024-12-01",
      orders: 0,
      role: "admin"
    }
  ];
  
  const { toast } = useToast();

  const handleViewUser = (userId: string) => {
    toast({
      title: "User Profile",
      description: `Viewing profile for user ${userId}`,
    });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Users</h1>
      
      <div className="bg-background/30 backdrop-blur-sm border border-border rounded-lg shadow-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ID</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Join Date</TableHead>
              <TableHead>Orders</TableHead>
              <TableHead>Role</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell className="font-medium">{user.id}</TableCell>
                <TableCell>{user.name}</TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>{user.joinDate}</TableCell>
                <TableCell>{user.orders}</TableCell>
                <TableCell>
                  <Badge className={user.role === "admin" ? "bg-purple-600" : "bg-blue-600"}>
                    <User className="mr-1 h-3 w-3" />
                    <span className="capitalize">{user.role}</span>
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleViewUser(user.id)}
                  >
                    View Profile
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
