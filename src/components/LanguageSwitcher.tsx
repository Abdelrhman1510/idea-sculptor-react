import { useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

const LanguageSwitcher = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="fixed top-6 right-6 z-50 flex items-center gap-2 bg-card/80 backdrop-blur-xl border border-border/30 rounded-xl p-1">
      <button
        onClick={() => setLanguage("en")}
        className={cn(
          "px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200",
          language === "en"
            ? "bg-glow/20 text-glow"
            : "text-foreground/60 hover:text-foreground"
        )}
      >
        EN
      </button>
      <div className="w-px h-4 bg-border/30" />
      <button
        onClick={() => setLanguage("ar")}
        className={cn(
          "px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200",
          language === "ar"
            ? "bg-glow/20 text-glow"
            : "text-foreground/60 hover:text-foreground"
        )}
      >
        العربية
      </button>
    </div>
  );
};

export default LanguageSwitcher;
