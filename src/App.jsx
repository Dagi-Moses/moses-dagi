import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { NotFound } from "./pages/NotFound";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route index element={<Home />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      <Toaster
        position="bottom-right"
        reverseOrder={false}
        toastOptions={{
          // Default options for all toasts
          style: {
            background: "#1f2937", // dark background
            color: "#f9fafb", // light text
            padding: "12px 20px",
            borderRadius: "8px",
            fontWeight: "500",
          },
          success: {
            style: {
              background: "#10b981", // green background
              color: "#ffffff",
            },
          },
          error: {
            style: {
              background: "#ef4444", // red background
              color: "#ffffff",
            },
          },
        }}
      />
    </>
  );
}

export default App;
