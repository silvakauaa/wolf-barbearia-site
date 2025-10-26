import { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Calendar, Clock, User, Phone, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { mockAppointments, Appointment } from '@/lib/mockData';
import { useToast } from '@/hooks/use-toast';

const AdminAppointments = () => {
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const { toast } = useToast();

  useEffect(() => {
    document.title = 'Agendamentos - Admin Wolf Barbearia';
  }, []);

  const handleStatusChange = (id: string, newStatus: Appointment['status']) => {
    setAppointments(
      appointments.map(apt =>
        apt.id === id ? { ...apt, status: newStatus } : apt
      )
    );
    
    const statusText = {
      confirmed: 'confirmado',
      completed: 'concluído',
      cancelled: 'cancelado',
    };

    toast({
      title: 'Status atualizado',
      description: `Agendamento ${statusText[newStatus]} com sucesso`,
    });
  };

  const getStatusBadge = (status: Appointment['status']) => {
    const configs = {
      confirmed: {
        variant: 'default' as const,
        icon: AlertCircle,
        label: 'Confirmado',
        className: '',
      },
      completed: {
        variant: 'default' as const,
        icon: CheckCircle,
        label: 'Concluído',
        className: 'bg-green-500/10 text-green-500 hover:bg-green-500/20',
      },
      cancelled: {
        variant: 'destructive' as const,
        icon: XCircle,
        label: 'Cancelado',
        className: '',
      },
    };

    const config = configs[status];
    const Icon = config.icon;

    return (
      <Badge variant={config.variant} className={config.className}>
        <Icon className="h-3 w-3 mr-1" />
        {config.label}
      </Badge>
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString + 'T00:00:00');
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const groupedAppointments = appointments.reduce((acc, apt) => {
    const date = apt.date;
    if (!acc[date]) acc[date] = [];
    acc[date].push(apt);
    return acc;
  }, {} as Record<string, Appointment[]>);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-heading text-foreground mb-2">Agendamentos</h1>
          <p className="text-muted-foreground">Gerencie os agendamentos da barbearia</p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Confirmados</p>
                  <p className="text-2xl font-bold text-foreground">
                    {appointments.filter(a => a.status === 'confirmed').length}
                  </p>
                </div>
                <AlertCircle className="h-8 w-8 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Concluídos</p>
                  <p className="text-2xl font-bold text-foreground">
                    {appointments.filter(a => a.status === 'completed').length}
                  </p>
                </div>
                <CheckCircle className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-border">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Cancelados</p>
                  <p className="text-2xl font-bold text-foreground">
                    {appointments.filter(a => a.status === 'cancelled').length}
                  </p>
                </div>
                <XCircle className="h-8 w-8 text-destructive" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Appointments by Date */}
        {Object.entries(groupedAppointments)
          .sort(([a], [b]) => b.localeCompare(a))
          .map(([date, dayAppointments]) => (
            <Card key={date} className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-accent" />
                  {formatDate(date)}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Horário</TableHead>
                      <TableHead>Cliente</TableHead>
                      <TableHead>Telefone</TableHead>
                      <TableHead>Serviço</TableHead>
                      <TableHead>Barbeiro</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {dayAppointments.map(apt => (
                      <TableRow key={apt.id}>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            {apt.time}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <User className="h-4 w-4 text-muted-foreground" />
                            {apt.clientName}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Phone className="h-4 w-4 text-muted-foreground" />
                            {apt.clientPhone}
                          </div>
                        </TableCell>
                        <TableCell>{apt.service}</TableCell>
                        <TableCell>{apt.barber}</TableCell>
                        <TableCell>{getStatusBadge(apt.status)}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            {apt.status === 'confirmed' && (
                              <>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleStatusChange(apt.id, 'completed')}
                                >
                                  Concluir
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="text-destructive hover:text-destructive"
                                  onClick={() => handleStatusChange(apt.id, 'cancelled')}
                                >
                                  Cancelar
                                </Button>
                              </>
                            )}
                            {apt.status === 'cancelled' && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleStatusChange(apt.id, 'confirmed')}
                              >
                                Reativar
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          ))}
      </div>
    </AdminLayout>
  );
};

export default AdminAppointments;
