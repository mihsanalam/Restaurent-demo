import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import Home from '@/pages/Home';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { useEffect } from 'react';

const queryClient = new QueryClient();

function SEO() {
  useEffect(() => {
    document.title = "Little Italy Bangladesh | Pizza, Pasta & Comfort Food in Dhaka";
    
    // Add meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', 'Handcrafted happiness in Dhaka. Enjoy our 5.0★ rated pizza, creamy pasta, BBQ wings and more at Little Italy Bangladesh, Zoo Road.');

    // Add JSON-LD schema
    const schema = {
      "@context": "https://schema.org",
      "@type": "Restaurant",
      "name": "Little Italy Bangladesh",
      "image": "/images/logo.png",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "25, Nasim Tower, 29 Zoo Road",
        "addressLocality": "Dhaka",
        "postalCode": "1216",
        "addressCountry": "BD"
      },
      "telephone": "01775131542",
      "servesCuisine": ["Italian-American", "Pizza", "Pasta"],
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "5.0",
        "reviewCount": "680"
      }
    };

    let script = document.querySelector('#restaurant-schema');
    if (!script) {
      script = document.createElement('script');
      script.id = 'restaurant-schema';
      script.setAttribute('type', 'application/ld+json');
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(schema);
  }, []);

  return null;
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <SEO />
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
