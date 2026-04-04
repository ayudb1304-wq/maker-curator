import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { Link } from "react-router-dom";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#features", label: "Features" },
  { href: "#pro", label: "Pro" },
];

const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img
              src="/lovable-uploads/1edf8796-86e3-4b7a-8081-247f973203a3.png"
              alt="Curately Logo"
              className="w-8 h-8"
            />
            <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Curately
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}
            <Link to="/demo" className="text-muted-foreground hover:text-foreground transition-colors">
              Example
            </Link>
          </nav>

          {/* Right side: auth buttons + mobile hamburger */}
          <div className="flex items-center gap-2 md:gap-3">
            <Button variant="ghost" size="sm" className="hidden sm:flex" asChild>
              <Link to="/auth">Login</Link>
            </Button>
            <Button variant="default" size="sm" className="text-sm px-3 py-2" asChild>
              <Link to="/auth">
                <span className="hidden sm:inline">Start Free</span>
                <span className="sm:hidden">Sign Up</span>
              </Link>
            </Button>

            {/* Mobile hamburger menu */}
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  aria-label="Open navigation menu"
                >
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[280px]">
                <SheetTitle className="sr-only">Navigation menu</SheetTitle>
                <nav className="flex flex-col gap-6 mt-8" aria-label="Mobile navigation">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="text-lg font-medium text-foreground hover:text-primary transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                  <Link
                    to="/demo"
                    onClick={() => setOpen(false)}
                    className="text-lg font-medium text-foreground hover:text-primary transition-colors"
                  >
                    Example
                  </Link>

                  <div className="border-t border-border/50 pt-6 flex flex-col gap-3">
                    <Button variant="outline" className="w-full" asChild>
                      <Link to="/auth" onClick={() => setOpen(false)}>Login</Link>
                    </Button>
                    <Button className="w-full" asChild>
                      <Link to="/auth" onClick={() => setOpen(false)}>Start Free</Link>
                    </Button>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
