import { useEffect } from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import AdminLayout from '@/components/admin/AdminLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, Scissors, DollarSign, Users } from 'lucide-react';
import { dashboardMetrics, monthlyRevenue, serviceDistribution } from '@/lib/mockData';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend);

const AdminDashboard = () => {
  useEffect(() => {
    document.title = 'Dashboard - Admin Wolf Barbearia';
  }, []);

  const barChartData = {
    labels: monthlyRevenue.map(item => item.month),
    datasets: [
      {
        label: 'Faturamento (R$)',
        data: monthlyRevenue.map(item => item.revenue),
        backgroundColor: 'hsl(var(--accent))',
        borderColor: 'hsl(var(--accent))',
        borderWidth: 1,
      },
    ],
  };

  const barChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          color: 'hsl(var(--muted-foreground))',
          callback: (value: number | string) => `R$ ${value}`,
        },
        grid: {
          color: 'hsl(var(--border))',
        },
      },
      x: {
        ticks: {
          color: 'hsl(var(--muted-foreground))',
        },
        grid: {
          display: false,
        },
      },
    },
  };

  const doughnutChartData = {
    labels: serviceDistribution.map(item => item.service),
    datasets: [
      {
        data: serviceDistribution.map(item => item.count),
        backgroundColor: [
          'hsl(var(--accent))',
          'hsl(var(--primary))',
          'hsl(218, 70%, 50%)',
          'hsl(218, 70%, 70%)',
        ],
        borderColor: 'hsl(var(--background))',
        borderWidth: 2,
      },
    ],
  };

  const doughnutChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          color: 'hsl(var(--foreground))',
          padding: 20,
          font: {
            size: 12,
          },
        },
      },
    },
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-heading text-foreground mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Visão geral do seu negócio</p>
        </div>

        {/* Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-card border-border hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Faturamento Hoje
              </CardTitle>
              <DollarSign className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                R$ {dashboardMetrics.todayRevenue.toFixed(2)}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Mês: R$ {dashboardMetrics.monthRevenue.toFixed(2)}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Cortes Hoje
              </CardTitle>
              <Scissors className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                {dashboardMetrics.todayCuts}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                Mês: {dashboardMetrics.monthCuts} cortes
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Ticket Médio
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                R$ {dashboardMetrics.averageTicket.toFixed(2)}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                +5% vs mês anterior
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card border-border hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Clientes Ativos
              </CardTitle>
              <Users className="h-4 w-4 text-accent" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">
                {dashboardMetrics.activeClients}
              </div>
              <p className="text-xs text-muted-foreground mt-1">
                +12% vs mês anterior
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Chart */}
          <Card className="lg:col-span-2 bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Faturamento Mensal</CardTitle>
              <p className="text-sm text-muted-foreground">Últimos 6 meses</p>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <Bar data={barChartData} options={barChartOptions} />
              </div>
            </CardContent>
          </Card>

          {/* Services Distribution Chart */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-foreground">Serviços Mais Vendidos</CardTitle>
              <p className="text-sm text-muted-foreground">Distribuição por tipo</p>
            </CardHeader>
            <CardContent>
              <div className="h-[300px]">
                <Doughnut data={doughnutChartData} options={doughnutChartOptions} />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
};

export default AdminDashboard;
