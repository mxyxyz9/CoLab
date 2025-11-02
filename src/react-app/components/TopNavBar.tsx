import { motion } from 'framer-motion';
import { Search, Bell, Share2, MoreHorizontal, Menu } from 'lucide-react';
import Avatar from './Avatar';
import AvatarGroup from './AvatarGroup';
import type { User, DocumentWithCollaborators } from '@/shared/types';

interface TopNavBarProps {
  currentUser: User;
  currentDocument?: DocumentWithCollaborators;
  onToggleSidebar: () => void;
  isDocumentView?: boolean;
}

export default function TopNavBar({ 
  currentUser, 
  currentDocument, 
  onToggleSidebar,
  isDocumentView = false 
}: TopNavBarProps) {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-background/80 backdrop-blur-md border-b px-6 py-4"
    >
      <div className="flex items-center justify-between">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          <button
            onClick={onToggleSidebar}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <Menu className="h-5 w-5 text-muted-foreground" />
          </button>
          
          {isDocumentView && currentDocument && (
            <div className="flex items-center gap-3">
              <h1 className="text-xl font-semibold text-foreground">
                {currentDocument.title}
              </h1>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm text-muted-foreground">Auto-saved</span>
              </div>
            </div>
          )}
          
          {!isDocumentView && (
            <div className="relative max-w-md w-full">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search all documents..."
                className="w-full pl-10 pr-4 py-2.5 bg-muted/80 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all"
              />
            </div>
          )}
        </div>

        {/* Center Section - Collaborators (Document View) */}
        {isDocumentView && currentDocument && (
          <div className="flex items-center gap-4">
            <AvatarGroup 
              users={[currentDocument.owner, ...currentDocument.collaborators.map(c => c.user)]}
              maxVisible={4}
              size="sm"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-3 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg text-sm font-medium transition-colors"
            >
              <Share2 className="h-4 w-4" />
              Share
            </motion.button>
          </div>
        )}

        {/* Right Section */}
        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 hover:bg-muted rounded-lg transition-colors relative"
          >
            <Bell className="h-5 w-5 text-muted-foreground" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-background" />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <MoreHorizontal className="h-5 w-5 text-muted-foreground" />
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
