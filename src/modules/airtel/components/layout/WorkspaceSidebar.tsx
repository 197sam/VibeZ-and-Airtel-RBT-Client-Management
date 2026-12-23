
import { useState } from 'react';

import {
  LayoutDashboard,
  Building2,
  List,
  AudioLines,
  ChevronDown,
  FileBarChart,
  Settings,
  LogOut,
  Plus,
  CircleMinus,
  UsersRound,
} from 'lucide-react';

interface Props {
  section?: string;
  onNavigate: (path: string) => void;
  onLogout?: () => void;
  canAccess?: (id:string)=>boolean;
}

export function WorkspaceSidebar({
  section,
  onNavigate,
  onLogout,
  canAccess=()=>true,
}: Props) {

  const [mobileOpen, setMobileOpen] = useState(false);

  const [expanded, setExpanded] =
    useState<boolean | null>(null);

  const rbtActive = [
    'manage-rbt',
    'activate',
    'deactivate',
  ].includes(section || '');

  const showRbt = expanded ?? rbtActive;

  const items = [
    {
      id: '',
      label: 'Dashboard',
      icon: LayoutDashboard,
    },
    {
      id: 'client',
      label: 'Client Management',
      icon: Building2,
    },
    {
      id: 'create-client',
      label: 'Create / Edit Client',
      icon: Plus,
    },
    {
      id: 'list-clients',
      label: 'List of Clients',
      icon: List,
    },
  ];

  const endItems = [
    {
      id: 'reports',
      label: 'Monthly Reports',
      icon: FileBarChart,
    },
    { id: 'users', label: 'User Management', icon: UsersRound },
    {
      id: 'settings',
      label: 'Account Settings',
      icon: Settings,
    },
  ];

  const cls = (active: boolean) =>
    `flex w-full items-center gap-2 rounded-md
    px-3 py-3 text-left text-sm font-medium
    ${
      active
        ? 'bg-[#fff0f0] text-[#e40000]'
        : 'text-[#18252F] hover:bg-slate-50'
    }`;

  const go = (id: string) => {

    setMobileOpen(false);

    onNavigate(
      id ? `/workspace/${id}` : '/workspace'
    );

  };

  const entry = (item: typeof items[number]) => (

    <button
      type="button"
      key={item.id}
      className={cls((section ?? '') === item.id)}
      aria-current={
        (section ?? '') === item.id
          ? 'page'
          : undefined
      }
      onClick={() => go(item.id)}
    >

      <item.icon
        size={18}
        className="shrink-0"
      />

      <span>{item.label}</span>

    </button>

  );

  return (

    <aside className="min-w-0 rounded-lg border border-[#d9e0e6] bg-white p-3">

      {/* MOBILE MENU */}

      <button
        type="button"
        className="flex w-full items-center justify-between px-3 py-2 text-sm font-semibold lg:hidden"
        aria-expanded={mobileOpen}
        onClick={() => setMobileOpen(v => !v)}
      >

        Workspace menu

        <ChevronDown size={18} />

      </button>

      {/* SIDEBAR NAVIGATION */}

      <nav
        aria-label="Corporate workspace"
        className={`${
          mobileOpen ? 'block' : 'hidden'
        } lg:block space-y-1`}
      >

        <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-slate-500">

          Workspace

        </p>

        {/* CLIENT MANAGEMENT */}

        {items.filter(i=>canAccess(i.id)).map(entry)}

        {/* MANAGE RBT */}

        {canAccess("manage-rbt") && <div className="flex items-center gap-1">

          <button
            type="button"
            className={cls(rbtActive)}
            aria-current={
              section === 'manage-rbt'
                ? 'page'
                : undefined
            }
            onClick={() => {
              setExpanded(true);
              go('manage-rbt');
            }}
          >

            <AudioLines
              size={18}
              className="shrink-0"
            />

            <span>Manage RBT</span>

          </button>

          <button
            type="button"
            className="rounded p-2 text-[#e40000] hover:bg-slate-50"
            aria-label="Toggle RBT options"
            aria-expanded={showRbt}
            onClick={() => setExpanded(!showRbt)}
          >

            <ChevronDown size={16} />

          </button>

        </div>}

        {/* ACTIVATE AND DEACTIVATE SUBMENU */}

        {canAccess("manage-rbt") && showRbt && (

          <div className="pl-4">

            {[
              {
                id: 'activate',
                label: 'Activate RBT',
                icon: Plus,
              },
              {
                id: 'deactivate',
                label: 'Deactivate RBT',
                icon: CircleMinus,
              },
            ].filter(i=>canAccess(i.id)).map(entry)}

          </div>

        )}

        {/* REPORTS AND ACCOUNT SETTINGS */}

        {endItems.filter(i=>canAccess(i.id)).map(entry)}

        {/* LOGOUT */}

        {onLogout && (

          <button
            type="button"
            className={cls(false)}
            onClick={onLogout}
          >

            <LogOut size={18} />

            Logout

          </button>

        )}

      </nav>

    </aside>

  );

}
