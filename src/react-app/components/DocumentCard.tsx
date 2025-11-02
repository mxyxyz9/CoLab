import { motion } from 'framer-motion';
import { Calendar, FileText, Users, MapPin, Calculator, Target, MessageSquare } from 'lucide-react';
import AvatarGroup from './AvatarGroup';
import type { DocumentWithCollaborators } from '@/shared/types';

interface DocumentCardProps {
  document: DocumentWithCollaborators;
  onClick: () => void;
}

const templateIcons = {
  general: FileText,
  trip_planner: MapPin,
  expense_tracker: Calculator,
  bucket_list: Target,
};

export default function DocumentCard({ document, onClick }: DocumentCardProps) {
  const Icon = templateIcons[document.template_type];
  
  const allUsers = [document.owner, ...document.collaborators.map(c => c.user)];
  const uniqueUsers = allUsers.filter((user, index, self) => 
    index === self.findIndex(u => u.id === user.id)
  );

  const lastEditedDate = new Date(document.last_edited_at).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="group cursor-pointer"
    >
      <div className="bg-card backdrop-blur-sm rounded-2xl border shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
        {/* Cover Image */}
        <div className="relative h-32 overflow-hidden">
          {document.cover_image_url ? (
            <img
              src={document.cover_image_url}
              alt={document.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className={`w-full h-full bg-secondary flex items-center justify-center`}>
              <Icon className="h-8 w-8 text-secondary-foreground" />
            </div>
          )}
          
          {/* Template Badge */}
          <div className="absolute top-3 right-3">
            <div className={`bg-secondary px-2 py-1 rounded-full flex items-center gap-1`}>
              <Icon className="h-3 w-3 text-secondary-foreground" />
              <span className="text-xs text-secondary-foreground font-medium capitalize">
                {document.template_type.replace('_', ' ')}
              </span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 space-y-3">
          <div>
            <h3 className="font-semibold text-card-foreground line-clamp-1 group-hover:text-primary transition-colors">
              {document.title}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
              {document.content.replace(/[#*]/g, '').substring(0, 80)}...
            </p>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Calendar className="h-4 w-4" />
              <span>Edited {lastEditedDate}</span>
            </div>
            
            <div className="flex items-center gap-2">
              {document.comments.length > 0 && (
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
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
