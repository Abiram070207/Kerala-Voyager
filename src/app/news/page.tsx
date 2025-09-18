import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Newspaper } from 'lucide-react';

export default function NewsPage() {
  return (
    <div className="p-4 md:p-8">
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Kerala Travel News</CardTitle>
          <CardDescription>
            The latest news, updates, and events for tourists in Kerala.
          </CardDescription>
        </CardHeader>
      </Card>
      
      <div className="text-center py-16 px-4">
        <Newspaper className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-headline font-semibold mb-2">News Feed Coming Soon!</h2>
        <p className="text-muted-foreground max-w-md mx-auto">We are setting up our news feed to bring you the latest travel-related updates from Kerala. Please check back later.</p>
      </div>
    </div>
  );
}
