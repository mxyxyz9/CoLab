import z from "zod";

export const UserSchema = z.object({
  id: z.number(),
  email: z.string().email(),
  name: z.string(),
  avatar_url: z.string().nullable(),
  is_online: z.boolean(),
  last_seen_at: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const DocumentSchema = z.object({
  id: z.number(),
  title: z.string(),
  content: z.string(),
  cover_image_url: z.string().nullable(),
  template_type: z.enum(['general', 'trip_planner', 'expense_tracker', 'bucket_list']),
  owner_id: z.number(),
  is_public: z.boolean(),
  last_edited_at: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const CommentSchema = z.object({
  id: z.number(),
  document_id: z.number(),
  user_id: z.number(),
  content: z.string(),
  text_position: z.number().nullable(),
  is_resolved: z.boolean(),
  parent_comment_id: z.number().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

export const CollaboratorSchema = z.object({
  id: z.number(),
  document_id: z.number(),
  user_id: z.number(),
  permission_level: z.enum(['view', 'edit', 'admin']),
  invited_at: z.string(),
  created_at: z.string(),
  updated_at: z.string(),
});

export type User = z.infer<typeof UserSchema>;
export type Document = z.infer<typeof DocumentSchema>;
export type Comment = z.infer<typeof CommentSchema>;
export type Collaborator = z.infer<typeof CollaboratorSchema>;

export interface DocumentWithCollaborators extends Document {
  collaborators: (Collaborator & { user: User })[];
  comments: (Comment & { user: User })[];
  owner: User;
}
