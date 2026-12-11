
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";

export function AdminSettings() {
  const [settings, setSettings] = useState({
    storeName: "BANKAI-BOX",
    storeEmail: "contact@banbaibox.com",
    storeDescription: "Premium anime merchandise store featuring manga, figures, accessories, and clothing.",
    enableNotifications: true,
    enableGuestCheckout: true,
    maintenanceMode: false
  });
  
  const { toast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setSettings(prev => ({ ...prev, [name]: value }));
  };

  const handleToggle = (name: string, checked: boolean) => {
    setSettings(prev => ({ ...prev, [name]: checked }));
  };

  const handleSave = () => {
    // In a real app, this would save to a backend
    toast({
      title: "Settings saved",
      description: "Your store settings have been updated successfully",
    });
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Settings</h1>
      
      <div className="bg-background/30 backdrop-blur-sm border border-border rounded-lg shadow-lg p-6">
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-medium mb-4">General Settings</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <label htmlFor="storeName" className="text-sm font-medium">
                    Store Name
                  </label>
                  <Input
                    id="storeName"
                    name="storeName"
                    value={settings.storeName}
                    onChange={handleChange}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="storeEmail" className="text-sm font-medium">
                    Store Email
                  </label>
                  <Input
                    id="storeEmail"
                    name="storeEmail"
                    type="email"
                    value={settings.storeEmail}
                    onChange={handleChange}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="storeDescription" className="text-sm font-medium">
                  Store Description
                </label>
                <Textarea
                  id="storeDescription"
                  name="storeDescription"
                  value={settings.storeDescription}
                  onChange={handleChange}
                  rows={3}
                />
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="text-xl font-medium mb-4">Store Preferences</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Enable Email Notifications</p>
                  <p className="text-xs text-muted-foreground">
                    Send email notifications for orders and account updates
                  </p>
                </div>
                <Switch
                  checked={settings.enableNotifications}
                  onCheckedChange={(checked) => handleToggle("enableNotifications", checked)}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Enable Guest Checkout</p>
                  <p className="text-xs text-muted-foreground">
                    Allow customers to check out without creating an account
                  </p>
                </div>
                <Switch
                  checked={settings.enableGuestCheckout}
                  onCheckedChange={(checked) => handleToggle("enableGuestCheckout", checked)}
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Maintenance Mode</p>
                  <p className="text-xs text-muted-foreground">
                    Temporarily close the store for maintenance
                  </p>
                </div>
                <Switch
                  checked={settings.maintenanceMode}
                  onCheckedChange={(checked) => handleToggle("maintenanceMode", checked)}
                />
              </div>
            </div>
          </div>
          
          <div className="pt-4 flex justify-end">
            <Button onClick={handleSave} className="bg-anime-red hover:bg-red-600">
              Save Settings
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
