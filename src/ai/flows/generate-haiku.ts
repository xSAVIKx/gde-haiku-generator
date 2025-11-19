// src/ai/flows/generate-haiku.ts
'use server';
/**
 * @fileOverview Generates a haiku based on a selected theme using Gemini Flash.
 *
 * - generateHaiku - A function that generates a haiku based on the selected theme.
 * - GenerateHaikuInput - The input type for the generateHaiku function.
 * - GenerateHaikuOutput - The return type for the generateHaiku function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateHaikuInputSchema = z.object({
  theme: z
    .enum(['GDE', 'GDG', 'DevFest', 'Google'])
    .describe('The theme for the haiku generation.'),
});
export type GenerateHaikuInput = z.infer<typeof GenerateHaikuInputSchema>;

const GenerateHaikuOutputSchema = z.object({
  haiku: z.string().describe('The generated haiku.'),
});
export type GenerateHaikuOutput = z.infer<typeof GenerateHaikuOutputSchema>;

export async function generateHaiku(input: GenerateHaikuInput): Promise<GenerateHaikuOutput> {
  return generateHaikuFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateHaikuPrompt',
  input: {schema: GenerateHaikuInputSchema},
  output: {schema: GenerateHaikuOutputSchema},
  prompt: `You are a creative AI assistant tasked with generating haikus.

  Generate a haiku based on the following theme: {{{theme}}}

  The haiku should follow the traditional 5-7-5 syllable structure.
  `,
});

const generateHaikuFlow = ai.defineFlow(
  {
    name: 'generateHaikuFlow',
    inputSchema: GenerateHaikuInputSchema,
    outputSchema: GenerateHaikuOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
