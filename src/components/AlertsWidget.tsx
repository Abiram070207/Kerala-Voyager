"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, X, Bot, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Alert, AlertTitle, AlertDescription as UiAlertDescription } from '@/components/ui/alert';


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
]

export function AlertsWidget() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => setIsOpen(!isOpen);

  const getSeverityColor = (severity: AlertMessage['severity']) => {
    switch (severity) {
        case 'high': return 'border-red-500/50 bg-red-500/10 text-red-500';
        case 'medium': return 'border-yellow-500/50 bg-yellow-500/10 text-yellow-500';
        case 'low': return 'border-blue-500/50 bg-blue-500/10 text-blue-500';
    }
  }

  return (
    <>
      <div className="fixed bottom-24 right-6 z-50">
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <Button
            onClick={toggleOpen}
            className="rounded-full w-16 h-16 bg-destructive text-destructive-foreground shadow-lg"
            aria-label="Toggle Alerts"
          >
            {isOpen ? <X size={28} /> : <AlertTriangle size={28} />}
          </Button>
        </motion.div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="fixed bottom-[11rem] right-6 z-50"
          >
            <Card className="w-[350px] h-[500px] shadow-2xl flex flex-col">
              <CardHeader className="flex-row items-center gap-3">
                <AlertTriangle className="w-8 h-8 text-destructive" />
                <div>
                  <CardTitle className="font-headline">Live Alerts</CardTitle>
                  <CardDescription>Important updates for your safety.</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="flex-grow p-0 overflow-hidden">
                <ScrollArea className="h-full">
                  <div className="p-4 space-y-4">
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
                </ScrollArea>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
