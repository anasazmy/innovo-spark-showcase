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
    { name: "Construction Robotics ROI", url: "/data/Construction_Robotics_ROI.xlsx", type: "excel" },
    { name: "Tile Paving Robot", url: "https://cdn.iomovo.io/qmaa52ohhZIq7ZZcw67ckczB2EwXberFJgWb8tDuYKo/Innovo%20Robot%20Final.mp4", type: "video" },
    { name: "Indoor Putty, Sanding & Paint Robot", url: "https://cdn.iomovo.io/7WXoV4Z8hZ7QsNaPDic7GWDURylJUMwL_F5p0KRDP5U/Final%202-Indoor%20Putty%2C%20Sanding%20%26%20Paint%20Robot.mp4", type: "video" },
    { name: "Wall Cement Plaster Robot", url: "https://cdn.iomovo.io/P_1vd2r_JnHRzdA0Vmon3QiILA87Bw5oOGGMBAO6rbU/Final%203-Wall%20Cement%20Plaster%20Robot.mp4", type: "video" },
    { name: "Concrete Levelling Robot", url: "https://cdn.iomovo.io/5aqqKBCuwgbFeRQR8adh628zW2XtD5edW3rvNjFSrSo/Final%204-Concrete%20Levelling%20Robot.mp4", type: "video" },
    { name: "Concrete Trowelling Robot", url: "https://cdn.iomovo.io/02eOfAAADupKV4AY4NQeVmGNxuztSfM2L5QYT52mTkI/Final%205-Concrete%20Trowelling%20Robot.mp4", type: "video" },
    { name: "Concrete Walls Grinding Robot", url: "https://cdn.iomovo.io/yHXNAtX4GsOhXeDoufYg5_I5S_OMTsmAVTsPxkQk1sM/Final%206-Concrete%20Walls%20Grinding%20Robot.mp4", type: "video" },
    { name: "Rebar Tying Robot", url: "https://cdn.iomovo.io/2Qr7IDNQ7PX-5vsRBZ-0mzFvX5qmd95X05jidGhQ7Uo/Final%207-Rebar%20Tying%20Robot.mp4", type: "video" },
    { name: "Intelligent Scribing Robot", url: "https://cdn.iomovo.io/7y8vTHVZp9k5pIpgBgnoga9SGRFuUbMe-jHhoRALbaY/final%208-Intelligent%20Marking%20Robot.mp4", type: "video" }
  ];

  return (
    <SlideLayout background="aqua">
      <div className="max-w-5xl w-full text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="text-6xl md:text-8xl font-bold mb-6 text-foreground">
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
            style={{ backgroundColor: '#f5f2b8', color: '#122023' }}
            className="group relative overflow-hidden hover:opacity-90 border-2 px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all"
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
          className="mt-16 text-foreground"
        >
          <div className="flex justify-center gap-16">
            <div className="text-center">
              <p className="text-xl font-bold mb-1">Ehab Ramzy</p>
              <p className="text-lg text-muted-foreground">Quality Director</p>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold mb-1">Gamal Maghraby</p>
              <p className="text-lg text-muted-foreground">Quality Manager</p>
            </div>
          </div>
        </motion.div>

        {/* Media Gallery Dialog */}
        <Dialog open={showMediaGallery} onOpenChange={setShowMediaGallery}>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold">Media Assets & Resources</DialogTitle>
            </DialogHeader>
            <div className="grid sm:grid-cols-2 gap-4 mt-4">
              {mediaAssets.map((asset, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="p-4 bg-card border border-border rounded-lg hover:border-primary transition-all"
                >
                  <div className="flex items-center gap-3">
                    {asset.type === "video" ? (
                      <PlayCircle className="w-8 h-8 text-primary" />
                    ) : (
                      <FileText className="w-8 h-8 text-primary" />
                    )}
                    <div className="text-left flex-1">
                      <a
                        href={asset.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-black hover:underline"
                      >
                        {asset.name}
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </SlideLayout>
  );
};
