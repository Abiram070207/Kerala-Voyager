
"use client";

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription as UiDialogDescription } from '@/components/ui/dialog';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MapIcon } from 'lucide-react';

export default function MapPage() {
  const [isMapOpen, setIsMapOpen] = useState(false);
  const mapImage = PlaceHolderImages.find(p => p.id === 'kerala-tourist-map');

  if (!mapImage) {
    return <div>Map not available.</div>;
  }

  return (
    <div className="p-4 md:p-8">
      <Card className="mb-8 bg-card/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-headline text-3xl flex items-center gap-2">
            <MapIcon />
            Interactive Map of Kerala
          </CardTitle>
          <CardDescription>
            Click on the map to get a closer look at the key attractions and routes in "God's Own Country".
          </CardDescription>
        </CardHeader>
      </Card>
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="cursor-pointer"
        onClick={() => setIsMapOpen(true)}
      >
        <Card className="overflow-hidden group hover:shadow-xl transition-shadow duration-300">
          <div className="relative aspect-video w-full">
            <Image
              src={mapImage.imageUrl}
              alt={mapImage.description}
              fill
              style={{objectFit: 'contain'}}
              data-ai-hint={mapImage.imageHint}
              className="p-4"
            />
          </div>
          <CardContent className="p-4 text-center">
            <CardTitle className="text-lg font-headline">Kerala Tourist Map</CardTitle>
            <CardDescription>Click to expand</CardDescription>
          </CardContent>
        </Card>
      </motion.div>

      <Dialog open={isMapOpen} onOpenChange={setIsMapOpen}>
        <DialogContent className="max-w-4xl h-[90vh] flex flex-col">
            <DialogHeader>
                <DialogTitle className="font-headline text-2xl">Kerala Tourist Map</DialogTitle>
                <UiDialogDescription>
                    A detailed view of the tourist map of Kerala.
                </UiDialogDescription>
            </DialogHeader>
          <div className="relative flex-grow">
            <Image
                src={mapImage.imageUrl}
                alt={mapImage.description}
                fill
                style={{objectFit: 'contain'}}
                data-ai-hint={mapImage.imageHint}
                className="p-2"
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
