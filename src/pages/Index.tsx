import WolfNavigation from "@/components/wolf/WolfNavigation";
import WolfHero from "@/components/wolf/WolfHero";
import WolfServices from "@/components/wolf/WolfServices";
import WolfTeam from "@/components/wolf/WolfTeam";
import WolfGallery from "@/components/wolf/WolfGallery";
import WolfHours from "@/components/wolf/WolfHours";
import WolfBooking from "@/components/wolf/WolfBooking";
import WolfContact from "@/components/wolf/WolfContact";
import WolfFooter from "@/components/wolf/WolfFooter";

const Index = () => {
  return (
    <div className="min-h-screen">
      <WolfNavigation />
      <main>
        <WolfHero />
        <WolfServices />
        <WolfTeam />
        <WolfGallery />
        <WolfHours />
        <WolfBooking />
        <WolfContact />
      </main>
      <WolfFooter />
    </div>
  );
};

export default Index;
