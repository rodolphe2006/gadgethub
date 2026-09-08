import React from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./navbar/Navbar";
import Footer from "./footer/Footer";
type Props = { children?: React.ReactNode };

export default function NavbarLayout({ children }: Props) {
  const location = useLocation();
  const isAuthPage = location.pathname === "/Authentication";
  const isPannierPage = location.pathname === "/Pannier";
  const hideSearch = isAuthPage || isPannierPage;
  const isAboutPage = location.pathname === "/about";
  const showFooter = isAboutPage;
  const disableSticky = isAboutPage;

  return (
    <>
      <Navbar hideSearch={hideSearch} disableSticky={disableSticky} />
      <main>{children}</main>
      {showFooter && <Footer />}
    </>
  );
}
