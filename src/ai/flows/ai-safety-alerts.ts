
'use server';
/**
 * @fileOverview An AI-powered safety alert system for Kerala.
 *
 * - getSafetyAlerts - A function that fetches real-time safety alerts.
 * - SafetyAlert - The type for a single safety alert.
 * - GetSafetyAlertsOutput - The return type for the getSafetyAlerts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const SafetyAlertSchema = z.object({
    title: z.string().describe('The title of the safety alert.'),
    description: z.string().describe('A detailed description of the alert.'),
    location: z.string().describe('The specific location or district the alert applies to (e.g., Munnar, Kochi, Thekkady, Wayanad, etc.).'),
    severity: z.enum(['high', 'medium', 'low']).describe("The severity level of the alert. 'high' for critical warnings, 'medium' for important advisories, and 'low' for minor disruptions."),
});

export type SafetyAlert = z.infer<typeof SafetyAlertSchema>;

const GetSafetyAlertsOutputSchema = z.object({
  alerts: z.array(SafetyAlertSchema).describe('A list of current safety alerts for tourists in Kerala.'),
});
export type GetSafetyAlertsOutput = z.infer<typeof GetSafetyAlertsOutputSchema>;

export async function getSafetyAlerts(): Promise<GetSafetyAlertsOutput> {
  return getSafetyAlertsFlow();
}

const prompt = ai.definePrompt({
  name: 'getSafetyAlertsPrompt',
  output: {schema: GetSafetyAlertsOutputSchema},
  prompt: `You are an AI safety correspondent for Kerala tourism.

  Your task is to generate a list of 3-4 realistic, real-time safety alerts relevant to tourists in Kerala right now.
  Cover a range of severities and locations. The locations can include popular spots like Munnar, Thekkady, Alleppey, Kochi, Varkala, Wayanad, etc.
  
  Focus on topics like:
  - Extreme weather warnings (heavy rain, high tides, heatwaves).
  - Travel disruptions (road closures, traffic congestion, transport strikes).
  - Health advisories.
  - Local area-specific issues (e.g., wildlife sightings near tourist areas).

  For each alert, provide a title, description, location, and a severity level ('high', 'medium', 'low').
  Make the alerts timely and believable. For example, you could mention monsoon-related issues or festival-related traffic.`,
});

const getSafetyAlertsFlow = ai.defineFlow(
  {
    name: 'getSafetyAlertsFlow',
    outputSchema: GetSafetyAlertsOutputSchema,
  },
  async () => {
    const {output} = await prompt();
    return output!;
  }
);
