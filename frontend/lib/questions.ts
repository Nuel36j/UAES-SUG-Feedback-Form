import type { AnswerKey } from "@/types/feedback";

export type QuestionType = "rating" | "choice" | "text";

export interface Question {
  key: AnswerKey;
  label: string;
  type: QuestionType;
}

export interface Section {
  title: string;
  questions: Question[];
}

export const SECTIONS: Section[] = [
  {
    title: "Performance ratings (1 to 10)",
    questions: [
      { key: "rating_overall", label: "Overall performance of the current SUG administration", type: "rating" },
      { key: "rating_promises", label: "Fulfilment of campaign promises", type: "rating" },
      { key: "rating_accessibility", label: "Accessibility of SUG executives to ordinary students", type: "rating" },
      { key: "rating_responsiveness", label: "Responsiveness to students' complaints", type: "rating" },
      { key: "rating_transparency", label: "Transparency and accountability", type: "rating" },
      { key: "rating_welfare", label: "Efforts towards student welfare", type: "rating" },
      { key: "rating_communication", label: "Effectiveness of communication with students", type: "rating" },
      { key: "rating_service_delivery", label: "Project execution and service delivery", type: "rating" },
    ],
  },
  {
    title: "Multiple choice",
    questions: [
      { key: "meets_expectations", label: "Has the administration met your expectations?", type: "choice" },
      { key: "falling_short_area", label: "Which area is the SUG falling short in?", type: "choice" },
      { key: "falling_short_executive", label: "Which executive is falling short of their responsibilities?", type: "choice" },
      { key: "publicity_over_service", label: "Does the administration prioritise publicity over service delivery?", type: "choice" },
      { key: "update_frequency", label: "How often do you receive meaningful updates?", type: "choice" },
    ],
  },
  {
    title: "Open feedback",
    questions: [
      { key: "failed_to_deliver", label: "What has the administration failed to deliver?", type: "text" },
      { key: "biggest_failure", label: "Biggest failure or disappointment", type: "text" },
      { key: "ignored_concerns", label: "Important student concerns that have been ignored", type: "text" },
      { key: "disagreed_decisions", label: "Decisions or actions you strongly disagree with", type: "text" },
      { key: "stop_start_continue", label: "What should the SUG stop, start and continue doing?", type: "text" },
      { key: "pressing_issues", label: "Three pressing issues to address before leaving office", type: "text" },
      { key: "question_for_president", label: "What would you ask the SUG President?", type: "text" },
    ],
  },
];

const CHOICE_LABELS: Record<string, string> = {
  transparency_accountability: "Transparency & Accountability",
  president: "President",
  vice_president: "Vice President",
  secretary_general: "Secretary General",
  assistant_secretary_general: "Assistant Secretary General",
  pro_director_of_information: "P.R.O / Director of Information",
  director_of_treasury: "Director of Treasury",
  director_of_finance: "Director of Finance",
  director_of_welfare: "Director of Welfare",
  director_of_sports: "Director of Sports",
  director_of_socials: "Director of Socials",
  director_of_transport: "Director of Transport",
  director_of_academics: "Director of Academics",
};

export function formatAnswer(value: string | number | null, type: QuestionType): string {
  if (value === null || value === "") return "";
  if (type !== "choice") return String(value);
  const text = String(value);
  if (CHOICE_LABELS[text]) return CHOICE_LABELS[text];
  const spaced = text.replace(/_/g, " ");
  return spaced.charAt(0).toUpperCase() + spaced.slice(1);
}