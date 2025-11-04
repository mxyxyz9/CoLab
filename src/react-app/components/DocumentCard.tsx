import { motion } from 'framer-motion';
import { Calendar, FileText, MapPin, Calculator, Target, MessageSquare, Users } from 'lucide-react';
import AvatarGroup from './AvatarGroup';
import type { DocumentWithCollaborators } from '@/shared/types';

interface DocumentCardProps {
  document: DocumentWithCollaborators;
  onClick: () => void;
  viewMode: 'grid' | 'list';
}

const templateIcons = {
  general: FileText,
  trip_planner: MapPin,
  expense_tracker: Calculator,
  bucket_list: Target,
};

export default function DocumentCard({ document, onClick, viewMode }: DocumentCardProps) {
  const Icon = templateIcons[document.template_type];
  
  const allUsers = [document.owner, ...document.collaborators.map(c => c.user)];
  const uniqueUsers = allUsers.filter((user, index, self) => 
    index === self.findIndex(u => u.id === user.id)
  );

  const lastEditedDate = new Date(document.last_edited_at).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  });

  if (viewMode === 'list') {
    return (
      <motion.div
        whileHover={{ backgroundColor: 'hsl(var(--muted) / 0.6)' }}
        whileTap={{ scale: 0.99 }}
        onClick={onClick}
        className="group cursor-pointer flex items-center p-3 rounded-lg transition-colors duration-200"
      >
        <div className="flex items-center gap-4 flex-grow">
          <Icon className="h-5 w-5 text-muted-foreground" />
          <h3 className="font-medium text-card-foreground flex-grow line-clamp-1 group-hover:text-primary transition-colors">
            {document.title}
          </h3>
        </div>
        <div className="flex items-center gap-6 text-sm text-muted-foreground ml-auto">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            <AvatarGroup users={uniqueUsers} size="sm" maxVisible={3} />
          </div>
          <div className="flex items-center gap-2 w-28">
            <Calendar className="h-4 w-4" />
            <span>{lastEditedDate}</span>
          </div>
          <div className="flex items-center gap-2 w-12">
            {document.comments.length > 0 && (
              <>
                <MessageSquare className="h-4 w-4" />
                <span>{document.comments.length}</span>
              </>
            )}
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="group cursor-pointer"
    >
      <div className="bg-card backdrop-blur-sm rounded-2xl border shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden">
        <div className="relative h-36 overflow-hidden">
          {document.cover_image_url ? (
            <img
              src={document.cover_image_url}
              alt={document.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full bg-muted flex items-center justify-center">
              <Icon className="h-10 w-10 text-muted-foreground" />
            </div>
          )}
          <div className="absolute top-3 right-3 bg-card/80 backdrop-blur-sm px-2 py-1 rounded-full flex items-center gap-1.5 text-xs font-medium">
            <Icon className="h-3.5 w-3.5" />
            <span>{document.template_type.replace('_', ' ')}</span>
          </div>
        </div>

        <div className="p-4 space-y-3">
          <h3 className="font-semibold text-card-foreground line-clamp-1 group-hover:text-primary transition-colors">
            {document.title}
          </h3>
          
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>{lastEditedDate}</span>
            </div>
            <div className="flex items-center gap-2">
              {document.comments.length > 0 && (
                <div className="flex items-center gap-1">
                  <MessageSquare className="h-4 w-4" />
                  <span>{document.comments.length}</span>
                </div>
              )}
              <AvatarGroup users={uniqueUsers} size="sm" maxVisible={3} />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
