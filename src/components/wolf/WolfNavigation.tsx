import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import wolfLogo from "@/assets/wolf-logo.png";
import { ThemeToggle } from "@/components/ThemeToggle";

const WolfNavigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-secondary/95 backdrop-blur-md shadow-elegant py-3" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between">
          <button
            onClick={() => scrollToSection("hero")}
            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
          >
            <img src={wolfLogo} alt="Wolf Barbearia" className="h-12 w-12" />
            <span className="text-2xl font-headings font-bold tracking-tight uppercase">
              Wolf Barbearia
            </span>
          </button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
          {["servicos", "equipe", "galeria", "horarios", "agendamento", "contato"].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className="text-sm font-headings font-medium uppercase tracking-wider hover:text-primary transition-colors"
              >
                {item}
              </button>
            ))}
            <ThemeToggle />
            <Button
              variant="default"
              size="sm"
              onClick={() => window.location.href = '/admin'}
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-headings font-semibold uppercase tracking-wider"
            >
              Admin
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 animate-fade-in-up">
            <div className="flex flex-col gap-4">
              {["servicos", "equipe", "galeria", "horarios", "agendamento", "contato"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-sm font-headings font-medium uppercase tracking-wider hover:text-primary transition-colors text-left"
                >
                  {item}
                </button>
              ))}
              <div className="flex items-center gap-3 pt-2">
                <ThemeToggle />
                <Button
                  variant="default"
                  size="sm"
                  onClick={() => window.location.href = '/admin'}
                  className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground font-headings font-semibold uppercase tracking-wider"
                >
                  Admin
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default WolfNavigation;
