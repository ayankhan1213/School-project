import PageHeader from "../components/ui/PageHeader";
import AcademicsSection from "../components/home/Academics";
import LearningExperience from "../components/home/LearningExperience";

export default function Academics() {
  return (
    <>
      <PageHeader 
        title="Academics"
        subtitle="A comprehensive curriculum designed to foster critical thinking, creativity, and a lifelong love of learning."
        breadcrumbs="Academics"
      />
      <div className="pt-10">
        <AcademicsSection />
      </div>
      <LearningExperience />
    </>
  );
}
