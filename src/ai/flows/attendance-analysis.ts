// src/ai/flows/attendance-analysis.ts
'use server';

/**
 * @fileOverview An attendance analysis AI agent.
 *
 * - analyzeAttendance - A function that handles the attendance analysis process.
 * - AnalyzeAttendanceInput - The input type for the analyzeAttendance function.
 * - AnalyzeAttendanceOutput - The return type for the analyzeAttendance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeAttendanceInputSchema = z.object({
  attendanceData: z
    .string()
    .describe(
      'Attendance data as a string.  Must be in CSV format with headers student_id, class_id, date, status'
    ),
});
export type AnalyzeAttendanceInput = z.infer<typeof AnalyzeAttendanceInputSchema>;

const AnalyzeAttendanceOutputSchema = z.object({
  summary: z.string().describe('A summary of attendance patterns and potential issues.'),
  atRiskStudents: z.array(z.object({studentId: z.string(), reason: z.string()})).describe('List of at-risk students and the reason they are at risk.'),
});
export type AnalyzeAttendanceOutput = z.infer<typeof AnalyzeAttendanceOutputSchema>;

export async function analyzeAttendance(input: AnalyzeAttendanceInput): Promise<AnalyzeAttendanceOutput> {
  return analyzeAttendanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeAttendancePrompt',
  input: {schema: AnalyzeAttendanceInputSchema},
  output: {schema: AnalyzeAttendanceOutputSchema},
  prompt: `You are an expert in analyzing student attendance data to identify patterns and potential issues.

You will be provided with attendance data in CSV format.  The columns are:
- student_id: The ID of the student.
- class_id: The ID of the class.
- date: The date of the attendance record.
- status: The attendance status (Present/Absent).

Analyze the attendance data and provide a summary of the attendance patterns and any potential issues.
Identify any at-risk students based on their attendance records and the reasons they are considered at risk.  A student is considered at-risk if they have missed more than 20% of classes.

Attendance Data:
{{attendanceData}}`,
});

const analyzeAttendanceFlow = ai.defineFlow(
  {
    name: 'analyzeAttendanceFlow',
    inputSchema: AnalyzeAttendanceInputSchema,
    outputSchema: AnalyzeAttendanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
