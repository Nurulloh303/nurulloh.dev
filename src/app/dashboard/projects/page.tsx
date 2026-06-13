import { ContentManager } from "@/components/dashboard/content-manager";

export default function ProjectsDashboardPage() {
  return (
    <ContentManager
      type="projects"
      title="Projects CRUD"
      description="Manage project cards, links, metrics, and showcase content."
      fields={["title", "description", "url", "category", "stack", "metrics"]}
    />
  );
}
