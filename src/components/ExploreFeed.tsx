
"use client";

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Skeleton } from '@/components/ui/skeleton';
import { askKeralaTravelAssistant } from '@/ai/flows/ai-travel-assistant';
import Image from 'next/image';

const attractionsToShow = [
  'kerala-backwaters',
  'munnar-tea-gardens',
  'fort-kochi',
  'thekkady',
  'marari-beach',
];

export function ExploreFeed() {
  const attractions = PlaceHolderImages.filter(p => attractionsToShow.includes(p.id));
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [currentAttraction, setCurrentAttraction] = useState<{name: string, details: string | null}>({name: '', details: null});
  const [isLoadingDetails, setIsLoadingDetails] = useState(false);

  const formatDetails = (text: string) => {
    return text.split('\n').map((line, index) => {
      if (line.startsWith('* ') || line.startsWith('- ')) {
        return <li key={index} className="ml-4 list-disc">{line.substring(2)}</li>;
      }
      return <p key={index} className="mb-2">{line}</p>;
    });
  };

  const handleLearnMore = async (attractionId: string, attractionName: string) => {
    setCurrentAttraction({ name: attractionName, details: null });
    setIsDetailsOpen(true);
    setIsLoadingDetails(true);

    try {
        const response = await askKeralaTravelAssistant({ query: `Tell me about ${attractionName} in a point-wise representation. Focus on key highlights for a tourist.` });
        setCurrentAttraction({ name: attractionName, details: response.answer });
    } catch (error) {
        console.error('Failed to get attraction details:', error);
        setCurrentAttraction({ name: attractionName, details: 'Sorry, we couldn\'t fetch the details at this moment. Please try again later.' });
    } finally {
        setIsLoadingDetails(false);
    }
  };

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold font-headline">Explore New Places</h2>
        <Button variant="ghost" asChild>
          <Link href="/attractions">
            See All <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {attractions.map((attraction, index) => {
          const attractionName = attraction.id.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
          return (
            <motion.div
              key={attraction.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="overflow-hidden h-full flex flex-col group hover:shadow-xl transition-shadow duration-300">
                <div className="relative h-40 w-full">
                  <Image
                    src={attraction.imageUrl}
                    alt={attraction.description}
                    fill
                    style={{objectFit: 'cover'}}
                    data-ai-hint={attraction.imageHint}
                  />
                </div>
                <CardContent className="p-4 flex-grow flex flex-col justify-between">
                  <div>
                      <CardTitle className="text-lg font-headline leading-tight mb-1">
                          {attractionName}
                      </CardTitle>
                      <CardDescription className="text-sm text-muted-foreground line-clamp-2">
                          {attraction.description}
                      </CardDescription>
                  </div>
                  <Button variant="link" className="p-0 h-auto self-start mt-2" onClick={() => handleLearnMore(attraction.id, attractionName)}>
                      Learn More <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

       <Dialog open={isDetailsOpen} onOpenChange={setIsDetailsOpen}>
        <DialogContent className="sm:max-w-xl">
            <DialogHeader>
            <DialogTitle className="font-headline text-2xl">About {currentAttraction.name}</DialogTitle>
            <DialogDescription>
                Here are some key highlights for your visit.
            </DialogDescription>
            </DialogHeader>
            <ScrollArea className="h-[50vh] pr-6">
                {isLoadingDetails && (
                    <div className="space-y-3">
                        <Skeleton className="h-4 w-5/6" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-4/6" />
                        <Skeleton className="h-4 w-5/6" />
                        <Skeleton className="h-4 w-full" />
                    </div>
                )}
                {currentAttraction.details && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="prose prose-sm max-w-none prose-p:text-foreground prose-li:text-foreground"
                    >
                        {formatDetails(currentAttraction.details)}
                    </motion.div>
                )}
            </ScrollArea>
        </DialogContent>
      </Dialog>
    </section>
  );
}
