import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  FilePlus,
  FolderOpen,
  Calculator,
  CalendarClock,
  Shield,
  Bell,
  Scale,
  UserCheck,
  FileText,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/new-document', label: 'New Document', icon: FilePlus },
  { path: '/document-vault', label: 'Document Vault', icon: FolderOpen },
  { path: '/stamp-duty', label: 'Stamp Duty Calculator', icon: Calculator },
  { path: '/registration', label: 'Registration Scheduler', icon: CalendarClock },
  { path: '/advocate-connect', label: 'Advocate Connect', icon: Scale },
  { path: '/notifications', label: 'Notifications', icon: Bell },
];

const bottomItems = [
  { path: '/kyc', label: 'KYC & Profile', icon: UserCheck },
];

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const location = useLocation();

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 z-40 h-screen border-r border-zinc-200 bg-white transition-all duration-300 flex flex-col',
        collapsed ? 'w-16' : 'w-64'
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center justify-between px-4 border-b border-zinc-200">
        {!collapsed && (
          <Link to="/dashboard" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
              <FileText className="h-5 w-5" />
            </div>
            <div>
              <span className="text-lg font-bold text-zinc-900">LandDoc</span>
              <span className="text-lg font-bold text-emerald-600"> AI</span>
            </div>
          </Link>
        )}
        {collapsed && (
          <Link to="/dashboard" className="mx-auto flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
            <FileText className="h-5 w-5" />
          </Link>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
                  )}
                >
                  <item.icon className={cn('h-5 w-5 shrink-0', isActive ? 'text-emerald-600' : 'text-zinc-400')} />
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom */}
      <div className="px-3 pb-4">
        <Separator className="mb-3" />
        <ul className="space-y-1">
          {bottomItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={cn(
                    'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
                  )}
                >
                  <item.icon className={cn('h-5 w-5 shrink-0', isActive ? 'text-emerald-600' : 'text-zinc-400')} />
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              </li>
            );
          })}
          <li>
            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 transition-colors">
              <LogOut className="h-5 w-5 shrink-0 text-zinc-400" />
              {!collapsed && <span>Sign Out</span>}
            </button>
          </li>
        </ul>

        {/* Collapse button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggle}
          className="mt-2 w-full justify-center"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      {/* KYC Badge */}
      {!collapsed && (
        <div className="mx-3 mb-3 rounded-lg bg-emerald-50 p-3 border border-emerald-200">
          <div className="flex items-center gap-2">
            <Shield className="h-4 w-4 text-emerald-600" />
            <span className="text-xs font-medium text-emerald-700">KYC Verified</span>
          </div>
        </div>
      )}
    </aside>
  );
}
