'use server';
/**
 * @fileOverview Provides context-aware assistance to tourists by understanding their location and the content they are viewing.
 *
 * - contextAwareAIAssistant - A function that offers proactive, contextually relevant help to tourists.
 * - ContextAwareAIAssistantInput - The input type for the contextAwareAIAssistant function.
 * - ContextAwareAIAssistantOutput - The return type for the contextAwareAIAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ContextAwareAIAssistantInputSchema = z.object({
  currentLocation: z
    .string()
    .describe('The current location of the user (e.g., city, landmark).'),
  currentContent: z
    .string()
    .describe('The content the user is currently viewing (e.g., page name, attraction details).'),
});
export type ContextAwareAIAssistantInput = z.infer<typeof ContextAwareAIAssistantInputSchema>;

const ContextAwareAIAssistantOutputSchema = z.object({
  helpMessage: z
    .string()
    .describe('A helpful message providing contextually relevant information or recommendations.'),
});
export type ContextAwareAIAssistantOutput = z.infer<typeof ContextAwareAIAssistantOutputSchema>;

export async function contextAwareAIAssistant(input: ContextAwareAIAssistantInput): Promise<ContextAwareAIAssistantOutput> {
  return contextAwareAIAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'contextAwareAIAssistantPrompt',
  input: {schema: ContextAwareAIAssistantInputSchema},
  output: {schema: ContextAwareAIAssistantOutputSchema},
  prompt: `You are a helpful AI travel assistant for tourists in Kerala.

You understand the user's current location and the content they are viewing.
Based on this information, provide a helpful message with relevant information or recommendations.

Current Location: {{{currentLocation}}}
Current Content: {{{currentContent}}}

Helpful Message:`,
});

const contextAwareAIAssistantFlow = ai.defineFlow(
  {
    name: 'contextAwareAIAssistantFlow',
    inputSchema: ContextAwareAIAssistantInputSchema,
    outputSchema: ContextAwareAIAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
