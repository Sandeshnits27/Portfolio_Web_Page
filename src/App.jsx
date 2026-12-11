import { Suspense, lazy } from "react";

import {
  About,
  Contact,
  Experience,
  Footer,
  Hero,
  LazyMount,
  Navbar,
  Tech,
  Works,
} from "./components";

const StarsCanvas = lazy(() => import("./components/canvas/Stars"));

const App = () => {
  return (
    <div className="relative z-0 bg-primary">
      <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
        <Navbar />
        <Hero />
      </div>

      <About />
      <Experience />
      <Tech />
      <Works />

      <div className="relative z-0">
        <Contact />
        <LazyMount rootMargin="400px">
          <Suspense fallback={null}>
            <StarsCanvas />
          </Suspense>
        </LazyMount>
        <Footer />
      </div>
    </div>
  );
};

export default App;
