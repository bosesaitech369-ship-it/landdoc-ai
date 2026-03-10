import { Bell, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { currentUser, notifications } from '@/data/mockData';

interface HeaderProps {
  sidebarCollapsed: boolean;
}

export function Header({ sidebarCollapsed }: HeaderProps) {
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header
      className={`fixed top-0 right-0 z-30 flex h-16 items-center justify-between border-b border-zinc-200 bg-white/80 backdrop-blur-sm px-6 transition-all duration-300 ${
        sidebarCollapsed ? 'left-16' : 'left-64'
      }`}
    >
      {/* Search */}
      <div className="flex items-center gap-4 flex-1 max-w-md">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <Input
            placeholder="Search documents, parties, advocates..."
            className="pl-10 bg-zinc-50 border-zinc-200"
          />
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3">
        <Link to="/notifications">
          <Button variant="ghost" size="sm" className="relative">
            <Bell className="h-5 w-5 text-zinc-500" />
            {unreadCount > 0 && (
              <Badge className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 flex items-center justify-center bg-red-500 text-white text-xs">
                {unreadCount}
              </Badge>
            )}
          </Button>
        </Link>

        <div className="h-8 w-px bg-zinc-200" />

        <Link to="/kyc" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-zinc-900">{currentUser.name}</p>
            <p className="text-xs text-zinc-500 capitalize">{currentUser.role}</p>
          </div>
          <Avatar className="h-9 w-9 border-2 border-emerald-200">
            <AvatarFallback className="bg-emerald-100 text-emerald-700 text-sm font-semibold">
              {currentUser.name.split(' ').map((n) => n[0]).join('')}
            </AvatarFallback>
          </Avatar>
        </Link>
      </div>
    </header>
  );
}
