import { Edit3, BookOpen, FolderHeart, HelpCircle, LogOut, GripVertical, Bold, Italic, Link, Quote, Lightbulb } from "lucide-react";

export default function EditorView() {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="h-screen w-72 fixed left-0 top-0 pt-24 bg-surface-container-low border-r border-outline-variant/10 flex flex-col p-8 gap-y-4">
        <div className="mb-12 px-2">
          <div className="flex items-center gap-4 mb-3">
            <div className="w-8 h-8 bg-on-background rounded flex items-center justify-center">
              <span className="text-background text-[11px] font-bold">A</span>
            </div>
            <span className="text-on-surface text-base font-bold font-headline tracking-tighter-headline">Workspace</span>
          </div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-on-surface-variant font-headline font-bold opacity-30">Editorial Suite</p>
        </div>

        <button className="flex items-center gap-4 px-4 py-3 w-full text-left bg-surface-container-high text-on-surface rounded font-headline font-bold text-[10px] transition-all tracking-[0.2em] uppercase">
          <Edit3 className="w-3.5 h-3.5" />
          Drafts
        </button>
        <button className="flex items-center gap-4 px-4 py-3 w-full text-left text-on-surface-variant hover:bg-surface-container-high/50 rounded font-headline font-bold text-[10px] transition-all tracking-[0.2em] uppercase opacity-50 hover:opacity-100">
          <BookOpen className="w-3.5 h-3.5" />
          Published
        </button>
        <button className="flex items-center gap-4 px-4 py-3 w-full text-left text-on-surface-variant hover:bg-surface-container-high/50 rounded font-headline font-bold text-[10px] transition-all tracking-[0.2em] uppercase opacity-50 hover:opacity-100">
          <FolderHeart className="w-3.5 h-3.5" />
          Collections
        </button>

        <div className="mt-12 mb-4 px-4">
          <span className="text-[10px] uppercase tracking-[0.3em] text-on-surface-variant/20 font-bold">The Structured Thought</span>
        </div>
        
        <nav className="space-y-3">
          {[
            { id: 1, title: "Introduction", active: true },
            { id: 2, title: "Core Argument", active: false },
            { id: 3, title: "Evidence Layer", active: false },
            { id: 4, title: "Conclusion", active: false }
          ].map((item) => (
            <div key={item.id} className="group flex items-center justify-between px-4 py-2 text-[11px] text-on-surface-variant cursor-pointer hover:text-on-surface transition-colors">
              <div className="flex items-center gap-4">
                <span className={`w-1 h-1 rounded-full ${item.active ? "bg-on-background" : "bg-outline-variant/30"}`}></span>
                <span className={item.active ? "font-bold text-on-surface" : "font-medium opacity-50"}>{item.title}</span>
              </div>
              <GripVertical className="w-3 h-3 opacity-0 group-hover:opacity-30 transition-opacity" />
            </div>
          ))}
        </nav>

        <div className="mt-auto pt-8 border-t border-outline-variant/10">
          <button className="flex items-center gap-4 px-4 py-3 w-full text-left text-on-surface-variant hover:text-on-surface transition-all text-[10px] font-bold uppercase tracking-[0.2em] opacity-50 hover:opacity-100">
            <HelpCircle className="w-3.5 h-3.5" />
            Help
          </button>
          <button className="flex items-center gap-4 px-4 py-3 w-full text-left text-on-surface-variant hover:text-on-surface transition-all text-[10px] font-bold uppercase tracking-[0.2em] opacity-50 hover:opacity-100">
            <LogOut className="w-3.5 h-3.5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="pl-72 pt-24 w-full">
        <div className="max-w-4xl mx-auto px-16 py-24">
          <div className="mb-24 mt-16 relative">
            <span className="block text-on-surface-variant font-headline text-[11px] font-semibold tracking-[0.3em] uppercase mb-8 opacity-30">Essay Draft / #024</span>
            <h1 className="font-headline text-5xl md:text-6xl font-bold tracking-tighter-headline text-on-background leading-[0.95] mb-12 text-balance">
              The Architecture of <br/>
              <span className="italic font-body font-light opacity-60">Structured Thinking</span>
            </h1>
            <div className="h-px w-24 bg-outline-variant/20"></div>
          </div>

          <article className="space-y-20">
            <section className="group relative">
              <h2 className="font-headline text-3xl font-bold text-on-surface mb-10 tracking-tight-headline">Refining the Intellectual Scaffold</h2>
              <p className="font-body text-xl leading-[1.8] text-on-surface/90">
                In the age of digital cacophony, the ability to architect one's thoughts isn't just a skill — it's a form of mental resistance. We often mistake volume for depth, yet the most enduring ideas are those built upon a foundation of intentional constraint.
              </p>
            </section>

            <div className="bg-surface-container-low p-12 rounded border border-outline-variant/10 my-20">
              <div className="flex gap-8">
                <Lightbulb className="text-on-surface-variant w-6 h-6 opacity-40" />
                <div className="space-y-4">
                  <span className="font-headline font-bold text-[10px] tracking-[0.25em] text-on-surface-variant uppercase opacity-40">Principle of the Midnight Architect</span>
                  <p className="font-body text-xl text-on-surface leading-relaxed italic opacity-90">
                    Structure does not stifle creativity; it focuses it. Like a prism, it takes the chaotic white light of inspiration and separates it into a coherent spectrum of actionable arguments.
                  </p>
                </div>
              </div>
            </div>

            <section className="group relative">
              <p className="font-body text-lg leading-[1.85] text-on-surface-variant mb-10 opacity-80">
                Consider the brutalist approach to literature. There is no decorative fluff, no unnecessary adjectives acting as load-bearing walls. Instead, the raw material of the concept is exposed. Every sentence serves the structural integrity of the overall narrative. 
              </p>
              <p className="font-body text-lg leading-[1.85] text-on-surface-variant opacity-80">
                When we write within a <span className="text-on-surface font-bold border-b border-outline-variant/30">structured environment</span>, we are essentially building a map for the reader's consciousness to navigate. The left-to-right flow is secondary to the hierarchical depth.
              </p>
            </section>

            <section className="py-12">
              <div className="w-full h-[500px] bg-surface-container-low rounded overflow-hidden group cursor-crosshair border border-outline-variant/10">
                <img 
                  src="https://picsum.photos/seed/brutalist-arch/1200/600" 
                  alt="Abstract Architectural Structure" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale opacity-30 group-hover:opacity-50 transition-all duration-1000 ease-out"
                />
              </div>
              <div className="mt-8 flex justify-between items-center text-[10px] font-label text-on-surface-variant uppercase tracking-[0.3em] font-bold opacity-30">
                <span>Fig 1.1 — Spatial Organization of Linear Logic</span>
                <span>Captured at 02:44 AM</span>
              </div>
            </section>

            <section className="space-y-12">
              <h3 className="font-headline text-[11px] font-bold text-on-surface uppercase tracking-[0.3em] opacity-30">Core Tenets</h3>
              <ul className="space-y-12 font-body text-lg text-on-surface-variant">
                {[
                  { id: "01", title: "The Void as Value", desc: "Embracing whitespace within the document is as crucial as the text itself." },
                  { id: "02", title: "Asymmetric Balance", desc: "Allow headers to breathe, even if it creates an \"uneven\" page. Focus follows flow, not symmetry." },
                  { id: "03", title: "Materiality of Type", desc: "Use modern sans-serif fonts for the interface and clarity, ensuring the system remains architectural and functional." }
                ].map((tenet) => (
                  <li key={tenet.id} className="flex items-start gap-8">
                    <span className="text-on-surface-variant font-headline font-bold text-[10px] pt-2 tracking-tighter opacity-30">{tenet.id}.</span>
                    <span className="opacity-90 leading-relaxed"><strong className="text-on-surface font-bold tracking-tight-headline">{tenet.title}:</strong> {tenet.desc}</span>
                  </li>
                ))}
              </ul>
            </section>
          </article>

          {/* Floating Toolbar */}
          <div className="fixed bottom-12 left-1/2 -translate-x-1/2 bg-background/90 backdrop-blur-md px-8 py-4 rounded-full border border-outline-variant/20 shadow-2xl flex items-center gap-8 z-50">
            <div className="flex items-center gap-3 border-r border-outline-variant/10 pr-8">
              <button className="p-2.5 text-on-surface-variant hover:text-on-surface transition-colors"><Bold className="w-4 h-4" /></button>
              <button className="p-2.5 text-on-surface-variant hover:text-on-surface transition-colors"><Italic className="w-4 h-4" /></button>
              <button className="p-2.5 text-on-surface-variant hover:text-on-surface transition-colors"><Link className="w-4 h-4" /></button>
            </div>
            <div className="flex items-center gap-3 border-r border-outline-variant/10 pr-8">
              <button className="p-2.5 text-on-surface-variant hover:text-on-surface transition-colors font-headline font-bold text-[11px] uppercase tracking-widest">H1</button>
              <button className="p-2.5 text-on-surface-variant hover:text-on-surface transition-colors font-headline font-bold text-[11px] uppercase tracking-widest">H2</button>
              <button className="p-2.5 text-on-surface-variant hover:text-on-surface transition-colors"><Quote className="w-4 h-4" /></button>
            </div>
            <div className="flex items-center gap-4 pl-2">
              <span className="text-[10px] font-label text-on-surface-variant uppercase font-bold tracking-[0.2em] opacity-30">1,244 Words</span>
              <button className="bg-on-background text-background px-6 py-2.5 rounded-full font-headline font-bold text-[10px] uppercase tracking-[0.2em] hover:opacity-90 transition-opacity">
                Preview
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
