import { createFileRoute } from "@tanstack/react-router";
import { DisclosurePage, pageHead } from "@/components/institute-sections";
export const Route = createFileRoute("/disclosure")({ head: () => pageHead("Mandatory Disclosure", "Official affiliation, NCVT codes, staff, course seats and other information for Unity Private ITI Lucknow."), component: DisclosurePage });