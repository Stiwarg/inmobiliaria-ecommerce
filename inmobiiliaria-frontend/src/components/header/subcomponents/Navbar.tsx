import clsx from "clsx";

const navItems = [
  { label: "Buy", href: "/buy" },
  { label: "Rent", href: "/rent" },
  { label: "Sell", href: "/sell" },
  { label: "Mortgages", href: "/mortgages" },
  { label: "Contact", href: "/contact" },
];

export const Navbar = () => {
  return (
    <nav className="hidden md:flex items-center gap-8">
      {navItems.map((item) => (
        <a
          href={item.href}
          className={clsx(
            "text-sm font-semibold transition-colors",
            "text-gray-600",
            "hover:text-primary",
          )}
          key={item.href}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
};
