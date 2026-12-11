
import { useState } from "react";
import { FileEdit, FileX, FilePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { ProductForm } from "./ProductForm";
import { Product } from "@/data/products";

export function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([
    { id: "PRD001", name: "One Piece Vol. 1", description: "The first volume of the One Piece manga series.", category: "manga", price: 9.99, stock: 23, imageUrl: "https://m.media-amazon.com/images/I/81aLbikNn9L.jpg", rating: 4.5, isNew: false, featured: true },
    { id: "PRD002", name: "Naruto Shippuden Figure", description: "High-quality Naruto figure.", category: "figures", price: 24.99, stock: 12, imageUrl: "https://m.media-amazon.com/images/I/619TqEmyuhL._AC_SL1100_.jpg", rating: 4.7, isNew: true, featured: false },
    { id: "PRD003", name: "Attack on Titan Poster", description: "Official Attack on Titan wall poster.", category: "accessories", price: 14.99, stock: 34, imageUrl: "https://m.media-amazon.com/images/I/71LrLUPVthL._AC_SL1500_.jpg", rating: 4.2, isNew: false, featured: false },
    { id: "PRD004", name: "My Hero Academia T-Shirt", description: "Cotton T-shirt with MHA design.", category: "clothing", price: 19.99, stock: 8, imageUrl: "https://m.media-amazon.com/images/I/61cq7qCAvWL._AC_UL1024_.jpg", rating: 4.6, isNew: true, featured: true },
    { id: "PRD005", name: "Death Note Complete Box Set", description: "Complete Death Note manga collection.", category: "manga", price: 129.99, stock: 5, imageUrl: "https://m.media-amazon.com/images/I/81ZvbYuRcOL.jpg", rating: 4.9, isNew: false, featured: false },
    { id: "PRD006", name: "Demon Slayer Keychain", description: "Demon Slayer character keychain.", category: "accessories", price: 7.99, stock: 45, imageUrl: "https://m.media-amazon.com/images/I/81RN6SybuLL._AC_SL1500_.jpg", rating: 4.3, isNew: true, featured: false },
  ]);
  
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isFormDialogOpen, setIsFormDialogOpen] = useState(false);
  const [currentProductId, setCurrentProductId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  
  const { toast } = useToast();

  const handleOpenProductForm = (productId?: string) => {
    setCurrentProductId(productId || null);
    setIsFormDialogOpen(true);
  };

  const handleDelete = (productId: string) => {
    setCurrentProductId(productId);
    setIsDeleteDialogOpen(true);
  };

  const getCurrentProduct = () => {
    if (!currentProductId) return null;
    return products.find(product => product.id === currentProductId) || null;
  };

  const confirmDelete = () => {
    if (currentProductId) {
      setProducts(products.filter(product => product.id !== currentProductId));
      toast({
        title: "Product deleted",
        description: `Product ${currentProductId} has been removed`,
      });
      setIsDeleteDialogOpen(false);
      setCurrentProductId(null);
    }
  };

  const handleSaveProduct = (productData: Partial<Product>) => {
    setIsLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      if (currentProductId) {
        // Updating existing product
        setProducts(products.map(product => 
          product.id === currentProductId ? { ...product, ...productData } : product
        ));
      } else {
        // Creating new product
        const newProduct: Product = {
          id: `PRD${String(Math.floor(Math.random() * 10000)).padStart(3, '0')}`,
          name: productData.name || '',
          description: productData.description || '',
          price: productData.price || 0,
          imageUrl: productData.imageUrl || '',
          category: productData.category || 'manga',
          rating: productData.rating || 4.5,
          stock: productData.stock || 0,
          isNew: productData.isNew || false,
          featured: productData.featured || false,
        };
        
        setProducts([...products, newProduct]);
      }
      
      setIsLoading(false);
      setIsFormDialogOpen(false);
      setCurrentProductId(null);
    }, 1000);
  };

  const getStockStatus = (stock: number) => {
    if (stock <= 0) return { label: "Out of Stock", color: "bg-red-600" };
    if (stock < 10) return { label: "Low Stock", color: "bg-yellow-600" };
    return { label: "In Stock", color: "bg-green-600" };
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Products</h1>
        <Button 
          className="bg-anime-red hover:bg-red-600"
          onClick={() => handleOpenProductForm()}
        >
          <FilePlus className="mr-2 h-4 w-4" />
          Add New Product
        </Button>
      </div>
      
      <div className="bg-background/30 backdrop-blur-sm border border-border rounded-lg shadow-lg overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">Image</TableHead>
              <TableHead>Product</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((product) => {
              const stockStatus = getStockStatus(product.stock);
              
              return (
                <TableRow key={product.id}>
                  <TableCell>
                    <div className="h-10 w-10 rounded-md overflow-hidden bg-muted">
                      {product.imageUrl ? (
                        <img 
                          src={product.imageUrl} 
                          alt={product.name} 
                          className="h-full w-full object-cover"
                        />
                      ) : null}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="font-medium">{product.name}</div>
                    <div className="text-xs text-muted-foreground">ID: {product.id}</div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="capitalize">
                      {product.category}
                    </Badge>
                  </TableCell>
                  <TableCell>${product.price.toFixed(2)}</TableCell>
                  <TableCell>
                    <Badge className={`${stockStatus.color}`}>
                      {stockStatus.label} ({product.stock})
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => handleOpenProductForm(product.id)}
                      >
                        <FileEdit className="h-4 w-4" />
                        <span className="sr-only">Edit</span>
                      </Button>
                      <Button 
                        variant="destructive" 
                        size="sm"
                        onClick={() => handleDelete(product.id)}
                      >
                        <FileX className="h-4 w-4" />
                        <span className="sr-only">Delete</span>
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      {/* Product Form Dialog */}
      <Dialog open={isFormDialogOpen} onOpenChange={setIsFormDialogOpen}>
        <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {currentProductId ? "Edit Product" : "Add New Product"}
            </DialogTitle>
          </DialogHeader>
          <ProductForm 
            product={getCurrentProduct() || undefined}
            onSubmit={handleSaveProduct}
            isLoading={isLoading}
          />
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Deletion</DialogTitle>
          </DialogHeader>
          <p className="text-muted-foreground">
            Are you sure you want to delete this product? This action cannot be undone.
          </p>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={confirmDelete}>
              Delete
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
