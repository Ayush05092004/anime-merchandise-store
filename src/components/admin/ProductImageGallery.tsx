
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ProductImageUpload } from "./ProductImageUpload";
import { Plus, X } from "lucide-react";

interface ProductImageGalleryProps {
  images: string[];
  onChange: (images: string[]) => void;
  maxImages?: number;
}

export function ProductImageGallery({
  images = [],
  onChange,
  maxImages = 5
}: ProductImageGalleryProps) {
  const [activeImageIndex, setActiveImageIndex] = useState<number | null>(
    images.length > 0 ? 0 : null
  );

  const handleImageChange = (url: string, index: number) => {
    const newImages = [...images];
    if (url) {
      newImages[index] = url;
    } else {
      newImages.splice(index, 1);
      // Update active index if needed
      if (activeImageIndex === index) {
        setActiveImageIndex(newImages.length > 0 ? 0 : null);
      } else if (activeImageIndex! > index) {
        setActiveImageIndex(activeImageIndex! - 1);
      }
    }
    onChange(newImages);
  };

  const addNewImage = () => {
    const newImages = [...images, ""];
    onChange(newImages);
    setActiveImageIndex(newImages.length - 1);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4">
        <h3 className="text-xl font-semibold">Product Images</h3>
        <div className="flex flex-wrap gap-3">
          {images.map((url, index) => (
            <div
              key={index}
              className={`relative cursor-pointer border-2 rounded-md overflow-hidden w-20 h-20 ${
                activeImageIndex === index
                  ? "border-anime-red"
                  : "border-transparent"
              }`}
              onClick={() => setActiveImageIndex(index)}
            >
              {url ? (
                <img
                  src={url}
                  alt={`Product image ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-muted">
                  <Plus className="h-6 w-6 text-muted-foreground" />
                </div>
              )}
              <Button
                variant="destructive"
                size="icon"
                className="absolute -top-1 -right-1 h-5 w-5 rounded-full opacity-90 hover:opacity-100"
                onClick={(e) => {
                  e.stopPropagation();
                  handleImageChange("", index);
                }}
              >
                <X className="h-3 w-3" />
              </Button>
            </div>
          ))}

          {images.length < maxImages && (
            <Button
              variant="outline"
              className="w-20 h-20 flex items-center justify-center"
              onClick={addNewImage}
            >
              <Plus className="h-6 w-6" />
            </Button>
          )}
        </div>
      </div>

      <div className="bg-card/50 rounded-lg border border-border p-4">
        {activeImageIndex !== null ? (
          <ProductImageUpload
            initialImage={images[activeImageIndex]}
            onImageChange={(url) => handleImageChange(url, activeImageIndex)}
          />
        ) : (
          <div className="text-center py-8">
            <p className="text-muted-foreground mb-4">No images selected</p>
            <Button onClick={addNewImage}>Add Product Image</Button>
          </div>
        )}
      </div>
    </div>
  );
}
