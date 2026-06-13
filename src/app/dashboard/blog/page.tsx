import { ContentManager } from "@/components/dashboard/content-manager";

export default function BlogDashboardPage() {
  return (
    <ContentManager
      type="posts"
      title="Blog CMS"
      description="Create and manage featured articles with tags, categories, and excerpts."
      fields={["title", "excerpt", "content", "tags", "categories"]}
    />
  );
}
