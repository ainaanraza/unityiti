import { createFileRoute } from "@tanstack/react-router";
import { CoursesPage, pageHead } from "@/components/institute-sections";
export const Route = createFileRoute("/courses")({ head: () => pageHead("Courses", "Six NCVT-approved courses at Unity ITI Lucknow: Electrician, Draughtsman (Civil), Refrigeration & AC, COPA, Sewing Technology and Basic Cosmetology, plus short courses."), component: CoursesPage });
