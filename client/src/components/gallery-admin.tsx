import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Plus, Edit, Trash2, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import ImageUploader from "@/components/image-uploader";

const galleryImageSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  imageUrl: z.string().min(1, "Image URL is required").refine(
    (url) => url.startsWith('http') || url.startsWith('/'),
    "Please enter a valid image URL or path"
  ),
  displayOrder: z.number().optional(),
  isActive: z.boolean().optional(),
});

interface GalleryImage {
  id: number;
  title: string;
  description?: string;
  imageUrl: string;
  displayOrder: number;
  isActive: boolean;
  createdAt: string;
}

export default function GalleryAdmin() {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const { toast } = useToast();

  const { data: galleryData, isLoading } = useQuery<{ images: GalleryImage[] }>({
    queryKey: ["/api/gallery/all"],
  });

  const addImageMutation = useMutation({
    mutationFn: (data: z.infer<typeof galleryImageSchema>) =>
      apiRequest("POST", "/api/gallery", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/gallery/all"] });
      queryClient.invalidateQueries({ queryKey: ["/api/gallery"] });
      setIsAddDialogOpen(false);
      addForm.reset();
      toast({ title: "Image added successfully!" });
    },
    onError: () => {
      toast({ title: "Failed to add image", variant: "destructive" });
    },
  });

  const updateImageMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<z.infer<typeof galleryImageSchema>> }) =>
      apiRequest("PUT", `/api/gallery/${id}`, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/gallery/all"] });
      queryClient.invalidateQueries({ queryKey: ["/api/gallery"] });
      setIsEditDialogOpen(false);
      setSelectedImage(null);
      toast({ title: "Image updated successfully!" });
    },
    onError: () => {
      toast({ title: "Failed to update image", variant: "destructive" });
    },
  });

  const deleteImageMutation = useMutation({
    mutationFn: (id: number) => apiRequest("DELETE", `/api/gallery/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/gallery/all"] });
      queryClient.invalidateQueries({ queryKey: ["/api/gallery"] });
      toast({ title: "Image deleted successfully!" });
    },
    onError: (error) => {
      console.error("Delete error:", error);
      toast({ title: "Failed to delete image", variant: "destructive" });
    },
  });

  const addForm = useForm<z.infer<typeof galleryImageSchema>>({
    resolver: zodResolver(galleryImageSchema),
    defaultValues: {
      title: "",
      description: "",
      imageUrl: "",
      displayOrder: 0,
      isActive: true,
    },
  });

  const editForm = useForm<z.infer<typeof galleryImageSchema>>({
    resolver: zodResolver(galleryImageSchema),
  });

  const onAddSubmit = (data: z.infer<typeof galleryImageSchema>) => {
    addImageMutation.mutate(data);
  };

  const onEditSubmit = (data: z.infer<typeof galleryImageSchema>) => {
    if (selectedImage) {
      updateImageMutation.mutate({ id: selectedImage.id, data });
    }
  };

  const handleEdit = (image: GalleryImage) => {
    setSelectedImage(image);
    editForm.reset({
      title: image.title,
      description: image.description || "",
      imageUrl: image.imageUrl,
      displayOrder: image.displayOrder,
      isActive: image.isActive,
    });
    setIsEditDialogOpen(true);
  };

  const toggleStatus = (image: GalleryImage) => {
    updateImageMutation.mutate({
      id: image.id,
      data: { isActive: !image.isActive },
    });
  };

  const images = galleryData?.images || [];

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="h-32 bg-gray-200 rounded-lg"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Gallery Management</h2>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Add Image
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add New Image</DialogTitle>
            </DialogHeader>
            <Form {...addForm}>
              <form onSubmit={addForm.handleSubmit(onAddSubmit)} className="space-y-6">
                <FormField
                  control={addForm.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Title</FormLabel>
                      <FormControl>
                        <Input placeholder="Image title" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={addForm.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description (Optional)</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Image description" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={addForm.control}
                  name="imageUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Image</FormLabel>
                      <FormControl>
                        <div className="space-y-4">
                          <ImageUploader
                            onImageUploaded={(url) => field.onChange(url)}
                            currentImageUrl={field.value}
                          />
                          {field.value && (
                            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                              <p className="text-sm text-green-800 font-medium">✓ Image uploaded successfully!</p>
                              <p className="text-xs text-green-600">Now add a title above and click "Add Image" to save it.</p>
                            </div>
                          )}
                          <div className="text-sm text-gray-500">
                            Or enter URL manually:
                          </div>
                          <Input 
                            placeholder="https://..." 
                            value={field.value || ''}
                            onChange={field.onChange}
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={addForm.control}
                  name="displayOrder"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Display Order</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          placeholder="0"
                          {...field}
                          onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={addForm.control}
                  name="isActive"
                  render={({ field }) => (
                    <FormItem className="flex items-center justify-between">
                      <FormLabel>Active</FormLabel>
                      <FormControl>
                        <Switch
                          checked={field.value}
                          onCheckedChange={field.onChange}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={addImageMutation.isPending || !addForm.watch("title") || !addForm.watch("imageUrl")}
                  size="lg"
                >
                  {addImageMutation.isPending ? "Adding..." : "Add Image to Gallery"}
                </Button>
                {(!addForm.watch("title") || !addForm.watch("imageUrl")) && (
                  <p className="text-sm text-amber-600 text-center">
                    {!addForm.watch("imageUrl") ? "Please upload an image first" : "Please add a title for your image"}
                  </p>
                )}
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      {images.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-gray-500">No images yet. Add your first gallery image!</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4">
          {images.map((image) => (
            <Card key={image.id}>
              <CardContent className="p-4">
                <div className="flex gap-4">
                  <img
                    src={image.imageUrl}
                    alt={image.title}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold">{image.title}</h3>
                        {image.description && (
                          <p className="text-sm text-gray-600 mt-1">{image.description}</p>
                        )}
                        <div className="flex items-center gap-2 mt-2">
                          <Badge variant={image.isActive ? "default" : "secondary"}>
                            {image.isActive ? "Active" : "Inactive"}
                          </Badge>
                          <span className="text-xs text-gray-500">
                            Order: {image.displayOrder}
                          </span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => toggleStatus(image)}
                          disabled={updateImageMutation.isPending}
                        >
                          {image.isActive ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(image)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => deleteImageMutation.mutate(image.id)}
                          disabled={deleteImageMutation.isPending}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Image</DialogTitle>
          </DialogHeader>
          <Form {...editForm}>
            <form onSubmit={editForm.handleSubmit(onEditSubmit)} className="space-y-6">
              <FormField
                control={editForm.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input placeholder="Image title" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={editForm.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description (Optional)</FormLabel>
                    <FormControl>
                      <Textarea placeholder="Image description" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={editForm.control}
                name="imageUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Image</FormLabel>
                    <FormControl>
                      <div className="space-y-4">
                        <ImageUploader
                          onImageUploaded={(url) => field.onChange(url)}
                          currentImageUrl={field.value}
                        />
                        <div className="text-sm text-gray-500">
                          Or enter URL manually:
                        </div>
                        <Input 
                          placeholder="https://..." 
                          value={field.value || ''}
                          onChange={field.onChange}
                        />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={editForm.control}
                name="displayOrder"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Display Order</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        placeholder="0"
                        {...field}
                        onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={editForm.control}
                name="isActive"
                render={({ field }) => (
                  <FormItem className="flex items-center justify-between">
                    <FormLabel>Active</FormLabel>
                    <FormControl>
                      <Switch
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={updateImageMutation.isPending}>
                {updateImageMutation.isPending ? "Updating..." : "Update Image"}
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}