'use server';
/**
 * @fileOverview This file defines a Genkit flow for selecting a theme for haiku generation.
 *
 * It includes:
 * - `selectThemeForHaiku`: The main function to select a theme.
 * - `ThemeSelectionInput`: The input type for the function.
 * - `ThemeSelectionOutput`: The output type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ThemeSelectionInputSchema = z.object({
  theme: z.enum(['GDE', 'GDG', 'DevFest', 'Google']).describe('The theme selected by the user for haiku generation.'),
});
export type ThemeSelectionInput = z.infer<typeof ThemeSelectionInputSchema>;

const ThemeSelectionOutputSchema = z.object({
  theme: z.enum(['GDE', 'GDG', 'DevFest', 'Google']).describe('The selected theme.'),
});
export type ThemeSelectionOutput = z.infer<typeof ThemeSelectionOutputSchema>;

/**
 * Selects a theme for haiku generation.
 * @param input The input containing the selected theme.
 * @returns The selected theme.
 */
export async function selectThemeForHaiku(input: ThemeSelectionInput): Promise<ThemeSelectionOutput> {
  return selectThemeForHaikuFlow(input);
}

const selectThemeForHaikuFlow = ai.defineFlow(
  {
    name: 'selectThemeForHaikuFlow',
    inputSchema: ThemeSelectionInputSchema,
    outputSchema: ThemeSelectionOutputSchema,
  },
  async input => {
    // Simply return the selected theme.
    return { theme: input.theme };
  }
);
