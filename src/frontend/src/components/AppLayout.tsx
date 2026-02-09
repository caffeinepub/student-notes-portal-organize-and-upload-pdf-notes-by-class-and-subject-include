import { BookOpen, Heart } from 'lucide-react';

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const currentYear = new Date().getFullYear();
  const appIdentifier = typeof window !== 'undefined' 
    ? encodeURIComponent(window.location.hostname) 
    : 'unknown-app';

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Background pattern */}
      <div 
        className="fixed inset-0 opacity-[0.03] pointer-events-none z-0"
        style={{
          backgroundImage: 'url(/assets/generated/notes-pattern.dim_1024x1024.png)',
          backgroundRepeat: 'repeat',
          backgroundSize: '512px 512px'
        }}
      />

      {/* Header */}
      <header className="relative z-10 bg-gradient-to-r from-primary via-accent to-secondary shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-3">
              <div className="bg-white/90 p-2.5 rounded-xl shadow-md">
                <BookOpen className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-display font-bold text-white">
                  Student Notes Portal
                </h1>
                <p className="text-sm text-white/90">
                  Organize and access your study materials
                </p>
              </div>
            </div>
          </div>
          
          {/* Hero image */}
          <div className="relative w-full h-32 sm:h-40 md:h-48 overflow-hidden rounded-t-2xl mt-4">
            <img 
              src="/assets/generated/notes-hero.dim_1600x600.png" 
              alt="Student notes illustration"
              className="w-full h-full object-cover object-center"
            />
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 relative z-10">
        {children}
      </main>

      {/* Footer */}
      <footer className="relative z-10 bg-card border-t border-border mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-sm text-muted-foreground">
            <span>© {currentYear} Student Notes Portal.</span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center gap-1.5">
              Built with <Heart className="w-4 h-4 text-destructive fill-destructive" /> using{' '}
              <a 
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
