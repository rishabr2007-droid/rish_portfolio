import { useState } from "react";
import { Home, User, Code, GraduationCap, Folder, Award, Mail, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const links = [
  ["Home", Home], ["About", User], ["Skills", Code],
  ["Education", GraduationCap], ["Projects", Folder],
  ["Certificates", Award], ["Contact", Mail],
];
const glass = "border border-black/5 dark:border-white/10 backdrop-blur-xl shadow-lg";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("Home");

  const items = links.map(([name, Icon]) => (
    <a
      key={name}
      href={`#${name.toLowerCase()}`}
      onClick={() => { setActive(name); setOpen(false); }}
      className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium ${
        active === name ? "bg-orange-500/15 shadow-sm" : "hover:bg-orange-500/10"}
     `}
    >
      <Icon size={16} />
      {name}
    </a>
  ));

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <nav className={`mx-auto flex max-w-7xl items-center justify-between gap-2 rounded-full bg-white/70 px-3 py-2 dark:bg-neutral-900/70 ${glass}`}>
        <a href="#home" className="shrink-0">
          <img src="/logo.jpg" alt="Rishab P logo" className="h-10 w-10 rounded-full object-contain bg-white" />
        </a>

        <div className="hidden items-center xl:flex">{items}</div>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <a href="#contact" onClick={() => { setActive("Contact"); setOpen(false); }}
             className="whitespace-nowrap rounded-full bg-orange-500 px-4 py-2 text-xs font-semibold uppercase text-white hover:bg-orange-600">
            Hire Me
          </a>
        </div>

        <button type="button" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="p-2 xl:hidden">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className={`mt-2 flex max-h-[75vh] flex-col gap-1 overflow-y-auto rounded-3xl bg-white/95 p-3 dark:bg-neutral-900/95 xl:hidden ${glass}`}>
          {items}
        </div>
      )}
    </header>
  );
}