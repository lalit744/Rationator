import { ChevronDown, Share2, Bookmark, Fingerprint, MessageSquare, PlusCircle } from "lucide-react";

export default function ArticleView() {
  return (
    <div className="pt-40 pb-32 px-10 max-w-screen-2xl mx-auto">
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_minmax(auto,900px)_400px] gap-24">
        {/* Left Margin / Gutter */}
        <aside className="hidden xl:flex flex-col items-end gap-16 pt-16">
          <div className="flex flex-col gap-4 text-right">
            <span className="font-label text-[11px] uppercase tracking-[0.3em] text-on-surface-variant font-semibold opacity-40">Chapter</span>
            <span className="font-headline text-5xl font-bold text-on-background tracking-tighter-headline">01</span>
          </div>
          <div className="h-px w-16 bg-outline-variant/20"></div>
          <div className="flex flex-col gap-10 font-label text-[10px] text-on-surface-variant uppercase tracking-[0.2em] font-bold">
            <div className="flex flex-col gap-3">
              <span className="text-on-surface opacity-40">Reading Time</span>
              <span className="text-on-surface-variant">12 Minutes</span>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-on-surface opacity-40">Last Updated</span>
              <span className="text-on-surface-variant">Oct 24, 2024</span>
            </div>
          </div>
        </aside>

        {/* Reader Canvas */}
        <article className="relative">
          <header className="mb-24">
            <div className="mb-10 flex gap-3">
              <span className="bg-surface-container-high text-on-surface text-[10px] font-headline font-bold px-3 py-1 rounded uppercase tracking-widest border border-outline-variant/10">Metacognition</span>
              <span className="bg-surface-container-high text-on-surface text-[10px] font-headline font-bold px-3 py-1 rounded uppercase tracking-widest border border-outline-variant/10">Framework</span>
            </div>
            <h1 className="font-headline text-6xl md:text-7xl font-bold tracking-tighter-headline text-on-background mb-12 leading-[0.95] text-balance">
              The Structured Thought.
            </h1>
            <p className="font-body italic text-2xl text-on-surface-variant leading-relaxed max-w-3xl border-l border-outline-variant/20 pl-10 opacity-80 text-balance">
              Architecting internal systems for high-fidelity reasoning in an era of algorithmic noise.
            </p>
          </header>

          <section className="space-y-20">
            <div className="font-body text-on-surface/90 leading-[1.85] text-xl space-y-12">
              <p className="text-2xl leading-relaxed text-on-surface">
                <span className="text-8xl font-headline font-bold mr-6 float-left text-on-background leading-[0.7] opacity-10">I</span>
                n the pursuit of clarity, we often mistake information for insight. The modern intellectual landscape is a sprawling, chaotic metropolis of data points, where the loudest voice often masquerades as the most truthful. To navigate this, one must become a "Midnight Architect"—someone who builds mental structures in the quiet hours of reflection.
              </p>
              
              <h2 className="font-headline text-3xl font-bold text-on-background mt-24 mb-8 tracking-tight-headline">I. The Geometry of Logic</h2>
              <p>
                Structure is not a constraint; it is a scaffold. When we approach a problem without a pre-defined logical framework, our thoughts tend to pool in the shallowest basins of our cognitive biases. By applying geometric principles to logic—symmetry, tension, and balance—we can ensure that our conclusions are not just reactive, but architectural.
              </p>

              <div className="my-20 p-12 bg-surface-container-low rounded border border-outline-variant/10 relative overflow-hidden group">
                <span className="font-label text-[10px] uppercase text-on-surface-variant font-bold tracking-[0.3em] block mb-8 opacity-30">Observation 42</span>
                <blockquote className="text-3xl font-body italic text-on-background leading-snug">
                  "The most resilient thoughts are those that allow for their own deconstruction."
                </blockquote>
              </div>

              <p className="opacity-90">
                Consider the "Structural Pivot." This occurs when a new piece of evidence contradicts the base layer of your argument. In a standard mental model, this leads to collapse. In a structured thought, the architect simply redesigns the load-bearing walls of the argument to accommodate the new reality.
              </p>

              <h2 className="font-headline text-4xl font-bold text-on-background mt-24 mb-8 tracking-tight">II. Collapsible Complexity</h2>
              
              <div className="border border-outline-variant/30 rounded overflow-hidden bg-surface-container-low">
                <div className="flex items-center justify-between p-8 bg-surface-container-high/30 cursor-pointer hover:bg-surface-container-high/50 transition-colors">
                  <span className="font-headline font-bold text-xl tracking-tight">Appendix: The Cognitive Load Ratio</span>
                  <ChevronDown className="text-on-surface-variant w-5 h-5" />
                </div>
                <div className="p-8 text-base text-on-surface-variant font-body border-t border-outline-variant/20 leading-relaxed opacity-80">
                  This section details the mathematical relationship between information density and the retention rate of complex narratives. Researchers found that by introducing "voids" or white space within the logical flow, comprehension increased by 22% among high-stakes decision makers.
                </div>
              </div>

              <p className="mt-10 opacity-90">
                We must learn to embrace the void. Every great structure has space within it. Every great thought needs room to breathe. The tendency to over-explain is the mark of an amateur architect. The professional knows that what is left unsaid often provides the strongest support for what is spoken.
              </p>
            </div>

            <div className="relative w-full aspect-[21/9] bg-surface-container-high rounded overflow-hidden group border border-outline-variant/30">
              <img 
                src="https://picsum.photos/seed/geometry/1200/600" 
                alt="Interior Geometry" 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-40 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent"></div>
              <div className="absolute bottom-8 left-8">
                <span className="font-label text-[9px] text-on-surface font-bold tracking-[0.2em] bg-background/40 backdrop-blur-md px-3 py-1.5 rounded uppercase border border-outline-variant/30">FIG. 03: INTERIOR GEOMETRY</span>
              </div>
            </div>
          </section>

          <footer className="mt-32 pt-16 border-t border-outline-variant/10 flex justify-between items-center">
            <div className="flex items-center gap-6">
              <div className="h-12 w-12 bg-on-background rounded flex items-center justify-center">
                <Fingerprint className="text-background w-6 h-6" />
              </div>
              <div>
                <p className="font-headline font-bold text-base text-on-background tracking-tight">Editorial Integrity</p>
                <p className="font-label text-[10px] text-on-surface-variant uppercase tracking-[0.2em] font-bold opacity-40">Verified by the Architect's Guild</p>
              </div>
            </div>
            <div className="flex gap-4">
              <button className="h-10 w-10 flex items-center justify-center border border-outline-variant/20 rounded hover:bg-surface-container-high transition-colors">
                <Share2 className="w-4 h-4" />
              </button>
              <button className="h-10 w-10 flex items-center justify-center border border-outline-variant/20 rounded hover:bg-surface-container-high transition-colors">
                <Bookmark className="w-4 h-4" />
              </button>
            </div>
          </footer>
        </article>

        {/* Opinions & Insights Sidebar */}
        <aside className="hidden lg:flex flex-col gap-16 h-fit sticky top-40">
          <div className="flex flex-col gap-4">
            <h3 className="font-headline font-bold text-lg text-on-background flex items-center gap-3 tracking-tight-headline">
              Opinions & Insights
              <span className="bg-surface-container-high text-on-surface text-[10px] px-2 py-0.5 rounded border border-outline-variant/10">14</span>
            </h3>
            <p className="font-label text-[10px] text-on-surface-variant uppercase tracking-[0.2em] font-bold opacity-40">Annotated discourse by the collective.</p>
          </div>
          
          <div className="space-y-10">
            {[
              {
                id: 1,
                author: "Alex Chen",
                time: "2h ago",
                text: "The section on 'The Structural Pivot' reminds me of Bayesian updating. It's essentially structural adaptability for the mind."
              },
              {
                id: 2,
                author: "Elena V.",
                time: "5h ago",
                text: "Is it possible that 'excessive structure' actually creates blind spots? A rigid scaffold can sometimes block peripheral vision."
              }
            ].map((comment) => (
              <div key={comment.id} className="group relative bg-surface-container-low p-8 rounded border border-outline-variant/10 hover:border-outline-variant/30 transition-all">
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-7 w-7 rounded overflow-hidden border border-outline-variant/20">
                    <img 
                      src={`https://picsum.photos/seed/${comment.author}/50/50`} 
                      alt={comment.author} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover grayscale"
                    />
                  </div>
                  <span className="font-headline font-bold text-[13px] text-on-surface tracking-tight">{comment.author}</span>
                  <span className="font-label text-[9px] text-on-surface-variant ml-auto uppercase tracking-widest font-bold opacity-30">{comment.time}</span>
                </div>
                <p className="font-body text-base text-on-surface-variant leading-relaxed opacity-80">
                  {comment.text}
                </p>
                <div className="mt-8 flex gap-8 text-[10px] font-label text-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="hover:text-on-surface uppercase tracking-[0.2em] font-bold">Reply</button>
                  <button className="hover:text-on-surface uppercase tracking-[0.2em] font-bold">Insightful</button>
                </div>
              </div>
            ))}

            <div className="bg-surface-container-high/20 border border-dashed border-outline-variant/30 p-10 rounded text-center group cursor-pointer hover:bg-surface-container-high/40 transition-colors">
              <PlusCircle className="text-on-surface-variant w-5 h-5 mx-auto mb-4 group-hover:text-on-surface transition-colors" />
              <p className="font-headline font-bold text-sm text-on-surface tracking-tight">Contribute an Insight</p>
              <p className="font-label text-[10px] text-on-surface-variant mt-3 uppercase tracking-widest font-bold opacity-30">Select a paragraph to annotate</p>
            </div>
          </div>

          <div className="mt-12 p-10 bg-surface-container-low rounded border border-outline-variant/10">
            <span className="font-label text-[10px] uppercase text-on-surface-variant font-bold tracking-[0.25em] block mb-8 opacity-30">Trending in Library</span>
            <ul className="space-y-8">
              <li>
                <a href="#" className="group block">
                  <p className="font-headline font-bold text-base group-hover:text-on-surface-variant transition-colors tracking-tight-headline leading-snug">The Ethics of Ghost Architecture</p>
                  <p className="font-label text-[10px] text-on-surface-variant mt-3 uppercase tracking-widest font-bold opacity-30">4.2k readers today</p>
                </a>
              </li>
              <li>
                <a href="#" className="group block">
                  <p className="font-headline font-bold text-base group-hover:text-on-surface-variant transition-colors tracking-tight-headline leading-snug">Decoding Dark Mode Psychology</p>
                  <p className="font-label text-[10px] text-on-surface-variant mt-3 uppercase tracking-widest font-bold opacity-30">1.8k readers today</p>
                </a>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
