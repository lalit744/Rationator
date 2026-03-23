import { useState } from "react";
import Navbar from "./components/Navbar";
import FeedView from "./views/FeedView";
import ArticleView from "./views/ArticleView";
import EditorView from "./views/EditorView";

type View = "feed" | "article" | "editor";

export default function App() {
  const [currentView, setCurrentView] = useState<View>("feed");

  const renderView = () => {
    switch (currentView) {
      case "feed":
        return <FeedView onArticleClick={() => setCurrentView("article")} />;
      case "article":
        return <ArticleView />;
      case "editor":
        return <EditorView />;
      default:
        return <FeedView onArticleClick={() => setCurrentView("article")} />;
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-background">
      <Navbar onViewChange={setCurrentView} currentView={currentView} />
      
      <main>
        {renderView()}
      </main>

      {currentView !== "editor" && (
        <footer className="w-full border-t border-outline-variant/20 bg-background">
          <div className="flex flex-col md:flex-row justify-between items-center px-12 py-12 w-full max-w-screen-2xl mx-auto gap-8">
            <div className="flex flex-col gap-2">
              <span className="font-headline font-black text-on-background text-xl tracking-tighter">Midnight Architect</span>
              <p className="font-body italic text-sm text-on-surface-variant">© 2024 Midnight Architect Editorial. All rights reserved.</p>
            </div>
            <div className="flex gap-8">
              <a className="font-body italic text-sm text-on-surface-variant hover:text-on-surface transition-all" href="#">Terms</a>
              <a className="font-body italic text-sm text-on-surface-variant hover:text-on-surface transition-all" href="#">Privacy</a>
              <a className="font-body italic text-sm text-on-surface-variant hover:text-on-surface transition-all" href="#">Manifesto</a>
              <a className="font-body italic text-sm text-on-surface-variant hover:text-on-surface transition-all" href="#">Support</a>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
