import PageHeader from "../components/ui/PageHeader";
import AboutSchool from "../components/home/AboutSchool";
import WhyChooseUs from "../components/home/WhyChooseUs";

export default function About() {
  return (
    <>
      <PageHeader 
        title="About Allied School"
        subtitle="Discover our history, mission, and the core values that drive our commitment to educational excellence."
        breadcrumbs="About Us"
      />
      <AboutSchool />
      <WhyChooseUs />
    </>
  );
}
