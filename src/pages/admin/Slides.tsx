import { useState, useEffect } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Eye, EyeOff, Edit } from "lucide-react";
import { SlideEditor } from "@/components/admin/SlideEditor";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface Slide {
  id: string;
  slide_key: string;
  title: string | null;
  is_visible: boolean;
  display_order: number;
  content: any;
}

export default function Slides() {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [editingSlide, setEditingSlide] = useState<Slide | null>(null);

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

  const handleSaveSlide = async (content: any) => {
    if (!editingSlide) return;
    
    try {
      const { error } = await supabase
        .from("slides_content")
        .update({ 
          content,
          title: content.title || editingSlide.title,
          updated_at: new Date().toISOString()
        })
        .eq("id", editingSlide.id);

      if (error) throw error;
      
      setEditingSlide(null);
      loadSlides();
    } catch (error: any) {
      toast.error(error.message || "Failed to save slide");
      throw error;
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
                <div className="flex items-center gap-4">
                  {slide.content?.thumbnail && (
                    <img 
                      src={slide.content.thumbnail} 
                      alt={slide.title || slide.slide_key}
                      className="w-32 h-18 object-cover rounded border border-border"
                    />
                  )}
                  <CardTitle className="text-lg">
                    {slide.title || slide.slide_key}
                  </CardTitle>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setEditingSlide(slide)}
                  >
                    <Edit className="mr-2 h-4 w-4" />
                    Edit
                  </Button>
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
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>

        <Dialog open={!!editingSlide} onOpenChange={() => setEditingSlide(null)}>
          <DialogContent className="max-w-[90vw] max-h-[90vh] overflow-auto">
            <DialogHeader>
              <DialogTitle>
                Edit Slide: {editingSlide?.title || editingSlide?.slide_key}
              </DialogTitle>
            </DialogHeader>
            {editingSlide && (
              <SlideEditor
                slideId={editingSlide.id}
                slideKey={editingSlide.slide_key}
                slideTitle={editingSlide.title || editingSlide.slide_key}
                initialContent={editingSlide.content}
                onSave={handleSaveSlide}
              />
            )}
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
}