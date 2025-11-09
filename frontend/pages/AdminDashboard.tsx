import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Plus, Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/components/ui/use-toast";
import { formatPrice } from "../lib/utils";
import backend from "~backend/client";

export default function AdminDashboard() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [productDialogOpen, setProductDialogOpen] = useState(false);
  const [couponDialogOpen, setCouponDialogOpen] = useState(false);

  const [productForm, setProductForm] = useState({
    name: "",
    gender: "Men",
    category: "Tops",
    subCategory: "Half-Sleeve",
    price: "",
    discount: "0",
    image: "",
    description: "",
    stock: "",
    isNew: false,
    isBestseller: false,
  });

  const [couponForm, setCouponForm] = useState({
    code: "",
    discount: "",
    applicableTo: "Tops",
    expiry: "",
  });

  const { data: productsData } = useQuery({
    queryKey: ["products"],
    queryFn: () => backend.product.list({}),
  });

  const { data: couponsData } = useQuery({
    queryKey: ["coupons"],
    queryFn: () => backend.coupon.list(),
  });

  const createProductMutation = useMutation({
    mutationFn: backend.product.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      setProductDialogOpen(false);
      resetProductForm();
      toast({ title: "Product created successfully" });
    },
    onError: (error) => {
      console.error("Failed to create product:", error);
      toast({
        title: "Error",
        description: "Failed to create product",
        variant: "destructive",
      });
    },
  });

  const deleteProductMutation = useMutation({
    mutationFn: backend.product.deleteProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      toast({ title: "Product deleted successfully" });
    },
    onError: (error) => {
      console.error("Failed to delete product:", error);
      toast({
        title: "Error",
        description: "Failed to delete product",
        variant: "destructive",
      });
    },
  });

  const createCouponMutation = useMutation({
    mutationFn: backend.coupon.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["coupons"] });
      setCouponDialogOpen(false);
      resetCouponForm();
      toast({ title: "Coupon created successfully" });
    },
    onError: (error) => {
      console.error("Failed to create coupon:", error);
      toast({
        title: "Error",
        description: "Failed to create coupon",
        variant: "destructive",
      });
    },
  });

  const resetProductForm = () => {
    setProductForm({
      name: "",
      gender: "Men",
      category: "Tops",
      subCategory: "Half-Sleeve",
      price: "",
      discount: "0",
      image: "",
      description: "",
      stock: "",
      isNew: false,
      isBestseller: false,
    });
  };

  const resetCouponForm = () => {
    setCouponForm({
      code: "",
      discount: "",
      applicableTo: "Tops",
      expiry: "",
    });
  };

  const handleCreateProduct = () => {
    createProductMutation.mutate({
      name: productForm.name,
      gender: productForm.gender,
      category: productForm.category,
      subCategory: productForm.subCategory,
      price: parseFloat(productForm.price),
      discount: parseInt(productForm.discount),
      image: productForm.image,
      description: productForm.description,
      stock: parseInt(productForm.stock),
      isNew: productForm.isNew,
      isBestseller: productForm.isBestseller,
    });
  };

  const handleCreateCoupon = () => {
    createCouponMutation.mutate({
      code: couponForm.code,
      discount: parseInt(couponForm.discount),
      applicableTo: couponForm.applicableTo,
      expiry: new Date(couponForm.expiry),
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Products</CardTitle>
                <CardDescription>Manage your product catalog</CardDescription>
              </div>
              <Dialog open={productDialogOpen} onOpenChange={setProductDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" /> Add Product
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Add New Product</DialogTitle>
                    <DialogDescription>Create a new product in the catalog</DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Product Name</Label>
                        <Input
                          id="name"
                          value={productForm.name}
                          onChange={(e) =>
                            setProductForm({ ...productForm, name: e.target.value })
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="gender">Gender</Label>
                        <Select
                          value={productForm.gender}
                          onValueChange={(value) =>
                            setProductForm({ ...productForm, gender: value })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Men">Men</SelectItem>
                            <SelectItem value="Women">Women</SelectItem>
                            <SelectItem value="Boys">Boys</SelectItem>
                            <SelectItem value="Girls">Girls</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="category">Category</Label>
                        <Select
                          value={productForm.category}
                          onValueChange={(value) =>
                            setProductForm({ ...productForm, category: value })
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Tops">Tops</SelectItem>
                            <SelectItem value="Bottoms">Bottoms</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="subCategory">Sub Category</Label>
                        <Input
                          id="subCategory"
                          value={productForm.subCategory}
                          onChange={(e) =>
                            setProductForm({ ...productForm, subCategory: e.target.value })
                          }
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="price">Price (₹)</Label>
                        <Input
                          id="price"
                          type="number"
                          value={productForm.price}
                          onChange={(e) =>
                            setProductForm({ ...productForm, price: e.target.value })
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="discount">Discount (%)</Label>
                        <Input
                          id="discount"
                          type="number"
                          value={productForm.discount}
                          onChange={(e) =>
                            setProductForm({ ...productForm, discount: e.target.value })
                          }
                        />
                      </div>
                      <div>
                        <Label htmlFor="stock">Stock</Label>
                        <Input
                          id="stock"
                          type="number"
                          value={productForm.stock}
                          onChange={(e) =>
                            setProductForm({ ...productForm, stock: e.target.value })
                          }
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="image">Image URL</Label>
                      <Input
                        id="image"
                        value={productForm.image}
                        onChange={(e) =>
                          setProductForm({ ...productForm, image: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        value={productForm.description}
                        onChange={(e) =>
                          setProductForm({ ...productForm, description: e.target.value })
                        }
                      />
                    </div>
                    <div className="flex gap-4">
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="isNew"
                          checked={productForm.isNew}
                          onCheckedChange={(checked) =>
                            setProductForm({ ...productForm, isNew: checked as boolean })
                          }
                        />
                        <Label htmlFor="isNew">New Arrival</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Checkbox
                          id="isBestseller"
                          checked={productForm.isBestseller}
                          onCheckedChange={(checked) =>
                            setProductForm({
                              ...productForm,
                              isBestseller: checked as boolean,
                            })
                          }
                        />
                        <Label htmlFor="isBestseller">Bestseller</Label>
                      </div>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button onClick={handleCreateProduct}>Create Product</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Stock</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {productsData?.products.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell className="font-medium">{product.name}</TableCell>
                    <TableCell>
                      {product.gender} - {product.category}
                    </TableCell>
                    <TableCell>{formatPrice(product.price)}</TableCell>
                    <TableCell>{product.stock}</TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => deleteProductMutation.mutate({ id: product.id })}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Coupons</CardTitle>
                <CardDescription>Manage discount coupons</CardDescription>
              </div>
              <Dialog open={couponDialogOpen} onOpenChange={setCouponDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" /> Add Coupon
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add New Coupon</DialogTitle>
                    <DialogDescription>Create a new discount coupon</DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div>
                      <Label htmlFor="code">Coupon Code</Label>
                      <Input
                        id="code"
                        value={couponForm.code}
                        onChange={(e) =>
                          setCouponForm({ ...couponForm, code: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <Label htmlFor="couponDiscount">Discount (%)</Label>
                      <Input
                        id="couponDiscount"
                        type="number"
                        value={couponForm.discount}
                        onChange={(e) =>
                          setCouponForm({ ...couponForm, discount: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <Label htmlFor="applicableTo">Applicable To</Label>
                      <Select
                        value={couponForm.applicableTo}
                        onValueChange={(value) =>
                          setCouponForm({ ...couponForm, applicableTo: value })
                        }
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Tops">Tops</SelectItem>
                          <SelectItem value="Bottoms">Bottoms</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="expiry">Expiry Date</Label>
                      <Input
                        id="expiry"
                        type="date"
                        value={couponForm.expiry}
                        onChange={(e) =>
                          setCouponForm({ ...couponForm, expiry: e.target.value })
                        }
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button onClick={handleCreateCoupon}>Create Coupon</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Code</TableHead>
                  <TableHead>Discount</TableHead>
                  <TableHead>Applicable To</TableHead>
                  <TableHead>Expiry</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {couponsData?.coupons.map((coupon) => (
                  <TableRow key={coupon.id}>
                    <TableCell className="font-medium">{coupon.code}</TableCell>
                    <TableCell>{coupon.discount}%</TableCell>
                    <TableCell>{coupon.applicableTo}</TableCell>
                    <TableCell>
                      {new Date(coupon.expiry).toLocaleDateString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
