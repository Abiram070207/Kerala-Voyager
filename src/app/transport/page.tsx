import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Train } from 'lucide-react';

export default function TransportPage() {
  return (
    <div className="p-4 md:p-8">
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Getting Around Kerala</CardTitle>
          <CardDescription>
            Information on local buses, trains, and metro services to help you navigate with ease.
          </CardDescription>
        </CardHeader>
      </Card>
      
      <div className="text-center py-16 px-4">
        <Train className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-headline font-semibold mb-2">Feature Coming Soon!</h2>
        <p className="text-muted-foreground max-w-md mx-auto">We are building a comprehensive guide to transportation in Kerala, including schedules and maps. Please check back soon.</p>
      </div>
    </div>
  );
}
