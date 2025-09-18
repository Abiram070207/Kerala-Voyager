
"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AlertTriangle, ShieldCheck } from 'lucide-react';
import { Alert, AlertTitle, AlertDescription as UiAlertDescription } from "@/components/ui/alert";
import { getSafetyAlerts, SafetyAlert as AlertMessage } from '@/ai/flows/ai-safety-alerts';
import { Skeleton } from '@/components/ui/skeleton';
import { motion } from 'framer-motion';

const getSeverityColor = (severity: AlertMessage['severity']) => {
    switch (severity) {
        case 'high': return 'border-destructive/50 bg-destructive/10 text-destructive';
        case 'medium': return 'border-yellow-500/50 bg-yellow-500/10 text-yellow-500';
        case 'low': return 'border-blue-500/50 bg-blue-500/10 text-blue-500';
    }
};

export default function SafetyPage() {
  const [alerts, setAlerts] = useState<AlertMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAlerts = async () => {
      setIsLoading(true);
      try {
        const response = await getSafetyAlerts();
        // Sort alerts by severity: high > medium > low
        const severityOrder = { high: 1, medium: 2, low: 3 };
        const sortedAlerts = response.alerts.sort(
            (a, b) => severityOrder[a.severity] - severityOrder[b.severity]
        );
        setAlerts(sortedAlerts);
      } catch (err) {
        setError('Failed to fetch safety alerts. Please try again later.');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchAlerts();
  }, []);

  return (
    <div className="p-4 md:p-8">
      <Card className="mb-8 border-destructive/50 bg-destructive/10">
        <CardHeader>
          <CardTitle className="font-headline text-3xl flex items-center gap-3"><AlertTriangle className="text-destructive"/>Safety & Alerts</CardTitle>
          <CardDescription className="text-destructive/90">
            Real-time AI-powered alerts and important safety information for your travels in Kerala.
          </CardDescription>
        </CardHeader>
      </Card>
      
      <div className="space-y-4">
        {isLoading && (
          [...Array(3)].map((_, i) => (
            <Card key={i} className="p-4">
              <div className="flex items-center gap-4">
                <Skeleton className="h-6 w-6 rounded-full" />
                <div className="space-y-2 flex-grow">
                  <Skeleton className="h-5 w-1/3" />
                  <Skeleton className="h-4 w-full" />
                </div>
              </div>
            </Card>
          ))
        )}

        {error && (
          <Card className="text-center p-8 border-destructive/50 bg-destructive/10">
            <AlertTriangle className="mx-auto h-16 w-16 text-destructive mb-4" />
            <h2 className="text-2xl font-headline font-semibold mb-2 text-destructive">{error}</h2>
          </Card>
        )}

        {!isLoading && !error && alerts.length === 0 && (
            <Card className="text-center p-8 border-primary/50 bg-primary/10">
                <ShieldCheck className="mx-auto h-16 w-16 text-primary mb-4" />
                <h2 className="text-2xl font-headline font-semibold mb-2 text-primary">All Clear!</h2>
                <p className="text-muted-foreground">There are no major safety alerts at the moment. Enjoy your trip!</p>
            </Card>
        )}

        {!isLoading && !error && alerts.map((alert, index) => (
          <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Alert className={getSeverityColor(alert.severity)}>
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle className="font-headline">{alert.title} - {alert.location}</AlertTitle>
              <UiAlertDescription>
                {alert.description}
              </UiAlertDescription>
            </Alert>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
