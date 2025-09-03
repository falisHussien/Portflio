import React from "react";

export default function Footer() {
  return (
    <footer className="py-6 text-center bg-white shadow-inner">
      <p className="text-gray-600">© {new Date().getFullYear()} Falis. All rights reserved.</p>
    </footer>
  );
}
