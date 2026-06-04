'use server';
/**
 * @fileOverview This file implements a Genkit flow to generate an AI-powered summary
 * of a project's health based on recent daily reports for administrators.
 *
 * - adminProjectHealthInsights - A function that handles the project health summary generation.
 * - AdminProjectHealthInsightsInput - The input type for the adminProjectHealthInsights function.
 * - AdminProjectHealthInsightsOutput - The return type for the adminProjectHealthInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdminProjectHealthInsightsInputSchema = z.object({
  projectId: z.string().describe('The ID of the project.'),
  dailyReportsContent:
    z.string().describe(
      'Concatenated content of recent daily reports, detailing work done, issues, and milestones.'
    ),
});
export type AdminProjectHealthInsightsInput = z.infer<
  typeof AdminProjectHealthInsightsInputSchema
>;

const AdminProjectHealthInsightsOutputSchema = z.object({
  summary:
    z.string().describe(
      'An AI-generated summary highlighting potential issues, blockers, or significant milestones.'
    ),
});
export type AdminProjectHealthInsightsOutput = z.infer<
  typeof AdminProjectHealthInsightsOutputSchema
>;

export async function adminProjectHealthInsights(
  input: AdminProjectHealthInsightsInput
): Promise<AdminProjectHealthInsightsOutput> {
  return adminProjectHealthInsightsFlow(input);
}

const adminProjectHealthInsightsPrompt = ai.definePrompt({
  name: 'adminProjectHealthInsightsPrompt',
  input: {schema: AdminProjectHealthInsightsInputSchema},
  output: {schema: AdminProjectHealthInsightsOutputSchema},
  prompt: `You are an AI assistant tasked with summarizing project health for an administrator.
Your goal is to quickly assess the project's status by analyzing recent daily reports.

From the provided daily reports, identify and summarize:
- Any potential issues or problems reported.
- Any blockers preventing progress.
- Significant milestones achieved or critical progress updates.

Combine these points into a concise summary that allows an administrator to quickly gauge the project's health and determine if intervention is needed.

Daily Reports Content:
---
{{{dailyReportsContent}}}
---

Provide the summary in a clear and actionable manner.`,
});

const adminProjectHealthInsightsFlow = ai.defineFlow(
  {
    name: 'adminProjectHealthInsightsFlow',
    inputSchema: AdminProjectHealthInsightsInputSchema,
    outputSchema: AdminProjectHealthInsightsOutputSchema,
  },
  async (input) => {
    const {output} = await adminProjectHealthInsightsPrompt(input);
    if (!output) {
      throw new Error('Failed to generate project health summary.');
    }
    return output;
  }
);
