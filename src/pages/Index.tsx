import HeroSection from "@/components/hero/HeroSection";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const Index = () => {
  return (
    <main className="min-h-screen bg-background">
      <LanguageSwitcher />
      <HeroSection />
    </main>
  );
};

export default Index;
