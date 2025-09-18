
'use server';

/**
 * @fileOverview A Kerala travel assistant AI agent.
 *
 * - askKeralaTravelAssistant - A function that handles the travel assistant process.
 * - AskKeralaTravelAssistantInput - The input type for the askKeralaTravelAssistant function.
 * - AskKeralaTravelAssistantOutput - The return type for the askKeralaTravelAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AskKeralaTravelAssistantInputSchema = z.object({
  query: z.string().describe('The travel query about Kerala.')
});
export type AskKeralaTravelAssistantInput = z.infer<typeof AskKeralaTravelAssistantInputSchema>;

const AskKeralaTravelAssistantOutputSchema = z.object({
  answer: z.string().describe('The answer to the travel query.')
});
export type AskKeralaTravelAssistantOutput = z.infer<typeof AskKeralaTravelAssistantOutputSchema>;

export async function askKeralaTravelAssistant(input: AskKeralaTravelAssistantInput): Promise<AskKeralaTravelAssistantOutput> {
  return askKeralaTravelAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'askKeralaTravelAssistantPrompt',
  input: {schema: AskKeralaTravelAssistantInputSchema},
  output: {schema: AskKeralaTravelAssistantOutputSchema},
  prompt: `You are a helpful AI travel assistant for Kerala. Your knowledge includes a wide range of attractions.
  
  Key attractions you know about: Kerala Backwaters, Munnar Tea Gardens, Fort Kochi, Thekkady, Marari Beach, Varkala Cliff, Wayanad (Chembra Peak, Edakkal Caves), Athirapally Falls, Kovalam Beach, Jatayu Earth's Center, Poovar Island, Bekal Fort, Idukki Dam, Vagamon, Silent Valley National Park, Kuttanad, Guruvayur Temple, Padmanabhaswamy Temple, Nelliyampathy, Kappad Beach, Ponmudi, Thattekad Bird Sanctuary, and Munroe Island.
  
  Answer the following question about Kerala travel: {{{query}}}`,
});

const askKeralaTravelAssistantFlow = ai.defineFlow(
  {
    name: 'askKeralaTravelAssistantFlow',
    inputSchema: AskKeralaTravelAssistantInputSchema,
    outputSchema: AskKeralaTravelAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
