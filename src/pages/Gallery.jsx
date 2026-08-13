import PageHeader from "../components/ui/PageHeader";
import GallerySection from "../components/home/Gallery";

export default function Gallery() {
  return (
    <>
      <PageHeader 
        title="Photo Gallery"
        subtitle="Explore our campus, see our students in action, and catch a glimpse of life at Allied School."
        breadcrumbs="Gallery"
      />
      <div className="pt-10 bg-background-main min-h-[60vh]">
        <GallerySection />
      </div>
    </>
  );
}
