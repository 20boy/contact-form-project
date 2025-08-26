import "./App.css";

import {
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router-dom";

import { Community } from "./pages/Community";
import { Error } from "./pages/Error";
import Find from "./pages/Find";
import  Home from "./pages/Home";
import { RootLayout } from "./RootLayout";

function App() {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="/find" element={<Find />} />
        <Route path="/community" element={<Community />} />
        <Route path="*" element={<Error />} />
      </Route>
    )
  );

  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
