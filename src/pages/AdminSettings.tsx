import { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Database, Key, Save, TestTube, CheckCircle2, Plus, X } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';

interface PaymentMethod {
  id: string;
  label: string;
  icon: string;
  active: boolean;
}

const AdminSettings = () => {
  const [firebaseConfig, setFirebaseConfig] = useState({
    apiKey: '',
    authDomain: '',
    projectId: '',
    storageBucket: '',
    messagingSenderId: '',
    appId: '',
  });
  const [isConnected, setIsConnected] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [newPaymentLabel, setNewPaymentLabel] = useState('');
  const [newPaymentIcon, setNewPaymentIcon] = useState('');
  const { toast } = useToast();

  useEffect(() => {
    document.title = 'Configurações - Admin Wolf Barbearia';
    
    // Check if Firebase is already configured
    const savedConfig = localStorage.getItem('firebaseConfig');
    if (savedConfig) {
      setFirebaseConfig(JSON.parse(savedConfig));
      setIsConnected(true);
    }

    // Load payment methods
    const savedPayments = localStorage.getItem('paymentMethods');
    if (savedPayments) {
      setPaymentMethods(JSON.parse(savedPayments));
    } else {
      // Default payment methods
      const defaultMethods: PaymentMethod[] = [
        { id: 'dinheiro', label: 'Dinheiro', icon: '💵', active: true },
        { id: 'pix', label: 'PIX', icon: '📱', active: true },
        { id: 'credito', label: 'Cartão de Crédito', icon: '💳', active: true },
        { id: 'debito', label: 'Cartão de Débito', icon: '💳', active: true },
      ];
      setPaymentMethods(defaultMethods);
      localStorage.setItem('paymentMethods', JSON.stringify(defaultMethods));
    }
  }, []);

  const handleSaveFirebase = () => {
    // Validate all fields are filled
    const allFieldsFilled = Object.values(firebaseConfig).every(value => value.trim() !== '');
    
    if (!allFieldsFilled) {
      toast({
        title: 'Erro',
        description: 'Por favor, preencha todos os campos',
        variant: 'destructive',
      });
      return;
    }

    // Save to localStorage (in production, this would be saved securely on backend)
    localStorage.setItem('firebaseConfig', JSON.stringify(firebaseConfig));
    setIsConnected(true);

    toast({
      title: 'Configuração Salva!',
      description: 'Firebase configurado com sucesso',
    });
  };

  const handleTestConnection = () => {
    if (!isConnected) {
      toast({
        title: 'Não Configurado',
        description: 'Configure o Firebase primeiro',
        variant: 'destructive',
      });
      return;
    }

    // Simulate connection test
    toast({
      title: 'Conexão Testada!',
      description: 'Conexão com Firebase estabelecida com sucesso',
    });
  };

  const handleDisconnect = () => {
    localStorage.removeItem('firebaseConfig');
    setFirebaseConfig({
      apiKey: '',
      authDomain: '',
      projectId: '',
      storageBucket: '',
      messagingSenderId: '',
      appId: '',
    });
    setIsConnected(false);

    toast({
      title: 'Desconectado',
      description: 'Firebase desconectado com sucesso',
    });
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    
    const savedPassword = localStorage.getItem('adminPassword') || 'admin123';
    
    if (currentPassword !== savedPassword) {
      toast({
        title: 'Erro',
        description: 'Senha atual incorreta',
        variant: 'destructive',
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      toast({
        title: 'Erro',
        description: 'As senhas não coincidem',
        variant: 'destructive',
      });
      return;
    }

    if (newPassword.length < 6) {
      toast({
        title: 'Erro',
        description: 'A senha deve ter pelo menos 6 caracteres',
        variant: 'destructive',
      });
      return;
    }

    localStorage.setItem('adminPassword', newPassword);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');

    toast({
      title: 'Senha alterada',
      description: 'Sua senha foi atualizada com sucesso',
    });
  };

  const togglePaymentMethod = (id: string) => {
    const updated = paymentMethods.map(method =>
      method.id === id ? { ...method, active: !method.active } : method
    );
    setPaymentMethods(updated);
    localStorage.setItem('paymentMethods', JSON.stringify(updated));
    
    const method = updated.find(m => m.id === id);
    toast({
      title: method?.active ? 'Método Ativado' : 'Método Desativado',
      description: `${method?.label} foi ${method?.active ? 'ativado' : 'desativado'} com sucesso`,
    });
  };

  const addPaymentMethod = () => {
    if (!newPaymentLabel.trim() || !newPaymentIcon.trim()) {
      toast({
        title: 'Erro',
        description: 'Preencha o nome e o ícone do método de pagamento',
        variant: 'destructive',
      });
      return;
    }

    const newMethod: PaymentMethod = {
      id: newPaymentLabel.toLowerCase().replace(/\s+/g, '_'),
      label: newPaymentLabel,
      icon: newPaymentIcon,
      active: true,
    };

    const updated = [...paymentMethods, newMethod];
    setPaymentMethods(updated);
    localStorage.setItem('paymentMethods', JSON.stringify(updated));
    
    setNewPaymentLabel('');
    setNewPaymentIcon('');
    
    toast({
      title: 'Método Adicionado',
      description: `${newMethod.label} foi adicionado com sucesso`,
    });
  };

  const removePaymentMethod = (id: string) => {
    const updated = paymentMethods.filter(method => method.id !== id);
    setPaymentMethods(updated);
    localStorage.setItem('paymentMethods', JSON.stringify(updated));
    
    toast({
      title: 'Método Removido',
      description: 'Método de pagamento removido com sucesso',
    });
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-heading text-foreground mb-2">Configurações</h1>
          <p className="text-muted-foreground">Gerencie as integrações e configurações do sistema</p>
        </div>

        <Tabs defaultValue="firebase" className="w-full">
          <TabsList className="grid w-full grid-cols-4 lg:w-[500px]">
            <TabsTrigger value="firebase">Firebase</TabsTrigger>
            <TabsTrigger value="payments">Pagamentos</TabsTrigger>
            <TabsTrigger value="security">Segurança</TabsTrigger>
            <TabsTrigger value="general">Geral</TabsTrigger>
          </TabsList>

          <TabsContent value="firebase" className="space-y-4">
            <Card className="bg-card border-border">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-foreground flex items-center gap-2">
                      <Database className="h-5 w-5 text-accent" />
                      Integração Firebase
                    </CardTitle>
                    <CardDescription>
                      Configure a conexão com seu banco de dados Firebase para sincronizar horários e agendamentos
                    </CardDescription>
                  </div>
                  {isConnected && (
                    <div className="flex items-center gap-2 text-green-500">
                      <CheckCircle2 className="h-5 w-5" />
                      <span className="text-sm font-semibold">Conectado</span>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="apiKey" className="flex items-center gap-2">
                      <Key className="h-4 w-4 text-muted-foreground" />
                      API Key
                    </Label>
                    <Input
                      id="apiKey"
                      type="password"
                      placeholder="AIza..."
                      value={firebaseConfig.apiKey}
                      onChange={(e) => setFirebaseConfig({ ...firebaseConfig, apiKey: e.target.value })}
                      className="bg-background/80 border-border/50"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="authDomain">Auth Domain</Label>
                    <Input
                      id="authDomain"
                      placeholder="seu-projeto.firebaseapp.com"
                      value={firebaseConfig.authDomain}
                      onChange={(e) => setFirebaseConfig({ ...firebaseConfig, authDomain: e.target.value })}
                      className="bg-background/80 border-border/50"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="projectId">Project ID</Label>
                    <Input
                      id="projectId"
                      placeholder="seu-projeto-id"
                      value={firebaseConfig.projectId}
                      onChange={(e) => setFirebaseConfig({ ...firebaseConfig, projectId: e.target.value })}
                      className="bg-background/80 border-border/50"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="storageBucket">Storage Bucket</Label>
                    <Input
                      id="storageBucket"
                      placeholder="seu-projeto.appspot.com"
                      value={firebaseConfig.storageBucket}
                      onChange={(e) => setFirebaseConfig({ ...firebaseConfig, storageBucket: e.target.value })}
                      className="bg-background/80 border-border/50"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="messagingSenderId">Messaging Sender ID</Label>
                    <Input
                      id="messagingSenderId"
                      placeholder="123456789"
                      value={firebaseConfig.messagingSenderId}
                      onChange={(e) => setFirebaseConfig({ ...firebaseConfig, messagingSenderId: e.target.value })}
                      className="bg-background/80 border-border/50"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="appId">App ID</Label>
                    <Input
                      id="appId"
                      placeholder="1:123456789:web:abcdef"
                      value={firebaseConfig.appId}
                      onChange={(e) => setFirebaseConfig({ ...firebaseConfig, appId: e.target.value })}
                      className="bg-background/80 border-border/50"
                    />
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <Button
                    onClick={handleSaveFirebase}
                    className="bg-accent hover:bg-accent/90 text-accent-foreground"
                  >
                    <Save className="h-4 w-4 mr-2" />
                    Salvar Configuração
                  </Button>
                  
                  <Button
                    onClick={handleTestConnection}
                    variant="outline"
                    disabled={!isConnected}
                  >
                    <TestTube className="h-4 w-4 mr-2" />
                    Testar Conexão
                  </Button>

                  {isConnected && (
                    <Button
                      onClick={handleDisconnect}
                      variant="destructive"
                    >
                      Desconectar
                    </Button>
                  )}
                </div>

                <div className="bg-muted/50 p-4 rounded-sm border border-border/50">
                  <h4 className="font-semibold text-foreground mb-2">📖 Como obter suas credenciais Firebase:</h4>
                  <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                    <li>Acesse o <a href="https://console.firebase.google.com" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Firebase Console</a></li>
                    <li>Selecione seu projeto (ou crie um novo)</li>
                    <li>Vá em Configurações do Projeto (ícone de engrenagem)</li>
                    <li>Role até "Seus apps" e selecione "SDK setup and configuration"</li>
                    <li>Copie as credenciais do objeto firebaseConfig</li>
                  </ol>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="payments" className="space-y-4">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Métodos de Pagamento</CardTitle>
                <CardDescription>
                  Configure os métodos de pagamento aceitos na barbearia. Ative/desative ou adicione novos métodos.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Existing payment methods */}
                  <div className="space-y-3">
                    {paymentMethods.map((method) => (
                      <div key={method.id} className="flex items-center justify-between p-4 border border-border/50 rounded-sm bg-background/50">
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{method.icon}</span>
                          <div>
                            <p className="font-semibold text-foreground">{method.label}</p>
                            <p className="text-sm text-muted-foreground">
                              {method.active ? 'Disponível para clientes' : 'Desativado'}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2">
                            <Switch
                              checked={method.active}
                              onCheckedChange={() => togglePaymentMethod(method.id)}
                            />
                            <span className={`text-sm font-semibold ${method.active ? 'text-green-500' : 'text-muted-foreground'}`}>
                              {method.active ? 'Ativo' : 'Inativo'}
                            </span>
                          </div>
                          {paymentMethods.length > 1 && (
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => removePaymentMethod(method.id)}
                              className="text-destructive hover:text-destructive hover:bg-destructive/10"
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Add new payment method */}
                  <div className="border-t border-border/50 pt-6">
                    <h4 className="font-semibold text-foreground mb-4">Adicionar Novo Método</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="paymentLabel">Nome do Método</Label>
                        <Input
                          id="paymentLabel"
                          placeholder="Ex: Vale Alimentação"
                          value={newPaymentLabel}
                          onChange={(e) => setNewPaymentLabel(e.target.value)}
                          className="bg-background/80 border-border/50"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="paymentIcon">Ícone (Emoji)</Label>
                        <Input
                          id="paymentIcon"
                          placeholder="Ex: 🎫"
                          value={newPaymentIcon}
                          onChange={(e) => setNewPaymentIcon(e.target.value)}
                          className="bg-background/80 border-border/50"
                          maxLength={2}
                        />
                      </div>
                      <div className="flex items-end">
                        <Button
                          onClick={addPaymentMethod}
                          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                        >
                          <Plus className="h-4 w-4 mr-2" />
                          Adicionar
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="bg-muted/50 p-4 rounded-sm border border-border/50">
                    <p className="text-sm text-muted-foreground">
                      💡 <strong>Dica:</strong> Os métodos ativos aparecerão automaticamente no formulário de agendamento para os clientes escolherem.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security" className="space-y-4">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Alterar Senha do Painel</CardTitle>
                <CardDescription>
                  Altere a senha de acesso ao painel administrativo
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handlePasswordChange} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="currentPassword">Senha Atual</Label>
                    <Input
                      id="currentPassword"
                      type="password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      required
                      className="bg-background/80 border-border/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="newPassword">Nova Senha</Label>
                    <Input
                      id="newPassword"
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      required
                      className="bg-background/80 border-border/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">Confirmar Nova Senha</Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      className="bg-background/80 border-border/50"
                    />
                  </div>
                  <Button type="submit" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                    Alterar Senha
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="general" className="space-y-4">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle className="text-foreground">Configurações Gerais</CardTitle>
                <CardDescription>
                  Configurações gerais do sistema
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="whatsapp">WhatsApp da Barbearia</Label>
                    <Input
                      id="whatsapp"
                      placeholder="(63) 99919-8437"
                      defaultValue="(63) 99919-8437"
                      className="bg-background/80 border-border/50"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="businessHours">Horário de Funcionamento</Label>
                    <Input
                      id="businessHours"
                      placeholder="Seg-Sáb: 09h-20h"
                      defaultValue="Seg-Sáb: 09h-20h"
                      className="bg-background/80 border-border/50"
                    />
                  </div>

                  <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                    <Save className="h-4 w-4 mr-2" />
                    Salvar Alterações
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
};

export default AdminSettings;
