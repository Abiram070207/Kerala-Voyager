
'use server';
/**
 * @fileOverview An AI-powered recipe generator.
 *
 * - generateRecipe - A function that generates a recipe for a given dish.
 * - GenerateRecipeInput - The input type for the generateRecipe function.
 * - GenerateRecipeOutput - The return type for the generateRecipe function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRecipeInputSchema = z.object({
  dishName: z.string().describe('The name of the dish for which to generate a recipe.'),
});
export type GenerateRecipeInput = z.infer<typeof GenerateRecipeInputSchema>;

const GenerateRecipeOutputSchema = z.object({
  recipe: z.string().describe('A detailed recipe for the specified dish, including ingredients and step-by-step instructions. The response should be formatted with markdown.'),
});
export type GenerateRecipeOutput = z.infer<typeof GenerateRecipeOutputSchema>;

export async function generateRecipe(input: GenerateRecipeInput): Promise<GenerateRecipeOutput> {
  return generateRecipeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRecipePrompt',
  input: {schema: GenerateRecipeInputSchema},
  output: {schema: GenerateRecipeOutputSchema},
  prompt: `You are an expert chef specializing in Keralan cuisine.

  Generate a simple, easy-to-follow recipe for the following dish: {{{dishName}}}.

  The recipe should include:
  - A brief, engaging introduction to the dish.
  - A list of ingredients with measurements.
  - Step-by-step preparation and cooking instructions.

  Format the output using markdown with headings for "Ingredients" and "Instructions". Use ### for the main title, and ** for sub-titles.
  
  Recipe:`,
});

const generateRecipeFlow = ai.defineFlow(
  {
    name: 'generateRecipeFlow',
    inputSchema: GenerateRecipeInputSchema,
    outputSchema: GenerateRecipeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
