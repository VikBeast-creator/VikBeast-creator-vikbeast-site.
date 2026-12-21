import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Helmet>
        <title>Page not found | VIKBEAST</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <Navbar />
      <main className="flex-grow flex items-center justify-center pt-24 pb-16">
        <div className="vix-container text-center max-w-xl">
          <h1 className="vix-heading-lg mb-4">Sorry, this page is not here</h1>
          <p className="vix-text-body mb-8">
            The link may be old. Pick one of these instead:
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-[#7A1F2B] hover:bg-[#6a1a25] text-white" asChild>
              <Link to="/book-consult">Book your free 15-min consult</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/programs">See the plans</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link to="/">Home</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFound;
