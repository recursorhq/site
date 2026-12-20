import { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import { servicesData } from './data/servicesData';
import { locationsData } from './data/locationsData';

const Services = lazy(() => import('./pages/Services'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const OurWork = lazy(() => import('./pages/OurWork'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const ProjectJourney = lazy(() => import('./pages/ProjectJourney'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const LocationPage = lazy(() => import('./pages/LocationPage'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogDetail = lazy(() => import('./pages/BlogDetail'));
const NotFound = lazy(() => import('./pages/NotFound'));

function RouteFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-[#f6f8fc]" aria-busy="true">
      <div className="w-8 h-8 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="services" element={<Services />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="our-work" element={<OurWork />} />
            <Route path="our-work/:id" element={<ProjectDetail />} />
            <Route path="project-journey" element={<ProjectJourney />} />
            <Route path="blog" element={<Blog />} />
            <Route path="blog/:slug" element={<BlogDetail />} />
            {servicesData.map((svc) => (
              <Route
                key={svc.slug}
                path={svc.path.replace(/^\/+/, '')}
                element={<ServiceDetail slug={svc.slug} />}
              />
            ))}
            {locationsData.map((loc) => (
              <Route
                key={loc.slug}
                path={loc.slug}
                element={<LocationPage slug={loc.slug} />}
              />
            ))}
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </Router>
  );
}

export default App;
