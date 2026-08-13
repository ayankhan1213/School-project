import PageHeader from "../components/ui/PageHeader";
import CampusLifeSection from "../components/home/CampusLife";
import Gallery from "../components/home/Gallery";

export default function CampusLife() {
  return (
    <>
      <PageHeader 
        title="Campus Life"
        subtitle="Experience a vibrant environment filled with clubs, sports, arts, and a community that supports your growth."
        breadcrumbs="Campus Life"
      />
      <div className="pt-10 bg-background-secondary">
        <CampusLifeSection />
      </div>
      <Gallery />
    </>
  );
}
