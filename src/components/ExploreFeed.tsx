
import React from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion';

const attractionsToShow = [
  'kerala-backwaters',
  'munnar-tea-gardens',
  'fort-kochi',
  'thekkady',
  'marari-beach',
  'varkala-cliff',
  'wayanad-chembra-peak',
  'athirapally-falls',
  'jatayu-earth-center',
  'bekal-fort',
];

export function ExploreFeed() {
  const attractions = PlaceHolderImages.filter(p => attractionsToShow.includes(p.id));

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
        {attractions.map((attraction, index) => (
          <motion.div
            key={attraction.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="overflow-hidden h-full flex flex-col group hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="p-0">
                <div className="relative h-40 w-full">
                  <Image
                    src={attraction.imageUrl}
                    alt={attraction.description}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={attraction.imageHint}
                  />
                </div>
              </CardHeader>
              <CardContent className="p-4 flex-grow flex flex-col justify-between">
                <div>
                    <CardTitle className="text-lg font-headline leading-tight mb-1">
                        {attraction.id.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                    </CardTitle>
                    <CardDescription className="text-sm text-muted-foreground line-clamp-2">
                        {attraction.description}
                    </CardDescription>
                </div>
                 <Link href={`https://en.wikipedia.org/wiki/${attraction.id.replace(/-/g, '_')}`} target="_blank" rel="noopener noreferrer" className="self-start mt-2">
                    <Button variant="link" className="p-0 h-auto">
                        Learn More <ArrowRight className="ml-1 h-4 w-4" />
                    </Button>
                 </Link>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
