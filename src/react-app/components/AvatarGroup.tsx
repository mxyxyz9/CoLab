import { motion } from 'framer-motion';
import Avatar from './Avatar';
import type { User } from '@/shared/types';

interface AvatarGroupProps {
  users: User[];
  maxVisible?: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function AvatarGroup({ 
  users, 
  maxVisible = 4, 
  size = 'md',
  className = '' 
}: AvatarGroupProps) {
  const visibleUsers = users.slice(0, maxVisible);
  const hiddenCount = Math.max(0, users.length - maxVisible);

  return (
    <div className={`flex -space-x-2 ${className}`}>
      {visibleUsers.map((user, index) => (
        <motion.div
          key={user.id}
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="ring-2 ring-background rounded-full"
        >
          <Avatar
            src={user.avatar_url}
            alt={user.name}
            size={size}
            showOnlineStatus={true}
            isOnline={user.is_online}
          />
        </motion.div>
      ))}
      
      {hiddenCount > 0 && (
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: visibleUsers.length * 0.1 }}
          className={`flex items-center justify-center rounded-full bg-muted border-2 border-background text-muted-foreground font-medium ${size === 'sm' ? 'h-8 w-8 text-xs' : size === 'md' ? 'h-10 w-10 text-sm' : 'h-12 w-12 text-base'}`}>
          +{hiddenCount}
        </motion.div>
      )}
    </div>
  );
}
