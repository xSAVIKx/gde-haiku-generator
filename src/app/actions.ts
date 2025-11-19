'use server';

import {
  generateHaiku,
} from '@/ai/flows/generate-haiku';
import { z } from 'zod';

const haikuSchema = z.object({
  theme: z.enum(['GDE', 'GDG', 'DevFest', 'Google']),
});

interface FormState {
  haiku: string | null;
  error: string | null;
}

export async function createHaikuAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = haikuSchema.safeParse({
    theme: formData.get('theme'),
  });

  if (!validatedFields.success) {
    return {
      error: 'Please select a valid theme.',
      haiku: null,
    };
  }

  try {
    const result = await generateHaiku({ theme: validatedFields.data.theme });
    return {
      haiku: result.haiku,
      error: null,
    };
  } catch (error) {
    console.error('Haiku generation failed:', error);
    return {
      error: 'Failed to generate haiku. Please try again later.',
      haiku: null,
    };
  }
}
