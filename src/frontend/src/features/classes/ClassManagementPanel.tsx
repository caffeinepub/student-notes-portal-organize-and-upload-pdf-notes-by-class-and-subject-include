import { useState } from 'react';
import { Plus, GraduationCap, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { useGetAllClasses, useCreateClass } from '../../hooks/useQueries';
import { useNotify } from '../../components/Feedback/useNotify';
import { useAppStore } from '../../lib/store';

export default function ClassManagementPanel() {
  const [newClassName, setNewClassName] = useState('');
  const { data: classes, isLoading } = useGetAllClasses();
  const createClass = useCreateClass();
  const { notifySuccess, notifyError } = useNotify();
  const { selectedClass, setSelectedClass } = useAppStore();

  const handleCreateClass = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newClassName.trim()) {
      notifyError('Please enter a class name');
      return;
    }

    try {
      await createClass.mutateAsync(newClassName.trim());
      notifySuccess(`Class "${newClassName}" created successfully!`);
      setNewClassName('');
    } catch (error) {
      notifyError('Failed to create class. Please try again.');
    }
  };

  return (
    <Card className="shadow-lg border-2 hover:shadow-glow-sm transition-shadow">
      <CardHeader className="bg-gradient-to-br from-primary/10 to-accent/10 border-b">
        <div className="flex items-center gap-2">
          <div className="bg-primary/20 p-2 rounded-lg">
            <GraduationCap className="w-5 h-5 text-primary" />
          </div>
          <div>
            <CardTitle className="text-xl font-display">Classes</CardTitle>
            <CardDescription>Manage your class groups</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-6">
        <form onSubmit={handleCreateClass} className="space-y-4 mb-6">
          <div className="space-y-2">
            <Label htmlFor="className" className="font-medium">Create New Class</Label>
            <div className="flex gap-2">
              <Input
                id="className"
                placeholder="e.g., Class 12"
                value={newClassName}
                onChange={(e) => setNewClassName(e.target.value)}
                disabled={createClass.isPending}
                className="flex-1"
              />
              <Button 
                type="submit" 
                disabled={createClass.isPending || !newClassName.trim()}
                className="bg-primary hover:bg-primary/90 shadow-md"
              >
                {createClass.isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Plus className="w-4 h-4" />
                )}
              </Button>
            </div>
          </div>
        </form>

        <div className="space-y-2">
          <Label className="font-medium">Available Classes</Label>
          {isLoading ? (
            <div className="flex items-center justify-center py-8">
              <Loader2 className="w-6 h-6 animate-spin text-primary" />
            </div>
          ) : classes && classes.length > 0 ? (
            <div className="flex flex-wrap gap-2">
              {classes.map((className) => (
                <Badge
                  key={className}
                  variant={selectedClass === className ? 'default' : 'outline'}
                  className={`cursor-pointer px-4 py-2 text-sm font-medium transition-all ${
                    selectedClass === className
                      ? 'bg-primary text-primary-foreground shadow-md scale-105'
                      : 'hover:bg-primary/10 hover:scale-105'
                  }`}
                  onClick={() => setSelectedClass(className)}
                >
                  {className}
                </Badge>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground py-4 text-center">
              No classes yet. Create your first class above!
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
