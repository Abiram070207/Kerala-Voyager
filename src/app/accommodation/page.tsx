import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Hotel } from 'lucide-react';

const accommodationTypes = [
  {
    id: 'hotel-generic',
    name: 'Luxury Resorts',
    description: 'Experience world-class hospitality and stunning views.'
  },
  {
    id: 'homestay-generic',
    name: 'Cozy Homestays',
    description: 'Live like a local and enjoy authentic Kerala culture.'
  }
]

export default function AccommodationPage() {
    const accommodations = PlaceHolderImages.filter(p => accommodationTypes.map(a => a.id).includes(p.id));

  return (
    <div className="p-4 md:p-8">
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Find Your Perfect Stay</CardTitle>
          <CardDescription>
            From luxurious resorts to cozy homestays, find a place that feels like home.
          </CardDescription>
        </CardHeader>
      </Card>
      
      <div className="text-center py-16 px-4">
        <Hotel className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-headline font-semibold mb-2">Feature Coming Soon!</h2>
        <p className="text-muted-foreground max-w-md mx-auto">We are working hard to bring you a curated list of the best places to stay in Kerala. Please check back later.</p>
      </div>

    </div>
  );
}
