import { ContentManager } from "@/components/dashboard/content-manager";

export default function ExperienceDashboardPage() {
  return (
    <ContentManager
      type="experiences"
      title="Experience CRUD"
      description="Maintain timeline entries, achievements, and certifications."
      fields={["company", "role", "period", "summary", "highlights", "certifications"]}
    />
  );
}
