import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Save, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface SlideEditorProps {
  slideId: string;
  slideKey: string;
  slideTitle: string;
  initialContent: any;
  onSave: (content: any) => Promise<void>;
}

export const SlideEditor = ({ slideId, slideKey, slideTitle, initialContent, onSave }: SlideEditorProps) => {
  const [isSaving, setIsSaving] = useState(false);
  const [title, setTitle] = useState(initialContent?.title || slideTitle || "");
  const [subtitle, setSubtitle] = useState(initialContent?.subtitle || "");
  const [description, setDescription] = useState(initialContent?.description || "");
  const [customData, setCustomData] = useState(
    JSON.stringify(initialContent?.customData || {}, null, 2)
  );

  const handleSave = async () => {
    setIsSaving(true);
    try {
      let parsedCustomData = {};
      try {
        parsedCustomData = JSON.parse(customData);
      } catch (e) {
        toast.error("Invalid JSON in custom data field");
        setIsSaving(false);
        return;
      }

      await onSave({
        title,
        subtitle,
        description,
        customData: parsedCustomData,
        lastEdited: new Date().toISOString()
      });
      
      toast.success("Slide metadata saved successfully");
    } catch (error) {
      toast.error("Failed to save slide");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          This editor allows you to modify slide metadata. The actual slide is a React component 
          defined in the codebase. To fully integrate CMS editing, the slide components need to 
          be refactored to read content from the database.
        </AlertDescription>
      </Alert>

      <div className="space-y-4">
        <div>
          <Label htmlFor="slide-key" className="text-sm font-medium">
            Slide Key (Read-only)
          </Label>
          <Input
            id="slide-key"
            value={slideKey}
            disabled
            className="mt-1"
          />
        </div>

        <div>
          <Label htmlFor="title" className="text-sm font-medium">
            Title
          </Label>
          <Input
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter slide title"
            className="mt-1"
          />
        </div>

        <div>
          <Label htmlFor="subtitle" className="text-sm font-medium">
            Subtitle
          </Label>
          <Input
            id="subtitle"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            placeholder="Enter slide subtitle (optional)"
            className="mt-1"
          />
        </div>

        <div>
          <Label htmlFor="description" className="text-sm font-medium">
            Description
          </Label>
          <Textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter slide description"
            rows={3}
            className="mt-1"
          />
        </div>

        <div>
          <Label htmlFor="custom-data" className="text-sm font-medium">
            Custom Data (JSON)
          </Label>
          <Textarea
            id="custom-data"
            value={customData}
            onChange={(e) => setCustomData(e.target.value)}
            placeholder='{"key": "value"}'
            rows={6}
            className="mt-1 font-mono text-sm"
          />
          <p className="text-xs text-muted-foreground mt-1">
            Add any custom data in JSON format for the slide component to use
          </p>
        </div>

        <Button onClick={handleSave} disabled={isSaving} size="lg" className="w-full">
          <Save className="mr-2 h-4 w-4" />
          {isSaving ? "Saving..." : "Save Slide Metadata"}
        </Button>
      </div>

      <div className="border border-border rounded-lg p-4 bg-muted/30">
        <h3 className="font-semibold mb-2">Slide Component Preview</h3>
        <p className="text-sm text-muted-foreground mb-4">
          The actual slide is rendered by the <code className="bg-background px-1 py-0.5 rounded">
            {slideKey}
          </code> component. View the live presentation to see the current slide appearance.
        </p>
        <div className="bg-background rounded-lg aspect-video flex items-center justify-center text-muted-foreground">
          <div className="text-center">
            <p className="text-lg font-medium">{title || "Untitled Slide"}</p>
            {subtitle && <p className="text-sm mt-1">{subtitle}</p>}
          </div>
        </div>
      </div>
    </div>
  );
};
