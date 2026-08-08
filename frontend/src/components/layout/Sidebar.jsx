import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HiHome,
  HiPlusCircle,
  HiClipboardDocumentList,
  HiDocumentText,
  HiAcademicCap,
  HiBell,
  HiUserCircle,
  HiXMark,
} from 'react-icons/hi2';

/* ── Each nav item has its own vivid color ── */
const navItems = [
  {
    label: 'Dashboard',
    to: '/dashboard',
    icon: HiHome,
    dot: 'bg-sky-400',
    active: 'bg-sky-500/20 text-sky-200 border border-sky-400/30 shadow-sky-500/10 shadow-md',
  },
  {
    label: 'Create Complaint',
    to: '/complaints/create',
    icon: HiPlusCircle,
    dot: 'bg-orange-400',
    active: 'bg-orange-500/20 text-orange-200 border border-orange-400/30 shadow-orange-500/10 shadow-md',
  },
  {
    label: 'My Complaints',
    to: '/my-complaints',
    icon: HiClipboardDocumentList,
    dot: 'bg-violet-400',
    active: 'bg-violet-500/20 text-violet-200 border border-violet-400/30 shadow-violet-500/10 shadow-md',
  },
  {
    label: 'All Complaints',
    to: '/complaints',
    icon: HiDocumentText,
    dot: 'bg-indigo-400',
    active: 'bg-indigo-500/20 text-indigo-200 border border-indigo-400/30 shadow-indigo-500/10 shadow-md',
  },
  {
    label: 'Schemes',
    to: '/schemes',
    icon: HiAcademicCap,
    dot: 'bg-emerald-400',
    active: 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 shadow-emerald-500/10 shadow-md',
  },
  {
    label: 'Notifications',
    to: '/notifications',
    icon: HiBell,
    dot: 'bg-rose-400',
    active: 'bg-rose-500/20 text-rose-200 border border-rose-400/30 shadow-rose-500/10 shadow-md',
  },
  {
    label: 'Profile',
    to: '/profile',
    icon: HiUserCircle,
    dot: 'bg-teal-400',
    active: 'bg-teal-500/20 text-teal-200 border border-teal-400/30 shadow-teal-500/10 shadow-md',
  },
];

function SidebarContent({ onClose }) {
  return (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#1a0f05] via-[#1c0f05] to-[#150a03]">
      {/* Mobile close header */}
      {onClose && (
        <div className="flex items-center justify-between border-b border-amber-900/40 px-4 py-3 lg:hidden">
          <span className="text-sm font-bold text-amber-200">Navigation</span>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-amber-400/60 hover:bg-white/10 hover:text-amber-300 transition-colors"
            aria-label="Close sidebar"
          >
            <HiXMark className="h-5 w-5" />
          </button>
        </div>
      )}

      {/* Nav links */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.map(({ label, to, icon: Icon, dot, active }) => (
          <NavLink
            key={to}
            to={to}
            end
            className={({ isActive }) => {
              const base =
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-200';
              return isActive
                ? `${base} ${active}`
                : `${base} text-amber-100/55 hover:bg-white/8 hover:text-amber-100`;
            }}
            onClick={onClose}
          >
            {({ isActive }) => (
              <>
                {/* Colored dot — vivid when active, dim when not */}
                <span
                  className={`w-2 h-2 rounded-full flex-shrink-0 transition-all duration-200 ${
                    isActive ? `${dot} shadow-sm` : 'bg-amber-800/50'
                  }`}
                />
                <Icon className="h-5 w-5 flex-shrink-0" />
                <span className="truncate">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom version label */}
      <div className="border-t border-amber-900/40 px-4 py-3">
        <p className="text-[11px] text-amber-700/55 font-medium">Aavedan-Setu v1.0</p>
      </div>
    </div>
  );
}

export default function Sidebar({ isOpen, onToggle }) {
  return (
    <>
      {/* ── MOBILE / TABLET  (<lg) ── */}
      <div className="lg:hidden">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
              onClick={onToggle}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isOpen && (
            <motion.aside
              key="mobile-sidebar"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="fixed top-16 left-0 z-50 h-[calc(100vh-4rem)] w-64 shadow-2xl overflow-hidden"
            >
              <SidebarContent onClose={onToggle} />
            </motion.aside>
          )}
        </AnimatePresence>
      </div>

      {/* ── DESKTOP  (>=lg) — sticky in-flow ── */}
      <aside className="hidden lg:flex w-64 flex-shrink-0 flex-col h-[calc(100vh-4rem)] sticky top-16 shadow-xl overflow-hidden">
        <SidebarContent onClose={null} />
      </aside>
    </>
  );
}
