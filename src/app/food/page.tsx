import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Utensils } from 'lucide-react';

export default function FoodPage() {
  return (
    <div className="p-4 md:p-8">
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Taste of Kerala</CardTitle>
          <CardDescription>
            Discover the rich and diverse culinary landscape of Kerala.
          </CardDescription>
        </CardHeader>
      </Card>
      
      <div className="text-center py-16 px-4">
        <Utensils className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-headline font-semibold mb-2">Feature Coming Soon!</h2>
        <p className="text-muted-foreground max-w-md mx-auto">Our local food finder, with restaurant recommendations and must-try dishes, is currently being prepared. Come back soon!</p>
      </div>
    </div>
  );
}
