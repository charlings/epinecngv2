import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";

import Home from "@/pages/home";
import About from "@/pages/about";
import Services from "@/pages/services";
import Contact from "@/pages/contact";
import Portfolio from "@/pages/portfolio";
import Solutions from "@/pages/solutions/index";
import BusinessSolutions from "@/pages/solutions/business";
import CloudSolutions from "@/pages/solutions/cloud";
import CybersecuritySolutions from "@/pages/solutions/cybersecurity";
import SypherSolutions from "@/pages/solutions/sypher";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/services" component={Services} />
      <Route path="/contact" component={Contact} />
      <Route path="/portfolio" component={Portfolio} />
      <Route path="/solutions" component={Solutions} />
      <Route path="/solutions/business" component={BusinessSolutions} />
      <Route path="/solutions/cloud" component={CloudSolutions} />
      <Route path="/solutions/cybersecurity" component={CybersecuritySolutions} />
      <Route path="/solutions/sypher" component={SypherSolutions} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="epinec-theme">
        <TooltipProvider>
          <div className="min-h-screen flex flex-col bg-background">
            <Navigation />
            <Router />
            <Footer />
          </div>
          <Toaster />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
