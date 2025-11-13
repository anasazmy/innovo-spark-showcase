import { useState, useEffect } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Trash2, Plus } from "lucide-react";

interface Asset {
  id: string;
  name: string;
  type: string;
  url: string;
  thumbnail_url: string | null;
}

export default function Assets() {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [editingAsset, setEditingAsset] = useState<Asset | null>(null);
  const [newAsset, setNewAsset] = useState({
    name: "",
    type: "image",
    url: "",
    thumbnail_url: ""
  });

  useEffect(() => {
    loadAssets();
  }, []);

  const loadAssets = async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from("assets")
      .select("*")
      .order("created_at", { ascending: false });

    if (data) setAssets(data);
    setIsLoading(false);
  };

  const handleAdd = async () => {
    if (!newAsset.name || !newAsset.url) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsLoading(true);
    try {
      const { error } = await supabase
        .from("assets")
        .insert({
          name: newAsset.name,
          type: newAsset.type,
          url: newAsset.url,
          thumbnail_url: newAsset.thumbnail_url || null
        });

      if (error) throw error;
      
      toast.success("Asset added successfully");
      setNewAsset({ name: "", type: "image", url: "", thumbnail_url: "" });
      setShowAdd(false);
      loadAssets();
    } catch (error: any) {
      toast.error(error.message || "Failed to add asset");
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (asset: Asset) => {
    setEditingAsset(asset);
    setNewAsset({
      name: asset.name,
      type: asset.type,
      url: asset.url,
      thumbnail_url: asset.thumbnail_url || ""
    });
    setShowAdd(true);
  };

  const handleUpdate = async () => {
    if (!editingAsset || !newAsset.name || !newAsset.url) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsLoading(true);
    try {
      const { error } = await supabase
        .from("assets")
        .update({
          name: newAsset.name,
          type: newAsset.type,
          url: newAsset.url,
          thumbnail_url: newAsset.thumbnail_url || null
        })
        .eq("id", editingAsset.id);

      if (error) throw error;
      
      toast.success("Asset updated successfully");
      setNewAsset({ name: "", type: "image", url: "", thumbnail_url: "" });
      setShowAdd(false);
      setEditingAsset(null);
      loadAssets();
    } catch (error: any) {
      toast.error(error.message || "Failed to update asset");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this asset?")) return;

    try {
      const { error } = await supabase
        .from("assets")
        .delete()
        .eq("id", id);

      if (error) throw error;
      
      toast.success("Asset deleted successfully");
      loadAssets();
    } catch (error: any) {
      toast.error(error.message || "Failed to delete asset");
    }
  };

  const handleCancel = () => {
    setShowAdd(false);
    setEditingAsset(null);
    setNewAsset({ name: "", type: "image", url: "", thumbnail_url: "" });
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Assets</h1>
            <p className="text-muted-foreground mt-2">
              Manage images and videos used in the presentation
            </p>
          </div>
          <Button onClick={() => setShowAdd(!showAdd)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Asset
          </Button>
        </div>

        {showAdd && (
          <Card>
            <CardContent className="pt-6 space-y-4">
              <h3 className="text-lg font-semibold">
                {editingAsset ? "Edit Asset" : "Add New Asset"}
              </h3>
              <h3 className="text-lg font-semibold">
                {editingAsset ? "Edit Asset" : "Add New Asset"}
              </h3>
              <div className="space-y-2">
                <Label htmlFor="name">Asset Name</Label>
                <Input
                  id="name"
                  value={newAsset.name}
                  onChange={(e) => setNewAsset({ ...newAsset, name: e.target.value })}
                  placeholder="e.g., Hero Background"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="type">Type</Label>
                <select
                  id="type"
                  value={newAsset.type}
                  onChange={(e) => setNewAsset({ ...newAsset, type: e.target.value })}
                  className="w-full p-2 border rounded"
                >
                  <option value="image">Image</option>
                  <option value="video">Video</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="url">URL</Label>
                <Input
                  id="url"
                  value={newAsset.url}
                  onChange={(e) => setNewAsset({ ...newAsset, url: e.target.value })}
                  placeholder="https://example.com/asset.jpg"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="thumbnail">Thumbnail URL (Optional)</Label>
                <Input
                  id="thumbnail"
                  value={newAsset.thumbnail_url}
                  onChange={(e) => setNewAsset({ ...newAsset, thumbnail_url: e.target.value })}
                  placeholder="https://example.com/thumbnail.jpg"
                />
              </div>

              <div className="flex gap-2">
                <Button 
                  onClick={editingAsset ? handleUpdate : handleAdd} 
                  disabled={isLoading}
                >
                  {isLoading ? "Saving..." : editingAsset ? "Update Asset" : "Add Asset"}
                </Button>
                <Button onClick={handleCancel} variant="outline" disabled={isLoading}>
                  Cancel
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {isLoading ? (
          <div className="flex items-center justify-center p-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : assets.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground">No assets found. Click "Add Asset" to upload your first asset.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {assets.map((asset) => (
              <Card key={asset.id}>
                <CardContent className="p-4">
                  <div className="aspect-video bg-muted rounded-lg mb-4 overflow-hidden">
                    {asset.type === "image" ? (
                      <img 
                        src={asset.url} 
                        alt={asset.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <video 
                        src={asset.url} 
                        className="w-full h-full object-cover"
                        controls
                      />
                    )}
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-semibold truncate" title={asset.name}>{asset.name}</h3>
                    <p className="text-sm text-muted-foreground capitalize">{asset.type}</p>
                    <p className="text-xs text-muted-foreground truncate" title={asset.url}>
                      {asset.url}
                    </p>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(asset)}
                        className="flex-1"
                      >
                        Edit
                      </Button>
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDelete(asset.id)}
                        className="flex-1"
                      >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}