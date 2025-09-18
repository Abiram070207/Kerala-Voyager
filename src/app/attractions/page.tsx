
"use client";

import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ContextAwareHelper } from '@/components/ContextAwareHelper';
import { motion } from "framer-motion";

const attractionsToShow = [
  'kerala-backwaters',
  'munnar-tea-gardens',
  'fort-kochi',
  'thekkady',
  'marari-beach',
  'varkala-cliff',
  'wayanad-chembra-peak',
  'athirapally-falls',
  'kovalam-beach',
  'jatayu-earth-center',
  'poovar-island',
  'bekal-fort',
  'idukki-dam',
  'vagamon',
  'edakkal-caves',
  'silent-valley-national-park',
  'kuttanad',
  'guruvayur-temple',
  'padmanabhaswamy-temple',
  'nelliyampathy',
  'kappad-beach',
  'ponmudi',
  'thattekad-bird-sanctuary',
  'munroe-island'
];

export default function AttractionsPage() {
  const attractions = PlaceHolderImages.filter(p => attractionsToShow.includes(p.id));

  return (
    <div className="p-4 md:p-8">
      <Card className="mb-8 bg-card/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Discover Kerala's Attractions</CardTitle>
          <CardDescription>
            From serene backwaters to misty hills, explore the gems of "God's Own Country".
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {attractions.map((attraction, index) => (
          <motion.div
            key={attraction.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Card className="h-full overflow-hidden group">
              <CardHeader className="p-0">
                <div className="relative h-48 w-full">
                  <Image
                    src={attraction.imageUrl}
                    alt={attraction.description}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={attraction.imageHint}
                  />
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <CardTitle className="text-xl font-headline mb-2">
                  {attraction.id.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                </CardTitle>
                <CardDescription className="text-sm mb-4">
                  {attraction.description}
                </CardDescription>
                <ContextAwareHelper 
                  locationName={attraction.id.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} 
                  contentName={`Attractions Page - ${attraction.id}`}
                />
              </CardContent>
            </Card>
           </motion.div>
        ))}
      </div>
    </div>
  );
}
