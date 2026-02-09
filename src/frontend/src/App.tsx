import { useEffect } from 'react';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import AppLayout from './components/AppLayout';
import ClassManagementPanel from './features/classes/ClassManagementPanel';
import SubjectManagementPanel from './features/subjects/SubjectManagementPanel';
import UploadNoteForm from './features/notes/UploadNoteForm';
import NotesList from './features/notes/NotesList';
import { useEnsureDefaultClasses } from './features/classes/ensureDefaultClasses';

function App() {
  const { ensureClass11Exists } = useEnsureDefaultClasses();

  useEffect(() => {
    ensureClass11Exists();
  }, [ensureClass11Exists]);

  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <AppLayout>
        <div className="container mx-auto px-4 py-8 max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <ClassManagementPanel />
            <SubjectManagementPanel />
            <UploadNoteForm />
          </div>
          <NotesList />
        </div>
      </AppLayout>
      <Toaster />
    </ThemeProvider>
  );
}

export default App;
