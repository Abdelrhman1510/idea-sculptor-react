import { useState, useEffect } from "react";
import BackgroundEffects from "./BackgroundEffects";
import IdeaInput from "./IdeaInput";
import SubmitButton from "./SubmitButton";
import ResultCard from "./ResultCard";
import ResultSkeleton from "./ResultSkeleton";
import { improvePrompt } from "@/services/promptService";
import { useToast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { getTranslation } from "@/lib/translations";

const HeroSection = () => {
  const { language } = useLanguage();
  const t = (key: Parameters<typeof getTranslation>[1]) => getTranslation(language, key);
  const [idea, setIdea] = useState("");
  const [result, setResult] = useState("");
  const [typedResult, setTypedResult] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const { toast } = useToast();

  // Typing animation effect
  useEffect(() => {
    if (!isTyping || !result) return;

    let currentIndex = 0;
    const typingSpeed = 15; // milliseconds per character

    const interval = setInterval(() => {
      if (currentIndex < result.length) {
        setTypedResult(result.substring(0, currentIndex + 1));
        currentIndex++;
      } else {
        setIsTyping(false);
        clearInterval(interval);
      }
    }, typingSpeed);

    return () => clearInterval(interval);
  }, [isTyping, result]);

  const handleSubmit = async () => {
    if (!idea.trim()) {
      toast({
        title: t("emptyIdea"),
        description: t("emptyIdeaDescription"),
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setShowResult(false);
    setTypedResult("");
    setIsTyping(false);

    try {
      const improvedPrompt = await improvePrompt(idea);
      setResult(improvedPrompt);
      setShowResult(true);
      setTypedResult(""); // Reset before typing
      setIsTyping(true); // Start typing animation
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : t("failedToProcess");

      toast({
        title: t("unableToImprove"),
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <BackgroundEffects />
      
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6 py-20">
        {/* Badge */}
        <div className="opacity-0 animate-fade-in-up flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-border/50 text-sm text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-glow opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-glow"></span>
            </span>
            {t("badgeText")}
          </div>
        </div>

        {/* Headline */}
        <h1 className="opacity-0 animate-fade-in-up animation-delay-200 text-center text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6 leading-[1.1]">
          {t("headline1")}{" "}
          <span className="text-gradient bg-gradient-to-r from-glow to-glow-secondary bg-clip-text text-transparent">
            {t("headline2")}
          </span>
        </h1>

        {/* Subtext */}
        <p className="opacity-0 animate-fade-in-up animation-delay-400 text-center text-lg sm:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
          {t("subheader")}
        </p>

        {/* Input area */}
        <div className="opacity-0 animate-fade-in-up animation-delay-600 space-y-6">
          <IdeaInput
            value={idea}
            onChange={setIdea}
            disabled={isLoading}
            placeholder={t("inputPlaceholder")}
          />

          <div className="flex justify-center">
            <SubmitButton
              onClick={handleSubmit}
              isLoading={isLoading}
              disabled={!idea.trim()}
              text={t("improveButton")}
              textLoading={t("improving")}
            />
          </div>
        </div>

        {/* Result */}
        <div className="mt-12">
          {isLoading && (
            <ResultSkeleton
              userIdea={idea}
              improvingLabel={t("improvingYourIdea")}
              copyLabel={t("copyButton")}
            />
          )}
          {!isLoading && (
            <ResultCard
              result={typedResult}
              isVisible={showResult}
              isTyping={isTyping}
              titleLabel={t("improvedPrompt")}
              copyLabel={t("copyButton")}
              copiedLabel={t("copied")}
            />
          )}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
