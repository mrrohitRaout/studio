// A Genkit Flow that uses AI to find the closest match for a user's search query across multiple e-commerce platforms, even with misspellings or slight variations.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProductSearchInputSchema = z.object({
  query: z.string().describe('The user search query for a product.'),
});
export type ProductSearchInput = z.infer<typeof ProductSearchInputSchema>;

const ProductMatchSchema = z.object({
  productName: z.string().describe('The name of the matched product.'),
  confidenceScore: z.number().describe('A score indicating the confidence of the match (0-1).'),
});
export type ProductMatch = z.infer<typeof ProductMatchSchema>;

const AIPoweredProductMatchingOutputSchema = z.array(ProductMatchSchema);
export type AIPoweredProductMatchingOutput = z.infer<typeof AIPoweredProductMatchingOutputSchema>;

export async function findBestProductMatches(input: ProductSearchInput): Promise<AIPoweredProductMatchingOutput> {
  return aiPoweredProductMatchingFlow(input);
}

const productMatchingPrompt = ai.definePrompt({
  name: 'productMatchingPrompt',
  input: {schema: ProductSearchInputSchema},
  output: {schema: AIPoweredProductMatchingOutputSchema},
  prompt: `You are an AI assistant designed to find the best product matches for a given user search query across multiple e-commerce platforms.

  Given the following user search query, identify the best product matches and provide a confidence score for each match.

  User Search Query: {{{query}}}

  Return the results as a JSON array of product matches, including the product name and a confidence score between 0 and 1.
  The confidence score indicates how well the product name matches the intent of the user's query, also taking into account that there may be misspellings in the query. 
  The best matches should appear first in the array.
  `,
});

const aiPoweredProductMatchingFlow = ai.defineFlow(
  {
    name: 'aiPoweredProductMatchingFlow',
    inputSchema: ProductSearchInputSchema,
    outputSchema: AIPoweredProductMatchingOutputSchema,
  },
  async input => {
    const {output} = await productMatchingPrompt(input);
    return output!;
  }
);
