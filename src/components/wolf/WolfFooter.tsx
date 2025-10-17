import { Instagram, Facebook } from "lucide-react";
import wolfLogo from "@/assets/wolf-logo.png";

const WolfFooter = () => {
  return (
    <footer className="bg-secondary border-t border-border py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={wolfLogo} alt="Wolf Barbearia" className="h-10 w-10" />
              <h3 className="text-2xl font-headings font-bold uppercase">Wolf Barbearia</h3>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Onde a precisão encontra a arte. Junte-se à alcateia dos homens que se cuidam.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-headings font-semibold mb-4 uppercase">Links Rápidos</h4>
            <ul className="space-y-2 text-sm">
              {["servicos", "equipe", "galeria", "horarios", "agendamento", "contato"].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => {
                      const element = document.getElementById(item);
                      element?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-muted-foreground hover:text-primary transition-colors capitalize"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-headings font-semibold mb-4 uppercase">Contato</h4>
            <div className="space-y-3 text-sm text-muted-foreground">
              <p>(63) 99198-8437</p>
              <p>R. Santa Catarina, 1295<br/>ABV II, Tocantinópolis - TO</p>
              <div className="flex gap-3 mt-4">
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center hover:bg-primary hover:border-primary transition-all"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center hover:bg-primary hover:border-primary transition-all"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Wolf Barbearia. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default WolfFooter;
