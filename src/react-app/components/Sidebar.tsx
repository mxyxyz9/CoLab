import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, FileText, Users, Star, Settings, MapPin, Calculator, Target, Globe, ChevronDown } from 'lucide-react';
import Avatar from './Avatar';
import type { User } from '@/shared/types';
import { useState } from 'react';

interface SidebarProps {
  currentUser: User;
  selectedFilter: string;
  onFilterChange: (filter: string) => void;
  onNewDocument: () => void;
  isCollapsed?: boolean;
}

const navItems = [
  { id: 'all', label: 'All Documents', icon: FileText, count: 12 },
  { id: 'my_docs', label: 'My Documents', icon: Globe, count: 8 },
  { id: 'shared', label: 'Shared with Me', icon: Users, count: 4 },
  { id: 'starred', label: 'Starred', icon: Star, count: 3 },
];

const templateItems = [
  { id: 'trip_planner', label: 'Trip Planners', icon: MapPin, count: 4 },
  { id: 'expense_tracker', label: 'Expense Trackers', icon: Calculator, count: 2 },
  { id: 'bucket_list', label: 'Bucket Lists', icon: Target, count: 1 },
];

export default function Sidebar({ 
  currentUser, 
  selectedFilter, 
  onFilterChange, 
  onNewDocument,
  isCollapsed = false 
}: SidebarProps) {
  const [templatesOpen, setTemplatesOpen] = useState(true);

  interface NavLinkProps {
    item: {
      id: string;
      label: string;
      icon: React.ElementType;
      count: number;
    };
    isSelected: boolean;
    isCollapsed: boolean;
    onClick: () => void;
  }

  const NavLink = ({ item, isSelected, isCollapsed, onClick }: NavLinkProps) => {
    const Icon = item.icon;
    return (
      <motion.button
        key={item.id}
        whileHover={{ x: isCollapsed ? 0 : 4, backgroundColor: 'hsl(var(--muted))' }}
        onClick={onClick}
        className={`w-full flex items-center gap-3 text-left transition-all duration-200 rounded-lg ${isCollapsed ? 'p-3 justify-center' : 'px-3 py-2.5'} ${isSelected ? 'bg-primary/10 text-primary font-semibold' : 'text-muted-foreground hover:text-foreground'}`}>
        <Icon className={`h-5 w-5 flex-shrink-0 ${isSelected ? 'text-primary' : ''}`} />
        {!isCollapsed && (
          <>
            <span className="flex-1">{item.label}</span>
            <span className={`text-sm ${isSelected ? 'text-primary' : 'text-muted-foreground'}`}>{item.count}</span>
          </>
        )}
      </motion.button>
    );
  };

  return (
    <motion.div
      animate={{ width: isCollapsed ? 72 : 256 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="bg-background/70 backdrop-blur-md border-r flex flex-col h-full"
    >
      <div className="p-4 flex items-center gap-3 border-b">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
          <Globe className="h-5 w-5 text-primary-foreground" />
        </div>
        {!isCollapsed && (
          <motion.span 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="font-bold text-lg text-primary tracking-tight">
            Wanderlink
          </motion.span>
        )}
      </div>

      <div className="flex-grow p-4 space-y-4 overflow-y-auto">
        <nav className="space-y-1">
          {navItems.map((item) => (
            <NavLink 
              key={item.id}
              item={item} 
              isSelected={selectedFilter === item.id}
              isCollapsed={isCollapsed}
              onClick={() => onFilterChange(item.id)}
            />
          ))}
        </nav>

        <div>
          <motion.button
            onClick={() => !isCollapsed && setTemplatesOpen(!templatesOpen)}
            className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground"
            whileHover={{ backgroundColor: isCollapsed ? '' : 'hsl(var(--muted))' }}
          >
            {!isCollapsed && (
              <>
                <span>Templates</span>
                <motion.div animate={{ rotate: templatesOpen ? 0 : -90 }}>
                  <ChevronDown className="h-4 w-4" />
                </motion.div>
              </>
            )}
          </motion.button>
          <AnimatePresence>
            {templatesOpen && !isCollapsed && (
              <motion.nav 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="space-y-1 mt-1 overflow-hidden"
              >
                {templateItems.map((item) => (
                  <NavLink 
                    key={item.id}
                    item={item} 
                    isSelected={selectedFilter === item.id}
                    isCollapsed={isCollapsed}
                    onClick={() => onFilterChange(item.id)}
                  />
                ))}
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="p-4 border-t">
        <div className={`flex items-center gap-3 p-2 bg-muted/50 rounded-lg ${isCollapsed ? 'justify-center' : ''}`}>
          <Avatar 
            src={currentUser.avatar_url} 
            alt={currentUser.name} 
            size="sm"
            showOnlineStatus={true}
            isOnline={currentUser.is_online}
          />
          {!isCollapsed && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex-1 min-w-0"
            >
              <p className="text-sm font-medium text-foreground truncate">
                {currentUser.name}
              </p>
            </motion.div>
          )}
          {!isCollapsed && <Settings className="h-5 w-5 text-muted-foreground hover:text-foreground cursor-pointer" />}
        </div>
      </div>
    </motion.div>
  );
}
