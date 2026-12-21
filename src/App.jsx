import { Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ChristmasBar from './holiday/ChristmasBar';
import Home      from './pages/Home';
import Sites     from './pages/Sites';
import Amenities from './pages/Amenities';
import Contact   from './pages/Contact';
import NotFound  from './pages/NotFound';

// Owner is an admin-only tool, not part of the public marketing site — code
// split it so its JS doesn't bloat the bundle every public visitor downloads.
const Owner = lazy(() => import('./pages/Owner'));

function Layout({ children }) {
  const { pathname } = useLocation();
  return (
    <div className="flex flex-col min-h-screen">
      {pathname === '/' && <ChristmasBar />}
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  const location = useLocation();
  const isOwner = location.pathname.startsWith('/owner');

  // Owner page has its own full-screen layout — no header/footer
  if (isOwner) {
    return (
      <Suspense fallback={null}>
        <Routes>
          <Route path="/owner" element={<Owner />} />
        </Routes>
      </Suspense>
    );
  }

  return (
    <Layout>
      <Routes>
        <Route path="/"          element={<Home />}      />
        <Route path="/sites"     element={<Sites />}     />
        <Route path="/amenities" element={<Amenities />} />
        <Route path="/contact"   element={<Contact />}   />
        <Route path="*"          element={<NotFound />}  />
      </Routes>
    </Layout>
  );
}
