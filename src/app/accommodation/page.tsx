
"use client";

import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion } from "framer-motion";
import Link from 'next/link';

const accommodationToShow = [
  'luxury-resort-kumarakom',
  'heritage-hotel-fort-kochi',
  'treehouse-resort-wayanad',
  'ayurvedic-retreat-varkala',
  'budget-hostel-munnar',
  'beach-villa-kovalam',
  'jungle-lodge-thekkady',
];

const accommodationData = [
    {
        id: 'luxury-resort-kumarakom',
        title: "Luxury Resort in Kumarakom",
        bookingLink: 'https://www.makemytrip.com/hotels/kumarakom-hotels.html'
    },
    {
        id: 'heritage-hotel-fort-kochi',
        title: "Heritage Hotel in Fort Kochi",
        bookingLink: 'https://www.goibibo.com/hotels/hotels-in-kochi-ct/'
    },
    {
        id: 'treehouse-resort-wayanad',
        title: "Treehouse Resort in Wayanad",
        bookingLink: 'https://www.booking.com/city/in/wayanad.html'
    },
    {
        id: 'ayurvedic-retreat-varkala',
        title: "Ayurvedic Retreat in Varkala",
        bookingLink: 'https://www.agoda.com/city/varkala-in.html'
    },
    {
        id: 'budget-hostel-munnar',
        title: "Budget Hostel in Munnar",
        bookingLink: 'https://www.hostelworld.com/hostels/Munnar/India'
    },
    {
        id: 'beach-villa-kovalam',
        title: "Beach Villa in Kovalam",
        bookingLink: 'https://www.airbnb.co.in/kovalam-india/s/homes'
    },
    {
        id: 'jungle-lodge-thekkady',
        title: "Jungle Lodge in Thekkady",
        bookingLink: 'https://www.booking.com/thekkady-hotels/tag/jungle-lodges.html'
    }
]


export default function AccommodationPage() {
    const accommodations = PlaceHolderImages.filter(p => accommodationToShow.includes(p.id));

  return (
    <div className="p-4 md:p-8">
      <Card className="mb-8 bg-card/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Find Your Perfect Stay</CardTitle>
          <CardDescription>
            From luxurious resorts to cozy homestays, find a place that feels like home.
          </CardDescription>
        </CardHeader>
      </Card>
      
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {accommodations.map((accommodation, index) => {
            const data = accommodationData.find(d => d.id === accommodation.id);
            if (!data) return null;

            return (
            <motion.div
                key={accommodation.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="h-full"
            >
                <Link href={data.bookingLink} target="_blank" rel="noopener noreferrer" className="h-full flex">
                    <Card className="h-full overflow-hidden group w-full hover:shadow-xl transition-shadow duration-300">
                    <CardHeader className="p-0">
                        <div className="relative h-48 w-full">
                        <Image
                            src={accommodation.imageUrl}
                            alt={accommodation.description}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                            data-ai-hint={accommodation.imageHint}
                        />
                        </div>
                    </CardHeader>
                    <CardContent className="p-4">
                        <CardTitle className="text-xl font-headline mb-2">
                        {data.title}
                        </CardTitle>
                        <CardDescription className="text-sm mb-4">
                        {accommodation.description}
                        </CardDescription>
                    </CardContent>
                    </Card>
                </Link>
            </motion.div>
            )
        })}
      </div>

    </div>
  );
}
