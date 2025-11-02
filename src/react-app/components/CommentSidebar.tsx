import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, MoreHorizontal, Check, MessageSquare } from 'lucide-react';
import Avatar from './Avatar';
import type { User, DocumentWithCollaborators } from '@/shared/types';
import { useState } from 'react';

interface CommentSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  document: DocumentWithCollaborators;
  currentUser: User;
}

export default function CommentSidebar({ 
  isOpen, 
  onClose, 
  document, 
  currentUser 
}: CommentSidebarProps) {
  const [newComment, setNewComment] = useState('');

  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    
    // TODO: Add comment to database
    console.log('Adding comment:', newComment);
    setNewComment('');
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 md:hidden"
          />
          
          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-80 bg-background/95 backdrop-blur-md border-l z-50 flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="p-4 border-b">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-foreground" />
                  <h2 className="font-semibold text-foreground">
                    Comments ({document.comments.length})
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <X className="h-4 w-4 text-muted-foreground" />
                </button>
              </div>
            </div>

            {/* Comments List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <AnimatePresence>
                {document.comments.map((comment, index) => (
                  <motion.div
                    key={comment.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="group relative"
                  >
                    <div className="flex gap-3">
                      <Avatar 
                        src={comment.user.avatar_url} 
                        alt={comment.user.name}
                        size="sm"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="bg-muted/80 rounded-lg p-3">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium text-sm text-foreground">
                              {comment.user.name}
                            </span>
                            <div className="flex items-center gap-1">
                              <span className="text-xs text-muted-foreground">
                                {formatTime(comment.created_at)}
                              </span>
                              <button className="opacity-0 group-hover:opacity-100 p-1 hover:bg-accent rounded transition-all">
                                <MoreHorizontal className="h-3 w-3 text-muted-foreground" />
                              </button>
                            </div>
                          </div>
                          <p className="text-sm text-foreground/80">{comment.content}</p>
                        </div>
                        
                        {!comment.is_resolved && (
                          <button className="mt-2 flex items-center gap-1 text-xs text-green-600 hover:text-green-700 font-medium">
                            <Check className="h-3 w-3" />
                            Mark as resolved
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {document.comments.length === 0 && (
                <div className="text-center py-8">
                  <MessageSquare className="h-12 w-12 text-muted-foreground/50 mx-auto mb-3" />
                  <p className="text-muted-foreground text-sm">No comments yet</p>
                  <p className="text-muted-foreground/70 text-xs">Start a conversation about this document</p>
                </div>
              )}
            </div>

            {/* New Comment Form */}
            <div className="p-4 border-t">
              <form onSubmit={handleSubmitComment} className="space-y-3">
                <div className="flex gap-3">
                  <Avatar 
                    src={currentUser.avatar_url} 
                    alt={currentUser.name}
                    size="sm"
                  />
                  <div className="flex-1">
                    <textarea
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      placeholder="Add a comment..."
                      className="w-full p-3 bg-muted/80 border rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/50 transition-all"
                      rows={3}
                    />
                  </div>
                </div>
                
                <div className="flex justify-end">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    disabled={!newComment.trim()}
                    className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 disabled:bg-muted disabled:cursor-not-allowed text-primary-foreground rounded-lg text-sm font-medium transition-colors"
                  >
                    <Send className="h-4 w-4" />
                    Comment
                  </motion.button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
