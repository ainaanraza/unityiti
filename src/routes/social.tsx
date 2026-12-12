import { createFileRoute } from "@tanstack/react-router";
import { SocialPage, pageHead } from "@/components/institute-sections";

export const Route = createFileRoute("/social")({
  head: () =>
    pageHead(
      "Social Media",
      "Watch Unity ITI Lucknow YouTube workshop videos and explore @unity_iti on Instagram.",
    ),
  component: SocialPage,
});
