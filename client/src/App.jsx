import {LandingPage} from "./pages/LandingPage.jsx";
import {Route, Routes} from "react-router-dom";
import {ChatPage} from "./pages/ChatPage.jsx";

function App() {
  return (
      <Routes>
        <Route index element={<LandingPage />} />
        <Route path={"/chat-with-memoriax"} element={ <ChatPage /> } />
      </Routes>
  )
}

export default App
