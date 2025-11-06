import { useState, useEffect } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Eye, EyeOff } from "lucide-react";

interface Slide {
  id: string;
  slide_key: string;
  title: string | null;
  is_visible: boolean;
  display_order: number;
}

export default function Slides() {
  const [slides, setSlides] = useState<Slide[]>([]);

  useEffect(() => {
    loadSlides();
  }, []);

  const loadSlides = async () => {
    const { data, error } = await supabase
      .from("slides_content")
      .select("*")
      .order("display_order", { ascending: true });

    if (data) setSlides(data);
  };

  const toggleVisibility = async (id: string, currentVisibility: boolean) => {
    try {
      const { error } = await supabase
        .from("slides_content")
        .update({ is_visible: !currentVisibility })
        .eq("id", id);

      if (error) throw error;
      
      toast.success("Slide visibility updated");
      loadSlides();
    } catch (error: any) {
      toast.error(error.message || "Failed to update slide");
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Slide Management</h1>
          <p className="text-muted-foreground mt-2">
            Control which slides appear in the presentation
          </p>
        </div>

        <div className="space-y-4">
          {slides.map((slide) => (
            <Card key={slide.id}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <CardTitle className="text-lg">
                  {slide.title || slide.slide_key}
                </CardTitle>
                <Button
                  variant={slide.is_visible ? "default" : "outline"}
                  size="sm"
                  onClick={() => toggleVisibility(slide.id, slide.is_visible)}
                >
                  {slide.is_visible ? (
                    <>
                      <Eye className="mr-2 h-4 w-4" />
                      Visible
                    </>
                  ) : (
                    <>
                      <EyeOff className="mr-2 h-4 w-4" />
                      Hidden
                    </>
                  )}
                </Button>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}