import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import type { User, DocumentWithCollaborators } from '@/shared/types';

interface DocumentsContextType {
  documents: DocumentWithCollaborators[];
  currentUser: User;
  loading: boolean;
  selectedFilter: string;
  setSelectedFilter: (filter: string) => void;
  filteredDocuments: DocumentWithCollaborators[];
}

const DocumentsContext = createContext<DocumentsContextType | null>(null);

// Mock data for development
const mockCurrentUser: User = {
  id: 1,
  email: 'alex.chen@email.com',
  name: 'Alex Chen',
  avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
  is_online: true,
  last_seen_at: null,
  created_at: '2024-11-01T10:00:00Z',
  updated_at: '2024-11-02T15:30:00Z',
};

const mockUsers: User[] = [
  mockCurrentUser,
  {
    id: 2,
    email: 'sarah.kim@email.com',
    name: 'Sarah Kim',
    avatar_url: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    is_online: true,
    last_seen_at: null,
    created_at: '2024-11-01T10:00:00Z',
    updated_at: '2024-11-02T15:30:00Z',
  },
  {
    id: 3,
    email: 'james.wright@email.com',
    name: 'James Wright',
    avatar_url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    is_online: false,
    last_seen_at: '2024-11-02T12:00:00Z',
    created_at: '2024-11-01T10:00:00Z',
    updated_at: '2024-11-02T15:30:00Z',
  },
  {
    id: 4,
    email: 'maya.patel@email.com',
    name: 'Maya Patel',
    avatar_url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    is_online: true,
    last_seen_at: null,
    created_at: '2024-11-01T10:00:00Z',
    updated_at: '2024-11-02T15:30:00Z',
  }
];

