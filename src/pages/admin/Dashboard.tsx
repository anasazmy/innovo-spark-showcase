import { AdminLayout } from "@/components/admin/AdminLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Image, Settings, FileText } from "lucide-react";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  const cards = [
    {
      title: "Theme Settings",
      description: "Customize colors and branding",
      icon: Settings,
      path: "/admin/theme",
      color: "text-blue-500"
    },
    {
      title: "Assets",
      description: "Manage images and videos",
      icon: Image,
      path: "/admin/assets",
      color: "text-green-500"
    },
    {
      title: "Robot Metrics",
      description: "Update robot data and videos",
      icon: Activity,
      path: "/admin/robots",
      color: "text-purple-500"
    },
    {
      title: "Slide Content",
      description: "Edit presentation slides",
      icon: FileText,
      path: "/admin/slides",
      color: "text-orange-500"
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Manage your presentation content and settings
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <Link key={card.path} to={card.path}>
                <Card className="hover:shadow-lg transition-shadow cursor-pointer">
                  <CardHeader>
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-lg bg-accent ${card.color}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <CardTitle>{card.title}</CardTitle>
                        <CardDescription>{card.description}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </AdminLayout>
  );
}