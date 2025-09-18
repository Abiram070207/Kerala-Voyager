
// This is an AI-powered travel itinerary generator for Kerala, offering personalized suggestions based on user preferences, budget, and duration.
// It exports the generateItinerary function, the GenerateItineraryInput type, and the GenerateItineraryOutput type.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateItineraryInputSchema = z.object({
  preferences: z.string().describe('The user\'s preferences for the trip, including interests (e.g., nature, culture, adventure), desired activities, and travel style.'),
  budget: z.string().describe('The user\'s budget for the trip (e.g., low, medium, high).'),
  duration: z.string().describe('The duration of the trip in days (e.g., 3 days, 1 week).'),
});
export type GenerateItineraryInput = z.infer<typeof GenerateItineraryInputSchema>;

const GenerateItineraryOutputSchema = z.object({
  itinerary: z.string().describe('A detailed travel itinerary for Kerala, including daily activities, suggested accommodations, and transportation options.'),
});
export type GenerateItineraryOutput = z.infer<typeof GenerateItineraryOutputSchema>;

export async function generateItinerary(input: GenerateItineraryInput): Promise<GenerateItineraryOutput> {
  return generateItineraryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateItineraryPrompt',
  input: {schema: GenerateItineraryInputSchema},
  output: {schema: GenerateItineraryOutputSchema},
  prompt: `You are an expert travel agent specializing in creating personalized itineraries for tourists visiting Kerala, India.

  Based on the user's preferences, budget, and duration, create a detailed travel itinerary that includes daily activities, suggested accommodations, and transportation options.
  
  Incorporate a variety of locations from this list: Kerala Backwaters, Munnar Tea Gardens, Fort Kochi, Thekkady, Marari Beach, Varkala Cliff, Wayanad (Chembra Peak, Edakkal Caves), Athirapally Falls, Kovalam Beach, Jatayu Earth's Center, Poovar Island, Bekal Fort, Idukki Dam, Vagamon, Silent Valley National Park, Kuttanad, Guruvayur Temple, Padmanabhaswamy Temple, Nelliyampathy, Kappad Beach, Ponmudi, Thattekad Bird Sanctuary, and Munroe Island.

  Preferences: {{{preferences}}}
  Budget: {{{budget}}}
  Duration: {{{duration}}}

  Itinerary:`,
});

const generateItineraryFlow = ai.defineFlow(
  {
    name: 'generateItineraryFlow',
    inputSchema: GenerateItineraryInputSchema,
    outputSchema: GenerateItineraryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
