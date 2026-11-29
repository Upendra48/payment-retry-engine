import { BrowserRouter, Route, Routes } from "react-router-dom";
import AppLayout from "./components/layout/AppLayout";
import Architecture from "./pages/Architecture";
import Attempts from "./pages/Attempts";
import Dashboard from "./pages/Dashboard";
import IdempotencyLab from "./pages/IdempotencyLab";
import NotFound from "./pages/NotFound";
import Payments from "./pages/Payments";
import PaymentDetails from "./pages/PaymentDetails";
import RetryQueue from "./pages/RetryQueue";
import Settings from "./pages/Settings";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/payments" element={<Payments />} />
          <Route path="/payments/:id" element={<PaymentDetails />} />
          <Route path="/idempotency" element={<IdempotencyLab />} />
          <Route path="/retry-queue" element={<RetryQueue />} />
          <Route path="/attempts" element={<Attempts />} />
          <Route path="/architecture" element={<Architecture />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;