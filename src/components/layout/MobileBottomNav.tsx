import { NavLink } from "react-router-dom";
import { BookOpen, Calculator, Home, Mail, Info, type LucideIcon } from "lucide-react";

type MobileNavItem = {
  to: string;
  label: string;
  icon: LucideIcon;
};

const items: MobileNavItem[] = [
  { to: "/", label: "Home", icon: Home },
  { to: "/articles", label: "Articles", icon: BookOpen },
  { to: "/tools", label: "Tools", icon: Calculator },
  { to: "/newsletter", label: "Email", icon: Mail },
  { to: "/about", label: "About", icon: Info },
];

export const MobileBottomNav = () => (
  <nav
    className="fixed inset-x-0 bottom-0 z-50 border-t border-border/80 bg-card/95 px-2 pt-2 pb-[calc(0.5rem_+_env(safe-area-inset-bottom))] shadow-soft backdrop-blur-xl md:hidden"
    aria-label="Primary mobile navigation"
  >
    <div className="mx-auto grid max-w-md grid-cols-5 gap-1">
      {items.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          aria-label={`Open ${label}`}
          className={({ isActive }) =>
            `flex min-h-14 min-w-0 flex-col items-center justify-center rounded-lg px-0 py-1.5 text-[0.7rem] font-semibold transition-smooth ${
              isActive ? "bg-primary-soft/75 text-primary" : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
            }`
          }
        >
          <Icon className="mb-1 h-4 w-4 shrink-0" aria-hidden="true" />
          <span className="max-w-full truncate">{label}</span>
        </NavLink>
      ))}
    </div>
  </nav>
);