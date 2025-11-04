import { motion } from 'framer-motion';
import { Search, Bell, Share2, MoreHorizontal, Menu, PlusCircle } from 'lucide-react';
import Avatar from './Avatar';
import AvatarGroup from './AvatarGroup';
import type { User, DocumentWithCollaborators } from '@/shared/types';

interface TopNavBarProps {
  currentUser: User;
  currentDocument?: DocumentWithCollaborators;
  onToggleSidebar: () => void;
  onNewDocument: () => void;
  isDocumentView?: boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isSearchFocused: boolean;
  setIsSearchFocused: (isFocused: boolean) => void;
}

export default function TopNavBar({ 
  currentUser, 
  currentDocument, 
  onToggleSidebar,
  onNewDocument,
  isDocumentView = false,
  searchQuery,
  setSearchQuery,
  isSearchFocused,
  setIsSearchFocused
}: TopNavBarProps) {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-background/80 backdrop-blur-md border-b px-6 py-3"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
            onClick={onToggleSidebar}
            className="p-2 hover:bg-muted rounded-full transition-colors"
          >
            <Menu className="h-5 w-5 text-muted-foreground" />
          </motion.button>
          
          {!isDocumentView && (
            <h1 className="text-xl font-bold text-foreground tracking-tight">Dashboard</h1>
          )}

          {isDocumentView && currentDocument && (
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-semibold text-foreground">
                {currentDocument.title}
              </h1>
            </div>
          )}
        </div>

        <div className={`flex-1 flex justify-center ${isDocumentView ? 'opacity-0 pointer-events-none' : ''}`}>
          <div className="relative w-full max-w-lg">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <motion.input
              type="text"
              placeholder="Search documents..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              className="w-full pl-12 pr-4 py-2.5 bg-muted/60 border border-transparent rounded-full focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 focus:bg-background transition-all duration-300"
              animate={{ width: isSearchFocused ? '100%' : '80%' }}
            />
          </div>
        </div>

        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNewDocument}
            className="hidden sm:flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full text-sm font-medium transition-colors"
          >
            <PlusCircle className="h-4 w-4" />
            New
          </motion.button>

          {isDocumentView && currentDocument && (
            <div className="flex items-center gap-2">
              <AvatarGroup 
                users={[currentDocument.owner, ...currentDocument.collaborators.map(c => c.user)]}
                maxVisible={4}
                size="sm"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-3 py-2 bg-secondary hover:bg-secondary/80 text-secondary-foreground rounded-full text-sm font-medium transition-colors"
              >
                <Share2 className="h-4 w-4" />
                Share
              </motion.button>
            </div>
          )}
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 hover:bg-muted rounded-full transition-colors relative"
          >
            <Bell className="h-5 w-5 text-muted-foreground" />
            <div className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-background" />
          </motion.button>
          
          <Avatar 
            src={currentUser.avatar_url} 
            alt={currentUser.name}
            size="md"
            showOnlineStatus={true}
            isOnline={currentUser.is_online}
          />
        </div>
      </div>
    </motion.header>
  );
}
