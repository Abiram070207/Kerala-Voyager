import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';
import { Alert, AlertTitle, AlertDescription as UiAlertDescription } from "@/components/ui/alert";


type AlertMessage = {
  title: string;
  description: string;
  location: string;
  severity: 'high' | 'medium' | 'low';
};

const dummyAlerts: AlertMessage[] = [
    {
        title: "Heavy Rainfall Warning",
        description: "Heavy rainfall is expected in the next 24 hours. Avoid travel to hilly areas and be cautious of landslides.",
        location: "Munnar",
        severity: "high"
    },
    {
        title: "High Tide Alert",
        description: "High tides are expected this afternoon. Please stay away from the beaches and coastal areas.",
        location: "Kochi",
        severity: "medium"
    },
    {
        title: "Traffic Congestion",
        description: "Major traffic delays reported on NH66 towards Alappuzha due to a local festival procession.",
        location: "Alappuzha",
        severity: "low"
    }
];

const getSeverityColor = (severity: AlertMessage['severity']) => {
    switch (severity) {
        case 'high': return 'border-red-500/50 bg-red-500/10 text-red-500';
        case 'medium': return 'border-yellow-500/50 bg-yellow-500/10 text-yellow-500';
        case 'low': return 'border-blue-500/50 bg-blue-500/10 text-blue-500';
    }
};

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
      
      <div className="space-y-4">
        {dummyAlerts.map((alert, index) => (
          <Alert key={index} className={getSeverityColor(alert.severity)}>
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle className="font-headline">{alert.title} - {alert.location}</AlertTitle>
            <UiAlertDescription>
              {alert.description}
            </UiAlertDescription>
          </Alert>
        ))}
      </div>

      <div className="text-center py-16 px-4">
        <p className="text-muted-foreground max-w-md mx-auto">We are working to integrate with the Kerala Disaster Management and Police APIs to provide you with live alerts and emergency contacts.</p>
      </div>
    </div>
  );
}
