import React from "react";
import Navbar from "./navbar/Navbar";

type Props = { children?: React.ReactNode };

export default function NavbarLayout({ children }: Props) {
  return (
    <div>
      <Navbar />
      <main>{children}</main>
    </div>
  );
}
