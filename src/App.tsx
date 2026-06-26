import TheHeader from "./components/TheHeader";
import { ROUTE_PATH } from "./constants";
import MainPage from "./pages/MainPage";
import TestPage from "./pages/TestPage";
import NotFoundPage from "./pages/NotFoundPage";
import UserPage from "./pages/UserPage";
import { Route, Router, Routes } from "./sooRouter";

function App() {
  return (
    <Router>
      <TheHeader />

      <main>
        <Routes>
          <Route path={ROUTE_PATH.MAIN} element={<MainPage />} />
          <Route path={ROUTE_PATH.TEST} element={<TestPage />} />
          <Route path={ROUTE_PATH.USER_DETAIL} element={<UserPage />} />
          <Route path={ROUTE_PATH.UNKNOWN} element={<NotFoundPage />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
