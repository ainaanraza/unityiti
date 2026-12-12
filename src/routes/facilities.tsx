import { createFileRoute } from "@tanstack/react-router";
import { FacilitiesPage, pageHead } from "@/components/institute-sections";
export const Route = createFileRoute("/facilities")({ head: () => pageHead("Workshops & Facilities", "Discover Unity ITI workshops, computer lab, library, classrooms and campus amenities in Lucknow."), component: FacilitiesPage });