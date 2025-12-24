const BackgroundEffects = () => {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Main gradient mesh */}
      <div className="absolute inset-0 gradient-mesh" />
      
      {/* Animated orbs */}
      <div 
        className="absolute top-1/4 -left-32 w-96 h-96 bg-glow/10 rounded-full blur-3xl animate-float"
      />
      <div 
        className="absolute top-1/3 -right-32 w-80 h-80 bg-glow-secondary/10 rounded-full blur-3xl animate-float-delayed"
      />
      <div 
        className="absolute -bottom-32 left-1/3 w-72 h-72 bg-glow/8 rounded-full blur-3xl animate-pulse-glow"
      />
      
      {/* Floating geometric shapes */}
      <div className="absolute top-20 left-[15%] w-2 h-2 bg-glow/30 rounded-full animate-float" />
      <div className="absolute top-40 right-[20%] w-1.5 h-1.5 bg-glow-secondary/40 rounded-full animate-float-delayed" />
      <div className="absolute bottom-32 left-[25%] w-1 h-1 bg-foreground/20 rounded-full animate-float" />
      <div className="absolute top-1/2 right-[10%] w-2.5 h-2.5 bg-glow/20 rounded-full animate-float-delayed" />
      
      {/* Subtle grid overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(hsl(var(--foreground)) 1px, transparent 1px),
            linear-gradient(90deg, hsl(var(--foreground)) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px'
        }}
      />
      
      {/* Vignette effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/50" />
    </div>
  );
};

export default BackgroundEffects;
