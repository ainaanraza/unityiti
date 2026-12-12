import { createFileRoute } from "@tanstack/react-router";
import { ContactPage, pageHead } from "@/components/institute-sections";
export const Route = createFileRoute("/contact")({ head: () => pageHead("Contact & Directions", "Contact Unity ITI at Unity College Campus, Husainabad, Lucknow. Phone +91 75228 26222 or email uitioffice@gmail.com."), component: ContactPage });