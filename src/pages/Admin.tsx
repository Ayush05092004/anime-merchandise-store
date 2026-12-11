
import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { LayoutDashboard, Package, Users, Settings, FileText, LogOut, UserPlus } from "lucide-react";
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AdminProducts } from "@/components/admin/AdminProducts";
import { AdminOrders } from "@/components/admin/AdminOrders";
import { AdminUsers } from "@/components/admin/AdminUsers";
import { AdminSettings } from "@/components/admin/AdminSettings";
import { AdminAddUser } from "@/components/admin/AdminAddUser";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

type TabType = "dashboard" | "products" | "orders" | "users" | "settings";

const Admin = () => {
  const [activeTab, setActiveTab] = useState<TabType>("dashboard");
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <AdminDashboard />;
      case "products":
        return <AdminProducts />;
      case "orders":
        return <AdminOrders />;
      case "users":
        return <AdminUsers />;
      case "settings":
        return <AdminSettings />;
      default:
        return <AdminDashboard />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="pt-16 flex-grow">
        <SidebarProvider defaultOpen={true}>
          <div className="flex min-h-[calc(100vh-4rem)] w-full">
            <Sidebar>
              <SidebarHeader>
                <div className="p-2">
                  <h2 className="text-xl font-bold">Admin Panel</h2>
                  {user && (
                    <div className="text-sm text-muted-foreground mt-1">
                      Logged in as {user.name}
                    </div>
                  )}
                </div>
              </SidebarHeader>
              <SidebarContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton 
                      isActive={activeTab === "dashboard"}
                      onClick={() => setActiveTab("dashboard")}
                      tooltip="Dashboard"
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      <span>Dashboard</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  
                  <SidebarMenuItem>
                    <SidebarMenuButton 
                      isActive={activeTab === "products"}
                      onClick={() => setActiveTab("products")}
                      tooltip="Products"
                    >
                      <FileText className="h-4 w-4" />
                      <span>Products</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  
                  <SidebarMenuItem>
                    <SidebarMenuButton 
                      isActive={activeTab === "orders"}
                      onClick={() => setActiveTab("orders")}
                      tooltip="Orders"
                    >
                      <Package className="h-4 w-4" />
                      <span>Orders</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  
                  <SidebarMenuItem>
                    <SidebarMenuButton 
                      isActive={activeTab === "users"}
                      onClick={() => setActiveTab("users")}
                      tooltip="Users"
                    >
                      <Users className="h-4 w-4" />
                      <span>Users</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  
                  <SidebarMenuItem>
                    <SidebarMenuButton 
                      isActive={activeTab === "settings"}
                      onClick={() => setActiveTab("settings")}
                      tooltip="Settings"
                    >
                      <Settings className="h-4 w-4" />
                      <span>Settings</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarContent>
              <SidebarFooter>
                <div className="p-4 space-y-4">
                  <Button 
                    onClick={handleLogout} 
                    variant="outline" 
                    className="w-full flex items-center gap-2"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </Button>
                  <p className="text-xs text-muted-foreground">BANKAI-BOX Admin v1.0</p>
                </div>
              </SidebarFooter>
            </Sidebar>
            <SidebarInset>
              <main className="w-full p-4">
                <SidebarTrigger className="mb-4" />
                {renderTabContent()}
              </main>
            </SidebarInset>
          </div>
        </SidebarProvider>
      </div>
      <Footer />
    </div>
  );
};

const AdminDashboard = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <AdminAddUser />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-background/30 backdrop-blur-sm border border-border rounded-lg p-6 shadow-lg">
          <h3 className="text-lg font-medium mb-2">Total Orders</h3>
          <p className="text-3xl font-bold">24</p>
          <p className="text-sm text-muted-foreground mt-2">+12% from last month</p>
        </div>
        
        <div className="bg-background/30 backdrop-blur-sm border border-border rounded-lg p-6 shadow-lg">
          <h3 className="text-lg font-medium mb-2">Total Revenue</h3>
          <p className="text-3xl font-bold">$2,156.00</p>
          <p className="text-sm text-muted-foreground mt-2">+8% from last month</p>
        </div>
        
        <div className="bg-background/30 backdrop-blur-sm border border-border rounded-lg p-6 shadow-lg">
          <h3 className="text-lg font-medium mb-2">Total Users</h3>
          <p className="text-3xl font-bold">42</p>
          <p className="text-sm text-muted-foreground mt-2">+15% from last month</p>
        </div>
        
        <div className="bg-background/30 backdrop-blur-sm border border-border rounded-lg p-6 shadow-lg">
          <h3 className="text-lg font-medium mb-2">Products</h3>
          <p className="text-3xl font-bold">18</p>
          <p className="text-sm text-muted-foreground mt-2">+4 new this month</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-background/30 backdrop-blur-sm border border-border rounded-lg p-6 shadow-lg">
          <h3 className="text-xl font-medium mb-4">Recent Orders</h3>
          <div className="space-y-4">
            {["ORD-8721", "ORD-9641", "ORD-3547"].map((orderId, index) => (
              <div key={orderId} className="flex justify-between items-center border-b border-border pb-2">
                <div>
                  <p className="font-medium">{orderId}</p>
                  <p className="text-sm text-muted-foreground">
                    {new Date(Date.now() - index * 86400000).toLocaleDateString()}
                  </p>
                </div>
                <Badge
                  className={
                    index === 0 
                      ? "bg-yellow-600" 
                      : index === 1 
                      ? "bg-blue-600" 
                      : "bg-green-600"
                  }
                >
                  {index === 0 ? "Processing" : index === 1 ? "Shipped" : "Delivered"}
                </Badge>
              </div>
            ))}
          </div>
        </div>
        
        <div className="bg-background/30 backdrop-blur-sm border border-border rounded-lg p-6 shadow-lg">
          <h3 className="text-xl font-medium mb-4">Top Selling Products</h3>
          <div className="space-y-4">
            {["One Piece Manga Collection", "Naruto Action Figure", "My Hero Academia T-Shirt"].map((product, index) => (
              <div key={product} className="flex justify-between items-center border-b border-border pb-2">
                <div>
                  <p className="font-medium">{product}</p>
                  <p className="text-sm text-muted-foreground">
                    {15 - index * 3} units sold
                  </p>
                </div>
                <p className="font-medium">${(29.99 - index * 5).toFixed(2)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
