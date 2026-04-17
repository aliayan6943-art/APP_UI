import { createBrowserRouter } from "react-router";
import RootLayout from "./components/RootLayout";
import Login from "./screens/Login";
import OTP from "./screens/OTP";
import Home from "./screens/Home";
import Scan from "./screens/Scan";
import Cart from "./screens/Cart";
import Exit from "./screens/Exit";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Login },
      { path: "otp", Component: OTP },
      { path: "home", Component: Home },
      { path: "scan", Component: Scan },
      { path: "cart", Component: Cart },
      { path: "exit", Component: Exit },
    ],
  },
]);
