import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button, buttonVariants } from "@/components/ui/button";
import { Plus, Sprout } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Combobox } from "./ui/combo-box";
import { Label } from "@radix-ui/react-label";
import { useState } from "react";
import { createPlant } from "@/actions/plant.action";
import toast from "react-hot-toast";
import ImageUpload from "./ImageUpload";

export default function CreateDialog() {
  const [FormData, setFormData] = useState({
    name: "",
    category: "",
    stock: 1,
    description: "",
    price: 1,
    userId: "",
    imageUrl: "",
  });

  const handleChange = (field: string, value: string | number) => {
    setFormData({ ...FormData, [field]: value });
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      console.log("Form Data Submitted:", FormData);
      const newPlant = await createPlant(FormData);
      console.log("New Plant Created:", newPlant);
      toast.success("Plant added successfully!");
    }
    catch (error) {
      console.error("Error adding plant:", error);
      toast.error("Failed to add plant. Please try again.");
    }
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          className="ml-auto flex items-center gap-2 cursor-pointer bg-blue-800"
          asChild>
          <span>
            <Sprout className="w-4 h-4" />
            Add Plant
          </span>
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader className="items-center">
          <AlertDialogTitle>
            <div className="mb-2 mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
              <Plus className="h-7 w-7 text-green-600" />
            </div>
            Add New Plant
          </AlertDialogTitle>
          <AlertDialogDescription className="text-[15px] text-center">
            Ready to add a new plant to your inventory? You can enter the plant details and it will be saved to your collection.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Name Field */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-gray-700 font-medium">
                Plant Name
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="e.g. Monstera Deliciosa"
                value={FormData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                className="focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
            </div>

            {/* Category Field */}
            <div className="space-y-2">
              <Label htmlFor="category" className="text-gray-700 font-medium">
                Category
              </Label>
              <Combobox
                value={FormData.category}
                onChange={(val) => handleChange("category", val)}
              />
            </div>

            {/* Price Field */}
            <div className="space-y-2">
              <Label htmlFor="price" className="text-gray-700 font-medium">
                Price
              </Label>
              <div className="relative">
                <Input
                  id="price"
                  type="number"
                  placeholder="$ 0.00"
                  value={FormData.price}
                  onChange={(e) => handleChange("price", parseFloat(e.target.value) || 0)}
                  className=" focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  min="0"
                  step="0.01"
                />
              </div>
            </div>

            {/* Stock Field */}
            <div className="space-y-2">
              <Label htmlFor="stock" className="text-gray-700 font-medium">
                Stock Quantity
              </Label>
              <Input
                id="stock"
                type="number"
                placeholder="Enter stock quantity"
                value={FormData.stock}
                onChange={(e) => handleChange("stock", parseInt(e.target.value) || 0)}
              />
            </div>
            {/* Description Field - Full width */}
            <div className="space-y-2">
              <Label htmlFor="description" className="text-gray-700 font-medium">
                Description
              </Label>
              <textarea
                id="description"
                placeholder="Describe the plant's features, care instructions..."
                value={FormData.description}
                onChange={(e) => handleChange("description", e.target.value)}
                className=" w-full p-3 border rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 "
                rows={2}
              />
            </div>
          </div>
          {/* Image Upload */}
          <div>
            <ImageUpload
              endpoint="postImage"
              value={FormData.imageUrl}
              onChange={(url) => {
                handleChange("imageUrl", url)
              }}
            />
          </div>
          <AlertDialogFooter className="mt-2 sm:justify-center">
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction type="submit" className="bg-green-600 hover:bg-green-700 text-white" >  Add Plant </AlertDialogAction>
          </AlertDialogFooter>
        </form>
      </AlertDialogContent>
    </AlertDialog >
  );
}