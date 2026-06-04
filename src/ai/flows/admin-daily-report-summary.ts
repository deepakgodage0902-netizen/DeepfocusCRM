'use server';
/**
 * @fileOverview An AI agent to summarize an editor's daily work reports for a specific project.
 *
 * - adminDailyReportSummary - A function that generates an AI-powered summary of an editor's daily work reports.
 * - AdminDailyReportSummaryInput - The input type for the adminDailyReportSummary function.
 * - AdminDailyReportSummaryOutput - The return type for the adminDailyReportSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const AdminDailyReportSummaryInputSchema = z.object({
  projectId: z.string().describe('The ID of the project.'),
  projectName: z.string().describe('The name of the project.'),
  editorName: z.string().describe('The name of the editor who submitted the reports.'),
  dailyReports: z.array(
    z.object({
      date: z.string().describe('The date of the daily report (e.g., "YYYY-MM-DD").'),
      workDone: z.string().describe('The work done by the editor for that day.'),
    })
  ).describe('An array of daily work reports for the specified project and editor.'),
});
export type AdminDailyReportSummaryInput = z.infer<typeof AdminDailyReportSummaryInputSchema>;

// Output Schema
const AdminDailyReportSummaryOutputSchema = z.object({
  summary: z.string().describe("A concise AI-generated summary of the editor's daily reports for the project."),
});
export type AdminDailyReportSummaryOutput = z.infer<typeof AdminDailyReportSummaryOutputSchema>;

// Prompt definition
const prompt = ai.definePrompt({
  name: 'adminDailyReportSummaryPrompt',
  input: {schema: AdminDailyReportSummaryInputSchema},
  output: {schema: AdminDailyReportSummaryOutputSchema},
  prompt: `You are an AI assistant tasked with summarizing an editor's daily work reports for a specific video editing project.
Your goal is to provide a concise overview of the key progress and activities, without needing to review each report individually.

Summarize the following daily reports submitted by Editor "{{editorName}}" for Project "{{projectName}}" (ID: {{projectId}}).
Focus on key achievements, progress towards project completion, and any notable issues or milestones.

Daily Reports:
{{#each dailyReports}}
- Date: {{date}}
  Work Done: {{{workDone}}}
{{/each}}

Provide a summary in a paragraph or two.`,
});

// Flow definition
const adminDailyReportSummaryFlow = ai.defineFlow(
  {
    name: 'adminDailyReportSummaryFlow',
    inputSchema: AdminDailyReportSummaryInputSchema,
    outputSchema: AdminDailyReportSummaryOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);

// Wrapper function for the flow
export async function adminDailyReportSummary(input: AdminDailyReportSummaryInput): Promise<AdminDailyReportSummaryOutput> {
  return adminDailyReportSummaryFlow(input);
}
