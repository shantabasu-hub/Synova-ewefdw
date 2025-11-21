import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Welcome from "@/pages/Welcome";
import Talk from "@/pages/Talk";
import Synapse from "@/pages/Synapse";
import EchoSync from "@/pages/EchoSync";
import AppLayout from "@/layouts/AppLayout";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Welcome} />
      {/* App Routes wrapped in Layout */}
      <Route path="/app">
        <AppLayout>
          <Talk />
        </AppLayout>
      </Route>
      <Route path="/app/echosync">
        <AppLayout>
          <EchoSync />
        </AppLayout>
      </Route>
      <Route path="/app/synapse">
        <AppLayout>
          <Synapse />
        </AppLayout>
      </Route>
      <Route path="/app/settings">
        <AppLayout>
           <div className="p-12 text-center text-muted-foreground">Settings Placeholder</div>
        </AppLayout>
      </Route>
      
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
