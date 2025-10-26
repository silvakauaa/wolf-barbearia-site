import { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, User } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface QueueItem {
  id: string;
  clientName: string;
  service: string;
  time: string;
  status: 'waiting' | 'in-progress' | 'completed';
}

const AdminQueue = () => {
  const [waiting, setWaiting] = useState<QueueItem[]>([]);
  const [inProgress, setInProgress] = useState<QueueItem[]>([]);
  const [completed, setCompleted] = useState<QueueItem[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    document.title = 'Fila de Atendimento - Admin Wolf Barbearia';
    loadQueue();
  }, []);

  const loadQueue = () => {
    const mockQueue: QueueItem[] = [
      { id: '1', clientName: 'João Silva', service: 'Corte Masculino', time: '09:00', status: 'waiting' },
      { id: '2', clientName: 'Pedro Santos', service: 'Barba', time: '09:30', status: 'waiting' },
      { id: '3', clientName: 'Carlos Lima', service: 'Corte + Barba', time: '10:00', status: 'in-progress' },
      { id: '4', clientName: 'André Costa', service: 'Corte Masculino', time: '08:00', status: 'completed' },
    ];

    setWaiting(mockQueue.filter(item => item.status === 'waiting'));
    setInProgress(mockQueue.filter(item => item.status === 'in-progress'));
    setCompleted(mockQueue.filter(item => item.status === 'completed'));
  };

  const handleDragStart = (e: React.DragEvent, item: QueueItem) => {
    e.dataTransfer.setData('item', JSON.stringify(item));
  };

  const handleDrop = (e: React.DragEvent, newStatus: 'waiting' | 'in-progress' | 'completed') => {
    e.preventDefault();
    const item: QueueItem = JSON.parse(e.dataTransfer.getData('item'));
    
    setWaiting(prev => prev.filter(i => i.id !== item.id));
    setInProgress(prev => prev.filter(i => i.id !== item.id));
    setCompleted(prev => prev.filter(i => i.id !== item.id));

    const updatedItem = { ...item, status: newStatus };

    if (newStatus === 'waiting') setWaiting(prev => [...prev, updatedItem]);
    if (newStatus === 'in-progress') setInProgress(prev => [...prev, updatedItem]);
    if (newStatus === 'completed') setCompleted(prev => [...prev, updatedItem]);

    toast({
      title: 'Status atualizado',
      description: `${item.clientName} movido para ${newStatus === 'waiting' ? 'Aguardando' : newStatus === 'in-progress' ? 'Em Atendimento' : 'Concluído'}`,
    });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const QueueCard = ({ item }: { item: QueueItem }) => (
    <div
      draggable
      onDragStart={(e) => handleDragStart(e, item)}
      className="bg-card border border-border rounded-lg p-4 mb-3 cursor-move hover:shadow-lg transition-shadow"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <User className="h-4 w-4 text-muted-foreground" />
          <span className="font-medium text-foreground">{item.clientName}</span>
        </div>
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" />
          {item.time}
        </div>
      </div>
      <Badge variant="outline">{item.service}</Badge>
    </div>
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-heading text-foreground mb-2">Fila de Atendimento</h1>
          <p className="text-muted-foreground">Arraste os cards para gerenciar o fluxo de atendimento</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card
            onDrop={(e) => handleDrop(e, 'waiting')}
            onDragOver={handleDragOver}
            className="min-h-[400px]"
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                Aguardando ({waiting.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {waiting.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  Nenhum cliente aguardando
                </div>
              ) : (
                waiting.map(item => <QueueCard key={item.id} item={item} />)
              )}
            </CardContent>
          </Card>

          <Card
            onDrop={(e) => handleDrop(e, 'in-progress')}
            onDragOver={handleDragOver}
            className="min-h-[400px]"
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500" />
                Em Atendimento ({inProgress.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {inProgress.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  Nenhum atendimento em andamento
                </div>
              ) : (
                inProgress.map(item => <QueueCard key={item.id} item={item} />)
              )}
            </CardContent>
          </Card>

          <Card
            onDrop={(e) => handleDrop(e, 'completed')}
            onDragOver={handleDragOver}
            className="min-h-[400px]"
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500" />
                Concluídos ({completed.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              {completed.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  Nenhum atendimento concluído
                </div>
              ) : (
                completed.map(item => <QueueCard key={item.id} item={item} />)
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminQueue;
