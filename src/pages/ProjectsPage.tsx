import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { MediaFrame } from '../components/MediaFrame';
import { SeoHead } from '../components/SeoHead';

export function ProjectsPage() {
  const { settings, projects } = useCms();
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...unique];
  }, [projects]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'All') return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <>
      <SeoHead
        title={`Projects & Impact | ${settings.businessName}`}
        description="Explore Ebenezer Investments projects including sports-related skills development, entrepreneurship training, and corporate production in Malawi."
      />

      <section className="bg-[#0B1D3A] text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#C59B27] mb-3">
            Projects & Impact
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight max-w-3xl text-balance">
            Community Initiatives & Enterprise Programmes
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            Documenting our active programmes across sports-related skills development, entrepreneurship training, and commercial delivery in Lilongwe.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-[#F8F9FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 mb-10" role="tablist" aria-label="Project categories">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-[#0B1D3A] text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:border-[#C59B27]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {filtered.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
              <p className="text-base font-semibold text-[#0B1D3A]">No projects in this category yet</p>
              <p className="text-sm text-slate-600 mt-1">Select another category or check back for new updates.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((project) => (
                <article
                  key={project.id}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <MediaFrame
                      src={project.imageUrl}
                      alt={project.title}
                      title={project.title}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 text-xs text-slate-500 mb-2">
                      <span className="font-medium text-[#A98218]">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        {project.projectDate}
                      </span>
                    </div>
                    <h2 className="font-display text-xl font-bold text-[#0B1D3A]">{project.title}</h2>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
                      {project.description}
                    </p>

                    <div className="mt-5 pt-4 border-t border-slate-100 space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Outcomes
                      </p>
                      <p className="text-sm text-slate-700 leading-relaxed">{project.outcomes}</p>
                      <p className="text-xs text-slate-500 flex items-center gap-1.5 pt-2">
                        <MapPin className="w-3.5 h-3.5 text-[#C59B27]" aria-hidden="true" />
                        {project.location}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          <div className="mt-12 bg-white border border-slate-200 rounded-2xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-bold text-[#0B1D3A]">
                Interested in collaborating on skills or community training?
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Reach out to our Lilongwe office to discuss programme requirements.
              </p>
            </div>
            <Link
              to="/contact?subject=Project%20Collaboration%20Enquiry"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B1D3A] text-white text-sm font-semibold rounded-lg hover:bg-[#132C54] transition-colors whitespace-nowrap shrink-0"
            >
              Get in Touch
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
