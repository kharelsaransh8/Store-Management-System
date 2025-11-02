import { useState, useMemo } from "react";
import { Product, InsertProduct } from "@shared/schema";
import { productStorage } from "@/lib/storage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ProductFormDialog } from "@/components/product-form-dialog";
import { DeleteConfirmationDialog } from "@/components/delete-confirmation-dialog";
import { ThemeToggle } from "@/components/theme-toggle";
import { useToast } from "@/hooks/use-toast";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Package,
  ArrowUpDown,
  TrendingUp,
  DollarSign,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

type SortField = "name" | "quantity" | "price";
type SortOrder = "asc" | "desc";

export default function Inventory() {
  const [products, setProducts] = useState<Product[]>(productStorage.getAll());
  const [searchQuery, setSearchQuery] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | undefined>();
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);
  const [sortField, setSortField] = useState<SortField>("name");
  const [sortOrder, setSortOrder] = useState<SortOrder>("asc");
  const { toast } = useToast();

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products.filter((product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    filtered.sort((a, b) => {
      let comparison = 0;
      if (sortField === "name") {
        comparison = a.name.localeCompare(b.name);
      } else if (sortField === "quantity") {
        comparison = a.quantity - b.quantity;
      } else if (sortField === "price") {
        comparison = a.price - b.price;
      }
      return sortOrder === "asc" ? comparison : -comparison;
    });

    return filtered;
  }, [products, searchQuery, sortField, sortOrder]);

  const totalProducts = products.length;
  const totalStockValue = products.reduce(
    (sum, p) => sum + p.price * p.quantity,
    0
  );

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  const handleAddProduct = (data: InsertProduct) => {
    const newProduct = productStorage.create(data);
    setProducts(productStorage.getAll());
    setIsFormOpen(false);
    toast({
      title: "Product added",
      description: `${newProduct.name} has been added to inventory.`,
    });
  };

  const handleEditProduct = (data: InsertProduct) => {
    if (!editingProduct) return;
    productStorage.update(editingProduct.id, data);
    setProducts(productStorage.getAll());
    setIsFormOpen(false);
    setEditingProduct(undefined);
    toast({
      title: "Product updated",
      description: `${data.name} has been updated successfully.`,
    });
  };

  const handleDeleteProduct = () => {
    if (!deletingProduct) return;
    productStorage.delete(deletingProduct.id);
    setProducts(productStorage.getAll());
    setIsDeleteOpen(false);
    toast({
      title: "Product deleted",
      description: `${deletingProduct.name} has been removed from inventory.`,
      variant: "destructive",
    });
    setDeletingProduct(null);
  };

  const openEditDialog = (product: Product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const openDeleteDialog = (product: Product) => {
    setDeletingProduct(product);
    setIsDeleteOpen(true);
  };

  const openAddDialog = () => {
    setEditingProduct(undefined);
    setIsFormOpen(true);
  };

  const getStockBadge = (quantity: number) => {
    if (quantity === 0) {
      return (
        <Badge variant="destructive" className="text-xs">
          Out of Stock
        </Badge>
      );
    } else if (quantity < 10) {
      return (
        <Badge variant="secondary" className="text-xs bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200">
          Low Stock
        </Badge>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary">
              <Package className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-semibold text-foreground">
                Nepthaya Store
              </h1>
              <p className="text-xs text-muted-foreground">
                Inventory Management
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden items-center gap-6 sm:flex">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded bg-accent">
                  <TrendingUp className="h-4 w-4 text-accent-foreground" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Products</p>
                  <p className="text-sm font-semibold" data-testid="text-total-products">
                    {totalProducts}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded bg-accent">
                  <DollarSign className="h-4 w-4 text-accent-foreground" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Stock Value</p>
                  <p className="text-sm font-mono font-semibold" data-testid="text-stock-value">
                    ${totalStockValue.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Button
              onClick={openAddDialog}
              className="gap-2"
              data-testid="button-add-product"
            >
              <Plus className="h-4 w-4" />
              Add Product
            </Button>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
              data-testid="input-search"
            />
          </div>
        </div>

        {filteredAndSortedProducts.length === 0 ? (
          <div className="flex min-h-[400px] flex-col items-center justify-center rounded-md border border-dashed p-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
              <Package className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="mt-4 text-lg font-semibold">
              {searchQuery ? "No products found" : "No products yet"}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {searchQuery
                ? "Try adjusting your search query"
                : "Add your first product to get started"}
            </p>
            {!searchQuery && (
              <Button
                onClick={openAddDialog}
                className="mt-4 gap-2"
                data-testid="button-add-product-empty"
              >
                <Plus className="h-4 w-4" />
                Add Product
              </Button>
            )}
          </div>
        ) : (
          <div className="rounded-md border bg-card">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-[40%]">
                    <button
                      onClick={() => handleSort("name")}
                      className="flex items-center gap-1 font-medium hover:text-foreground"
                      data-testid="button-sort-name"
                    >
                      Product Name
                      <ArrowUpDown className="h-4 w-4" />
                    </button>
                  </TableHead>
                  <TableHead className="w-[20%]">
                    <button
                      onClick={() => handleSort("quantity")}
                      className="flex items-center gap-1 font-medium hover:text-foreground"
                      data-testid="button-sort-quantity"
                    >
                      Stock Quantity
                      <ArrowUpDown className="h-4 w-4" />
                    </button>
                  </TableHead>
                  <TableHead className="w-[20%]">
                    <button
                      onClick={() => handleSort("price")}
                      className="flex items-center gap-1 font-medium hover:text-foreground"
                      data-testid="button-sort-price"
                    >
                      Price
                      <ArrowUpDown className="h-4 w-4" />
                    </button>
                  </TableHead>
                  <TableHead className="w-[20%] text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredAndSortedProducts.map((product) => (
                  <TableRow key={product.id} className="hover-elevate" data-testid={`row-product-${product.id}`}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <span data-testid={`text-product-name-${product.id}`}>{product.name}</span>
                        {getStockBadge(product.quantity)}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-mono" data-testid={`text-product-quantity-${product.id}`}>
                        {product.quantity}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="font-mono" data-testid={`text-product-price-${product.id}`}>
                        ${product.price.toFixed(2)}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openEditDialog(product)}
                          data-testid={`button-edit-${product.id}`}
                        >
                          <Pencil className="h-4 w-4" />
                          <span className="sr-only">Edit</span>
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => openDeleteDialog(product)}
                          data-testid={`button-delete-${product.id}`}
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                          <span className="sr-only">Delete</span>
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </main>

      <ProductFormDialog
        open={isFormOpen}
        onOpenChange={setIsFormOpen}
        onSubmit={editingProduct ? handleEditProduct : handleAddProduct}
        product={editingProduct}
      />

      <DeleteConfirmationDialog
        open={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        onConfirm={handleDeleteProduct}
        product={deletingProduct}
      />
    </div>
  );
}
