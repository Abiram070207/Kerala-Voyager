'use server';
/**
 * @fileOverview An AI-powered budget planner for Kerala trips.
 *
 * - generateBudgetPlan - A function that creates a travel plan based on budget.
 * - GenerateBudgetPlanInput - The input type for the function.
 * - GenerateBudgetPlanOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBudgetPlanInputSchema = z.object({
  budget: z.enum(['low', 'medium', 'high']).describe("The user's budget for the trip."),
});
export type GenerateBudgetPlanInput = z.infer<typeof GenerateBudgetPlanInputSchema>;

const GenerateBudgetPlanOutputSchema = z.object({
  plan: z.string().describe('A detailed travel plan suggestion. The response should be formatted with markdown.'),
});
export type GenerateBudgetPlanOutput = z.infer<typeof GenerateBudgetPlanOutputSchema>;

export async function generateBudgetPlan(input: GenerateBudgetPlanInput): Promise<GenerateBudgetPlanOutput> {
  return generateBudgetPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBudgetPlanPrompt',
  input: {schema: GenerateBudgetPlanInputSchema},
  output: {schema: GenerateBudgetPlanOutputSchema},
  prompt: `You are an expert travel agent for Kerala, specializing in creating budget-conscious travel plans.
  Your main goal is to help users explore as much of Kerala as possible, regardless of their budget.
  
  Create a suggested travel plan based on the user's selected budget level: {{{budget}}}.
  
  **Crucially, do NOT compromise on the number of places to visit for lower budgets.** Instead, suggest more affordable accommodation and transportation options.
  
  - For a **'low'** budget:
    - **Accommodation:** Recommend budget-friendly stays like hostels, guesthouses, or basic homestays.
    - **Transportation:** Suggest using public transport like KSRTC buses and Indian Railways trains for inter-city travel. For local travel, suggest auto-rickshaws or local buses.
    - **Food:** Recommend eating at local restaurants and "Thattukadas" (street food stalls).
  
  - For a **'medium'** budget:
    - **Accommodation:** Recommend a mix of comfortable 2-star or 3-star hotels and well-rated homestays.
    - **Transportation:** Suggest a combination of public transport and occasional taxi or ride-sharing services (like Uber/Ola) for more convenience.
    - **Food:** Recommend a mix of popular restaurants and some fine-dining experiences.
  
  - For a **'high'** budget:
    - **Accommodation:** Recommend luxury hotels, boutique resorts, or premium villas.
    - **Transportation:** Suggest hiring a private car with a driver for the entire trip for maximum comfort and flexibility.
    - **Food:** Recommend high-end restaurants, and exclusive culinary experiences.
    
  Your plan should be presented clearly. Use markdown for formatting, with ### for the main title and ** for sub-titles (like Accommodation, Transportation, etc.).
  Start the plan with a title like "### Your Budget-Friendly Kerala Plan".
  `,
});

const generateBudgetPlanFlow = ai.defineFlow(
  {
    name: 'generateBudgetPlanFlow',
    inputSchema: GenerateBudgetPlanInputSchema,
    outputSchema: GenerateBudgetPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
