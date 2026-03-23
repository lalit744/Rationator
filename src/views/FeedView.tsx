import { MessageSquare, Share2, Bookmark, ArrowRight } from "lucide-react";

const ARTICLES = [
  {
    id: 1,
    author: "Julian Vane",
    time: "4 hours ago • 12 min read",
    title: "The Brutalist Revival: Why Structure is Returning to Digital Interfaces",
    excerpt: "In an era of soft edges and amorphous gradients, a new wave of architects is reclaiming the grid. We examine how rigid hierarchy and bold structural transparency are becoming the new luxury in high-end UI design...",
    tags: ["Analysis", "Theory"],
    image: "https://picsum.photos/seed/brutalism/800/400"
  },
  {
    id: 2,
    author: "Elena Rossi",
    time: "Yesterday • 8 min read",
    title: "Simplicity is a Definite Design Choice, Not a Default",
    excerpt: "Too often, we mistake minimalism for a lack of content. A true structured thought requires the removal of the unnecessary to expose the foundational logic. It is an act of surgical precision...",
    tags: ["Manifesto"],
    image: "https://picsum.photos/seed/minimalism/800/400"
  },
  {
    id: 3,
    author: "Marcus Thorne",
    time: "2 days ago • 15 min read",
    title: "The Ethics of Algorithmic Curation in Editorial Spaces",
    excerpt: "When we delegate the 'Front Page' to an algorithm, we lose the human curation that defines a publication's identity. This research paper explores the tension between engagement metrics and intellectual integrity in digital feeds...",
    tags: ["Research", "Ethics"],
    image: "https://picsum.photos/seed/ethics/800/400"
  }
];

export default function FeedView({ onArticleClick }: { onArticleClick: () => void }) {
  return (
    <div className="pt-40 pb-24 px-10 max-w-screen-2xl mx-auto">
      <header className="mb-24 max-w-4xl">
        <div className="inline-block px-0 py-1 mb-6 text-on-surface-variant text-[11px] tracking-[0.2em] uppercase font-headline font-semibold border-b border-outline-variant/20">
          Community Intellect
        </div>
        <h1 className="text-6xl md:text-7xl font-headline font-bold tracking-tighter-headline text-on-surface leading-[0.95] text-balance">
          The Structured <span className="italic font-body font-light opacity-60">Thought</span>
        </h1>
        <p className="mt-10 font-body text-xl text-on-surface-variant max-w-2xl leading-relaxed italic opacity-80 text-balance">
          A repository of architectural logic and editorial precision. Exploring the boundaries between form and function in modern discourse.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-24">
        <section className="space-y-24">
          {ARTICLES.map((article) => (
            <article key={article.id} className="group relative pt-20 first:pt-0 border-t first:border-t-0 border-outline-variant/10">
              <div className="flex flex-col md:flex-row gap-16">
                <div className="flex-1 space-y-8">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded bg-surface-container-high overflow-hidden border border-outline-variant/20">
                        <img 
                          src={`https://picsum.photos/seed/${article.author}/100/100`} 
                          alt={article.author} 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover grayscale opacity-80"
                        />
                      </div>
                      <div>
                        <div className="text-[13px] font-headline font-semibold text-on-surface tracking-tight">{article.author}</div>
                        <div className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold opacity-50">{article.time}</div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {article.tags.map(tag => (
                        <span key={tag} className="px-2 py-0.5 rounded border border-outline-variant/20 text-[9px] font-headline font-bold text-on-surface-variant uppercase tracking-widest">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-6 cursor-pointer" onClick={onArticleClick}>
                    <h2 className="text-3xl font-headline font-bold text-on-surface group-hover:text-on-surface-variant transition-colors leading-tight tracking-tight-headline text-balance">
                      {article.title}
                    </h2>
                    <p className="font-body text-lg text-on-surface-variant leading-relaxed line-clamp-3 opacity-80">
                      {article.excerpt}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-6 border-t border-outline-variant/5">
                    <div className="flex items-center gap-8">
                      <button className="flex items-center gap-2 text-on-surface-variant hover:text-on-surface transition-colors text-[10px] font-bold uppercase tracking-[0.2em]">
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>42 Discussions</span>
                      </button>
                      <button className="flex items-center gap-2 text-on-surface-variant hover:text-on-surface transition-colors text-[10px] font-bold uppercase tracking-[0.2em]">
                        <Share2 className="w-3.5 h-3.5" />
                        <span>Distribute</span>
                      </button>
                    </div>
                    <button className="text-on-surface-variant hover:text-on-surface transition-colors">
                      <Bookmark className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="w-full md:w-64 h-48 md:h-auto rounded overflow-hidden border border-outline-variant/20 bg-surface-container-low">
                  <img 
                    src={article.image} 
                    alt={article.title} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover grayscale opacity-40 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000 ease-out"
                  />
                </div>
              </div>
            </article>
          ))}
        </section>

        <aside className="space-y-20">
          <section>
            <h3 className="font-headline font-bold text-on-surface text-[10px] uppercase tracking-[0.25em] mb-12 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-on-surface-variant/20"></span>
              Trending Discussions
            </h3>
            <div className="space-y-12">
              {[
                { id: "01", title: "The decentralization of the editorial voice", participants: "1.2k participants" },
                { id: "02", title: "Case Study: The 19th Century Grid in Modern Web", participants: "840 participants" },
                { id: "03", title: "Why 'Deep Dark' is the final evolution of accessibility", participants: "622 participants" }
              ].map((item) => (
                <div key={item.id} className="group cursor-pointer">
                  <div className="text-[10px] text-on-surface-variant font-bold mb-3 tracking-widest opacity-30">{item.id}</div>
                  <h4 className="font-headline text-base font-bold text-on-surface group-hover:text-on-surface-variant transition-colors leading-snug tracking-tight-headline">
                    {item.title}
                  </h4>
                  <p className="text-[10px] text-on-surface-variant mt-3 uppercase tracking-widest font-bold opacity-50">{item.participants}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-surface-container-low p-10 rounded border border-outline-variant/10">
            <h3 className="font-headline font-bold text-on-surface text-[10px] uppercase tracking-[0.2em] mb-8 opacity-50">Filter by Structure</h3>
            <div className="flex flex-wrap gap-2">
              {["ANALYSIS", "MANIFESTO", "RESEARCH", "ESSAY", "ARCHIVE"].map(tag => (
                <button key={tag} className="px-4 py-2 bg-surface-container-high hover:bg-on-background hover:text-background text-[9px] font-bold text-on-surface-variant rounded transition-all tracking-widest">
                  {tag}
                </button>
              ))}
            </div>
          </section>

          <section className="relative p-10 rounded overflow-hidden bg-surface-container-high border border-outline-variant/20">
            <div className="relative z-10">
              <h3 className="font-headline font-bold text-on-surface-variant text-[10px] mb-4 uppercase tracking-[0.2em] opacity-50">Collective Discourse</h3>
              <p className="font-headline text-xl font-bold text-on-surface mb-10 leading-tight tracking-tight-headline">Join the weekly architectural review.</p>
              <input 
                className="w-full bg-transparent border-b border-outline-variant/30 focus:border-on-background px-0 py-4 text-sm text-on-surface mb-8 placeholder:text-on-surface-variant/20 focus:outline-none transition-colors" 
                placeholder="email@architect.com" 
                type="email"
              />
              <button className="w-full py-4 bg-on-background text-background font-headline font-bold text-[10px] uppercase tracking-[0.25em] flex items-center justify-center gap-3 hover:opacity-90 transition-opacity">
                Subscribe
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
