import { useState, useRef } from 'react';
import { Upload, FileText, Loader2, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { useAddNote } from '../../hooks/useQueries';
import { useNotify } from '../../components/Feedback/useNotify';
import { useAppStore } from '../../lib/store';
import { ExternalBlob } from '../../backend';

export default function UploadNoteForm() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { selectedClass, selectedSubject } = useAppStore();
  const addNote = useAddNote();
  const { notifySuccess, notifyError } = useNotify();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      notifyError('Please select a PDF file only');
      e.target.value = '';
      return;
    }

    setSelectedFile(file);
    setUploadProgress(0);
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedClass) {
      notifyError('Please select a class first');
      return;
    }

    if (!selectedSubject) {
      notifyError('Please select a subject first');
      return;
    }

    if (!selectedFile) {
      notifyError('Please select a PDF file to upload');
      return;
    }

    try {
      const arrayBuffer = await selectedFile.arrayBuffer();
      const bytes = new Uint8Array(arrayBuffer);
      
      const blob = ExternalBlob.fromBytes(bytes).withUploadProgress((percentage) => {
        setUploadProgress(percentage);
      });

      const noteId = `${selectedSubject}-${Date.now()}`;
      
      await addNote.mutateAsync({
        className: selectedClass,
        subjectName: selectedSubject,
        noteId,
        noteName: selectedFile.name,
        file: blob,
      });

      notifySuccess(`Note "${selectedFile.name}" uploaded successfully!`);
      setSelectedFile(null);
      setUploadProgress(0);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      notifyError('Failed to upload note. Please try again.');
      setUploadProgress(0);
    }
  };

  const isUploading = addNote.isPending;
  const canUpload = selectedClass && selectedSubject && selectedFile && !isUploading;

  return (
    <Card className="shadow-lg border-2 hover:shadow-glow-sm transition-shadow">
      <CardHeader className="bg-gradient-to-br from-secondary/10 to-primary/10 border-b">
        <div className="flex items-center gap-2">
          <div className="bg-secondary/20 p-2 rounded-lg">
            <Upload className="w-5 h-5 text-secondary" />
          </div>
          <div>
            <CardTitle className="text-xl font-display">Upload Notes</CardTitle>
            <CardDescription>Upload PDF notes for students</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        <form onSubmit={handleUpload} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="pdfFile" className="font-medium">Select PDF File</Label>
            <div className="flex flex-col gap-2">
              <Input
                ref={fileInputRef}
                id="pdfFile"
                type="file"
                accept=".pdf,application/pdf"
                onChange={handleFileChange}
                disabled={isUploading}
                className="cursor-pointer"
              />
              {selectedFile && (
                <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                  <FileText className="w-5 h-5 text-secondary" />
                  <span className="text-sm font-medium flex-1 truncate">
                    {selectedFile.name}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                  </span>
                </div>
              )}
            </div>
          </div>

          {isUploading && uploadProgress > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Uploading...</span>
                <span className="font-medium text-primary">{uploadProgress}%</span>
              </div>
              <Progress value={uploadProgress} className="h-2" />
            </div>
          )}

          <div className="bg-muted/50 p-4 rounded-lg space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <div className={`w-2 h-2 rounded-full ${selectedClass ? 'bg-success' : 'bg-muted-foreground'}`} />
              <span className={selectedClass ? 'text-foreground font-medium' : 'text-muted-foreground'}>
                Class: {selectedClass || 'Not selected'}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <div className={`w-2 h-2 rounded-full ${selectedSubject ? 'bg-success' : 'bg-muted-foreground'}`} />
              <span className={selectedSubject ? 'text-foreground font-medium' : 'text-muted-foreground'}>
                Subject: {selectedSubject || 'Not selected'}
              </span>
            </div>
          </div>

          <Button 
            type="submit" 
            disabled={!canUpload}
            className="w-full bg-secondary hover:bg-secondary/90 shadow-md font-medium"
            size="lg"
          >
            {isUploading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Upload className="w-4 h-4 mr-2" />
                Upload PDF Note
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
