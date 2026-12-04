import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase,
  Building2,
  CheckCircle2,
  ExternalLink,
  FolderKanban,
  Image as ImageIcon,
  Inbox,
  LogOut,
  MapPin,
  Newspaper,
  Plus,
  RefreshCw,
  Shield,
  Trash2,
  Pencil,
} from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { ImageUploadField } from '../components/ImageUploadField';
import { MediaFrame } from '../components/MediaFrame';
import { OfficeMap } from '../components/OfficeMap';
import { SeoHead } from '../components/SeoHead';
import {
  AdminRole,
  GalleryItem,
  NewsArticle,
  ProjectItem,
  ServiceItem,
  SiteSettings,
} from '../types/cms';

type AdminTab =
  | 'enquiries'
  | 'company'
  | 'contact'
  | 'services'
  | 'projects'
  | 'gallery'
  | 'news'
  | 'admins';

export function AdminPage() {
  const {
    settings,
    services,
    projects,
    gallery,
    news,
    enquiries,
    admins,
    user,
    authReady,
    adminRole,
    isAdmin,
    isSuperAdmin,
    signInWithGoogle,
    signOut,
    updateSiteSettings,
    saveService,
    deleteService,
    saveProject,
    deleteProject,
    saveGalleryItem,
    deleteGalleryItem,
    saveNewsArticle,
    deleteNewsArticle,
    updateEnquiryStatus,
    deleteEnquiry,
    saveAdminUser,
    deleteAdminUser,
    restoreDefaultContent,
  } = useCms();

  const [activeTab, setActiveTab] = useState<AdminTab>('enquiries');
  const [notice, setNotice] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [saving, setSaving] = useState(false);

  // Settings form state
  const [siteForm, setSiteForm] = useState<Omit<SiteSettings, 'updatedAt'>>(settings);
  const [valuesText, setValuesText] = useState(settings.values.join('\n'));

  useEffect(() => {
    setSiteForm(settings);
    setValuesText((settings.values || []).join('\n'));
  }, [settings]);

  // Enquiries filter
  const [enquiryFilter, setEnquiryFilter] = useState<'all' | 'new' | 'in_progress' | 'resolved'>('all');
  const filteredEnquiries = useMemo(() => {
    if (enquiryFilter === 'all') return enquiries;
    return enquiries.filter((e) => e.status === enquiryFilter);
  }, [enquiries, enquiryFilter]);

  // Service editor state
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [serviceForm, setServiceForm] = useState({
    title: '',
    slug: '',
    category: 'Branding & Production',
    description: '',
    benefitsText: '',
    imageUrl: '',
    featured: true,
    sortOrder: services.length + 1,
  });

  // Project editor state
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [projectForm, setProjectForm] = useState({
    title: '',
    category: 'Sports & Youth Skills',
    description: '',
    projectDate: new Date().getFullYear().toString(),
    outcomes: '',
    location: 'Lilongwe, Malawi',
    imageUrl: '',
    featured: true,
  });

  // Gallery editor state
  const [editingGalleryId, setEditingGalleryId] = useState<string | null>(null);
  const [galleryForm, setGalleryForm] = useState({
    title: '',
    category: 'Screen Printing',
    caption: '',
    imageUrl: '',
  });

  // News editor state
  const [editingNewsId, setEditingNewsId] = useState<string | null>(null);
  const [newsForm, setNewsForm] = useState({
    title: '',
    category: 'Company Announcement',
    summary: '',
    content: '',
    publishedDate: new Date().toISOString().slice(0, 10),
    imageUrl: '',
    published: true,
  });

  // Admin RBAC form
  const [adminForm, setAdminForm] = useState<{ email: string; displayName: string; role: AdminRole }>({
    email: '',
    displayName: '',
    role: 'editor',
  });

  const flashSuccess = (msg: string) => {
    setErrorMsg('');
    setNotice(msg);
    setTimeout(() => setNotice(''), 4000);
  };

  const flashError = (err: unknown) => {
    setNotice('');
    setErrorMsg(err instanceof Error ? err.message : 'Action failed.');
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <p className="text-sm text-slate-600">Verifying administrator session...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <>
        <SeoHead title="Administrator Sign-In | Ebenezer Investments" description="Secure CMS dashboard sign-in." />
        <div className="min-h-screen bg-[#0B1D3A] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white rounded-2xl p-8 border border-slate-200">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#A98218] mb-2">
              Ebenezer Investments CMS
            </p>
            <h1 className="font-display text-2xl font-bold text-[#0B1D3A]">Administrator Sign-In</h1>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Sign in with an authorized Google account to manage website content, services, projects, gallery images, news, and customer enquiries.
            </p>
            <button
              type="button"
              onClick={() => void signInWithGoogle()}
              className="mt-6 w-full py-3 px-4 bg-[#0B1D3A] hover:bg-[#132C54] text-white text-sm font-semibold rounded-lg transition-colors"
            >
              Sign in with Google
            </button>
            <div className="mt-6 pt-5 border-t border-slate-100 text-center">
              <Link to="/" className="text-xs font-medium text-slate-500 hover:text-[#0B1D3A]">
                Return to public website
              </Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  if (!isAdmin) {
    return (
      <>
        <SeoHead title="Access Restricted | Ebenezer Investments" description="Administrator access verification." />
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white rounded-2xl p-8 border border-slate-200">
            <p className="text-xs font-semibold uppercase tracking-wider text-red-600 mb-2">Access Denied</p>
            <h1 className="font-display text-xl font-bold text-[#0B1D3A]">Administrator role required</h1>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Signed in as <span className="font-medium text-slate-900">{user.email}</span>. This account does not have administrator permissions for Ebenezer Investments.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={() => void signOut()}
                className="px-4 py-2 bg-[#0B1D3A] text-white text-sm font-medium rounded-lg hover:bg-[#132C54]"
              >
                Sign Out
              </button>
              <Link
                to="/"
                className="px-4 py-2 border border-slate-300 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50"
              >
                Public Website
              </Link>
            </div>
          </div>
        </div>
      </>
    );
  }

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const cleanedValues = valuesText
        .split('\n')
        .map((v) => v.trim())
        .filter(Boolean)
        .slice(0, 8);
      await updateSiteSettings({
        ...siteForm,
        values: cleanedValues.length > 0 ? cleanedValues : ['Integrity & Accountability'],
      });
      flashSuccess('Site settings updated.');
    } catch (err) {
      flashError(err);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const benefits = serviceForm.benefitsText
        .split('\n')
        .map((b) => b.trim())
        .filter(Boolean)
        .slice(0, 8);
      await saveService(editingServiceId, {
        title: serviceForm.title,
        slug: serviceForm.slug || serviceForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        category: serviceForm.category,
        description: serviceForm.description,
        benefits,
        imageUrl: serviceForm.imageUrl,
        featured: serviceForm.featured,
        sortOrder: Number(serviceForm.sortOrder) || 1,
      });
      setEditingServiceId(null);
      setServiceForm({
        title: '',
        slug: '',
        category: 'Branding & Production',
        description: '',
        benefitsText: '',
        imageUrl: '',
        featured: true,
        sortOrder: services.length + 1,
      });
      flashSuccess('Service saved.');
    } catch (err) {
      flashError(err);
    } finally {
      setSaving(false);
    }
  };

  const startEditService = (svc: ServiceItem) => {
    setEditingServiceId(svc.id);
    setServiceForm({
      title: svc.title,
      slug: svc.slug,
      category: svc.category,
      description: svc.description,
      benefitsText: svc.benefits.join('\n'),
      imageUrl: svc.imageUrl || '',
      featured: svc.featured,
      sortOrder: svc.sortOrder,
    });
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveProject(editingProjectId, projectForm);
      setEditingProjectId(null);
      setProjectForm({
        title: '',
        category: 'Sports & Youth Skills',
        description: '',
        projectDate: new Date().getFullYear().toString(),
        outcomes: '',
        location: 'Lilongwe, Malawi',
        imageUrl: '',
        featured: true,
      });
      flashSuccess('Project saved.');
    } catch (err) {
      flashError(err);
    } finally {
      setSaving(false);
    }
  };

  const startEditProject = (proj: ProjectItem) => {
    setEditingProjectId(proj.id);
    setProjectForm({
      title: proj.title,
      category: proj.category,
      description: proj.description,
      projectDate: proj.projectDate,
      outcomes: proj.outcomes,
      location: proj.location,
      imageUrl: proj.imageUrl || '',
      featured: proj.featured,
    });
  };

  const handleSaveGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!galleryForm.imageUrl.trim()) {
      setErrorMsg('Please upload a photograph or provide an image URL.');
      return;
    }
    setSaving(true);
    try {
      await saveGalleryItem(editingGalleryId, galleryForm);
      setEditingGalleryId(null);
      setGalleryForm({ title: '', category: 'Screen Printing', caption: '', imageUrl: '' });
      flashSuccess('Gallery photograph saved.');
    } catch (err) {
      flashError(err);
    } finally {
      setSaving(false);
    }
  };

  const startEditGallery = (item: GalleryItem) => {
    setEditingGalleryId(item.id);
    setGalleryForm({
      title: item.title,
      category: item.category,
      caption: item.caption || '',
      imageUrl: item.imageUrl,
    });
  };

  const handleSaveNews = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveNewsArticle(editingNewsId, newsForm);
      setEditingNewsId(null);
      setNewsForm({
        title: '',
        category: 'Company Announcement',
        summary: '',
        content: '',
        publishedDate: new Date().toISOString().slice(0, 10),
        imageUrl: '',
        published: true,
      });
      flashSuccess('News article saved.');
    } catch (err) {
      flashError(err);
    } finally {
      setSaving(false);
    }
  };

  const startEditNews = (article: NewsArticle) => {
    setEditingNewsId(article.id);
    setNewsForm({
      title: article.title,
      category: article.category,
      summary: article.summary,
      content: article.content,
      publishedDate: article.publishedDate,
      imageUrl: article.imageUrl || '',
      published: article.published,
    });
  };

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveAdminUser(adminForm);
      setAdminForm({ email: '', displayName: '', role: 'editor' });
      flashSuccess('Administrator access updated.');
    } catch (err) {
      flashError(err);
    } finally {
      setSaving(false);
    }
  };

  const navItems: Array<{ id: AdminTab; label: string; icon: React.ReactNode; count?: number }> = [
    { id: 'enquiries', label: 'Enquiries', icon: <Inbox className="w-4 h-4" />, count: enquiries.filter((e) => e.status === 'new').length },
    { id: 'company', label: 'Company & Home', icon: <Building2 className="w-4 h-4" /> },
    { id: 'contact', label: 'Contact & Map', icon: <MapPin className="w-4 h-4" /> },
    { id: 'services', label: 'Services', icon: <Briefcase className="w-4 h-4" />, count: services.length },
    { id: 'projects', label: 'Projects', icon: <FolderKanban className="w-4 h-4" />, count: projects.length },
    { id: 'gallery', label: 'Gallery', icon: <ImageIcon className="w-4 h-4" />, count: gallery.length },
    { id: 'news', label: 'News & Updates', icon: <Newspaper className="w-4 h-4" />, count: news.length },
    ...(isSuperAdmin ? [{ id: 'admins' as AdminTab, label: 'Administrators', icon: <Shield className="w-4 h-4" /> }] : []),
  ];

  return (
    <>
      <SeoHead title="Admin CMS | Ebenezer Investments" description="Corporate CMS administration dashboard." />
      <div className="min-h-screen bg-[#F8F9FB] flex flex-col lg:flex-row">
        {/* Sidebar */}
        <aside className="w-full lg:w-64 bg-[#0B1D3A] text-white shrink-0 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#132C54]">
          <div>
            <div className="px-6 py-5 border-b border-white/10">
              <p className="font-display text-lg font-bold text-white">Ebenezer CMS</p>
              <p className="text-xs text-[#C59B27] mt-0.5 capitalize">{adminRole?.replace('_', ' ')}</p>
            </div>
            <nav className="p-3 flex lg:flex-col gap-1 overflow-x-auto" aria-label="CMS sections">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    activeTab === item.id
                      ? 'bg-[#C59B27] text-[#071326]'
                      : 'text-slate-200 hover:bg-white/10'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    {item.icon}
                    {item.label}
                  </span>
                  {item.count !== undefined && (
                    <span className="font-mono text-xs tabular-nums opacity-80">{item.count}</span>
                  )}
                </button>
              ))}
            </nav>
          </div>

          <div className="p-4 border-t border-white/10 space-y-2">
            <p className="text-xs text-slate-400 truncate">{user.email}</p>
            <div className="flex items-center gap-2">
              <Link
                to="/"
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
              >
                Site
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
              <button
                type="button"
                onClick={() => void signOut()}
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium border border-white/20 hover:bg-white/10 rounded-lg text-white transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            </div>
          </div>
        </aside>

        {/* Main Workspace */}
        <div className="flex-1 min-w-0">
          <header className="bg-white border-b border-slate-200 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
            <div className="text-sm text-slate-500">
              <span>Ebenezer CMS</span>
              <span className="mx-2">/</span>
              <span className="font-semibold text-[#0B1D3A] capitalize">{activeTab}</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={async () => {
                  setSaving(true);
                  try {
                    await restoreDefaultContent();
                    flashSuccess('Default corporate content synchronized to database.');
                  } catch (err) {
                    flashError(err);
                  } finally {
                    setSaving(false);
                  }
                }}
                disabled={saving}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Sync Defaults
              </button>
            </div>
          </header>

          <div className="p-6 max-w-6xl space-y-6">
            {notice && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>{notice}</span>
              </div>
            )}
            {errorMsg && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-900 text-sm">
                {errorMsg}
              </div>
            )}

            {/* 1. ENQUIRIES TAB */}
            {activeTab === 'enquiries' && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  {[
                    { label: 'Total Enquiries', value: enquiries.length },
                    { label: 'New', value: enquiries.filter((e) => e.status === 'new').length },
                    { label: 'Services Listed', value: services.length },
                    { label: 'Published News', value: news.filter((n) => n.published).length },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-white border border-slate-200 rounded-xl p-4">
                      <p className="text-xs text-slate-500">{stat.label}</p>
                      <p className="font-mono text-2xl font-bold text-[#0B1D3A] tabular-nums mt-1">{stat.value}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-6">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                    <h2 className="font-display text-lg font-bold text-[#0B1D3A]">Customer Enquiries</h2>
                    <div className="flex items-center gap-1.5">
                      {(['all', 'new', 'in_progress', 'resolved'] as const).map((status) => (
                        <button
                          key={status}
                          type="button"
                          onClick={() => setEnquiryFilter(status)}
                          className={`px-3 py-1.5 text-xs font-medium rounded-lg capitalize ${
                            enquiryFilter === status
                              ? 'bg-[#0B1D3A] text-white'
                              : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                        >
                          {status.replace('_', ' ')}
                        </button>
                      ))}
                    </div>
                  </div>

                  {filteredEnquiries.length === 0 ? (
                    <p className="text-sm text-slate-500 py-8 text-center">No customer enquiries in this view yet.</p>
                  ) : (
                    <div className="divide-y divide-slate-200">
                      {filteredEnquiries.map((enq) => (
                        <div key={enq.id} className="py-5 flex flex-col md:flex-row md:items-start justify-between gap-4">
                          <div className="space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                              <span className="font-semibold text-[#0B1D3A] text-sm">{enq.fullName}</span>
                              <span>·</span>
                              <span>{enq.email}</span>
                              <span>·</span>
                              <span className="tabular-nums">{enq.phone}</span>
                            </div>
                            <p className="text-sm font-semibold text-[#0B1D3A]">
                              {enq.subject}
                              {enq.serviceInterest ? ` (${enq.serviceInterest})` : ''}
                            </p>
                            <p className="text-sm text-slate-600 whitespace-pre-line">{enq.message}</p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <select
                              value={enq.status}
                              onChange={async (e) => {
                                try {
                                  await updateEnquiryStatus(enq.id, e.target.value as 'new' | 'in_progress' | 'resolved');
                                  flashSuccess('Enquiry status updated.');
                                } catch (err) {
                                  flashError(err);
                                }
                              }}
                              aria-label={`Status for ${enq.fullName}`}
                              className="px-2.5 py-1.5 text-xs border border-slate-300 rounded-lg bg-white"
                            >
                              <option value="new">New</option>
                              <option value="in_progress">In Progress</option>
                              <option value="resolved">Resolved</option>
                            </select>
                            <button
                              type="button"
                              onClick={async () => {
                                try {
                                  await deleteEnquiry(enq.id);
                                  flashSuccess('Enquiry removed.');
                                } catch (err) {
                                  flashError(err);
                                }
                              }}
                              aria-label={`Delete enquiry from ${enq.fullName}`}
                              className="p-2 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 2. COMPANY & HOMEPAGE TAB */}
            {activeTab === 'company' && (
              <form onSubmit={handleSaveSettings} className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
                <h2 className="font-display text-lg font-bold text-[#0B1D3A]">Company Profile & Homepage Content</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Business Name</label>
                    <input
                      type="text"
                      value={siteForm.businessName}
                      onChange={(e) => setSiteForm({ ...siteForm, businessName: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Executive Director</label>
                    <input
                      type="text"
                      value={siteForm.directorName}
                      onChange={(e) => setSiteForm({ ...siteForm, directorName: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Hero Headline</label>
                  <input
                    type="text"
                    value={siteForm.headline}
                    onChange={(e) => setSiteForm({ ...siteForm, headline: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Hero Introduction</label>
                  <textarea
                    rows={3}
                    value={siteForm.heroIntro}
                    onChange={(e) => setSiteForm({ ...siteForm, heroIntro: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                    required
                  />
                </div>

                <ImageUploadField
                  label="Homepage Hero Image"
                  value={siteForm.heroImageUrl || ''}
                  onChange={(url) => setSiteForm({ ...siteForm, heroImageUrl: url })}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-slate-200">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Overview Title</label>
                    <input
                      type="text"
                      value={siteForm.overviewTitle}
                      onChange={(e) => setSiteForm({ ...siteForm, overviewTitle: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Impact Headline</label>
                    <input
                      type="text"
                      value={siteForm.impactHeadline || ''}
                      onChange={(e) => setSiteForm({ ...siteForm, impactHeadline: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Overview Summary</label>
                  <textarea
                    rows={3}
                    value={siteForm.overviewSummary}
                    onChange={(e) => setSiteForm({ ...siteForm, overviewSummary: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">About Us Introduction</label>
                  <textarea
                    rows={3}
                    value={siteForm.aboutIntro}
                    onChange={(e) => setSiteForm({ ...siteForm, aboutIntro: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Vision Statement</label>
                    <textarea
                      rows={3}
                      value={siteForm.vision}
                      onChange={(e) => setSiteForm({ ...siteForm, vision: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Mission Statement</label>
                    <textarea
                      rows={3}
                      value={siteForm.mission}
                      onChange={(e) => setSiteForm({ ...siteForm, mission: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                      Company Values (One per line, max 8)
                    </label>
                    <textarea
                      rows={5}
                      value={valuesText}
                      onChange={(e) => setValuesText(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Company History</label>
                    <textarea
                      rows={5}
                      value={siteForm.historySummary}
                      onChange={(e) => setSiteForm({ ...siteForm, historySummary: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Executive Director Note</label>
                  <textarea
                    rows={2}
                    value={siteForm.directorNote}
                    onChange={(e) => setSiteForm({ ...siteForm, directorNote: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 bg-[#0B1D3A] hover:bg-[#132C54] text-white text-sm font-semibold rounded-lg transition-colors"
                >
                  {saving ? 'Saving...' : 'Save Company & Homepage'}
                </button>
              </form>
            )}

            {/* 3. CONTACT & MAP TAB */}
            {activeTab === 'contact' && (
              <form onSubmit={handleSaveSettings} className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
                <h2 className="font-display text-lg font-bold text-[#0B1D3A]">Contact Information & Google Map Location</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Office Address</label>
                    <input
                      type="text"
                      value={siteForm.officeAddress}
                      onChange={(e) => setSiteForm({ ...siteForm, officeAddress: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Contact Email</label>
                    <input
                      type="email"
                      value={siteForm.contactEmail || ''}
                      onChange={(e) => setSiteForm({ ...siteForm, contactEmail: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Telephone Number</label>
                    <input
                      type="text"
                      value={siteForm.contactPhone || ''}
                      onChange={(e) => setSiteForm({ ...siteForm, contactPhone: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">WhatsApp Number</label>
                    <input
                      type="text"
                      value={siteForm.whatsappNumber || ''}
                      onChange={(e) => setSiteForm({ ...siteForm, whatsappNumber: e.target.value })}
                      placeholder="+265..."
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Facebook URL</label>
                    <input
                      type="url"
                      value={siteForm.facebookUrl || ''}
                      onChange={(e) => setSiteForm({ ...siteForm, facebookUrl: e.target.value })}
                      placeholder="https://facebook.com/..."
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">LinkedIn URL</label>
                    <input
                      type="url"
                      value={siteForm.linkedinUrl || ''}
                      onChange={(e) => setSiteForm({ ...siteForm, linkedinUrl: e.target.value })}
                      placeholder="https://linkedin.com/company/..."
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Map Pin Label</label>
                    <input
                      type="text"
                      value={siteForm.mapLabel}
                      onChange={(e) => setSiteForm({ ...siteForm, mapLabel: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Latitude</label>
                    <input
                      type="number"
                      step="0.0001"
                      value={siteForm.mapLat}
                      onChange={(e) => setSiteForm({ ...siteForm, mapLat: parseFloat(e.target.value) || -13.9722 })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Longitude</label>
                    <input
                      type="number"
                      step="0.0001"
                      value={siteForm.mapLng}
                      onChange={(e) => setSiteForm({ ...siteForm, mapLng: parseFloat(e.target.value) || 33.7655 })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
                      required
                    />
                  </div>
                </div>

                <OfficeMap
                  lat={siteForm.mapLat}
                  lng={siteForm.mapLng}
                  zoom={siteForm.mapZoom}
                  label={siteForm.mapLabel}
                  address={siteForm.officeAddress}
                />

                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 bg-[#0B1D3A] hover:bg-[#132C54] text-white text-sm font-semibold rounded-lg transition-colors"
                >
                  {saving ? 'Saving...' : 'Save Contact & Map Settings'}
                </button>
              </form>
            )}

            {/* 4. SERVICES TAB */}
            {activeTab === 'services' && (
              <div className="space-y-6">
                <form onSubmit={handleSaveService} className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-lg font-bold text-[#0B1D3A]">
                      {editingServiceId ? 'Edit Service' : 'Add New Service'}
                    </h2>
                    {editingServiceId && (
                      <button
                        type="button"
                        onClick={() => {
                          setEditingServiceId(null);
                          setServiceForm({
                            title: '',
                            slug: '',
                            category: 'Branding & Production',
                            description: '',
                            benefitsText: '',
                            imageUrl: '',
                            featured: true,
                            sortOrder: services.length + 1,
                          });
                        }}
                        className="text-xs text-slate-500 hover:text-slate-800"
                      >
                        Cancel Edit
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Title</label>
                      <input
                        type="text"
                        value={serviceForm.title}
                        onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Category</label>
                      <input
                        type="text"
                        value={serviceForm.category}
                        onChange={(e) => setServiceForm({ ...serviceForm, category: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Sort Order</label>
                      <input
                        type="number"
                        value={serviceForm.sortOrder}
                        onChange={(e) => setServiceForm({ ...serviceForm, sortOrder: Number(e.target.value) || 1 })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Description</label>
                    <textarea
                      rows={3}
                      value={serviceForm.description}
                      onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                      Benefits (One per line)
                    </label>
                    <textarea
                      rows={3}
                      value={serviceForm.benefitsText}
                      onChange={(e) => setServiceForm({ ...serviceForm, benefitsText: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                    />
                  </div>

                  <ImageUploadField
                    label="Service Photo"
                    value={serviceForm.imageUrl}
                    onChange={(url) => setServiceForm({ ...serviceForm, imageUrl: url })}
                  />

                  <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                    <input
                      type="checkbox"
                      checked={serviceForm.featured}
                      onChange={(e) => setServiceForm({ ...serviceForm, featured: e.target.checked })}
                    />
                    Feature on homepage
                  </label>

                  <div>
                    <button
                      type="submit"
                      disabled={saving}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B1D3A] hover:bg-[#132C54] text-white text-sm font-semibold rounded-lg"
                    >
                      <Plus className="w-4 h-4" />
                      {editingServiceId ? 'Update Service' : 'Add Service'}
                    </button>
                  </div>
                </form>

                <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
                  {services.map((svc) => (
                    <div key={svc.id} className="p-4 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="w-16 h-12 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                          <MediaFrame src={svc.imageUrl} alt={svc.title} className="w-full h-full" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#0B1D3A] truncate">{svc.title}</p>
                          <p className="text-xs text-slate-500">{svc.category}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => startEditService(svc)}
                          className="p-2 text-slate-600 hover:text-[#0B1D3A] rounded-lg hover:bg-slate-100"
                          aria-label={`Edit ${svc.title}`}
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            try {
                              await deleteService(svc.id);
                              flashSuccess('Service deleted.');
                            } catch (err) {
                              flashError(err);
                            }
                          }}
                          className="p-2 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50"
                          aria-label={`Delete ${svc.title}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. PROJECTS TAB */}
            {activeTab === 'projects' && (
              <div className="space-y-6">
                <form onSubmit={handleSaveProject} className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-lg font-bold text-[#0B1D3A]">
                      {editingProjectId ? 'Edit Project' : 'Publish New Project'}
                    </h2>
                    {editingProjectId && (
                      <button
                        type="button"
                        onClick={() => setEditingProjectId(null)}
                        className="text-xs text-slate-500 hover:text-slate-800"
                      >
                        Cancel Edit
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Title</label>
                      <input
                        type="text"
                        value={projectForm.title}
                        onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Category</label>
                      <select
                        value={projectForm.category}
                        onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                      >
                        <option value="Sports & Youth Skills">Sports & Youth Skills</option>
                        <option value="Entrepreneurship Training">Entrepreneurship Training</option>
                        <option value="Vocational Skills">Vocational Skills</option>
                        <option value="Corporate Branding">Corporate Branding</option>
                        <option value="Community Initiative">Community Initiative</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Date / Year</label>
                      <input
                        type="text"
                        value={projectForm.projectDate}
                        onChange={(e) => setProjectForm({ ...projectForm, projectDate: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Description</label>
                      <textarea
                        rows={3}
                        value={projectForm.description}
                        onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Factual Outcomes</label>
                      <textarea
                        rows={3}
                        value={projectForm.outcomes}
                        onChange={(e) => setProjectForm({ ...projectForm, outcomes: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Location</label>
                    <input
                      type="text"
                      value={projectForm.location}
                      onChange={(e) => setProjectForm({ ...projectForm, location: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                      required
                    />
                  </div>

                  <ImageUploadField
                    label="Project Photograph"
                    value={projectForm.imageUrl}
                    onChange={(url) => setProjectForm({ ...projectForm, imageUrl: url })}
                  />

                  <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                    <input
                      type="checkbox"
                      checked={projectForm.featured}
                      onChange={(e) => setProjectForm({ ...projectForm, featured: e.target.checked })}
                    />
                    Feature on homepage
                  </label>

                  <div>
                    <button
                      type="submit"
                      disabled={saving}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B1D3A] hover:bg-[#132C54] text-white text-sm font-semibold rounded-lg"
                    >
                      <Plus className="w-4 h-4" />
                      {editingProjectId ? 'Update Project' : 'Publish Project'}
                    </button>
                  </div>
                </form>

                <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
                  {projects.map((proj) => (
                    <div key={proj.id} className="p-4 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4 min-w-0">
                        <div className="w-16 h-12 rounded-lg overflow-hidden bg-slate-100 shrink-0">
                          <MediaFrame src={proj.imageUrl} alt={proj.title} className="w-full h-full" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#0B1D3A] truncate">{proj.title}</p>
                          <p className="text-xs text-slate-500">
                            {proj.category} · {proj.projectDate}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => startEditProject(proj)}
                          className="p-2 text-slate-600 hover:text-[#0B1D3A] rounded-lg hover:bg-slate-100"
                          aria-label={`Edit ${proj.title}`}
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            try {
                              await deleteProject(proj.id);
                              flashSuccess('Project deleted.');
                            } catch (err) {
                              flashError(err);
                            }
                          }}
                          className="p-2 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50"
                          aria-label={`Delete ${proj.title}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 6. GALLERY TAB */}
            {activeTab === 'gallery' && (
              <div className="space-y-6">
                <form onSubmit={handleSaveGallery} className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-lg font-bold text-[#0B1D3A]">
                      {editingGalleryId ? 'Edit Gallery Photo' : 'Add Gallery Photograph'}
                    </h2>
                    {editingGalleryId && (
                      <button
                        type="button"
                        onClick={() => setEditingGalleryId(null)}
                        className="text-xs text-slate-500 hover:text-slate-800"
                      >
                        Cancel Edit
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Photo Title</label>
                      <input
                        type="text"
                        value={galleryForm.title}
                        onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Category</label>
                      <select
                        value={galleryForm.category}
                        onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                      >
                        <option value="Screen Printing">Screen Printing</option>
                        <option value="Embroidery">Embroidery</option>
                        <option value="Training Activities">Training Activities</option>
                        <option value="Business Operations">Business Operations</option>
                        <option value="Projects & Events">Projects & Events</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Caption</label>
                    <input
                      type="text"
                      value={galleryForm.caption}
                      onChange={(e) => setGalleryForm({ ...galleryForm, caption: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                    />
                  </div>

                  <ImageUploadField
                    label="Photograph"
                    value={galleryForm.imageUrl}
                    onChange={(url) => setGalleryForm({ ...galleryForm, imageUrl: url })}
                  />

                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B1D3A] hover:bg-[#132C54] text-white text-sm font-semibold rounded-lg"
                  >
                    <Plus className="w-4 h-4" />
                    {editingGalleryId ? 'Update Photograph' : 'Add to Gallery'}
                  </button>
                </form>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {gallery.map((item) => (
                    <div key={item.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
                      <div className="aspect-[4/3] bg-slate-100">
                        <MediaFrame src={item.imageUrl} alt={item.title} className="w-full h-full" />
                      </div>
                      <div className="p-4 flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-[#0B1D3A] truncate">{item.title}</p>
                          <p className="text-xs text-slate-500">{item.category}</p>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => startEditGallery(item)}
                            className="p-1.5 text-slate-600 hover:text-[#0B1D3A] rounded-lg hover:bg-slate-100"
                            aria-label={`Edit ${item.title}`}
                          >
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              try {
                                await deleteGalleryItem(item.id);
                                flashSuccess('Photograph removed.');
                              } catch (err) {
                                flashError(err);
                              }
                            }}
                            className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50"
                            aria-label={`Delete ${item.title}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 7. NEWS TAB */}
            {activeTab === 'news' && (
              <div className="space-y-6">
                <form onSubmit={handleSaveNews} className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="font-display text-lg font-bold text-[#0B1D3A]">
                      {editingNewsId ? 'Edit News Article' : 'Publish News / Announcement'}
                    </h2>
                    {editingNewsId && (
                      <button
                        type="button"
                        onClick={() => setEditingNewsId(null)}
                        className="text-xs text-slate-500 hover:text-slate-800"
                      >
                        Cancel Edit
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Headline</label>
                      <input
                        type="text"
                        value={newsForm.title}
                        onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Category</label>
                      <select
                        value={newsForm.category}
                        onChange={(e) => setNewsForm({ ...newsForm, category: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                      >
                        <option value="Company Announcement">Company Announcement</option>
                        <option value="New Project">New Project</option>
                        <option value="Training Opportunity">Training Opportunity</option>
                        <option value="Business Update">Business Update</option>
                        <option value="Community Activity">Community Activity</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Published Date</label>
                      <input
                        type="date"
                        value={newsForm.publishedDate}
                        onChange={(e) => setNewsForm({ ...newsForm, publishedDate: e.target.value })}
                        className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Summary</label>
                    <textarea
                      rows={2}
                      value={newsForm.summary}
                      onChange={(e) => setNewsForm({ ...newsForm, summary: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">Full Article Content</label>
                    <textarea
                      rows={4}
                      value={newsForm.content}
                      onChange={(e) => setNewsForm({ ...newsForm, content: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                      required
                    />
                  </div>

                  <ImageUploadField
                    label="Article Cover Image (Optional)"
                    value={newsForm.imageUrl}
                    onChange={(url) => setNewsForm({ ...newsForm, imageUrl: url })}
                  />

                  <label className="inline-flex items-center gap-2 text-sm text-slate-700">
                    <input
                      type="checkbox"
                      checked={newsForm.published}
                      onChange={(e) => setNewsForm({ ...newsForm, published: e.target.checked })}
                    />
                    Publish publicly on website
                  </label>

                  <div>
                    <button
                      type="submit"
                      disabled={saving}
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B1D3A] hover:bg-[#132C54] text-white text-sm font-semibold rounded-lg"
                    >
                      <Plus className="w-4 h-4" />
                      {editingNewsId ? 'Update Article' : 'Publish Article'}
                    </button>
                  </div>
                </form>

                <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
                  {news.map((article) => (
                    <div key={article.id} className="p-4 flex items-center justify-between gap-4">
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#0B1D3A] truncate">{article.title}</p>
                        <p className="text-xs text-slate-500">
                          {article.category} · {article.publishedDate} · {article.published ? 'Published' : 'Draft'}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => startEditNews(article)}
                          className="p-2 text-slate-600 hover:text-[#0B1D3A] rounded-lg hover:bg-slate-100"
                          aria-label={`Edit ${article.title}`}
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            try {
                              await deleteNewsArticle(article.id);
                              flashSuccess('Article deleted.');
                            } catch (err) {
                              flashError(err);
                            }
                          }}
                          className="p-2 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50"
                          aria-label={`Delete ${article.title}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 8. ADMINS (RBAC) TAB */}
            {activeTab === 'admins' && isSuperAdmin && (
              <div className="space-y-6">
                <form onSubmit={handleAddAdmin} className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
                  <h2 className="font-display text-lg font-bold text-[#0B1D3A]">Role-Based Access Control (Administrators)</h2>
                  <p className="text-sm text-slate-600">
                    Grant Google-authenticated colleagues either <strong>Super Admin</strong> (full CMS + user role management) or <strong>Editor</strong> (manage content, media, and enquiries) permissions.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input
                      type="email"
                      value={adminForm.email}
                      onChange={(e) => setAdminForm({ ...adminForm, email: e.target.value })}
                      placeholder="colleague@ebenezer.mw"
                      className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
                      required
                    />
                    <input
                      type="text"
                      value={adminForm.displayName}
                      onChange={(e) => setAdminForm({ ...adminForm, displayName: e.target.value })}
                      placeholder="Full Name"
                      className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
                      required
                    />
                    <select
                      value={adminForm.role}
                      onChange={(e) => setAdminForm({ ...adminForm, role: e.target.value as AdminRole })}
                      className="px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white"
                    >
                      <option value="editor">Editor</option>
                      <option value="super_admin">Super Admin</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B1D3A] hover:bg-[#132C54] text-white text-sm font-semibold rounded-lg"
                  >
                    <Plus className="w-4 h-4" />
                    Grant Administrator Role
                  </button>
                </form>

                <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
                  {admins.length === 0 ? (
                    <p className="p-6 text-sm text-slate-500">Only the primary account is active. Add additional administrators above.</p>
                  ) : (
                    admins.map((adm) => (
                      <div key={adm.id} className="p-4 flex items-center justify-between gap-4">
                        <div>
                          <p className="text-sm font-bold text-[#0B1D3A]">{adm.displayName}</p>
                          <p className="text-xs text-slate-500">
                            {adm.email} · {adm.role}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={async () => {
                            try {
                              await deleteAdminUser(adm.id);
                              flashSuccess('Administrator access revoked.');
                            } catch (err) {
                              flashError(err);
                            }
                          }}
                          className="p-2 text-slate-400 hover:text-red-600 rounded-lg hover:bg-red-50"
                          aria-label={`Remove ${adm.email}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
