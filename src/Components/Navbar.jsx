import React from "react";

const NAV_LINKS = [
  { name: "What we do", href: "#" },
  { name: "Who are we", href: "#" },
  { name: "How we give back", href: "#" },
  { name: "Talk to us", href: "#" },
];

function Navbar() {

  return (
    <nav
      className="fixed top-0 left-0 w-full flex items-center justify-between px-20 py-4 bg-black text-white z-50 font-['Helvetica_Now-Display']"
      style={{
        transform: `translateY(${scrollY}px)`,
        transition: "transform 0.2s linear"
      }}
    >
      <div className="font-regular text-xl tracking-wide">thirtysixstudio</div>
      <ul className="flex space-x-8">
        {NAV_LINKS.map((link) => (
          <li key={link.name}>
            <a
              href={link.href}
              className="hover:underline hover:text-gray-300 transition-colors px-8 py-4"
            >
              {link.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Navbar;