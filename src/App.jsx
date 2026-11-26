import { BrowserRouter } from "react-router-dom";
import { MotionConfig } from "motion/react";
import AppRoutes from "./routes/AppRoutes";
import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import WhatsAppButton from "./components/common/WhatsAppButton";

function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
          <Header />
          <main id="top">
            <AppRoutes />
          </main>
          <Footer />
          <WhatsAppButton />
        </div>
      </MotionConfig>
    </BrowserRouter>
  );
}

export default App;
