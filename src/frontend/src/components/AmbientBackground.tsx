export default function AmbientBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Gradient base */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-muted/30" />
      
      {/* Animated color blobs */}
      <div className="absolute top-0 -left-20 w-96 h-96 bg-ambient-1/20 rounded-full blur-3xl animate-float" 
           style={{ animationDelay: '0s', animationDuration: '8s' }} />
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-ambient-2/20 rounded-full blur-3xl animate-float" 
           style={{ animationDelay: '2s', animationDuration: '10s' }} />
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-ambient-3/20 rounded-full blur-3xl animate-float" 
           style={{ animationDelay: '4s', animationDuration: '12s' }} />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" 
           style={{ animationDelay: '1s', animationDuration: '9s' }} />
      
      {/* Reduced motion fallback */}
      <style>{`
        @media (prefers-reduced-motion: reduce) {
          .animate-float {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
}
