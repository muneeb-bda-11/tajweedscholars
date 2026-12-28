import React, { lazy, Suspense, useEffect, useState } from "react";
import { RouterProvider, Route, RouteFocusManager, useRouter } from "./lib/router";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { ProgramFinderProvider } from "./components/ProgramFinder";
import { MobileTrialBar } from "./components/home/MobileTrialBar";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";
import { PageMetadata } from "./components/PageMetadata";
import { RouteFallback } from "./components/RouteFallback";
import { prefetchPriorityRoutesWhenIdle } from "./lib/routeModules";
import { PUBLISHED_RESOURCES, resourceRoute } from "./content/resources";

const FreeTrial = lazy(() => import("./pages/FreeTrial").then(m => ({ default: m.FreeTrial })));
const Pricing = lazy(() => import("./pages/Pricing").then(m => ({ default: m.Pricing })));
const Contact = lazy(() => import("./pages/Contact").then(m => ({ default: m.Contact })));
const Programs = lazy(() => import("./pages/Programs").then(m => ({ default: m.Programs })));
const ProgramPage = lazy(() => import("./pages/ProgramPage").then(m => ({ default: m.ProgramPage })));
const About = lazy(() => import("./pages/About").then(m => ({ default: m.About })));
const WhyChooseUs = lazy(() => import("./pages/WhyChooseUs").then(m => ({ default: m.WhyChooseUs })));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy").then(m => ({ default: m.PrivacyPolicy })));
const PolicyPage = lazy(() => import("./pages/PolicyPage").then(m => ({ default: m.PolicyPage })));
const NotFoundRoute = lazy(() => import("./pages/NotFound").then(m => ({ default: m.NotFoundRoute })));
const Resources = lazy(() => import("./pages/Resources").then(m => ({ default: m.Resources })));
const ResourceArticle = lazy(() => import("./pages/ResourceArticle").then(m => ({ default: m.ResourceArticle })));
const CountryPage = lazy(() => import("./pages/CountryPage").then(m => ({ default: m.CountryPage })));

function AppRoutes({ initialRouteElement }: { initialRouteElement?: React.ReactNode }) {
  const [prerenderedElement, setPrerenderedElement] = useState(initialRouteElement);
  useEffect(prefetchPriorityRoutesWhenIdle, []);
  useEffect(() => { if (prerenderedElement) setPrerenderedElement(undefined); }, [prerenderedElement]);
  if (prerenderedElement) return <>{prerenderedElement}</>;
  return <Suspense fallback={<RouteFallback />}>
    <Route path="/" element={<Home />} /><Route path="/free-trial" element={<FreeTrial />} /><Route path="/pricing" element={<Pricing />} /><Route path="/contact" element={<Contact />} /><Route path="/programs" element={<Programs />} />
    <Route path="/kids-quran-classes" element={<ProgramPage />} /><Route path="/adult-quran-classes" element={<ProgramPage />} /><Route path="/tajweed-course" element={<ProgramPage />} /><Route path="/hifz-program" element={<ProgramPage />} /><Route path="/arabic-language" element={<ProgramPage />} /><Route path="/islamic-studies" element={<ProgramPage />} />
    <Route path="/about" element={<About />} /><Route path="/why-choose-us" element={<WhyChooseUs />} /><Route path="/privacy-policy" element={<PrivacyPolicy />} />
    <Route path="/terms-and-conditions" element={<PolicyPage />} /><Route path="/payment-policy" element={<PolicyPage />} /><Route path="/refund-policy" element={<PolicyPage />} /><Route path="/reschedule-policy" element={<PolicyPage />} /><Route path="/child-safeguarding" element={<PolicyPage />} /><Route path="/recording-policy" element={<PolicyPage />} /><Route path="/complaints" element={<PolicyPage />} /><Route path="/acceptable-use" element={<PolicyPage />} />
    <Route path="/resources" element={<Resources />} />{PUBLISHED_RESOURCES.map(resource => <Route key={resource.slug} path={resourceRoute(resource)} element={<ResourceArticle resourcePath={resourceRoute(resource)} />} />)}
    <Route path="/online-quran-classes-in-usa" element={<CountryPage />} /><Route path="/online-quran-classes-in-uk" element={<CountryPage />} /><Route path="/online-quran-classes-in-canada" element={<CountryPage />} /><Route path="/online-quran-classes-in-uae" element={<CountryPage />} /><Route path="/online-quran-classes-in-london" element={<CountryPage />} /><Route path="/online-quran-classes-in-birmingham" element={<CountryPage />} /><Route path="/online-quran-classes-in-new-york" element={<CountryPage />} /><Route path="/online-quran-classes-in-houston" element={<CountryPage />} />
    <NotFoundRoute />
  </Suspense>;
}

function SiteContent({ children }: { children: React.ReactNode }) {
  const { path } = useRouter();
  const Element = path === "/programs" || path === "/free-trial" ? "div" : "main";
  return <Element id="app-main" className="flex-grow">{children}</Element>;
}

export default function App({ initialPath, initialRouteElement }: { initialPath?: string; initialRouteElement?: React.ReactNode } = {}) { return <RouterProvider initialPath={initialPath}><ProgramFinderProvider><div className="flex min-h-screen flex-col bg-stone-50 font-sans text-stone-850 antialiased selection:bg-emerald-800 selection:text-stone-50"><Header /><SiteContent><AppRoutes initialRouteElement={initialRouteElement} /></SiteContent><RouteFocusManager /><PageMetadata /><Footer /><MobileTrialBar /><FloatingWhatsApp /></div></ProgramFinderProvider></RouterProvider>; }
