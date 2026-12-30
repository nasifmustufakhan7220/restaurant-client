"use client";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import CardShell from "./CardShell";
import FormField from "./FormField";
import FormFooter from "./FormFooter";
import ImageUploadBox from "./ImageUploadBox";
import { inputClasses, textareaClasses } from "./fieldStyles";
import { menuCategories } from "./menuCategories";
import { createMenuPost } from "@/lib/actions/menu";
import type { MenuItemData } from "@/lib/types/menu-item";
import { useState } from "react";
import { useSession } from "@/lib/auth-client";
import { toast } from "@/components/ui/toast";
import { useRouter } from "next/navigation";
import { getMenuItemCount, getPremiumVendor } from "@/lib/api/menu";

// The Add Menu Item form. Static UI only; the owner wires the behaviour later.
export default function AddMenuItemForm() {
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const { data: session } = useSession();
  const [formKey, setFormKey] = useState("");
  const router = useRouter();

  const handelSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const objectData = Object.fromEntries(formData.entries());
    const user = session?.user;
    if (!user) {
      router.push("/sign-in");
    } else if (user.role === "vendor") {
      const countResult = await getMenuItemCount(`vendorId=${user.id}`);
      const premium = await getPremiumVendor(user.id);
      console.log("Menu Item Count:", countResult.count);
      if(!premium.premium && countResult.count >= 3){
        router.push("/checkout");
        return toast.add({
          title: "Limit Reached",
          description: "You have reached the limit of 3 menu items. Please upgrade your plan to add more.",
          type: "error",
        });
      };
      if (
        !objectData.itemName ||
        !objectData.category ||
        !objectData.description ||
        !objectData.price ||
        !objectData.location
      ) {
        toast.add({
          title: "Error",
          description: "Please fill in all required fields.",
        });
        return;
      }

      if (imageUrls.length === 0) {
        toast.add({
          title: "Error",
          description: "Please upload at least one image.",
        });
        return;
      }

      const data: MenuItemData = {
        itemName: objectData.itemName as string,
        category: objectData.category as string,
        description: objectData.description as string,
        price: objectData.price as string,
        location: objectData.location as string,
        images: imageUrls,
        status: "Pending",
        vendorId: session?.user?.id as string,
        vendorEmail: session?.user?.email as string,
        vendorName: session?.user?.name as string,
        name: session?.user?.name as string,
        isAvailable: false,
        createdDate: new Date().toISOString(),
      };
      const result = await createMenuPost(data);
      if (result.insertedId) {
        toast.add({
          title: "Success",
          description: "Menu item created successfully.",
        });
        router.refresh();
        setImageUrls([]);
        setFormKey(formKey + 1); // Reset the form by changing the key
      } else {
        toast.add({
          title: "Error",
          description: "Failed to create menu item.",
        });
      }
    }
  };

  return (
    <CardShell className="min-w-0">
      <form key={formKey} onSubmit={handelSubmit}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          <FormField label="Item Name" htmlFor="itemName" required>
            <Input
              id="itemName"
              name="itemName"
              type="text"
              placeholder="e.g. Margherita Classic"
              className={inputClasses}
            />
          </FormField>

          <FormField label="Category" htmlFor="category" required>
            <Select name="category">
              <SelectTrigger
                id="category"
                className={cn(
                  inputClasses,
                  "flex items-center justify-between data-[size=default]:h-11",
                )}
              >
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>

              <SelectContent>
                {menuCategories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </FormField>
        </div>

        <div className="mt-4 sm:mt-5">
          <FormField label="Description" htmlFor="description" required>
            <textarea
              id="description"
              name="description"
              placeholder="Describe the ingredients and taste"
              className={textareaClasses}
            />
          </FormField>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 sm:mt-5 sm:grid-cols-2 sm:gap-5">
          <FormField
            label="Price ($)"
            htmlFor="price"
            required
            hint="Must be greater than 0."
          >
            <Input
              id="price"
              name="price"
              type="number"
              min={0}
              step={0.01}
              placeholder="12.99"
              className={inputClasses}
            />
          </FormField>

          <FormField label="Location (area / city)" htmlFor="location" required>
            <Input
              id="location"
              name="location"
              type="text"
              placeholder="e.g. Dhanmondi, Dhaka"
              className={inputClasses}
            />
          </FormField>
        </div>

        <div className="mt-4 sm:mt-5">
          <FormField label="Item Images" htmlFor="images" required>
            <ImageUploadBox onImagesChange={setImageUrls} />
          </FormField>
        </div>

        <FormFooter />
      </form>
    </CardShell>
  );
}
