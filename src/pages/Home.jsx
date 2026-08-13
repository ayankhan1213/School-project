import Hero from "../components/home/Hero";
import Statistics from "../components/home/Statistics";
import AboutSchool from "../components/home/AboutSchool";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Academics from "../components/home/Academics";
import LearningExperience from "../components/home/LearningExperience";
import CampusLife from "../components/home/CampusLife";
import Faculty from "../components/home/Faculty";
import Achievements from "../components/home/Achievements";
import AdmissionsCTA from "../components/home/AdmissionsCTA";
import Gallery from "../components/home/Gallery";
import Testimonials from "../components/home/Testimonials";
import FAQ from "../components/home/FAQ";

export default function Home() {
  return (
    <>
      <div id="home">
        <Hero />
      </div>
      <Statistics />
      <div id="about">
        <AboutSchool />
        <WhyChooseUs />
      </div>
      <div id="academics">
        <Academics />
        <LearningExperience />
      </div>
      <div id="campus-life">
        <CampusLife />
      </div>
      <div id="faculty">
        <Faculty />
      </div>
      <div id="achievements">
        <Achievements />
      </div>
      <div id="admissions">
        <AdmissionsCTA />
      </div>
      <div id="gallery">
        <Gallery />
      </div>
      <Testimonials />
      <div id="contact">
        <FAQ />
      </div>
    </>
  );
}
