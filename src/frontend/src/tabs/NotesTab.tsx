import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, FileText, Trash2, Edit } from 'lucide-react';
import { useNotes } from '../hooks/useQueries';
import NoteEditor from '../components/NoteEditor';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Skeleton } from '@/components/ui/skeleton';
import AnonymousModeHint from '../components/AnonymousModeHint';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function NotesTab() {
  const { notes, isLoading, createNote, updateNote, deleteNote, isDeleting } = useNotes();
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<[string, string] | null>(null);

  const handleCreate = async (title: string, body: string) => {
    await createNote({ title, body });
    setIsCreateOpen(false);
  };

  const handleUpdate = async (title: string, body: string) => {
    await updateNote({ title, body });
    setEditingNote(null);
  };

  const handleDelete = async (title: string) => {
    await deleteNote(title);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
            Notes
          </h2>
          <p className="text-muted-foreground mt-1">Create and manage your notes</p>
        </div>
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogTrigger asChild>
            <Button className="transition-all duration-200 hover:scale-105 hover:shadow-glow">
              <Plus className="h-4 w-4 mr-2" />
              New Note
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Note</DialogTitle>
            </DialogHeader>
            <NoteEditor onSave={handleCreate} onCancel={() => setIsCreateOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      <AnonymousModeHint />

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-3/4" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-20 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : notes.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <FileText className="h-16 w-16 text-muted-foreground mb-4 opacity-50" />
            <h3 className="text-xl font-semibold mb-2">No notes yet</h3>
            <p className="text-muted-foreground text-center mb-6">
              Create your first note to get started organizing your thoughts
            </p>
            <Button onClick={() => setIsCreateOpen(true)} className="transition-all duration-200 hover:scale-105 hover:shadow-glow">
              <Plus className="h-4 w-4 mr-2" />
              Create First Note
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {notes.map(([title, body]) => (
            <Card 
              key={title} 
              className="flex flex-col transition-all duration-300 hover:shadow-glow hover:-translate-y-1 border-primary/20 bg-gradient-to-br from-card to-primary/5 hover:to-primary/10 group"
            >
              <CardHeader>
                <CardTitle className="line-clamp-1 transition-colors duration-200 group-hover:text-primary">
                  {title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <ScrollArea className="h-32">
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap">{body}</p>
                </ScrollArea>
                <div className="flex gap-2 mt-4">
                  <Dialog open={editingNote?.[0] === title} onOpenChange={(open) => !open && setEditingNote(null)}>
                    <DialogTrigger asChild>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => setEditingNote([title, body])} 
                        className="flex-1 transition-all duration-200 hover:scale-105 hover:border-primary hover:text-primary"
                      >
                        <Edit className="h-4 w-4 mr-2" />
                        Edit
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Edit Note</DialogTitle>
                      </DialogHeader>
                      <NoteEditor
                        initialTitle={title}
                        initialBody={body}
                        onSave={handleUpdate}
                        onCancel={() => setEditingNote(null)}
                        isEditing
                      />
                    </DialogContent>
                  </Dialog>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button 
                        variant="destructive" 
                        size="sm"
                        className="transition-all duration-200 hover:scale-105 hover:shadow-md"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Note</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete "{title}"? This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleDelete(title)} disabled={isDeleting}>
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
