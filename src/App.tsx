import { ThemeProvider } from './shared/context/ThemeContext';
import { PortalShowcase } from './pages/portal-showcase/ui/PortalShowcase';

function App() {
  return (
    <ThemeProvider>
      <PortalShowcase />
    </ThemeProvider>
  );
}

export default App;
