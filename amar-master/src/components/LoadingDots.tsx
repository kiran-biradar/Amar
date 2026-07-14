export const LoadingDots = () => {
  return (
    <div className="flex items-center justify-center gap-2">
      <div className="w-3 h-3 bg-primary rounded-full animate-pulse-glow" style={{ animationDelay: "0s" }} />
      <div className="w-3 h-3 bg-primary rounded-full animate-pulse-glow" style={{ animationDelay: "0.2s" }} />
      <div className="w-3 h-3 bg-primary rounded-full animate-pulse-glow" style={{ animationDelay: "0.4s" }} />
    </div>
  );
};
