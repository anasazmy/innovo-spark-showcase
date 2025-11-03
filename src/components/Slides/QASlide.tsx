import { SlideLayout } from "../Slider/SlideLayout";
import { motion } from "framer-motion";
import { Download, PlayCircle, FileText, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { generatePresentationPDF } from "@/utils/pdfGenerator";

export const QASlide = () => {
  const [showMediaGallery, setShowMediaGallery] = useState(false);

  const mediaAssets = [
    { name: "Tile Robot Financials", url: "/data/Tile_Robot_Financials.xlsx", type: "excel" },
    { name: "Innovo Robot SWOT Analysis", url: "/data/Innovo_Robot_SWOT.xlsx", type: "excel" },
    { name: "Floor Tiling Robot Video", url: "https://res.cloudinary.com/debbvreyw/video/upload/v1762071655/1-Tile_Paving_Robot_g8hhxl.mp4", type: "video" },
    { name: "Indoor Painting Video", url: "https://res.cloudinary.com/debbvreyw/video/upload/v1762072252/2-Indoor_Painting_Spraying_Wall_Celling_m2fprr.mp4", type: "video" },
    { name: "Rebar Tying Video", url: "https://res.cloudinary.com/debbvreyw/video/upload/v1762072385/3-Rebar_Tying_Robot_vdkjwd.mp4", type: "video" },
    { name: "Intelligent Marking Video", url: "https://res.cloudinary.com/debbvreyw/video/upload/v1762073566/4-Intelligent_Marking_Robot_qsqy6j.mp4", type: "video" }
  ];

  return (
    <SlideLayout background="gradient">
      <div className="max-w-5xl w-full text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-primary via-cyan-400 to-primary bg-clip-text text-transparent">
            Thank You
          </h2>
          <p className="text-2xl md:text-3xl text-muted-foreground mb-8">
            Questions & Answers
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <Button
            size="lg"
            onClick={() => {
              const link = document.createElement('a');
              link.href = '/Innovo_Robot_Presentation.pdf';
              link.download = 'Innovo_Robot_Presentation.pdf';
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
            }}
            className="group relative overflow-hidden bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            <FileText className="w-6 h-6 mr-3" />
            Download Full Presentation
            <Download className="w-5 h-5 ml-3 group-hover:translate-y-1 transition-transform" />
          </Button>

          <Button
            size="lg"
            onClick={() => setShowMediaGallery(true)}
            variant="outline"
            className="group relative overflow-hidden border-2 border-primary hover:bg-primary/10 px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            <Video className="w-6 h-6 mr-3" />
            View All Media Assets
            <PlayCircle className="w-5 h-5 ml-3 group-hover:scale-110 transition-transform" />
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 text-muted-foreground"
        >
          <p className="text-lg">
            For further inquiries, please contact our team
          </p>
        </motion.div>

        {/* Media Gallery Dialog */}
        <Dialog open={showMediaGallery} onOpenChange={setShowMediaGallery}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold">Media Assets & Resources</DialogTitle>
            </DialogHeader>
            <div className="grid sm:grid-cols-2 gap-4 mt-4">
              {mediaAssets.map((asset, index) => (
                <motion.a
                  key={index}
                  href={asset.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="flex items-center gap-3 p-4 bg-card border border-border rounded-lg hover:border-primary hover:bg-card/80 transition-all group"
                >
                  {asset.type === "video" ? (
                    <PlayCircle className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
                  ) : (
                    <FileText className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
                  )}
                  <div className="text-left flex-1">
                    <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {asset.name}
                    </p>
                    <p className="text-xs text-muted-foreground capitalize">{asset.type}</p>
                  </div>
                  <Download className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </motion.a>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </SlideLayout>
  );
};
