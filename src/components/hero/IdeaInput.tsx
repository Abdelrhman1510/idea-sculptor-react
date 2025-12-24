import { cn } from "@/lib/utils";

interface IdeaInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

const IdeaInput = ({ value, onChange, disabled, placeholder }: IdeaInputProps) => {
  const defaultPlaceholder = "Describe your website idea... e.g., 'A landing page for a SaaS product that helps teams collaborate on documents'";

  return (
    <div className="relative group">
      {/* Glow effect on focus */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-glow/20 via-glow-secondary/20 to-glow/20 rounded-2xl blur opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        placeholder={placeholder || defaultPlaceholder}
        className={cn(
          "relative w-full min-h-[160px] p-5 rounded-xl",
          "bg-card/50 backdrop-blur-sm",
          "border border-border/50",
          "text-foreground placeholder:text-muted-foreground/60",
          "text-base leading-relaxed",
          "resize-none",
          "transition-all duration-300",
          "focus:outline-none focus:border-glow/50 focus:bg-card/80",
          "disabled:opacity-50 disabled:cursor-not-allowed"
        )}
        rows={5}
      />
    </div>
  );
};

export default IdeaInput;
