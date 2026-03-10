import { useState } from 'react';
import {
  Bell,
  CheckCircle,
  AlertTriangle,
  Info,
  XCircle,
  Check,
  CheckCheck,
  Trash2,
  Clock,
  FileText,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { notifications as initialNotifications } from '@/data/mockData';
import type { Notification } from '@/types';

const typeIcons = {
  success: CheckCircle,
  warning: AlertTriangle,
  info: Info,
  error: XCircle,
};

const typeColors = {
  success: 'text-emerald-500',
  warning: 'text-amber-500',
  info: 'text-blue-500',
  error: 'text-red-500',
};

const typeBgColors = {
  success: 'bg-emerald-50 border-emerald-100',
  warning: 'bg-amber-50 border-amber-100',
  info: 'bg-blue-50 border-blue-100',
  error: 'bg-red-50 border-red-100',
};

export function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const getTimeAgo = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date('2026-03-10T09:30:00Z');
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMinutes = Math.floor(diffMs / (1000 * 60));

    if (diffDays > 30) return `${Math.floor(diffDays / 30)} months ago`;
    if (diffDays > 0) return `${diffDays} days ago`;
    if (diffHours > 0) return `${diffHours} hours ago`;
    if (diffMinutes > 0) return `${diffMinutes} minutes ago`;
    return 'Just now';
  };

  const renderNotification = (notif: Notification) => {
    const Icon = typeIcons[notif.type];
    return (
      <div
        key={notif.id}
        className={`p-4 rounded-lg border transition-colors ${
          notif.read ? 'bg-white border-zinc-200' : typeBgColors[notif.type]
        }`}
      >
        <div className="flex items-start gap-3">
          <Icon className={`h-5 w-5 mt-0.5 shrink-0 ${typeColors[notif.type]}`} />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h4 className="font-medium text-sm text-zinc-900">{notif.title}</h4>
              {!notif.read && (
                <div className="h-2 w-2 rounded-full bg-emerald-500 shrink-0" />
              )}
            </div>
            <p className="text-sm text-zinc-600 mt-0.5">{notif.message}</p>
            <div className="flex items-center gap-3 mt-2">
              <span className="text-xs text-zinc-400 flex items-center gap-1">
                <Clock className="h-3 w-3" /> {getTimeAgo(notif.createdAt)}
              </span>
              {notif.documentId && (
                <Link to="/document-vault" className="text-xs text-emerald-600 hover:text-emerald-700 flex items-center gap-1">
                  <FileText className="h-3 w-3" /> View Document
                </Link>
              )}
            </div>
          </div>
          <div className="flex items-center gap-1 shrink-0">
            {!notif.read && (
              <Button variant="ghost" size="sm" onClick={() => markAsRead(notif.id)} className="h-7 w-7 p-0 text-zinc-400 hover:text-emerald-600">
                <Check className="h-3 w-3" />
              </Button>
            )}
            <Button variant="ghost" size="sm" onClick={() => deleteNotification(notif.id)} className="h-7 w-7 p-0 text-zinc-400 hover:text-red-600">
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Notifications</h1>
          <p className="text-zinc-500 text-sm">
            {unreadCount > 0 ? `You have ${unreadCount} unread notifications` : 'All caught up!'}
          </p>
        </div>
        {unreadCount > 0 && (
          <Button variant="outline" size="sm" onClick={markAllAsRead}>
            <CheckCheck className="h-4 w-4 mr-1" /> Mark All Read
          </Button>
        )}
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-3">
        <div className="rounded-lg border border-zinc-200 bg-white p-3 text-center">
          <p className="text-lg font-bold text-zinc-900">{notifications.length}</p>
          <p className="text-xs text-zinc-500">Total</p>
        </div>
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-center">
          <p className="text-lg font-bold text-emerald-700">{notifications.filter((n) => n.type === 'success').length}</p>
          <p className="text-xs text-emerald-600">Success</p>
        </div>
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-center">
          <p className="text-lg font-bold text-amber-700">{notifications.filter((n) => n.type === 'warning').length}</p>
          <p className="text-xs text-amber-600">Warnings</p>
        </div>
        <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 text-center">
          <p className="text-lg font-bold text-blue-700">{notifications.filter((n) => n.type === 'info').length}</p>
          <p className="text-xs text-blue-600">Info</p>
        </div>
      </div>

      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All ({notifications.length})</TabsTrigger>
          <TabsTrigger value="unread">Unread ({unreadCount})</TabsTrigger>
          <TabsTrigger value="success">Success</TabsTrigger>
          <TabsTrigger value="warnings">Warnings</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-3 mt-4">
          {notifications.map(renderNotification)}
        </TabsContent>

        <TabsContent value="unread" className="space-y-3 mt-4">
          {notifications.filter((n) => !n.read).length > 0 ? (
            notifications.filter((n) => !n.read).map(renderNotification)
          ) : (
            <Card className="border-zinc-200">
              <CardContent className="p-8 text-center">
                <CheckCircle className="h-10 w-10 text-emerald-400 mx-auto mb-2" />
                <p className="font-medium text-zinc-900">All caught up!</p>
                <p className="text-sm text-zinc-500 mt-1">No unread notifications</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="success" className="space-y-3 mt-4">
          {notifications.filter((n) => n.type === 'success').map(renderNotification)}
        </TabsContent>

        <TabsContent value="warnings" className="space-y-3 mt-4">
          {notifications.filter((n) => n.type === 'warning').map(renderNotification)}
        </TabsContent>
      </Tabs>

      {notifications.length === 0 && (
        <Card className="border-zinc-200">
          <CardContent className="p-12 text-center">
            <Bell className="h-12 w-12 text-zinc-300 mx-auto mb-3" />
            <h3 className="font-medium text-zinc-900">No notifications</h3>
            <p className="text-sm text-zinc-500 mt-1">You'll be notified when there are updates to your documents</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
