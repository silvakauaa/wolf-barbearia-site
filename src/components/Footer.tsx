import { Instagram, Mail, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-display font-bold mb-4">Alex Morgan</h3>
            <p className="text-primary-foreground/80 text-sm">
              Fotógrafo & Videomaker profissional especializado em capturar momentos únicos.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Links Rápidos</h4>
            <ul className="space-y-2 text-sm">
              {["sobre", "galeria", "servicos", "contato"].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => {
                      const element = document.getElementById(item);
                      element?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-primary-foreground/80 hover:text-accent transition-colors capitalize"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contato</h4>
            <div className="space-y-3 text-sm">
              <a href="mailto:alex@photography.com" className="flex items-center gap-2 text-primary-foreground/80 hover:text-accent transition-colors">
                <Mail size={16} />
                alex@photography.com
              </a>
              <a href="tel:+5511999999999" className="flex items-center gap-2 text-primary-foreground/80 hover:text-accent transition-colors">
                <Phone size={16} />
                +55 11 99999-9999
              </a>
              <a href="https://instagram.com/alexmorgan" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-primary-foreground/80 hover:text-accent transition-colors">
                <Instagram size={16} />
                @alexmorgan
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Alex Morgan. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
