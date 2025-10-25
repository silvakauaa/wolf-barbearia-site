import { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Plus, Pencil, Trash2, Scissors, DollarSign, Mail, Phone } from 'lucide-react';
import { mockBarbers, Barber } from '@/lib/mockData';
import { useToast } from '@/hooks/use-toast';

const AdminBarbers = () => {
  const [barbers, setBarbers] = useState<Barber[]>(mockBarbers);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingBarber, setEditingBarber] = useState<Barber | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    photo: '',
  });
  const { toast } = useToast();

  useEffect(() => {
    document.title = 'Barbeiros - Admin Wolf Barbearia';
  }, []);

  const handleOpenDialog = (barber?: Barber) => {
    if (barber) {
      setEditingBarber(barber);
      setFormData({
        name: barber.name,
        phone: barber.phone,
        email: barber.email,
        photo: barber.photo,
      });
    } else {
      setEditingBarber(null);
      setFormData({ name: '', phone: '', email: '', photo: '' });
    }
    setIsDialogOpen(true);
  };

  const handleSave = () => {
    if (!formData.name || !formData.phone || !formData.email) {
      toast({
        title: 'Erro',
        description: 'Preencha todos os campos obrigatórios',
        variant: 'destructive',
      });
      return;
    }

    const barberData: Barber = {
      id: editingBarber?.id || Date.now().toString(),
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      photo: formData.photo || '/placeholder.svg',
      totalCuts: editingBarber?.totalCuts || 0,
      totalRevenue: editingBarber?.totalRevenue || 0,
    };

    if (editingBarber) {
      setBarbers(barbers.map(b => (b.id === editingBarber.id ? barberData : b)));
      toast({
        title: 'Barbeiro atualizado',
        description: 'Os dados do barbeiro foram atualizados com sucesso',
      });
    } else {
      setBarbers([...barbers, barberData]);
      toast({
        title: 'Barbeiro adicionado',
        description: 'O barbeiro foi adicionado com sucesso',
      });
    }

    setIsDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    setBarbers(barbers.filter(b => b.id !== id));
    toast({
      title: 'Barbeiro removido',
      description: 'O barbeiro foi removido com sucesso',
    });
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-heading text-foreground mb-2">Barbeiros</h1>
            <p className="text-muted-foreground">Gerencie a equipe da barbearia</p>
          </div>
          <Button onClick={() => handleOpenDialog()} className="gap-2">
            <Plus className="h-4 w-4" />
            Novo Barbeiro
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {barbers.map(barber => (
            <Card key={barber.id} className="bg-card border-border hover:shadow-lg transition-shadow">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src={barber.photo} alt={barber.name} />
                      <AvatarFallback>{barber.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-foreground">{barber.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">Barbeiro Profissional</p>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span className="text-foreground">{barber.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground" />
                    <span className="text-foreground">{barber.email}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
                  <div>
                    <div className="flex items-center gap-1 text-muted-foreground mb-1">
                      <Scissors className="h-4 w-4" />
                      <span className="text-xs">Total de Cortes</span>
                    </div>
                    <p className="text-2xl font-bold text-foreground">{barber.totalCuts}</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-1 text-muted-foreground mb-1">
                      <DollarSign className="h-4 w-4" />
                      <span className="text-xs">Faturamento</span>
                    </div>
                    <p className="text-2xl font-bold text-foreground">
                      R$ {(barber.totalRevenue / 1000).toFixed(1)}k
                    </p>
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => handleOpenDialog(barber)}
                  >
                    <Pencil className="h-4 w-4 mr-2" />
                    Editar
                  </Button>
                  <Button
                    variant="outline"
                    className="text-destructive hover:text-destructive"
                    onClick={() => handleDelete(barber.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>
                {editingBarber ? 'Editar Barbeiro' : 'Novo Barbeiro'}
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Nome Completo</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ex: João Silva"
                />
              </div>
              <div>
                <Label htmlFor="phone">Telefone</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="(63) 99999-9999"
                />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                  placeholder="joao@wolfbarbearia.com"
                />
              </div>
              <div>
                <Label htmlFor="photo">URL da Foto</Label>
                <Input
                  id="photo"
                  value={formData.photo}
                  onChange={e => setFormData({ ...formData, photo: e.target.value })}
                  placeholder="https://..."
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={handleSave}>Salvar</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AdminLayout>
  );
};

export default AdminBarbers;
