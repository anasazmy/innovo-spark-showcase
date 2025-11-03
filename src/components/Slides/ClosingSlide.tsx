import { motion } from "framer-motion";
import { SlideLayout } from "../Slider/SlideLayout";
import { Button } from "@/components/ui/button";
import { Mail, Download, RotateCcw } from "lucide-react";

export const ClosingSlide = () => {
  return (
    <SlideLayout background="gradient">
      <div className="max-w-4xl w-full text-center">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6"
        >
          Ready to Transform
          <br />
          <span className="text-primary">Your Construction Projects?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto"
        >
          Experience the future of construction with Innovo's cutting-edge robotics solutions.
          Let's build something extraordinary together.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button size="lg" className="gap-2 text-lg px-8 py-6">
            <Mail className="h-5 w-5" />
            Contact Us
          </Button>
          
          <Button 
            size="lg" 
            variant="outline" 
            className="gap-2 text-lg px-8 py-6"
            onClick={() => {
              const link = document.createElement('a');
              link.href = '/Innovo_Robot_Presentation.pdf';
              link.download = 'Innovo_Robot_Presentation.pdf';
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
            }}
          >
            <Download className="h-5 w-5" />
            Download PDF
          </Button>
          
          <Button size="lg" variant="ghost" className="gap-2 text-lg px-8 py-6" onClick={() => window.location.reload()}>
            <RotateCcw className="h-5 w-5" />
            Replay
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 pt-8 border-t border-border"
        >
          <p className="text-muted-foreground">
            © 2025 Innovo Construction Robotics. All rights reserved.
          </p>
        </motion.div>
      </div>
    </SlideLayout>
  );
};
