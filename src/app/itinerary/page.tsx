import { ItineraryGenerator } from '@/components/ItineraryGenerator';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

export default function ItineraryPage() {
  return (
    <div className="p-4 md:p-8">
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">AI Itinerary Tool</CardTitle>
          <CardDescription>
            Let our AI craft the perfect Kerala journey for you. Just tell us what you're looking for!
          </CardDescription>
        </CardHeader>
      </Card>
      <ItineraryGenerator />
    </div>
  );
}
