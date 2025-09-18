
"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';

type EmergencyContact = {
  service: string;
  number: string;
  description: string;
};

const emergencyContacts: EmergencyContact[] = [
    {
        service: "National Emergency Number",
        number: "112",
        description: "A single emergency helpline for various services like police, fire, and ambulance."
    },
    {
        service: "Police",
        number: "100",
        description: "For immediate police assistance."
    },
    {
        service: "Ambulance",
        number: "108",
        description: "For medical emergencies and ambulance services."
    },
    {
        service: "Disaster Management",
        number: "1077",
        description: "For state-level disaster management services and information."
    }
];

export function AlertsWidget() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleOpen = () => setIsOpen(!isOpen);

  return (
    <>
      <div className="fixed bottom-24 right-6 z-50">
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <Button
            onClick={toggleOpen}
            className="rounded-full w-16 h-16 bg-destructive text-destructive-foreground shadow-lg flex flex-col items-center justify-center"
            aria-label="Toggle SOS"
          >
            {isOpen ? <X size={28} /> : <><Phone size={24} /><span className="text-xs font-bold">SOS</span></>}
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
                <Phone className="w-8 h-8 text-destructive" />
                <div>
                  <CardTitle className="font-headline">SOS & Emergency Contacts</CardTitle>
                  <CardDescription>Quick access to emergency services.</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="flex-grow p-0 overflow-hidden">
                <ScrollArea className="h-full">
                  <div className="p-4 space-y-4">
                    {emergencyContacts.map((contact, index) => (
                      <Card key={index} className="p-4">
                        <div className="flex justify-between items-center">
                            <div>
                                <CardTitle className="text-lg font-headline">{contact.service}</CardTitle>
                                <p className="text-2xl font-bold text-destructive dark:text-accent">{contact.number}</p>
                            </div>
                            <Button asChild>
                                <a href={`tel:${contact.number}`}>Call Now</a>
                            </Button>
                        </div>
                        <CardDescription className="mt-2 text-xs">{contact.description}</CardDescription>
                      </Card>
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