const mockDocuments: DocumentWithCollaborators[] = [
  {
    id: 1,
    title: 'Japan 2025 Itinerary',
    content: '# Japan Adventure 2025\n\n## Travel Dates\nMarch 15 - April 2, 2025\n\n## Cities\n- Tokyo (7 days)\n- Kyoto (5 days)\n- Osaka (3 days)',
    cover_image_url: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&h=250&fit=crop',
    template_type: 'trip_planner',
    owner_id: 1,
    is_public: false,
    last_edited_at: '2024-11-02T14:30:00Z',
    created_at: '2024-11-01T10:00:00Z',
    updated_at: '2024-11-02T14:30:00Z',
    owner: mockUsers[0],
    collaborators: [
      { id: 1, document_id: 1, user_id: 2, permission_level: 'edit', invited_at: '2024-11-01T10:00:00Z', created_at: '2024-11-01T10:00:00Z', updated_at: '2024-11-01T10:00:00Z', user: mockUsers[1] },
      { id: 2, document_id: 1, user_id: 3, permission_level: 'view', invited_at: '2024-11-01T10:00:00Z', created_at: '2024-11-01T10:00:00Z', updated_at: '2024-11-01T10:00:00Z', user: mockUsers[2] },
      { id: 3, document_id: 1, user_id: 4, permission_level: 'edit', invited_at: '2024-11-01T10:00:00Z', created_at: '2024-11-01T10:00:00Z', updated_at: '2024-11-01T10:00:00Z', user: mockUsers[3] },
    ],
    comments: [
      { id: 1, document_id: 1, user_id: 2, content: 'Should we add flight details here? I found some good deals on ANA.', text_position: 45, is_resolved: false, parent_comment_id: null, created_at: '2024-11-02T10:00:00Z', updated_at: '2024-11-02T10:00:00Z', user: mockUsers[1] },
      { id: 2, document_id: 1, user_id: 3, content: 'Great idea! Also, let\'s research JR Pass options.', text_position: 45, is_resolved: false, parent_comment_id: null, created_at: '2024-11-02T10:30:00Z', updated_at: '2024-11-02T10:30:00Z', user: mockUsers[2] },
    ]
  },
  {
    id: 2,
    title: 'Backpacking Europe Plan',
    content: '# European Backpacking Adventure\n\n## Route Overview\nLondon → Paris → Amsterdam → Berlin → Prague\n\n## Budget: €2,500 per person',
    cover_image_url: 'https://images.unsplash.com/photo-1471104122456-4bcc4c13e483?w=400&h=250&fit=crop',
    template_type: 'trip_planner',
    owner_id: 2,
    is_public: false,
    last_edited_at: '2024-11-02T13:45:00Z',
    created_at: '2024-11-01T09:00:00Z',
    updated_at: '2024-11-02T13:45:00Z',
    owner: mockUsers[1],
    collaborators: [
      { id: 4, document_id: 2, user_id: 1, permission_level: 'edit', invited_at: '2024-11-01T09:00:00Z', created_at: '2024-11-01T09:00:00Z', updated_at: '2024-11-01T09:00:00Z', user: mockUsers[0] },
      { id: 5, document_id: 2, user_id: 3, permission_level: 'edit', invited_at: '2024-11-01T09:00:00Z', created_at: '2024-11-01T09:00:00Z', updated_at: '2024-11-01T09:00:00Z', user: mockUsers[2] },
    ],
    comments: [
      { id: 3, document_id: 2, user_id: 1, content: 'What about accommodation in Amsterdam? I heard the hostels book up fast.', text_position: 120, is_resolved: false, parent_comment_id: null, created_at: '2024-11-02T11:00:00Z', updated_at: '2024-11-02T11:00:00Z', user: mockUsers[0] },
    ]
  },
  {
    id: 3,
    title: 'Remote Work Visa Guide',
    content: '# Digital Nomad Visa Research\n\n## Countries Researched\n- Portugal D7 Visa\n- Estonia Digital Nomad Visa\n- Barbados Welcome Stamp',
    cover_image_url: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&h=250&fit=crop',
    template_type: 'general',
    owner_id: 3,
    is_public: false,
    last_edited_at: '2024-11-02T12:20:00Z',
    created_at: '2024-10-30T15:00:00Z',
    updated_at: '2024-11-02T12:20:00Z',
    owner: mockUsers[2],
    collaborators: [
      { id: 6, document_id: 3, user_id: 1, permission_level: 'view', invited_at: '2024-10-30T15:00:00Z', created_at: '2024-10-30T15:00:00Z', updated_at: '2024-10-30T15:00:00Z', user: mockUsers[0] },
      { id: 7, document_id: 3, user_id: 2, permission_level: 'edit', invited_at: '2024-10-30T15:00:00Z', created_at: '2024-10-30T15:00:00Z', updated_at: '2024-10-30T15:00:00Z', user: mockUsers[1] },
    ],
    comments: []
  },
  {
    id: 4,
    title: 'Bali Trip Expenses',
    content: '# Bali Group Trip - Shared Expenses\n\n## Accommodation\n- Villa rental: $2,400 (split 4 ways)\n- Cleaning fee: $150',
    cover_image_url: 'https://images.unsplash.com/photo-1537953773345-d172ccf13cf1?w=400&h=250&fit=crop',
    template_type: 'expense_tracker',
    owner_id: 4,
    is_public: false,
    last_edited_at: '2024-11-02T11:15:00Z',
    created_at: '2024-10-28T12:00:00Z',
    updated_at: '2024-11-02T11:15:00Z',
    owner: mockUsers[3],
    collaborators: [
      { id: 8, document_id: 4, user_id: 1, permission_level: 'edit', invited_at: '2024-10-28T12:00:00Z', created_at: '2024-10-28T12:00:00Z', updated_at: '2024-10-28T12:00:00Z', user: mockUsers[0] },
      { id: 9, document_id: 4, user_id: 2, permission_level: 'edit', invited_at: '2024-10-28T12:00:00Z', created_at: '2024-10-28T12:00:00Z', updated_at: '2024-10-28T12:00:00Z', user: mockUsers[1] },
      { id: 10, document_id: 4, user_id: 3, permission_level: 'edit', invited_at: '2024-10-28T12:00:00Z', created_at: '2024-10-28T12:00:00Z', updated_at: '2024-10-28T12:00:00Z', user: mockUsers[2] },
    ],
    comments: [
      { id: 4, document_id: 4, user_id: 2, content: 'Can we add the receipt for the villa? I have it saved.', text_position: 85, is_resolved: false, parent_comment_id: null, created_at: '2024-11-02T09:00:00Z', updated_at: '2024-11-02T09:00:00Z', user: mockUsers[1] },
      { id: 5, document_id: 4, user_id: 3, content: 'Also need to track the scooter rentals we discussed.', text_position: 85, is_resolved: false, parent_comment_id: null, created_at: '2024-11-02T09:30:00Z', updated_at: '2024-11-02T09:30:00Z', user: mockUsers[2] },
    ]
  },
  {
    id: 5,
    title: 'Nordic Road Trip 2024',
    content: '# Scandinavian Road Trip\n\n## Countries\n- Norway\n- Sweden\n- Denmark\n\n## Duration: 14 days',
    cover_image_url: 'https://images.unsplash.com/photo-1601439678777-b2b3c56fa627?w=400&h=250&fit=crop',
    template_type: 'trip_planner',
    owner_id: 1,
    is_public: false,
    last_edited_at: '2024-11-01T16:30:00Z',
    created_at: '2024-10-25T14:00:00Z',
    updated_at: '2024-11-01T16:30:00Z',
    owner: mockUsers[0],
    collaborators: [
      { id: 11, document_id: 5, user_id: 2, permission_level: 'view', invited_at: '2024-10-25T14:00:00Z', created_at: '2024-10-25T14:00:00Z', updated_at: '2024-10-25T14:00:00Z', user: mockUsers[1] },
      { id: 12, document_id: 5, user_id: 4, permission_level: 'edit', invited_at: '2024-10-25T14:00:00Z', created_at: '2024-10-25T14:00:00Z', updated_at: '2024-10-25T14:00:00Z', user: mockUsers[3] },
    ],
    comments: []
  },
  {
    id: 6,
    title: 'Travel Photography Bucket List',
    content: '# Must-Capture Moments\n\n## Iconic Shots\n- Northern Lights in Iceland\n- Sunrise at Angkor Wat\n- Cherry blossoms in Japan',
    cover_image_url: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=250&fit=crop',
    template_type: 'bucket_list',
    owner_id: 2,
    is_public: false,
    last_edited_at: '2024-11-01T10:00:00Z',
    created_at: '2024-10-20T09:00:00Z',
    updated_at: '2024-11-01T10:00:00Z',
    owner: mockUsers[1],
    collaborators: [
      { id: 13, document_id: 6, user_id: 1, permission_level: 'edit', invited_at: '2024-10-20T09:00:00Z', created_at: '2024-10-20T09:00:00Z', updated_at: '2024-10-20T09:00:00Z', user: mockUsers[0] },
      { id: 14, document_id: 6, user_id: 3, permission_level: 'view', invited_at: '2024-10-20T09:00:00Z', created_at: '2024-10-20T09:00:00Z', updated_at: '2024-10-20T09:00:00Z', user: mockUsers[2] },
      { id: 15, document_id: 6, user_id: 4, permission_level: 'view', invited_at: '2024-10-20T09:00:00Z', created_at: '2024-10-20T09:00:00Z', updated_at: '2024-10-20T09:00:00Z', user: mockUsers[3] },
    ],
    comments: []
  }
];

export function DocumentsProvider({ children }: { children: ReactNode }) {
  const [documents, setDocuments] = useState<DocumentWithCollaborators[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFilter, setSelectedFilter] = useState('all');

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setDocuments(mockDocuments);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredDocuments = documents.filter(doc => {
    switch (selectedFilter) {
      case 'my_docs':
        return doc.owner_id === mockCurrentUser.id;
      case 'shared':
        return doc.owner_id !== mockCurrentUser.id;
      case 'starred':
        return false; // TODO: Implement starred functionality
      case 'trip_planner':
      case 'expense_tracker':
      case 'bucket_list':
        return doc.template_type === selectedFilter;
      default:
        return true;
    }
  });

  return (
    <DocumentsContext.Provider value={{
      documents,
      currentUser: mockCurrentUser,
      loading,
      selectedFilter,
      setSelectedFilter,
      filteredDocuments,
    }}>
      {children}
    </DocumentsContext.Provider>
  );
}

export function useDocuments() {
  const context = useContext(DocumentsContext);
  if (!context) {
    throw new Error('useDocuments must be used within a DocumentsProvider');
  }
  return context;
}
