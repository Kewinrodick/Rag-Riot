import { Route, Routes } from "react-router-dom";
import AppShell from "./components/AppShell";
import ToastViewport from "./components/ToastViewport";
import ChatPage from "./pages/ChatPage";
import UploadPage from "./pages/UploadPage";

function App() {
  return (
    <>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<UploadPage />} />
          <Route path="/chat" element={<ChatPage />} />
        </Route>
      </Routes>
      <ToastViewport />
    </>
  );
}

export default App;
