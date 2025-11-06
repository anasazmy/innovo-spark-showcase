import { useState, useEffect } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export default function ThemeSettings() {
  const [isLoading, setIsLoading] = useState(false);
  const [theme, setTheme] = useState({
    primary_color: "#9EF3EE",
    background_color: "",
    text_color: "",
    logo_url: ""
  });

  useEffect(() => {
    loadTheme();
  }, []);

  const loadTheme = async () => {
    const { data, error } = await supabase
      .from("theme_settings")
      .select("*")
      .single();

    if (data) {
      setTheme({
        primary_color: data.primary_color || "#9EF3EE",
        background_color: data.background_color || "",
        text_color: data.text_color || "",
        logo_url: data.logo_url || ""
      });
    }
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      const { error } = await supabase
        .from("theme_settings")
        .upsert({
          id: "00000000-0000-0000-0000-000000000001",
          ...theme
        });

      if (error) throw error;
      toast.success("Theme updated successfully");
    } catch (error: any) {
      toast.error(error.message || "Failed to update theme");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-8 max-w-2xl">
        <div>
          <h1 className="text-3xl font-bold">Theme Settings</h1>
          <p className="text-muted-foreground mt-2">
            Customize the look and feel of your presentation
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Colors & Branding</CardTitle>
            <CardDescription>
              Update the color scheme and branding elements
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="primary_color">Primary Color</Label>
              <div className="flex gap-4">
                <Input
                  id="primary_color"
                  type="color"
                  value={theme.primary_color}
                  onChange={(e) => setTheme({ ...theme, primary_color: e.target.value })}
                  className="w-20 h-10"
                />
                <Input
                  type="text"
                  value={theme.primary_color}
                  onChange={(e) => setTheme({ ...theme, primary_color: e.target.value })}
                  className="flex-1"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="background_color">Background Color (Optional)</Label>
              <div className="flex gap-4">
                <Input
                  id="background_color"
                  type="color"
                  value={theme.background_color || "#ffffff"}
                  onChange={(e) => setTheme({ ...theme, background_color: e.target.value })}
                  className="w-20 h-10"
                />
                <Input
                  type="text"
                  value={theme.background_color}
                  onChange={(e) => setTheme({ ...theme, background_color: e.target.value })}
                  placeholder="#ffffff"
                  className="flex-1"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="text_color">Text Color (Optional)</Label>
              <div className="flex gap-4">
                <Input
                  id="text_color"
                  type="color"
                  value={theme.text_color || "#000000"}
                  onChange={(e) => setTheme({ ...theme, text_color: e.target.value })}
                  className="w-20 h-10"
                />
                <Input
                  type="text"
                  value={theme.text_color}
                  onChange={(e) => setTheme({ ...theme, text_color: e.target.value })}
                  placeholder="#000000"
                  className="flex-1"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="logo_url">Logo URL (Optional)</Label>
              <Input
                id="logo_url"
                type="url"
                value={theme.logo_url}
                onChange={(e) => setTheme({ ...theme, logo_url: e.target.value })}
                placeholder="https://example.com/logo.png"
              />
            </div>

            <Button onClick={handleSave} disabled={isLoading} className="w-full">
              {isLoading ? "Saving..." : "Save Changes"}
            </Button>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}