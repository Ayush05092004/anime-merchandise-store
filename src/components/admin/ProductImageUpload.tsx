
import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ImagePlus, Trash2, Image } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface ProductImageUploadProps {
  onImageChange: (imageUrl: string) => void;
  initialImage?: string;
}

export function ProductImageUpload({ onImageChange, initialImage }: ProductImageUploadProps) {
  const [imagePreview, setImagePreview] = useState<string | null>(initialImage || null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.match('image.*')) {
      toast({
        title: "Invalid file type",
        description: "Please select an image file (JPEG, PNG, etc.)",
        variant: "destructive",
      });
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Image file must be less than 5MB",
        variant: "destructive",
      });
      return;
    }

    // Simulate upload process
    setIsUploading(true);

    const reader = new FileReader();
    reader.onloadend = () => {
      // In a real app, you would upload to a server/cloud storage here
      // and get back a URL to the uploaded image
      setTimeout(() => {
        const imageUrl = reader.result as string;
        setImagePreview(imageUrl);
        onImageChange(imageUrl);
        setIsUploading(false);
        
        toast({
          title: "Image uploaded",
          description: "Product image was successfully uploaded",
        });
      }, 1000); // Simulate network delay
    };
    reader.readAsDataURL(file);
  };

  const triggerFileInput = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const removeImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    onImageChange("");
    
    toast({
      title: "Image removed",
      description: "Product image was removed",
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <h3 className="text-lg font-medium">Product Image</h3>
        <div className="flex-1 h-px bg-border"></div>
      </div>
      
      {imagePreview ? (
        <div className="relative aspect-square w-full max-w-[300px] rounded-md overflow-hidden border border-border">
          <img
            src={imagePreview}
            alt="Product preview"
            className="w-full h-full object-cover"
          />
          <Button
            variant="destructive"
            size="icon"
            className="absolute top-2 right-2 rounded-full opacity-90 hover:opacity-100"
            onClick={removeImage}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <div
          className="flex flex-col items-center justify-center gap-3 border-2 border-dashed border-border rounded-md p-6 cursor-pointer hover:bg-accent/50 transition-colors aspect-square w-full max-w-[300px]"
          onClick={triggerFileInput}
        >
          <Image className="h-12 w-12 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">
            Click to upload product image
          </p>
          <p className="text-xs text-muted-foreground">
            JPEG, PNG or GIF (max. 5MB)
          </p>
        </div>
      )}
      
      <Input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleFileSelect}
        className="hidden"
        disabled={isUploading}
      />
      
      <div className="flex gap-2">
        <Button
          type="button"
          variant="outline"
          onClick={triggerFileInput}
          disabled={isUploading}
          className="flex items-center gap-2"
        >
          <ImagePlus className="h-4 w-4" />
          {imagePreview ? "Change Image" : "Upload Image"}
        </Button>
        
        {imagePreview && (
          <Button
            type="button"
            variant="destructive"
            onClick={removeImage}
            disabled={isUploading}
            className="flex items-center gap-2"
          >
            <Trash2 className="h-4 w-4" />
            Remove
          </Button>
        )}
      </div>
    </div>
  );
}
