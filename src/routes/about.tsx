import { createFileRoute } from "@tanstack/react-router";
import { AboutPage, pageHead } from "@/components/institute-sections";
export const Route = createFileRoute("/about")({ head: () => pageHead("About Unity", "Learn about Unity Private ITI, Lucknow, established in 1995 under the Tauheedul Muslimeen Trust."), component: AboutPage });