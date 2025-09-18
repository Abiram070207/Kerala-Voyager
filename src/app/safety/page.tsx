import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';

export default function SafetyPage() {
  return (
    <div className="p-4 md:p-8">
      <Card className="mb-8 border-destructive/50 bg-destructive/10">
        <CardHeader>
          <CardTitle className="font-headline text-3xl flex items-center gap-3"><AlertTriangle className="text-destructive"/>Safety & Alerts</CardTitle>
          <CardDescription className="text-destructive/90">
            Real-time SOS alerts and important safety information for your travels in Kerala.
          </CardDescription>
        </CardHeader>
      </Card>
      
      <div className="text-center py-16 px-4">
        <AlertTriangle className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
        <h2 className="text-2xl font-headline font-semibold mb-2">Emergency Alert System Coming Soon</h2>
        <p className="text-muted-foreground max-w-md mx-auto">We are working to integrate with the Kerala Disaster Management and Police APIs to provide you with live alerts and emergency contacts.</p>
      </div>
    </div>
  );
}
