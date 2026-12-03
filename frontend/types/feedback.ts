export interface Feedback {
  id: number;
  created_at: string;

  rating_overall: number | null;
  rating_promises: number | null;
  rating_accessibility: number | null;
  rating_responsiveness: number | null;
  rating_transparency: number | null;
  rating_welfare: number | null;
  rating_communication: number | null;
  rating_service_delivery: number | null;

  meets_expectations: string | null;
  falling_short_area: string | null;
  falling_short_executive: string | null;
  publicity_over_service: string | null;
  update_frequency: string | null;

  failed_to_deliver: string | null;
  biggest_failure: string | null;
  ignored_concerns: string | null;
  disagreed_decisions: string | null;
  stop_start_continue: string | null;
  pressing_issues: string | null;
  question_for_president: string | null;
}

export type AnswerKey = Exclude<keyof Feedback, "id" | "created_at">;