
'use server';
/**
 * @fileOverview An AI-powered news fetcher for Kerala travel.
 *
 * - getKeralaTravelNews - A function that fetches the latest travel news.
 * - GetKeralaTravelNewsOutput - The return type for the getKeralaTravelNews function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const NewsArticleSchema = z.object({
    title: z.string().describe('The headline of the news article.'),
    summary: z.string().describe('A brief summary of the news article.'),
    source: z.string().describe('The name of the news publication (e.g., The Hindu, Times of India).'),
    publishedDate: z.string().describe('The date the article was published (e.g., "YYYY-MM-DD").'),
});

const GetKeralaTravelNewsOutputSchema = z.object({
  articles: z.array(NewsArticleSchema).describe('A list of recent travel-related news articles for Kerala.'),
});
export type GetKeralaTravelNewsOutput = z.infer<typeof GetKeralaTravelNewsOutputSchema>;

export async function getKeralaTravelNews(): Promise<GetKeralaTravelNewsOutput> {
  return getKeralaTravelNewsFlow();
}

const prompt = ai.definePrompt({
  name: 'getKeralaTravelNewsPrompt',
  output: {schema: GetKeralaTravelNewsOutputSchema},
  prompt: `You are a news correspondent specializing in tourism in Kerala, India.

  Your task is to find and provide a summary of the top 5 most recent and relevant news articles for tourists planning to visit Kerala.
  Focus on topics like new attractions, travel advisories, weather warnings, major events or festivals, and changes in transport services.
  You can include news related to any of these locations: Kerala Backwaters, Munnar, Fort Kochi, Thekkady, Varkala, Wayanad, Athirapally, Kovalam, Bekal, Vagamon, etc.

  For each article, provide:
  - A clear and concise title.
  - A brief summary of the key information.
  - The name of the source publication.
  - The publication date.
  
  Generate a list of 5 articles.`,
});

const getKeralaTravelNewsFlow = ai.defineFlow(
  {
    name: 'getKeralaTravelNewsFlow',
    outputSchema: GetKeralaTravelNewsOutputSchema,
  },
  async () => {
    const {output} = await prompt();
    return output!;
  }
);
