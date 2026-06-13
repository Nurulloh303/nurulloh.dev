import { ContentManager } from "@/components/dashboard/content-manager";

export default function ServicesDashboardPage() {
  return (
    <ContentManager
      type="services"
      title="Services CRUD"
      description="Control premium service cards and descriptions."
      fields={["title", "description", "icon", "glow", "bullets"]}
    />
  );
}
