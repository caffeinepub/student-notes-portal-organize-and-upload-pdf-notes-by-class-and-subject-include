import { useState } from 'react';
import { Plus, BookMarked, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { useGetSubjects, useAddSubject } from '../../hooks/useQueries';
import { useNotify } from '../../components/Feedback/useNotify';
import { useAppStore } from '../../lib/store';

export default function SubjectManagementPanel() {
  const [newSubjectName, setNewSubjectName] = useState('');
  const { selectedClass, selectedSubject, setSelectedSubject } = useAppStore();
  const { data: subjects, isLoading } = useGetSubjects(selectedClass);
  const addSubject = useAddSubject();
  const { notifySuccess, notifyError } = useNotify();

  const handleAddSubject = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedClass) {
      notifyError('Please select a class first');
      return;
    }

    if (!newSubjectName.trim()) {
      notifyError('Please enter a subject name');
      return;
    }

    try {
      await addSubject.mutateAsync({
        className: selectedClass,
        subjectName: newSubjectName.trim(),
      });
      notifySuccess(`Subject "${newSubjectName}" added successfully!`);
      setNewSubjectName('');
    } catch (error) {
      notifyError('Failed to add subject. Please try again.');
    }
  };

  return (
    <Card className="shadow-lg border-2 hover:shadow-glow-sm transition-shadow">
      <CardHeader className="bg-gradient-to-br from-accent/10 to-secondary/10 border-b">
        <div className="flex items-center gap-2">
          <div className="bg-accent/20 p-2 rounded-lg">
            <BookMarked className="w-5 h-5 text-accent" />
          </div>
          <div>
            <CardTitle className="text-xl font-display">Subjects</CardTitle>
            <CardDescription>
              {selectedClass ? `Subjects for ${selectedClass}` : 'Select a class first'}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        <form onSubmit={handleAddSubject} className="space-y-4 mb-6">
          <div className="space-y-2">
            <Label htmlFor="subjectName" className="font-medium">Add New Subject</Label>
            <div className="flex gap-2">
              <Input
                id="subjectName"
                placeholder="e.g., Mathematics"
                value={newSubjectName}
                onChange={(e) => setNewSubjectName(e.target.value)}
                disabled={!selectedClass || addSubject.isPending}
                className="flex-1"
              />
              <Button 
                type="submit" 
                disabled={!selectedClass || addSubject.isPending || !newSubjectName.trim()}
                className="bg-accent hover:bg-accent/90 shadow-md"
              >
                {addSubject.isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Plus className="w-4 h-4" />
                )}
              </Button>
            </div>
          </div>
        </form>

        <div className="space-y-2">
          <Label className="font-medium">Available Subjects</Label>
          {!selectedClass ? (
            <p className="text-sm text-muted-foreground py-4 text-center">
              Please select a class to view subjects
            </p>
          ) : isLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-6 h-6 animate-spin text-accent" />
            </div>
          ) : subjects && subjects.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {subjects.map((subject) => (
                <Badge
                  key={subject}
                  variant={selectedSubject === subject ? 'default' : 'outline'}
                  className={`cursor-pointer px-4 py-2 text-sm font-medium transition-all ${
                    selectedSubject === subject
                      ? 'bg-accent text-accent-foreground shadow-md scale-105'
                      : 'hover:bg-accent/10 hover:scale-105'
                  }`}
                  onClick={() => setSelectedSubject(subject)}
                >
                  {subject}
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground py-4 text-center">
              No subjects yet. Add your first subject above!
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
