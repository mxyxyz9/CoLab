import { motion } from 'framer-motion';
import { Plus, Search, FileText, Users, Star, Settings, MapPin, Calculator, Target, Globe } from 'lucide-react';
import Avatar from './Avatar';
import type { User } from '@/shared/types';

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
  return (
    <motion.div
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className={`bg-background/50 backdrop-blur-md border-r transition-all duration-300 ${isCollapsed ? 'w-16' : 'w-64'}`}>
      <div className="p-4 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Globe className="h-5 w-5 text-primary-foreground" />
          </div>
          {!isCollapsed && (
            <span className="font-bold text-lg text-primary">
              Wanderlink
            </span>
          )}
        </div>

        {/* New Document Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={onNewDocument}
          className={`w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-medium transition-all duration-200 shadow-lg hover:shadow-xl ${isCollapsed ? 'p-3' : 'px-4 py-3'}`}>
          <div className="flex items-center justify-center gap-2">
            <Plus className="h-5 w-5" />
            {!isCollapsed && <span>New Document</span>}
          </div>
        </motion.button>

        {/* Search */}
        {!isCollapsed && (
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search documents..."
              className="w-full pl-10 pr-4 py-2.5 bg-muted/80 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all"
            />
          </div>
        )}

        {/* Navigation */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isSelected = selectedFilter === item.id;
            
            return (
              <motion.button
                key={item.id}
                whileHover={{ x: 4 }}
                onClick={() => onFilterChange(item.id)}
                className={`w-full flex items-center gap-3 text-left transition-all duration-200 rounded-lg ${isCollapsed ? 'p-3 justify-center' : 'px-3 py-2.5'} ${isSelected ? 'bg-accent text-accent-foreground border-r-2 border-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
                <Icon className="h-5 w-5 flex-shrink-0" />
                {!isCollapsed && (
                  <>
                    <span className="font-medium flex-1">{item.label}</span>
                    <span className="text-sm text-muted-foreground">{item.count}</span>
                  </>
                )}
              </motion.button>
            );
          })}
        </nav>

        {/* Templates Section */}
        {!isCollapsed && (
          <div>
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
              Templates
            </h3>
            <nav className="space-y-1">
              {templateItems.map((item) => {
                const Icon = item.icon;
                const isSelected = selectedFilter === item.id;
                
                return (
                  <motion.button
                    key={item.id}
                    whileHover={{ x: 4 }}
                    onClick={() => onFilterChange(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 text-left rounded-lg transition-all duration-200 ${isSelected ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'}`}>
                    <Icon className="h-4 w-4" />
                    <span className="text-sm flex-1">{item.label}</span>
                    <span className="text-xs text-muted-foreground">{item.count}</span>
                  </motion.button>
                );
              })}
            </nav>
          </div>
        )}

        {/* User Profile */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className={`flex items-center gap-3 p-3 bg-muted/50 rounded-lg border ${isCollapsed ? 'justify-center' : ''}`}>
            <Avatar 
              src={currentUser.avatar_url} 
              alt={currentUser.name} 
              size="sm"
              showOnlineStatus={true}
              isOnline={currentUser.is_online}
            />
            {!isCollapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">
                  {currentUser.name}
                </p>
                <p className="text-xs text-muted-foreground truncate">
                  {currentUser.email}
                </p>
              </div>
            )}
            {!isCollapsed && <Settings className="h-4 w-4 text-muted-foreground" />}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
