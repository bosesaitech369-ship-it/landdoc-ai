import { Link } from 'react-router-dom';
import {
  FileText,
  FilePlus,
  FolderOpen,
  Calculator,
  CalendarClock,
  Scale,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  BarChart3,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { documents, notifications, statusLabels, statusColors, documentTypeLabels } from '@/data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const stats = [
  { title: 'Total Documents', value: documents.length, icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' },
  { title: 'Registered', value: documents.filter((d) => d.status === 'registered').length, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { title: 'In Progress', value: documents.filter((d) => !['registered', 'rejected'].includes(d.status)).length, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
  { title: 'Pending Review', value: documents.filter((d) => d.status === 'pending_review').length, icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50' },
];

const quickActions = [
  { label: 'New Document', path: '/new-document', icon: FilePlus, color: 'bg-emerald-600 hover:bg-emerald-700' },
  { label: 'Document Vault', path: '/document-vault', icon: FolderOpen, color: 'bg-blue-600 hover:bg-blue-700' },
  { label: 'Stamp Duty', path: '/stamp-duty', icon: Calculator, color: 'bg-purple-600 hover:bg-purple-700' },
  { label: 'Schedule Registration', path: '/registration', icon: CalendarClock, color: 'bg-indigo-600 hover:bg-indigo-700' },
  { label: 'Find Advocate', path: '/advocate-connect', icon: Scale, color: 'bg-amber-600 hover:bg-amber-700' },
];

const monthlyData = [
  { month: 'Oct', documents: 2 },
  { month: 'Nov', documents: 3 },
  { month: 'Dec', documents: 1 },
  { month: 'Jan', documents: 4 },
  { month: 'Feb', documents: 3 },
  { month: 'Mar', documents: 2 },
];

const typeData = [
  { name: 'Sale Deed', value: 1, color: '#059669' },
  { name: 'Gift Deed', value: 1, color: '#2563eb' },
  { name: 'Lease', value: 1, color: '#7c3aed' },
  { name: 'Mortgage', value: 1, color: '#d97706' },
  { name: 'POA', value: 1, color: '#dc2626' },
];

export function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Dashboard</h1>
          <p className="text-zinc-500 text-sm">Welcome back, Rajesh. Here's your document overview.</p>
        </div>
        <Link to="/new-document">
          <Button className="bg-emerald-600 hover:bg-emerald-700">
            <FilePlus className="mr-2 h-4 w-4" />
            New Document
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-zinc-200">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-zinc-500">{stat.title}</p>
                  <p className="text-3xl font-bold text-zinc-900 mt-1">{stat.value}</p>
                </div>
                <div className={`h-12 w-12 rounded-xl ${stat.bg} flex items-center justify-center`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <Card className="border-zinc-200">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            {quickActions.map((action) => (
              <Link key={action.path} to={action.path}>
                <Button className={`${action.color} text-white`}>
                  <action.icon className="mr-2 h-4 w-4" />
                  {action.label}
                </Button>
              </Link>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="border-zinc-200">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg flex items-center gap-2">
                <BarChart3 className="h-5 w-5 text-zinc-400" />
                Monthly Activity
              </CardTitle>
              <Badge variant="outline" className="text-xs"><TrendingUp className="h-3 w-3 mr-1" /> +12%</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f4f4f5" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#a1a1aa" />
                <YAxis tick={{ fontSize: 12 }} stroke="#a1a1aa" />
                <Tooltip />
                <Bar dataKey="documents" fill="#059669" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-zinc-200">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Document Types</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <ResponsiveContainer width="50%" height={220}>
                <PieChart>
                  <Pie data={typeData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value">
                    {typeData.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-2">
                {typeData.map((item) => (
                  <div key={item.name} className="flex items-center gap-2 text-sm">
                    <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-zinc-600">{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Documents */}
      <Card className="border-zinc-200">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Recent Documents</CardTitle>
            <Link to="/document-vault">
              <Button variant="ghost" size="sm" className="text-emerald-600 hover:text-emerald-700">
                View All <ArrowUpRight className="ml-1 h-3 w-3" />
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {documents.slice(0, 4).map((doc) => (
              <div key={doc.id} className="flex items-center justify-between p-3 rounded-lg border border-zinc-100 hover:bg-zinc-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-zinc-100 flex items-center justify-center">
                    <FileText className="h-5 w-5 text-zinc-500" />
                  </div>
                  <div>
                    <p className="font-medium text-sm text-zinc-900">{doc.title}</p>
                    <p className="text-xs text-zinc-400">{documentTypeLabels[doc.type]} &middot; {new Date(doc.updatedAt).toLocaleDateString()}</p>
                  </div>
                </div>
                <Badge className={statusColors[doc.status]}>{statusLabels[doc.status]}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recent Notifications */}
      <Card className="border-zinc-200">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Recent Notifications</CardTitle>
            <Link to="/notifications">
              <Button variant="ghost" size="sm" className="text-emerald-600 hover:text-emerald-700">
                View All <ArrowUpRight className="ml-1 h-3 w-3" />
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {notifications.slice(0, 3).map((notif) => (
              <div key={notif.id} className={`flex items-start gap-3 p-3 rounded-lg border ${notif.read ? 'border-zinc-100' : 'border-emerald-100 bg-emerald-50/30'}`}>
                <div className={`mt-0.5 h-2 w-2 rounded-full shrink-0 ${notif.read ? 'bg-zinc-300' : 'bg-emerald-500'}`} />
                <div>
                  <p className="font-medium text-sm text-zinc-900">{notif.title}</p>
                  <p className="text-xs text-zinc-500 mt-0.5">{notif.message}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Role-based Section */}
      <Card className="border-zinc-200 bg-gradient-to-r from-emerald-50 to-blue-50">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-zinc-900">Complete Your Pending Tasks</h3>
              <p className="text-sm text-zinc-500 mt-1">You have 2 documents awaiting your attention</p>
              <div className="mt-3">
                <Progress value={60} className="h-2 w-48" />
                <p className="text-xs text-zinc-400 mt-1">3 of 5 documents completed</p>
              </div>
            </div>
            <Link to="/document-vault">
              <Button className="bg-emerald-600 hover:bg-emerald-700">Review Now</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
