import { useState, useEffect } from "react";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

interface RobotMetric {
  id: string;
  name: string;
  video_url: string;
  productivity_increase: string;
  time_saving: string;
  cost_saving: string;
  display_order: number;
}

export default function RobotMetrics() {
  const [robots, setRobots] = useState<RobotMetric[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editData, setEditData] = useState<Partial<RobotMetric>>({});

  useEffect(() => {
    loadRobots();
  }, []);

  const loadRobots = async () => {
    const { data, error } = await supabase
      .from("robot_metrics")
      .select("*")
      .order("display_order", { ascending: true });

    if (data) setRobots(data);
  };

  const handleEdit = (robot: RobotMetric) => {
    setEditingId(robot.id);
    setEditData(robot);
  };

  const handleSave = async () => {
    if (!editingId) return;

    try {
      const { error } = await supabase
        .from("robot_metrics")
        .update(editData)
        .eq("id", editingId);

      if (error) throw error;
      
      toast.success("Robot updated successfully");
      setEditingId(null);
      loadRobots();
    } catch (error: any) {
      toast.error(error.message || "Failed to update robot");
    }
  };

  const handleCancel = () => {
    setEditingId(null);
    setEditData({});
  };

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Robot Metrics</h1>
          <p className="text-muted-foreground mt-2">
            Update robot data and performance metrics
          </p>
        </div>

        <div className="space-y-6">
          {robots.map((robot) => (
            <Card key={robot.id}>
              <CardHeader>
                <CardTitle>{robot.name}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {editingId === robot.id ? (
                  <>
                    <div className="space-y-2">
                      <Label>Video URL</Label>
                      <Input
                        value={editData.video_url || ""}
                        onChange={(e) => setEditData({ ...editData, video_url: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Productivity Increase</Label>
                      <Input
                        value={editData.productivity_increase || ""}
                        onChange={(e) => setEditData({ ...editData, productivity_increase: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Time Saving</Label>
                      <Input
                        value={editData.time_saving || ""}
                        onChange={(e) => setEditData({ ...editData, time_saving: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label>Cost Saving</Label>
                      <Input
                        value={editData.cost_saving || ""}
                        onChange={(e) => setEditData({ ...editData, cost_saving: e.target.value })}
                      />
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={handleSave}>Save</Button>
                      <Button variant="outline" onClick={handleCancel}>Cancel</Button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Productivity</p>
                        <p className="font-medium">{robot.productivity_increase}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Time Saving</p>
                        <p className="font-medium">{robot.time_saving}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Cost Saving</p>
                        <p className="font-medium">{robot.cost_saving}</p>
                      </div>
                    </div>
                    <Button onClick={() => handleEdit(robot)} variant="outline">
                      Edit
                    </Button>
                  </>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}