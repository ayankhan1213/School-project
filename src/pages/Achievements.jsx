import PageHeader from "../components/ui/PageHeader";
import AchievementsSection from "../components/home/Achievements";
import Statistics from "../components/home/Statistics";

export default function Achievements() {
  return (
    <>
      <PageHeader 
        title="Achievements"
        subtitle="Celebrating the academic, athletic, and extracurricular success of our outstanding students."
        breadcrumbs="Achievements"
      />
      <div className="pt-20 pb-10 bg-background-main">
        <AchievementsSection />
      </div>
      <div className="pb-20">
        <Statistics />
      </div>
    </>
  );
}
