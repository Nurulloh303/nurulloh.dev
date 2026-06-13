import { ContentManager } from "@/components/dashboard/content-manager";

export default function TestimonialsDashboardPage() {
  return (
    <ContentManager
      type="testimonials"
      title="Testimonials CRUD"
      description="Publish social proof and feedback from clients or teams."
      fields={["name", "role", "company", "quote", "avatar"]}
    />
  );
}
