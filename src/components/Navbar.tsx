import { Search, Bell, Settings, User } from "lucide-react";

interface NavbarProps {
  onViewChange: (view: "feed" | "article" | "editor") => void;
  currentView: string;
}

export default function Navbar({ onViewChange, currentView }: NavbarProps) {
  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-outline-variant/20">
      <div className="flex items-center justify-between px-10 py-4 max-w-screen-2xl mx-auto">
        <div className="flex items-center gap-16">
          <span 
            className="text-base font-bold tracking-tight text-on-background font-headline cursor-pointer uppercase"
            onClick={() => onViewChange("feed")}
          >
            Midnight Architect
          </span>
          <div className="hidden md:flex items-center gap-10 font-headline text-[13px] font-medium">
            <button 
              onClick={() => onViewChange("feed")}
              className={`${currentView === "feed" ? "text-on-background" : "text-on-surface-variant hover:text-on-surface"} transition-colors duration-200 relative py-1`}
            >
              Feed
              {currentView === "feed" && <span className="absolute bottom-0 left-0 w-full h-[1px] bg-on-background"></span>}
            </button>
            <button 
              onClick={() => onViewChange("article")}
              className={`${currentView === "article" ? "text-on-background" : "text-on-surface-variant hover:text-on-surface"} transition-colors duration-200 relative py-1`}
            >
              Library
              {currentView === "article" && <span className="absolute bottom-0 left-0 w-full h-[1px] bg-on-background"></span>}
            </button>
            <button className="text-on-surface-variant hover:text-on-surface transition-colors duration-200 py-1 opacity-40 cursor-not-allowed">Archives</button>
          </div>
        </div>
        <div className="flex items-center gap-8">
          <div className="hidden lg:flex items-center bg-surface-container-low px-4 py-1.5 rounded border border-outline-variant/20">
            <Search className="text-on-surface-variant w-3.5 h-3.5" />
            <input 
              className="bg-transparent border-none focus:outline-none text-[11px] font-label w-36 text-on-surface ml-3 placeholder:text-on-surface-variant/40" 
              placeholder="Search archives..." 
              type="text"
            />
          </div>
          <div className="flex items-center gap-5">
            <button className="text-on-surface-variant hover:text-on-surface transition-colors">
              <Bell className="w-4 h-4" />
            </button>
            <button className="text-on-surface-variant hover:text-on-surface transition-colors">
              <Settings className="w-4 h-4" />
            </button>
          </div>
          <button 
            onClick={() => onViewChange("editor")}
            className="bg-on-background text-background px-6 py-2 rounded font-headline text-[10px] font-bold uppercase tracking-[0.2em] hover:opacity-90 active:scale-95 transition-all"
          >
            Publish
          </button>
          <div className="h-7 w-7 rounded bg-surface-container-highest overflow-hidden border border-outline-variant/30">
            <img 
              alt="User profile" 
              src="https://picsum.photos/seed/architect/100/100" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </nav>
  );
}
