import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Pages
import StoreLogin from './pages/StoreLogin.tsx';
import DesignerSelection from './pages/DesignerSelection.tsx';
import CustomerLogin from './pages/CustomerLogin.tsx';
import BeforePhoto from './pages/BeforePhoto.tsx';
import DesignerPrompt from './pages/DesignerPrompt.tsx';
import AIRecommendations from './pages/AIRecommendations.tsx';
import Treatment from './pages/Treatment.tsx';
import AfterPhoto from './pages/AfterPhoto.tsx';
import Complete from './pages/Complete.tsx';

// Context for app state
import { AppProvider } from './context/AppContext.tsx';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="app">
          <Routes>
            <Route path="/" element={<StoreLogin />} />
            <Route path="/designer" element={<DesignerSelection />} />
            <Route path="/customer-login" element={<CustomerLogin />} />
            <Route path="/before-photo" element={<BeforePhoto />} />
            <Route path="/designer-prompt" element={<DesignerPrompt />} />
            <Route path="/ai-recommendations" element={<AIRecommendations />} />
            <Route path="/treatment" element={<Treatment />} />
            <Route path="/after-photo" element={<AfterPhoto />} />
            <Route path="/complete" element={<Complete />} />
          </Routes>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
