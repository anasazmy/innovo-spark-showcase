import { useEffect, useRef, useState } from "react";
import { Canvas as FabricCanvas, IText, Rect, Circle, FabricImage } from "fabric";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Type, Square, Circle as CircleIcon, Image, Trash2, Save } from "lucide-react";
import { toast } from "sonner";

interface SlideEditorProps {
  slideId: string;
  initialContent: any;
  onSave: (content: any) => Promise<void>;
}

export const SlideEditor = ({ slideId, initialContent, onSave }: SlideEditorProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [fabricCanvas, setFabricCanvas] = useState<FabricCanvas | null>(null);
  const [activeColor, setActiveColor] = useState("#000000");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = new FabricCanvas(canvasRef.current, {
      width: 1200,
      height: 675,
      backgroundColor: "#ffffff",
    });

    // Load initial content if exists
    if (initialContent && initialContent.canvasState) {
      canvas.loadFromJSON(initialContent.canvasState, () => {
        canvas.renderAll();
      });
    }

    setFabricCanvas(canvas);

    return () => {
      canvas.dispose();
    };
  }, [slideId]);

  const addText = () => {
    if (!fabricCanvas) return;
    
    const text = new IText("Double click to edit", {
      left: 100,
      top: 100,
      fill: activeColor,
      fontSize: 24,
      fontFamily: "Arial",
    });
    
    fabricCanvas.add(text);
    fabricCanvas.setActiveObject(text);
    fabricCanvas.renderAll();
  };

  const addRectangle = () => {
    if (!fabricCanvas) return;
    
    const rect = new Rect({
      left: 100,
      top: 100,
      fill: activeColor,
      width: 200,
      height: 100,
    });
    
    fabricCanvas.add(rect);
    fabricCanvas.setActiveObject(rect);
    fabricCanvas.renderAll();
  };

  const addCircle = () => {
    if (!fabricCanvas) return;
    
    const circle = new Circle({
      left: 100,
      top: 100,
      fill: activeColor,
      radius: 50,
    });
    
    fabricCanvas.add(circle);
    fabricCanvas.setActiveObject(circle);
    fabricCanvas.renderAll();
  };

  const addImage = async () => {
    if (!fabricCanvas) return;
    
    const imageUrl = prompt("Enter image URL:");
    if (!imageUrl) return;

    try {
      FabricImage.fromURL(imageUrl, {
        crossOrigin: "anonymous"
      }).then((img) => {
        img.scale(0.5);
        img.set({ left: 100, top: 100 });
        fabricCanvas.add(img);
        fabricCanvas.setActiveObject(img);
        fabricCanvas.renderAll();
      });
    } catch (error) {
      toast.error("Failed to load image");
    }
  };

  const deleteSelected = () => {
    if (!fabricCanvas) return;
    
    const activeObject = fabricCanvas.getActiveObject();
    if (activeObject) {
      fabricCanvas.remove(activeObject);
      fabricCanvas.renderAll();
    }
  };

  const handleSave = async () => {
    if (!fabricCanvas) return;
    
    setIsSaving(true);
    try {
      const canvasState = fabricCanvas.toJSON();
      const thumbnail = fabricCanvas.toDataURL({
        format: 'png',
        quality: 0.8,
        multiplier: 0.2
      });

      await onSave({
        canvasState,
        thumbnail
      });
      
      toast.success("Slide saved successfully");
    } catch (error) {
      toast.error("Failed to save slide");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2 items-center flex-wrap p-4 bg-card border border-border rounded-lg">
        <Button onClick={addText} size="sm" variant="outline">
          <Type className="mr-2 h-4 w-4" />
          Add Text
        </Button>
        <Button onClick={addRectangle} size="sm" variant="outline">
          <Square className="mr-2 h-4 w-4" />
          Rectangle
        </Button>
        <Button onClick={addCircle} size="sm" variant="outline">
          <CircleIcon className="mr-2 h-4 w-4" />
          Circle
        </Button>
        <Button onClick={addImage} size="sm" variant="outline">
          <Image className="mr-2 h-4 w-4" />
          Add Image
        </Button>
        <Button onClick={deleteSelected} size="sm" variant="outline">
          <Trash2 className="mr-2 h-4 w-4" />
          Delete
        </Button>
        
        <div className="flex items-center gap-2 ml-auto">
          <Label htmlFor="color" className="text-sm">Color:</Label>
          <Input
            id="color"
            type="color"
            value={activeColor}
            onChange={(e) => setActiveColor(e.target.value)}
            className="w-20 h-10"
          />
          <Button onClick={handleSave} disabled={isSaving}>
            <Save className="mr-2 h-4 w-4" />
            {isSaving ? "Saving..." : "Save Slide"}
          </Button>
        </div>
      </div>

      <div className="border border-border rounded-lg overflow-hidden bg-white shadow-lg">
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
};
