import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

interface NoteEditorProps {
  initialTitle?: string;
  initialBody?: string;
  onSave: (title: string, body: string) => Promise<void>;
  onCancel: () => void;
  isEditing?: boolean;
}

export default function NoteEditor({
  initialTitle = '',
  initialBody = '',
  onSave,
  onCancel,
  isEditing = false,
}: NoteEditorProps) {
  const [title, setTitle] = useState(initialTitle);
  const [body, setBody] = useState(initialBody);
  const [isSaving, setIsSaving] = useState(false);

  const handleSave = async () => {
    if (!title.trim()) return;
    setIsSaving(true);
    try {
      await onSave(title, body);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-4 py-4">
      <div className="space-y-2">
        <Label htmlFor="note-title">Title *</Label>
        <Input
          id="note-title"
          placeholder="Enter note title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={isEditing}
        />
        {isEditing && (
          <p className="text-xs text-muted-foreground">Note: Title cannot be changed when editing</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="note-body">Content</Label>
        <Textarea
          id="note-body"
          placeholder="Write your note here..."
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={10}
          className="resize-none"
        />
      </div>
      <div className="flex gap-2 justify-end">
        <Button variant="outline" onClick={onCancel} disabled={isSaving}>
          Cancel
        </Button>
        <Button onClick={handleSave} disabled={!title.trim() || isSaving}>
          {isSaving ? 'Saving...' : isEditing ? 'Update Note' : 'Create Note'}
        </Button>
      </div>
    </div>
  );
}
