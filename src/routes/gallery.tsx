import { createFileRoute } from "@tanstack/react-router";
import { GalleryPage, pageHead } from "@/components/institute-sections";
export const Route = createFileRoute("/gallery")({ head: () => pageHead("Campus Photo Gallery", "See real photos of Unity ITI trainees, workshops, projects and campus life in Lucknow."), component: GalleryPage });