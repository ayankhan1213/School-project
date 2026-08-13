import PageHeader from "../components/ui/PageHeader";
import AdmissionsCTA from "../components/home/AdmissionsCTA";
import FAQ from "../components/home/FAQ";

export default function Admissions() {
  return (
    <>
      <PageHeader 
        title="Admissions"
        subtitle="Join our diverse and vibrant community. Learn about our admission process, requirements, and upcoming enrollment dates."
        breadcrumbs="Admissions"
      />
      <div className="pt-10">
        <AdmissionsCTA />
      </div>
      <FAQ />
    </>
  );
}
