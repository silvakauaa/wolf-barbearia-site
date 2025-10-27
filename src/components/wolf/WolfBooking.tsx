import { useState, useEffect } from "react";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";
import { ptBR } from "date-fns/locale";

const bookingSchema = z.object({
  name: z.string().trim().min(3, "Nome deve ter no mínimo 3 caracteres").max(100),
  phone: z.string().trim().min(10, "Telefone inválido").max(15),
});

const timeSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "14:00", "14:30", "15:00", "15:30", "16:00", "16:30",
  "17:00", "17:30", "18:00", "18:30", "19:00", "19:30"
];

interface PaymentMethod {
  id: string;
  label: string;
  icon: string;
  active: boolean;
}

const WolfBooking = () => {
  const [date, setDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<string>("");
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    // Load active payment methods from localStorage
    const savedPayments = localStorage.getItem('paymentMethods');
    if (savedPayments) {
      const methods: PaymentMethod[] = JSON.parse(savedPayments);
      setPaymentMethods(methods.filter(m => m.active));
    } else {
      // Default payment methods
      setPaymentMethods([
        { id: 'dinheiro', label: 'Dinheiro', icon: '💵', active: true },
        { id: 'pix', label: 'PIX', icon: '📱', active: true },
        { id: 'credito', label: 'Cartão de Crédito', icon: '💳', active: true },
        { id: 'debito', label: 'Cartão de Débito', icon: '💳', active: true },
      ]);
    }
  }, []);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, "");
    if (value.length > 11) value = value.slice(0, 11);
    if (value.length > 10) {
      value = value.replace(/^(\d{2})(\d{5})(\d{4}).*/, "($1) $2-$3");
    } else if (value.length > 6) {
      value = value.replace(/^(\d{2})(\d{4})(\d{0,4}).*/, "($1) $2-$3");
    } else if (value.length > 2) {
      value = value.replace(/^(\d{2})(\d{0,5})/, "($1) $2");
    }
    setPhone(value);
  };

  const handleSubmit = () => {
    try {
      if (!date || !selectedTime) {
        toast({
          title: "Erro",
          description: "Selecione uma data e horário",
          variant: "destructive",
        });
        return;
      }

      if (!paymentMethod) {
        toast({
          title: "Erro",
          description: "Selecione uma forma de pagamento",
          variant: "destructive",
        });
        return;
      }

      const validation = bookingSchema.parse({ name, phone: phone.replace(/\D/g, "") });
      
      const formattedDate = date.toLocaleDateString("pt-BR");
      const selectedPayment = paymentMethods.find(p => p.id === paymentMethod);
      const message = `Olá! Gostaria de agendar um horário na Wolf Barbearia:\n\nNome: ${validation.name}\nData: ${formattedDate}\nHorário: ${selectedTime}\nTelefone: ${phone}\nForma de Pagamento: ${selectedPayment?.label}`;
      const whatsappUrl = `https://wa.me/556399198437?text=${encodeURIComponent(message)}`;
      
      window.open(whatsappUrl, "_blank");
      
      toast({
        title: "Agendamento Enviado!",
        description: "Continue no WhatsApp para confirmar seu horário.",
      });
      
      setName("");
      setPhone("");
      setDate(undefined);
      setSelectedTime("");
      setPaymentMethod("");
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast({
          title: "Erro de Validação",
          description: error.errors[0].message,
          variant: "destructive",
        });
      }
    }
  };

  return (
    <section id="agendamento" className="py-24 md:py-32 bg-background relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/50 via-background to-secondary/50 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-bold mb-4 uppercase tracking-tighter">
            Faça seu Agendamento
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Reserve seu horário em poucos passos e receba confirmação via WhatsApp
          </p>
        </div>

        <div className="max-w-7xl mx-auto bg-gradient-card border border-border rounded-sm p-8 md:p-12 shadow-elegant">
          <div className="grid md:grid-cols-3 gap-10">
            {/* Step 1: Calendar */}
            <div className={`transition-all duration-500 ${date ? "opacity-100" : "opacity-100 scale-100"}`}>
              <div className="mb-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-headings font-bold">
                  1
                </div>
                <h3 className="text-2xl font-bold uppercase">Escolha uma data</h3>
              </div>
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                locale={ptBR}
                disabled={(date) => {
                  const day = date.getDay();
                  return day === 0 || date < new Date(new Date().setHours(0, 0, 0, 0));
                }}
                className="rounded-sm border border-border/50 p-4 bg-background/50"
              />
              <p className="text-sm text-muted-foreground mt-4">
                * Fechado aos domingos
              </p>
            </div>

            {/* Step 2: Time Selection */}
            <div className={`transition-all duration-500 ${!date ? "opacity-30 pointer-events-none scale-95" : "opacity-100 scale-100"}`}>
              <div className="mb-6 flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-headings font-bold transition-all ${date ? "bg-primary/20 text-primary" : "bg-muted/20 text-muted-foreground"}`}>
                  2
                </div>
                <h3 className="text-2xl font-bold uppercase">Escolha um horário</h3>
              </div>
              {!date ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <p className="text-muted-foreground">Selecione uma data primeiro</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3 max-h-96 overflow-y-auto pr-2 custom-scrollbar">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`py-3 px-4 rounded-sm border-2 font-headings font-bold transition-all duration-300 ${
                        selectedTime === time
                          ? "border-primary bg-primary text-primary-foreground scale-105 shadow-glow"
                          : "border-border/50 hover:border-primary hover:bg-primary/10 hover:scale-105"
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Step 3: User Info */}
            <div className={`transition-all duration-500 ${!selectedTime ? "opacity-30 pointer-events-none scale-95" : "opacity-100 scale-100"}`}>
              <div className="mb-6 flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-headings font-bold transition-all ${selectedTime ? "bg-primary/20 text-primary" : "bg-muted/20 text-muted-foreground"}`}>
                  3
                </div>
                <h3 className="text-2xl font-bold uppercase">Confirme seus dados</h3>
              </div>
              {!selectedTime ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <p className="text-muted-foreground">Selecione um horário primeiro</p>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="bg-background/50 p-4 rounded-sm border border-border/50">
                    <p className="text-sm text-muted-foreground mb-1 uppercase tracking-wider">Data selecionada</p>
                    <p className="text-xl font-bold text-primary">{date?.toLocaleDateString("pt-BR", { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  </div>
                  <div className="bg-background/50 p-4 rounded-sm border border-border/50">
                    <p className="text-sm text-muted-foreground mb-1 uppercase tracking-wider">Horário selecionado</p>
                    <p className="text-xl font-bold text-primary">{selectedTime}</p>
                  </div>
                  <Input
                    placeholder="Seu Nome Completo"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-background/80 border-border/50 focus:border-primary transition-colors h-12"
                  />
                  <Input
                    placeholder="Seu Telefone (WhatsApp)"
                    value={phone}
                    onChange={handlePhoneChange}
                    className="bg-background/80 border-border/50 focus:border-primary transition-colors h-12"
                  />
                  
                  {/* Payment Method Selection */}
                  <div className="space-y-3">
                    <p className="text-sm text-muted-foreground uppercase tracking-wider">Forma de Pagamento</p>
                    <div className="grid grid-cols-2 gap-3">
                      {paymentMethods.map((method) => (
                        <button
                          key={method.id}
                          onClick={() => setPaymentMethod(method.id)}
                          className={`py-3 px-4 rounded-sm border-2 font-headings font-bold transition-all duration-300 flex items-center justify-center gap-2 ${
                            paymentMethod === method.id
                              ? "border-primary bg-primary text-primary-foreground scale-105"
                              : "border-border/50 hover:border-primary hover:bg-primary/10 hover:scale-105"
                          }`}
                        >
                          <span>{method.icon}</span>
                          <span className="text-xs">{method.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <Button
                    onClick={handleSubmit}
                    className="w-full bg-primary hover:bg-primary/90 hover:scale-105 text-primary-foreground uppercase tracking-wider font-headings font-semibold h-12 shadow-glow transition-all duration-300"
                  >
                    Confirmar no WhatsApp
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WolfBooking;
