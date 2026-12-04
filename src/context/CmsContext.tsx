import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut as firebaseSignOut, User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  auth,
  BOOTSTRAP_ADMIN_EMAIL,
  db,
  emailToDocId,
  googleAuthProvider,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import {
  DEFAULT_GALLERY,
  DEFAULT_NEWS,
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  DEFAULT_SITE_SETTINGS,
} from '../data/defaults';
import {
  AdminRole,
  AdminUser,
  EnquiryItem,
  GalleryItem,
  NewsArticle,
  ProjectItem,
  ServiceItem,
  SiteSettings,
} from '../types/cms';

interface CmsContextValue {
  settings: SiteSettings;
  services: ServiceItem[];
  projects: ProjectItem[];
  gallery: GalleryItem[];
  news: NewsArticle[];
  enquiries: EnquiryItem[];
  admins: AdminUser[];
  loading: boolean;
  user: User | null;
  authReady: boolean;
  adminRole: AdminRole | null;
  isAdmin: boolean;
  isSuperAdmin: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  submitEnquiry: (payload: {
    fullName: string;
    email: string;
    phone: string;
    subject: string;
    serviceInterest?: string;
    message: string;
  }) => Promise<void>;
  updateSiteSettings: (data: Omit<SiteSettings, 'updatedAt'>) => Promise<void>;
  saveService: (id: string | null, data: Omit<ServiceItem, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  deleteService: (id: string) => Promise<void>;
  saveProject: (id: string | null, data: Omit<ProjectItem, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  saveGalleryItem: (id: string | null, data: Omit<GalleryItem, 'id' | 'createdAt'>) => Promise<void>;
  deleteGalleryItem: (id: string) => Promise<void>;
  saveNewsArticle: (id: string | null, data: Omit<NewsArticle, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  deleteNewsArticle: (id: string) => Promise<void>;
  updateEnquiryStatus: (id: string, status: EnquiryItem['status']) => Promise<void>;
  deleteEnquiry: (id: string) => Promise<void>;
  saveAdminUser: (data: { email: string; displayName: string; role: AdminRole }) => Promise<void>;
  deleteAdminUser: (id: string) => Promise<void>;
  uploadImageFile: (file: File) => Promise<string>;
  restoreDefaultContent: () => Promise<void>;
}

const CmsContext = createContext<CmsContextValue | null>(null);

function makeValidDocId(prefix: string): string {
  const rand = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID().slice(0, 12) : `${Date.now()}`;
  return `${prefix}_${rand}`.replace(/[^a-zA-Z0-9_-]/g, '_');
}

export function CmsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [services, setServices] = useState<ServiceItem[]>(DEFAULT_SERVICES);
  const [projects, setProjects] = useState<ProjectItem[]>(DEFAULT_PROJECTS);
  const [gallery, setGallery] = useState<GalleryItem[]>(DEFAULT_GALLERY);
  const [news, setNews] = useState<NewsArticle[]>(DEFAULT_NEWS);
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>([]);
  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);

  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [adminRole, setAdminRole] = useState<AdminRole | null>(null);
  const hasAttemptedAutoSeed = useRef(false);

  // Auth listener & role resolution
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (!firebaseUser || !firebaseUser.emailVerified || !firebaseUser.email) {
        setAdminRole(null);
        setAuthReady(true);
        return;
      }

      if (firebaseUser.email.toLowerCase() === BOOTSTRAP_ADMIN_EMAIL.toLowerCase()) {
        setAdminRole('super_admin');
        setAuthReady(true);
        return;
      }

      try {
        const uidSnap = await getDoc(doc(db, 'admins', firebaseUser.uid));
        if (uidSnap.exists()) {
          const data = uidSnap.data() as { role?: AdminRole };
          setAdminRole(data.role || null);
          setAuthReady(true);
          return;
        }
        const emailSnap = await getDoc(doc(db, 'admins', emailToDocId(firebaseUser.email)));
        if (emailSnap.exists()) {
          const data = emailSnap.data() as { role?: AdminRole };
          setAdminRole(data.role || null);
          setAuthReady(true);
          return;
        }
        setAdminRole(null);
      } catch {
        setAdminRole(null);
      } finally {
        setAuthReady(true);
      }
    });

    return () => unsub();
  }, []);

  const isAdmin = adminRole === 'super_admin' || adminRole === 'editor';
  const isSuperAdmin = adminRole === 'super_admin';

  // Public real-time Firestore listeners
  useEffect(() => {
    const unsubSettings = onSnapshot(
      doc(db, 'siteSettings', 'main'),
      (snap) => {
        if (snap.exists()) {
          setSettings(snap.data() as SiteSettings);
        } else {
          setSettings(DEFAULT_SITE_SETTINGS);
        }
        setLoading(false);
      },
      (err) => {
        console.error('SiteSettings snapshot error:', err);
        setLoading(false);
      }
    );

    const unsubServices = onSnapshot(
      query(collection(db, 'services'), orderBy('sortOrder', 'asc')),
      (snap) => {
        if (!snap.empty) {
          setServices(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ServiceItem, 'id'>) })));
        } else {
          setServices(DEFAULT_SERVICES);
        }
      },
      (err) => console.error('Services snapshot error:', err)
    );

    const unsubProjects = onSnapshot(
      query(collection(db, 'projects'), orderBy('createdAt', 'desc')),
      (snap) => {
        if (!snap.empty) {
          setProjects(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ProjectItem, 'id'>) })));
        } else {
          setProjects(DEFAULT_PROJECTS);
        }
      },
      (err) => console.error('Projects snapshot error:', err)
    );

    const unsubGallery = onSnapshot(
      query(collection(db, 'gallery'), orderBy('createdAt', 'desc')),
      (snap) => {
        if (!snap.empty) {
          setGallery(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<GalleryItem, 'id'>) })));
        } else {
          setGallery(DEFAULT_GALLERY);
        }
      },
      (err) => console.error('Gallery snapshot error:', err)
    );

    return () => {
      unsubSettings();
      unsubServices();
      unsubProjects();
      unsubGallery();
    };
  }, []);

  // News listener (published for public, all for admin)
  useEffect(() => {
    if (!authReady) return;
    const newsQuery = isAdmin
      ? query(collection(db, 'news'), orderBy('publishedDate', 'desc'))
      : query(collection(db, 'news'), where('published', '==', true), orderBy('publishedDate', 'desc'));

    const unsubNews = onSnapshot(
      newsQuery,
      (snap) => {
        if (!snap.empty) {
          setNews(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<NewsArticle, 'id'>) })));
        } else if (!isAdmin) {
          setNews(DEFAULT_NEWS);
        } else {
          setNews([]);
        }
      },
      (err) => {
        console.error('News snapshot error:', err);
        setNews(DEFAULT_NEWS);
      }
    );

    return () => unsubNews();
  }, [authReady, isAdmin]);

  // Admin-only listeners for enquiries and admins
  useEffect(() => {
    if (!authReady || !isAdmin) {
      setEnquiries([]);
      setAdmins([]);
      return;
    }

    const unsubEnquiries = onSnapshot(
      query(collection(db, 'enquiries'), orderBy('createdAt', 'desc')),
      (snap) => {
        setEnquiries(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<EnquiryItem, 'id'>) })));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'enquiries')
    );

    const unsubAdmins = onSnapshot(
      query(collection(db, 'admins'), orderBy('createdAt', 'desc')),
      (snap) => {
        setAdmins(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<AdminUser, 'id'>) })));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'admins')
    );

    return () => {
      unsubEnquiries();
      unsubAdmins();
    };
  }, [authReady, isAdmin]);

  const restoreDefaultContent = useCallback(async () => {
    const batch = writeBatch(db);

    batch.set(doc(db, 'siteSettings', 'main'), {
      ...DEFAULT_SITE_SETTINGS,
      updatedAt: serverTimestamp(),
    });

    for (const svc of DEFAULT_SERVICES) {
      const { id, ...rest } = svc;
      batch.set(doc(db, 'services', id), {
        ...rest,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    for (const proj of DEFAULT_PROJECTS) {
      const { id, ...rest } = proj;
      batch.set(doc(db, 'projects', id), {
        ...rest,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    for (const item of DEFAULT_GALLERY) {
      const { id, ...rest } = item;
      batch.set(doc(db, 'gallery', id), {
        ...rest,
        createdAt: serverTimestamp(),
      });
    }

    for (const article of DEFAULT_NEWS) {
      const { id, ...rest } = article;
      batch.set(doc(db, 'news', id), {
        ...rest,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    try {
      await batch.commit();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'batch_seed');
    }
  }, []);

  // Automatically initialize Firestore defaults the first time an Admin signs in on an empty DB
  useEffect(() => {
    if (!authReady || !isAdmin || hasAttemptedAutoSeed.current) return;
    hasAttemptedAutoSeed.current = true;

    (async () => {
      try {
        const snap = await getDoc(doc(db, 'siteSettings', 'main'));
        if (!snap.exists()) {
          await restoreDefaultContent();
        }
      } catch (err) {
        console.error('Initial seed check failed:', err);
      }
    })();
  }, [authReady, isAdmin, restoreDefaultContent]);

  const signInWithGoogle = useCallback(async () => {
    await signInWithPopup(auth, googleAuthProvider);
  }, []);

  const signOut = useCallback(async () => {
    await firebaseSignOut(auth);
  }, []);

  const submitEnquiry = useCallback(
    async (payload: {
      fullName: string;
      email: string;
      phone: string;
      subject: string;
      serviceInterest?: string;
      message: string;
    }) => {
      const id = makeValidDocId('enq');
      const cleanData: Record<string, unknown> = {
        fullName: payload.fullName.trim().slice(0, 120),
        email: payload.email.trim().slice(0, 160),
        phone: payload.phone.trim().slice(0, 40),
        subject: payload.subject.trim().slice(0, 160),
        message: payload.message.trim().slice(0, 3000),
        status: 'new',
        createdAt: serverTimestamp(),
      };
      if (payload.serviceInterest && payload.serviceInterest.trim()) {
        cleanData.serviceInterest = payload.serviceInterest.trim().slice(0, 120);
      }
      try {
        await setDoc(doc(db, 'enquiries', id), cleanData);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `enquiries/${id}`);
      }
    },
    []
  );

  const updateSiteSettings = useCallback(async (data: Omit<SiteSettings, 'updatedAt'>) => {
    try {
      await setDoc(doc(db, 'siteSettings', 'main'), {
        ...data,
        values: (data.values || []).slice(0, 8),
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'siteSettings/main');
    }
  }, []);

  const saveService = useCallback(
    async (id: string | null, data: Omit<ServiceItem, 'id' | 'createdAt' | 'updatedAt'>) => {
      const targetId = id || makeValidDocId('svc');
      const cleanSlug = data.slug
        .toLowerCase()
        .replace(/[^a-z0-9-]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'service';
      const payload = {
        title: data.title.trim().slice(0, 120),
        slug: cleanSlug.slice(0, 120),
        category: data.category.trim().slice(0, 80),
        description: data.description.trim().slice(0, 2500),
        benefits: data.benefits.map((b) => b.trim().slice(0, 220)).filter(Boolean).slice(0, 8),
        imageUrl: (data.imageUrl || '').trim().slice(0, 1000),
        featured: Boolean(data.featured),
        sortOrder: Number(data.sortOrder) || 1,
        updatedAt: serverTimestamp(),
      };

      try {
        if (id) {
          const existingSnap = await getDoc(doc(db, 'services', id));
          const createdAt = existingSnap.exists() ? existingSnap.data().createdAt : serverTimestamp();
          await setDoc(doc(db, 'services', targetId), { ...payload, createdAt });
        } else {
          await setDoc(doc(db, 'services', targetId), { ...payload, createdAt: serverTimestamp() });
        }
      } catch (err) {
        handleFirestoreError(err, id ? OperationType.UPDATE : OperationType.CREATE, `services/${targetId}`);
      }
    },
    []
  );

  const deleteService = useCallback(async (id: string) => {
    try {
      await deleteDoc(doc(db, 'services', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `services/${id}`);
    }
  }, []);

  const saveProject = useCallback(
    async (id: string | null, data: Omit<ProjectItem, 'id' | 'createdAt' | 'updatedAt'>) => {
      const targetId = id || makeValidDocId('proj');
      const payload = {
        title: data.title.trim().slice(0, 140),
        category: data.category.trim().slice(0, 80),
        description: data.description.trim().slice(0, 3000),
        projectDate: data.projectDate.trim().slice(0, 40),
        outcomes: data.outcomes.trim().slice(0, 1500),
        location: data.location.trim().slice(0, 140),
        imageUrl: (data.imageUrl || '').trim().slice(0, 1000),
        featured: Boolean(data.featured),
        updatedAt: serverTimestamp(),
      };

      try {
        if (id) {
          const existingSnap = await getDoc(doc(db, 'projects', id));
          const createdAt = existingSnap.exists() ? existingSnap.data().createdAt : serverTimestamp();
          await setDoc(doc(db, 'projects', targetId), { ...payload, createdAt });
        } else {
          await setDoc(doc(db, 'projects', targetId), { ...payload, createdAt: serverTimestamp() });
        }
      } catch (err) {
        handleFirestoreError(err, id ? OperationType.UPDATE : OperationType.CREATE, `projects/${targetId}`);
      }
    },
    []
  );

  const deleteProject = useCallback(async (id: string) => {
    try {
      await deleteDoc(doc(db, 'projects', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `projects/${id}`);
    }
  }, []);

  const saveGalleryItem = useCallback(
    async (id: string | null, data: Omit<GalleryItem, 'id' | 'createdAt'>) => {
      const targetId = id || makeValidDocId('gal');
      const payload = {
        title: data.title.trim().slice(0, 140),
        category: data.category.trim().slice(0, 80),
        caption: (data.caption || '').trim().slice(0, 500),
        imageUrl: data.imageUrl.trim().slice(0, 1000),
      };

      try {
        if (id) {
          const existingSnap = await getDoc(doc(db, 'gallery', id));
          const createdAt = existingSnap.exists() ? existingSnap.data().createdAt : serverTimestamp();
          await setDoc(doc(db, 'gallery', targetId), { ...payload, createdAt });
        } else {
          await setDoc(doc(db, 'gallery', targetId), { ...payload, createdAt: serverTimestamp() });
        }
      } catch (err) {
        handleFirestoreError(err, id ? OperationType.UPDATE : OperationType.CREATE, `gallery/${targetId}`);
      }
    },
    []
  );

  const deleteGalleryItem = useCallback(async (id: string) => {
    try {
      await deleteDoc(doc(db, 'gallery', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `gallery/${id}`);
    }
  }, []);

  const saveNewsArticle = useCallback(
    async (id: string | null, data: Omit<NewsArticle, 'id' | 'createdAt' | 'updatedAt'>) => {
      const targetId = id || makeValidDocId('news');
      const payload = {
        title: data.title.trim().slice(0, 160),
        category: data.category.trim().slice(0, 80),
        summary: data.summary.trim().slice(0, 500),
        content: data.content.trim().slice(0, 6000),
        publishedDate: data.publishedDate.trim().slice(0, 40),
        imageUrl: (data.imageUrl || '').trim().slice(0, 1000),
        published: Boolean(data.published),
        updatedAt: serverTimestamp(),
      };

      try {
        if (id) {
          const existingSnap = await getDoc(doc(db, 'news', id));
          const createdAt = existingSnap.exists() ? existingSnap.data().createdAt : serverTimestamp();
          await setDoc(doc(db, 'news', targetId), { ...payload, createdAt });
        } else {
          await setDoc(doc(db, 'news', targetId), { ...payload, createdAt: serverTimestamp() });
        }
      } catch (err) {
        handleFirestoreError(err, id ? OperationType.UPDATE : OperationType.CREATE, `news/${targetId}`);
      }
    },
    []
  );

  const deleteNewsArticle = useCallback(async (id: string) => {
    try {
      await deleteDoc(doc(db, 'news', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `news/${id}`);
    }
  }, []);

  const updateEnquiryStatus = useCallback(async (id: string, status: EnquiryItem['status']) => {
    try {
      await updateDoc(doc(db, 'enquiries', id), { status });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `enquiries/${id}`);
    }
  }, []);

  const deleteEnquiry = useCallback(async (id: string) => {
    try {
      await deleteDoc(doc(db, 'enquiries', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `enquiries/${id}`);
    }
  }, []);

  const saveAdminUser = useCallback(
    async (data: { email: string; displayName: string; role: AdminRole }) => {
      const normalizedEmail = data.email.trim().toLowerCase();
      const docId = emailToDocId(normalizedEmail);
      try {
        await setDoc(doc(db, 'admins', docId), {
          email: normalizedEmail.slice(0, 160),
          displayName: data.displayName.trim().slice(0, 120),
          role: data.role,
          addedBy: auth.currentUser?.uid || 'bootstrap',
          createdAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `admins/${docId}`);
      }
    },
    []
  );

  const deleteAdminUser = useCallback(async (id: string) => {
    try {
      await deleteDoc(doc(db, 'admins', id));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `admins/${id}`);
    }
  }, []);

  const uploadImageFile = useCallback(async (file: File): Promise<string> => {
    if (!auth.currentUser) {
      throw new Error('Administrator sign-in is required to upload images.');
    }
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowed.includes(file.type)) {
      throw new Error('Please upload a JPEG, PNG, or WebP image.');
    }
    if (file.size > 4 * 1024 * 1024) {
      throw new Error('Image size must be 4 MB or smaller.');
    }

    const token = await auth.currentUser.getIdToken();
    const base64 = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Failed to read image file.'));
      reader.readAsDataURL(file);
    });

    const response = await fetch('/api/upload', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        filename: file.name,
        mimeType: file.type,
        base64,
      }),
    });

    const data = (await response.json()) as { url?: string; error?: string };
    if (!response.ok || !data.url) {
      throw new Error(data.error || 'Image upload failed.');
    }
    return data.url;
  }, []);

  const value = useMemo<CmsContextValue>(
    () => ({
      settings,
      services,
      projects,
      gallery,
      news,
      enquiries,
      admins,
      loading,
      user,
      authReady,
      adminRole,
      isAdmin,
      isSuperAdmin,
      signInWithGoogle,
      signOut,
      submitEnquiry,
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
      uploadImageFile,
      restoreDefaultContent,
    }),
    [
      settings,
      services,
      projects,
      gallery,
      news,
      enquiries,
      admins,
      loading,
      user,
      authReady,
      adminRole,
      isAdmin,
      isSuperAdmin,
      signInWithGoogle,
      signOut,
      submitEnquiry,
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
      uploadImageFile,
      restoreDefaultContent,
    ]
  );

  return <CmsContext.Provider value={value}>{children}</CmsContext.Provider>;
}

export function useCms() {
  const ctx = useContext(CmsContext);
  if (!ctx) throw new Error('useCms must be used within CmsProvider');
  return ctx;
}
