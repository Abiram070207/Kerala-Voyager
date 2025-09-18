
'use server';
/**
 * @fileOverview An AI-powered weather fetcher for the widget.
 *
 * - getWidgetWeather - Fetches a single, current weather status.
 * - WeatherStatus - The return type for the getWidgetWeather function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WeatherStatusSchema = z.object({
  temp: z.number().describe("The current temperature in Celsius."),
  city: z.string().describe("The city for which the weather is being reported (e.g., Kochi, Munnar, Trivandrum)."),
  description: z.enum(['Clear', 'Clouds', 'Rain', 'Snow', 'Windy']).describe("A simple, one-word description of the weather condition."),
});
export type WeatherStatus = z.infer<typeof WeatherStatusSchema>;

export async function getWidgetWeather(): Promise<WeatherStatus> {
  return getWidgetWeatherFlow();
}

const prompt = ai.definePrompt({
  name: 'getWidgetWeatherPrompt',
  output: {schema: WeatherStatusSchema},
  prompt: `You are a weather service. Provide the current, realistic weather for a major city in Kerala, India (like Kochi, Trivandrum, or Kozhikode).
  
  Provide the temperature in Celsius and a simple, one-word description of the weather.
  The valid descriptions are: Clear, Clouds, Rain, Snow, Windy.
  
  Do not add any extra information or formatting.`,
});

const getWidgetWeatherFlow = ai.defineFlow(
  {
    name: 'getWidgetWeatherFlow',
    outputSchema: WeatherStatusSchema,
  },
  async () => {
    const {output} = await prompt();
    return output!;
  }
);
