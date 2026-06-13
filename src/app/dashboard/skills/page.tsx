import { ContentManager } from "@/components/dashboard/content-manager";

export default function SkillsDashboardPage() {
  return (
    <ContentManager
      type="skills"
      title="Skills CRUD"
      description="Maintain technical skill matrix and category progress values."
      fields={["name", "level", "category", "icon"]}
    />
  );
}
