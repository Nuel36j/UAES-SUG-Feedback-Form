import type { AnswerKey } from "@/types/feedback";

export interface Option {
  value: string;
  label: string;
}

export type SurveyQuestion =
  | { key: AnswerKey; type: "rating"; text: string }
  | { key: AnswerKey; type: "choice"; text: string; options: Option[] }
  | { key: AnswerKey; type: "text"; text: string };

const EXPECTATIONS: Option[] = [
  { value: "yes", label: "Yes" },
  { value: "partially", label: "Partially" },
  { value: "no", label: "No" },
  { value: "not_sure", label: "Not sure" },
];

const AREAS: Option[] = [
  { value: "student_welfare", label: "Student Welfare" },
  { value: "academic_advocacy", label: "Academic Advocacy" },
  { value: "communication", label: "Communication" },
  { value: "project_execution", label: "Project Execution" },
  { value: "transparency_accountability", label: "Transparency & Accountability" },
  { value: "student_representation", label: "Student Representation" },
  { value: "other", label: "Other" },
];

const EXECUTIVES: Option[] = [
  { value: "president", label: "President" },
  { value: "vice_president", label: "Vice President" },
  { value: "secretary_general", label: "Secretary General" },
  { value: "assistant_secretary_general", label: "Assistant Secretary General" },
  { value: "pro_director_of_information", label: "P.R.O / Director of Information" },
  { value: "director_of_treasury", label: "Director of Treasury" },
  { value: "director_of_finance", label: "Director of Finance" },
  { value: "director_of_welfare", label: "Director of Welfare" },
  { value: "director_of_sports", label: "Director of Sports" },
  { value: "director_of_socials", label: "Director of Socials" },
  { value: "director_of_transport", label: "Director of Transport" },
  { value: "director_of_academics", label: "Director of Academics" },
];

const PUBLICITY: Option[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
  { value: "to_some_extent", label: "To some extent" },
  { value: "not_sure", label: "Not sure" },
];

const FREQUENCY: Option[] = [
  { value: "very_often", label: "Very often" },
  { value: "occasionally", label: "Occasionally" },
  { value: "rarely", label: "Rarely" },
  { value: "never", label: "Never" },
];

export const SURVEY_PAGES: SurveyQuestion[][] = [
  // Page 1
  [
    { key: "rating_overall", type: "rating", text: "How would you rate the overall performance of the current SUG administration?" },
    { key: "rating_promises", type: "rating", text: "How would you rate the administration's fulfilment of its campaign promises?" },
    { key: "meets_expectations", type: "choice", text: "Has the current administration met your expectations?", options: EXPECTATIONS },
    { key: "falling_short_area", type: "choice", text: "Which area do you think the SUG is falling short in?", options: AREAS },
    { key: "failed_to_deliver", type: "text", text: "What has the current SUG administration failed to deliver?" },
  ],
  // Page 2
  [
    { key: "rating_accessibility", type: "rating", text: "How accessible are SUG executives to ordinary students?" },
    { key: "rating_responsiveness", type: "rating", text: "How responsive is the administration to students' complaints?" },
    { key: "falling_short_executive", type: "choice", text: "Which SUG executive do you believe is falling short of their responsibilities?", options: EXECUTIVES },
    { key: "biggest_failure", type: "text", text: "What do you consider its biggest failure or disappointment?" },
    { key: "ignored_concerns", type: "text", text: "Which important student concerns have been ignored?" },
  ],
  // Page 3
  [
    { key: "rating_transparency", type: "rating", text: "How would you rate the administration's transparency and accountability?" },
    { key: "rating_welfare", type: "rating", text: "How would you rate the administration's efforts towards student welfare?" },
    { key: "publicity_over_service", type: "choice", text: "Do you think the administration prioritises publicity over actual service delivery?", options: PUBLICITY },
    { key: "disagreed_decisions", type: "text", text: "What decisions or actions of the administration do you strongly disagree with?" },
    { key: "stop_start_continue", type: "text", text: "What should the SUG government stop doing, start doing and continue doing?" },
  ],
  // Page 4
  [
    { key: "rating_communication", type: "rating", text: "How effective is the SUG's communication with students?" },
    { key: "rating_service_delivery", type: "rating", text: "How would you rate the administration's project execution and service delivery?" },
    { key: "update_frequency", type: "choice", text: "How often do you receive meaningful updates about SUG activities?", options: FREQUENCY },
    { key: "pressing_issues", type: "text", text: "What three pressing issues should the administration address before leaving office?" },
    { key: "question_for_president", type: "text", text: "If you could demand an explanation from the SUG President, what would you ask?" },
  ],
];  