"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { contextAwareAIAssistant } from '@/ai/flows/context-aware-ai-assistant';
import { Lightbulb, Loader2 } from 'lucide-react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

type Props = {
  locationName: string;
  contentName: string;
};

export function ContextAwareHelper({ locationName, contentName }: Props) {
  const [helpMessage, setHelpMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const getHelp = async () => {
    if (isLoading) return;
    setIsLoading(true);
    setIsOpen(true);
    try {
      const result = await contextAwareAIAssistant({
        currentLocation: locationName,
        currentContent: contentName,
      });
      setHelpMessage(result.helpMessage);
    } catch (error) {
      console.error("Failed to get help:", error);
      setHelpMessage("Could not fetch tips at this time. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" onClick={getHelp} disabled={isLoading}>
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Lightbulb className="mr-2 h-4 w-4" />
          )}
          Get Smart Tips
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <Alert>
          <Lightbulb className="h-4 w-4" />
          <AlertTitle className="font-headline">Smart Tip for {locationName}!</AlertTitle>
          <AlertDescription>
            {isLoading ? <p>Thinking...</p> : helpMessage}
          </AlertDescription>
        </Alert>
      </PopoverContent>
    </Popover>
  );
}
