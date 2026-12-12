import { createFileRoute } from "@tanstack/react-router";
import { AdmissionPage, pageHead } from "@/components/institute-sections";
export const Route = createFileRoute("/admission")({
  validateSearch: (search: Record<string, unknown>): { course?: string } => typeof search['course'] === "string" ? { course: search['course'] } : {},
  head: () => pageHead("Admissions", "See admission steps, who can apply, the documents to bring and the prospectus for Unity ITI Lucknow."),
  component: Admission,
});
function Admission() { const { course } = Route.useSearch(); return <AdmissionPage key={course} selectedCourse={course ?? ""} />; }