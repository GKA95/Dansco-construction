import React, { createContext, useContext, useEffect, useState } from 'react';

export type AppRoute =
  | '/'
  | '/about'
  | '/services'
  | '/designs'
  | '/projects'
  | '/process'
  | '/diaspora'
  | '/resources'
  | '/faq'
  | '/contact'
  | '/quote'
  | '/privacy';

export interface RouteMeta {
  title: string;
  description: string;
}

export const ROUTE_META: Record<AppRoute, RouteMeta> = {
  '/': {
    title: 'Dansco Building Construction Company Ltd | Building Contractors in Ghana',
    description:
      'Dansco Building Construction Company Ltd (DANSCO) — Residential houses, luxury mansions, and commercial office building contractors in Madina, Adenta, Accra, Ghana.',
  },
  '/about': {
    title: 'About Us | Dansco Building Construction Company Ltd',
    description:
      'Learn about Dansco Building Construction Company Ltd, listed since 1999 in Madina, Adenta, Accra, Ghana for residential and commercial construction.',
  },
  '/services': {
    title: 'Our Services | Residential & Commercial Construction | DANSCO',
    description:
      'Explore residential home building, luxury mansion construction, office building projects, and structured construction enquiry categories in Ghana.',
  },
  '/designs': {
    title: 'Building Designs | Architectural Inspiration in Ghana | DANSCO',
    description:
      'Browse illustrative single-storey, two-storey, luxury mansion, apartment, and office building concepts tailored to Ghanaian property development.',
  },
  '/projects': {
    title: 'Projects & Construction Gallery | DANSCO Ghana',
    description:
      'View illustrative Ghanaian residential, commercial, structural, and finishing construction photography alongside DANSCO portfolio readiness.',
  },
  '/process': {
    title: 'Construction Process | 7 Stages of Building in Ghana | DANSCO',
    description:
      'Interactive educational overview of typical building construction stages in Ghana from site preparation and foundations to completion.',
  },
  '/diaspora': {
    title: 'Diaspora Enquiries | Build in Ghana From Abroad | DANSCO',
    description:
      'Living abroad? Initiate structured residential or commercial building project enquiries in Accra, Winneba, and across Ghana.',
  },
  '/resources': {
    title: 'Construction Resources & Guides | Building in Ghana | DANSCO',
    description:
      'Practical guides on planning a building project in Ghana, construction stages, budgeting factors, and diaspora building preparation.',
  },
  '/faq': {
    title: 'Frequently Asked Questions | DANSCO Building Construction',
    description:
      'Answers to common questions about Dansco Building Construction Company Ltd, quotations, project planning, and diaspora enquiries.',
  },
  '/contact': {
    title: 'Contact Us | Madina, Adenta, Accra | DANSCO',
    description:
      'Contact Dansco Building Construction Company Ltd in Madina, Adenta, Accra, Ghana by telephone (+233 54 711 6026) or WhatsApp (+233 55 261 9507).',
  },
  '/quote': {
    title: 'Request a Quotation & Project Planner | DANSCO Ghana',
    description:
      'Plan your residential or commercial building project in Ghana and generate a structured quotation enquiry for Dansco Building Construction Company Ltd.',
  },
  '/privacy': {
    title: 'Privacy Policy | Dansco Building Construction Company Ltd',
    description:
      'Privacy and data handling notice for the Dansco Building Construction Company Ltd corporate website demonstration.',
  },
};

export interface EnquiryPrefill {
  designTitle?: string;
  designCategory?: string;
  serviceTitle?: string;
}

interface RouterContextValue {
  route: AppRoute;
  navigate: (to: AppRoute, prefill?: EnquiryPrefill) => void;
  enquiryPrefill: EnquiryPrefill | null;
  clearPrefill: () => void;
}

const VALID_ROUTES = new Set<string>(Object.keys(ROUTE_META));

function normalizePath(pathname: string): AppRoute {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (VALID_ROUTES.has(clean)) {
    return clean as AppRoute;
  }
  return '/';
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'
  );
  const [enquiryPrefill, setEnquiryPrefill] = useState<EnquiryPrefill | null>(null);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const meta = ROUTE_META[route];
    document.title = meta.title;
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);
  }, [route]);

  const navigate = (to: AppRoute, prefill?: EnquiryPrefill) => {
    if (prefill) {
      setEnquiryPrefill(prefill);
    }
    if (to !== route) {
      window.history.pushState({}, '', to);
      setRoute(to);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearPrefill = () => setEnquiryPrefill(null);

  return (
    <RouterContext.Provider value={{ route, navigate, enquiryPrefill, clearPrefill }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter must be used inside RouterProvider');
  return ctx;
}
