import { useState } from 'react';
import { motion } from 'framer-motion';
import { Grid, List, Plus, Sparkles } from 'lucide-react';
import Sidebar from '@/react-app/components/Sidebar';
import TopNavBar from '@/react-app/components/TopNavBar';
import DocumentCard from '@/react-app/components/DocumentCard';
import { useDocuments } from '@/react-app/hooks/useDocuments';

export default function Dashboard() {
  const { 
    currentUser, 
    loading, 
    selectedFilter, 
    setSelectedFilter, 
    filteredDocuments 
  } = useDocuments();
  
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const handleNewDocument = () => {
    console.log('Creating new document...');
    // TODO: Implement new document creation
  };

  const handleDocumentClick = (documentId: number) => {
    console.log('Opening document:', documentId);
    // TODO: Navigate to document editor
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center"
        >
          <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center mb-4 mx-auto">
            <Sparkles className="h-6 w-6 text-primary-foreground animate-pulse" />
          </div>
          <p className="text-muted-foreground font-medium">Loading your documents...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        {/* Sidebar */}
        <Sidebar
          currentUser={currentUser}
          selectedFilter={selectedFilter}
          onFilterChange={setSelectedFilter}
          onNewDocument={handleNewDocument}
          isCollapsed={sidebarCollapsed}
        />

        {/* Main Content */}
        <div className="flex-1 flex flex-col min-h-screen">
          <TopNavBar
            currentUser={currentUser}
            onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)}
          />

          {/* Dashboard Content */}
          <main className="flex-1 p-6">
            {/* Header */}
            <div className="mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between"
              >
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">
                    Welcome back, {currentUser.name.split(' ')[0]}
                  </h1>
                  <p className="text-muted-foreground">
                    {filteredDocuments.length === 0 
                      ? 'No documents found for this filter'
                      : `${filteredDocuments.length} document${filteredDocuments.length === 1 ? '' : 's'} found`
                    }
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  {/* View Mode Toggle */}
                  <div className="flex items-center bg-muted/80 border rounded-lg p-1">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 rounded-md transition-all ${viewMode === 'grid' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:bg-muted'}`}>
                      <Grid className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 rounded-md transition-all ${viewMode === 'list' ? 'bg-primary text-primary-foreground shadow-sm' : 'text-muted-foreground hover:bg-muted'}`}>
                      <List className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Quick New Document */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleNewDocument}
                    className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-medium shadow-lg hover:shadow-xl transition-all duration-200"
                  >
                    <Plus className="h-4 w-4" />
                    New Document
                  </motion.button>
                </div>
              </motion.div>
            </div>

            {/* Documents Grid/List */}
            {filteredDocuments.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-16"
              >
                <div className="w-24 h-24 bg-muted rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Plus className="h-12 w-12 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  No documents yet
                </h3>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  Start your travel planning journey by creating your first document. 
                  Choose from our templates or start from scratch.
                </p>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleNewDocument}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-medium shadow-lg hover:shadow-xl transition-all duration-200"
                >
                  <Plus className="h-5 w-5" />
                  Create Your First Document
                </motion.button>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ staggerChildren: 0.1 }}
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6'
                    : 'space-y-4'
                }
              >
                {filteredDocuments.map((document, index) => (
                  <motion.div
                    key={document.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <DocumentCard
                      document={document}
                      onClick={() => handleDocumentClick(document.id)}
                    />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
