import { useState } from "react";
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

const WolfBooking = () => {
  const [date, setDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const { toast } = useToast();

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

      const validation = bookingSchema.parse({ name, phone: phone.replace(/\D/g, "") });
      
      const formattedDate = date.toLocaleDateString("pt-BR");
      const message = `Olá! Gostaria de agendar um horário na Wolf Barbearia:\n\nNome: ${validation.name}\nData: ${formattedDate}\nHorário: ${selectedTime}\nTelefone: ${phone}`;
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
    <section id="agendamento" className="py-24 md:py-32 bg-secondary">
      <div className="container mx-auto px-6">
        <h2 className="text-5xl md:text-6xl font-bold mb-16 text-center uppercase tracking-tight">
          Faça seu Agendamento
        </h2>

        <div className="max-w-6xl mx-auto bg-card border border-border rounded-sm p-8 md:p-12">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1: Calendar */}
            <div className={`transition-opacity duration-500 ${!date && "opacity-100"}`}>
              <h3 className="text-2xl font-bold mb-6 uppercase">1. Escolha uma data</h3>
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                locale={ptBR}
                disabled={(date) => {
                  const day = date.getDay();
                  return day === 0 || date < new Date(new Date().setHours(0, 0, 0, 0));
                }}
                className="rounded-md border border-border p-3"
              />
            </div>

            {/* Step 2: Time Selection */}
            <div className={`transition-opacity duration-500 ${!date ? "opacity-30 pointer-events-none" : "opacity-100"}`}>
              <h3 className="text-2xl font-bold mb-6 uppercase">2. Escolha um horário</h3>
              {!date ? (
                <p className="text-muted-foreground">Selecione uma data primeiro</p>
              ) : (
                <div className="grid grid-cols-2 gap-2 max-h-96 overflow-y-auto">
                  {timeSlots.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`py-3 px-4 rounded-sm border-2 font-headings font-bold transition-all ${
                        selectedTime === time
                          ? "border-primary bg-primary text-primary-foreground scale-105 shadow-glow"
                          : "border-border hover:border-primary hover:bg-primary/10"
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Step 3: User Info */}
            <div className={`transition-opacity duration-500 ${!selectedTime ? "opacity-30 pointer-events-none" : "opacity-100"}`}>
              <h3 className="text-2xl font-bold mb-6 uppercase">3. Confirme seus dados</h3>
              {!selectedTime ? (
                <p className="text-muted-foreground">Selecione um horário primeiro</p>
              ) : (
                <div className="space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Data:</p>
                    <p className="text-lg font-bold">{date?.toLocaleDateString("pt-BR")}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Horário:</p>
                    <p className="text-lg font-bold">{selectedTime}</p>
                  </div>
                  <Input
                    placeholder="Seu Nome Completo"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="bg-background"
                  />
                  <Input
                    placeholder="Seu Telefone (WhatsApp)"
                    value={phone}
                    onChange={handlePhoneChange}
                    className="bg-background"
                  />
                  <Button
                    onClick={handleSubmit}
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground uppercase tracking-wider font-headings font-semibold"
                  >
                    Confirmar Agendamento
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
