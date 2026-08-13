import PageHeader from "../components/ui/PageHeader";
import FacultySection from "../components/home/Faculty";

export default function Faculty() {
  return (
    <>
      <PageHeader 
        title="Our Faculty"
        subtitle="Meet our team of passionate educators who inspire, challenge, and support our students every day."
        breadcrumbs="Faculty"
      />
      <div className="pt-10 bg-white min-h-[60vh]">
        <FacultySection />
      </div>
    </>
  );
}
