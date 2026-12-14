import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import OurWork from './pages/OurWork';
import ProjectDetail from './pages/ProjectDetail';
import ProjectJourney from './pages/ProjectJourney';
import ServiceDetail from './pages/ServiceDetail';
import Blog from './pages/Blog';
import BlogDetail from './pages/BlogDetail';
import NotFound from './pages/NotFound';
import { servicesData } from './data/servicesData';

function App() {
  return (
    <Router>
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
              path={svc.slug}
              element={<ServiceDetail slug={svc.slug} />}
            />
          ))}
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
