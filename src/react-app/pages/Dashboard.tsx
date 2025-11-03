import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Grid, List, Plus, Sparkles, Search, Filter } from 'lucide-react';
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
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  
  // Filter documents based on search query
  const displayedDocuments = searchQuery.trim() === '' 
    ? filteredDocuments 
    : filteredDocuments.filter(doc => 
        doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.description.toLowerCase().includes(searchQuery.toLowerCase())
      );

  const handleNewDocument = () => {
    console.log('Creating new document...');
    // TODO: Implement new document creation
  };

  const handleDocumentClick = (documentId: number) => {
    console.log('Opening document:', documentId);
    // TODO: Navigate to document editor
  };

  // Show welcome animation on first load
  useEffect(() => {
    // This could be expanded with more sophisticated animations
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="text-center"
        >
          <div className="w-16 h-16 bg-primary/90 rounded-2xl flex items-center justify-center mb-5 mx-auto shadow-lg">
            <Sparkles className="h-8 w-8 text-primary-foreground animate-pulse" />
          </div>
          <p className="text-muted-foreground font-medium text-lg">Loading your workspace...</p>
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
          <main className="flex-1 p-6 md:p-8">
            {/* Header */}
            <div className="mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="flex flex-col md:flex-row md:items-center md:justify-between gap-4"
              >
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">
                    Welcome back, {currentUser.name.split(' ')[0]}
                  </h1>
                  <p className="text-muted-foreground">
                    {displayedDocuments.length === 0 
                      ? 'No documents found for this filter'
                      : `${displayedDocuments.length} document${displayedDocuments.length === 1 ? '' : 's'} found`
                    }
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                  {/* Search Bar */}
                  <div className={`relative transition-all duration-200 ${isSearchFocused ? 'w-64' : 'w-48'}`}>
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Search className="h-4 w-4 text-muted-foreground" />
                    </div>
                    <input
                      type="text"
                      placeholder="Search documents..."
                      className="w-full py-2 pl-10 pr-4 rounded-lg bg-muted/80 border border-border focus:ring-2 focus:ring-primary/20 focus:border-primary focus:outline-none transition-all"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onFocus={() => setIsSearchFocused(true)}
                      onBlur={() => setIsSearchFocused(false)}
                    />
                  </div>
                  
                  {/* View Mode Toggle */}
                  <div className="flex items-center bg-muted/80 border rounded-lg p-1 shadow-sm">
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
            <AnimatePresence mode="wait">
              {displayedDocuments.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <div className="bg-muted/50 p-6 rounded-2xl mb-4">
                    <Filter className="h-12 w-12 text-muted-foreground/60" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">No documents found</h3>
                  <p className="text-muted-foreground max-w-md">
                    {searchQuery ? 'Try a different search term or clear your filters' : 'Create your first document to get started'}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key={viewMode}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {viewMode === 'grid' ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                      {displayedDocuments.map((doc) => (
                        <motion.div
                          key={doc.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <DocumentCard
                            document={doc}
                            onClick={() => handleDocumentClick(doc.id)}
                          />
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3">
                      {displayedDocuments.map((doc) => (
                        <motion.div
                          key={doc.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          <DocumentCard
                            document={doc}
                            onClick={() => handleDocumentClick(doc.id)}
                            listView
                          />
                        </motion.div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>
      </div>
    </div>
  );
}
