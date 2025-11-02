import { motion } from 'framer-motion';
import * as AvatarRadix from '@radix-ui/react-avatar';

interface AvatarProps {
  src?: string | null;
  alt: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  showOnlineStatus?: boolean;
  isOnline?: boolean;
}

export default function Avatar({ 
  src, 
  alt, 
  size = 'md', 
  className = '', 
  showOnlineStatus = false,
  isOnline = false 
}: AvatarProps) {
  const sizeClasses = {
    sm: 'h-8 w-8 text-xs',
    md: 'h-10 w-10 text-sm',
    lg: 'h-12 w-12 text-base'
  };

  const statusSize = {
    sm: 'h-2 w-2',
    md: 'h-3 w-3',
    lg: 'h-3.5 w-3.5'
  };

  return (
    <div className="relative inline-block">
      <AvatarRadix.Root className={`inline-flex items-center justify-center overflow-hidden select-none ${sizeClasses[size]} ${className} rounded-full bg-secondary shadow-lg`}>
        <AvatarRadix.Image
          className="h-full w-full object-cover"
          src={src || undefined}
          alt={alt}
        />
        <AvatarRadix.Fallback className="text-secondary-foreground font-medium">
          {alt.split(' ').map(n => n[0]).join('').toUpperCase()}
        </AvatarRadix.Fallback>
      </AvatarRadix.Root>
      
      {showOnlineStatus && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className={`absolute -bottom-0.5 -right-0.5 ${statusSize[size]} rounded-full border-2 border-background ${isOnline ? 'bg-green-500' : 'bg-gray-400'}`}
        />
      )}
    </div>
  );
}
