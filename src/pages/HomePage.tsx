import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, MapPin, Briefcase, Award } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { MediaFrame } from '../components/MediaFrame';
import { SeoHead } from '../components/SeoHead';

export function HomePage() {
  const { settings, services, projects, news } = useCms();
  const featuredServices = services.filter((s) => s.featured).slice(0, 6);
  const displayServices = featuredServices.length > 0 ? featuredServices : services.slice(0, 6);
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
  const displayProjects = featuredProjects.length > 0 ? featuredProjects : projects.slice(0, 3);
  const latestNews = news.filter((n) => n.published).slice(0, 3);

  return (
    <>
      <SeoHead
        title={`${settings.businessName} | Lilongwe, Malawi`}
        description="Ebenezer Investments in Area 6, Lilongwe, Malawi. Screen printing, embroidery services, skills development, entrepreneurship training, business support, and procurement."
      />

      {/* Hero Section */}
      <section className="relative bg-[#0B1D3A] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-center"
            >
              <p className="text-xs font-medium tracking-wider uppercase text-[#C59B27] mb-4">
                Area 6 · Lilongwe · Malawi
              </p>
              <h1
                className="font-display font-bold tracking-tight text-white leading-[1.12] text-balance"
                style={{ fontSize: 'clamp(2.2rem, 3.8vw, 3.5rem)' }}
              >
                {settings.headline}
              </h1>
              <p className="mt-6 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
                {settings.heroIntro}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#C59B27] hover:bg-[#b58c1f] text-[#071326] text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Explore Our Services
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-white/30 hover:border-white hover:bg-white/10 text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  Contact Us
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px] rounded-2xl overflow-hidden border border-white/15">
                <MediaFrame
                  src={settings.heroImageUrl}
                  alt="Ebenezer Investments corporate workspace in Lilongwe, Malawi"
                  title={settings.businessName}
                  className="w-full h-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071326]/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-100">
                  <span className="font-medium">Executive Director: {settings.directorName}</span>
                  <span className="text-[#C59B27] font-medium">Lilongwe Enterprise Hub</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#A98218] mb-3">
                Company Overview
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1D3A] tracking-tight text-balance">
                {settings.overviewTitle}
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-6">
              <p className="text-base text-slate-600 leading-relaxed">{settings.overviewSummary}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-200">
                <div>
                  <p className="text-sm font-semibold text-[#0B1D3A] flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#C59B27]" aria-hidden="true" />
                    Lilongwe Operations
                  </p>
                  <p className="text-sm text-slate-600 mt-1.5">{settings.officeAddress}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#0B1D3A] flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-[#C59B27]" aria-hidden="true" />
                    Executive Leadership
                  </p>
                  <p className="text-sm text-slate-600 mt-1.5">
                    {settings.directorName} — {settings.directorTitle}
                  </p>
                </div>
              </div>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1D3A] hover:text-[#A98218] transition-colors"
                >
                  Read our story and governance
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-16 lg:py-24 bg-[#F8F9FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#A98218] mb-2">
                Core Capabilities
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1D3A] tracking-tight">
                Featured Business Services
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1D3A] hover:text-[#A98218] transition-colors whitespace-nowrap shrink-0"
            >
              View all services
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayServices.map((service, idx) => (
              <article
                key={service.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:border-[#C59B27] transition-colors"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <MediaFrame
                    src={service.imageUrl}
                    alt={`${service.title} at Ebenezer Investments`}
                    title={service.title}
                    className="w-full h-full"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-xs text-slate-500 mb-2">
                    <span className="font-mono tabular-nums text-[#A98218] font-medium">
                      {String(idx + 1).padStart(2, '0')}.
                    </span>{' '}
                    {service.category}
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#0B1D3A]">{service.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3 flex-1">
                    {service.description}
                  </p>
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      to={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="text-sm font-semibold text-[#0B1D3A] hover:text-[#A98218] inline-flex items-center gap-1.5 transition-colors"
                    >
                      Make an enquiry
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Our Impact Section */}
      <section className="py-16 lg:py-24 bg-[#0B1D3A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#C59B27] mb-3">
                Our Impact
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight text-balance">
                {settings.impactHeadline || 'Strengthening Local Capacity & Community Enterprise'}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                {settings.impactSummary}
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: 'Vocational & Production Craft',
                  desc: 'Hands-on exposure to commercial screen printing, computerized embroidery, and quality control.',
                },
                {
                  title: 'Entrepreneurship Readiness',
                  desc: 'Practical training in business planning, costing, and daily operational discipline for emerging founders.',
                },
                {
                  title: 'Sports-Related Skills',
                  desc: 'Youth sports clinics building teamwork, discipline, and leadership linked with community enterprise.',
                },
                {
                  title: 'Reliable Local Supply',
                  desc: 'Timely corporate branding, uniforms, and procurement support serving organisations across Lilongwe.',
                },
              ].map((pillar) => (
                <div
                  key={pillar.title}
                  className="p-6 rounded-xl bg-[#132C54]/70 border border-white/10"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#C59B27] mb-3" aria-hidden="true" />
                  <h3 className="font-display text-base font-semibold text-white">{pillar.title}</h3>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 lg:py-24 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#A98218] mb-2">
                Projects & Initiatives
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1D3A] tracking-tight">
                Featured Projects
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1D3A] hover:text-[#A98218] transition-colors whitespace-nowrap shrink-0"
            >
              Explore all projects
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {displayProjects.map((project) => (
              <article
                key={project.id}
                className="border border-slate-200 rounded-xl overflow-hidden flex flex-col bg-white"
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
                    <span>{project.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.projectDate}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0B1D3A]">{project.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                    {project.description}
                  </p>
                  <p className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500 flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-[#C59B27]" aria-hidden="true" />
                    <span>{project.location}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News Preview & Final CTA */}
      <section className="py-16 lg:py-20 bg-[#F8F9FB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-wider uppercase text-[#A98218] mb-2">
                Updates & Announcements
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1D3A] tracking-tight">
                News & Updates
              </h2>
            </div>
            <Link
              to="/news"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1D3A] hover:text-[#A98218] transition-colors whitespace-nowrap shrink-0"
            >
              All news & updates
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {latestNews.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-3">
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{item.publishedDate}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-[#0B1D3A] leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {item.summary}
                  </p>
                </div>
                <Link
                  to="/news"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1D3A] hover:text-[#A98218]"
                >
                  Read update
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

          <div className="bg-[#0B1D3A] rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-white">
                Partner with Ebenezer Investments
              </h2>
              <p className="mt-2 text-sm text-slate-300 max-w-xl">
                Need screen printing, corporate embroidery, procurement support, or skills training in Lilongwe? Reach our team directly.
              </p>
            </div>
            <Link
              to="/contact"
              className="px-6 py-3 bg-[#C59B27] hover:bg-[#b58c1f] text-[#071326] text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
