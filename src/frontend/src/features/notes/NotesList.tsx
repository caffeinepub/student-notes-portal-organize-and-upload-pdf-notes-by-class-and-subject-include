import { FileText, Download, ExternalLink, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useGetNotes } from '../../hooks/useQueries';
import { useAppStore } from '../../lib/store';
import EmptyState from './EmptyState';

export default function NotesList() {
  const { selectedClass, selectedSubject } = useAppStore();
  const { data: notes, isLoading } = useGetNotes(selectedClass, selectedSubject);

  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleOpenPDF = (url: string) => {
    window.open(url, '_blank');
  };

  const handleDownloadPDF = (url: string, filename: string) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!selectedClass || !selectedSubject) {
    return (
      <Card className="shadow-lg border-2">
        <CardHeader className="bg-gradient-to-br from-primary/5 to-accent/5 border-b">
          <CardTitle className="text-2xl font-display">Available Notes</CardTitle>
          <CardDescription>Select a class and subject to view notes</CardDescription>
        </CardHeader>
        <CardContent className="pt-8">
          <EmptyState
            title="No Selection"
            description="Please select a class and subject from the panels above to view available notes."
          />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="shadow-lg border-2">
      <CardHeader className="bg-gradient-to-br from-primary/5 to-accent/5 border-b">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle className="text-2xl font-display">Available Notes</CardTitle>
            <CardDescription>
              {selectedClass} • {selectedSubject}
            </CardDescription>
          </div>
          {notes && notes.length > 0 && (
            <Badge variant="secondary" className="w-fit">
              {notes.length} {notes.length === 1 ? 'note' : 'notes'}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : notes && notes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {notes.map((note) => {
              const pdfUrl = note.blob.getDirectURL();
              return (
                <Card key={note.id} className="border-2 hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="bg-primary/10 p-2.5 rounded-lg">
                        <FileText className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-sm truncate mb-1" title={note.name}>
                          {note.name}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {formatDate(note.uploadTime)}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="default"
                        className="flex-1 bg-primary hover:bg-primary/90"
                        onClick={() => handleOpenPDF(pdfUrl)}
                      >
                        <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                        Open
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="flex-1"
                        onClick={() => handleDownloadPDF(pdfUrl, note.name)}
                      >
                        <Download className="w-3.5 h-3.5 mr-1.5" />
                        Download
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        ) : (
          <EmptyState
            title="No Notes Yet"
            description={`No notes have been uploaded for ${selectedSubject} in ${selectedClass}. Upload your first note using the form above!`}
          />
        )}
      </CardContent>
    </Card>
  );
}
