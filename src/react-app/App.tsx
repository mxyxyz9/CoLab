import { BrowserRouter as Router, Routes, Route } from "react-router";
import Dashboard from "@/react-app/pages/Dashboard";
import { DocumentsProvider } from "@/react-app/hooks/useDocuments";

export default function App() {
  return (
    <DocumentsProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Dashboard />} />
        </Routes>
      </Router>
    </DocumentsProvider>
  );
}
