import { useState, useEffect } from 'react';
import api from '@/api/axios';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { FormInput } from '@/components/form';
import { ConfirmDialog } from '@/components/form';
import { validate } from '@/lib/validate';
import { Plus, Pencil, Trash2, Search } from 'lucide-react';

const rules = {
  name: ['required'],
};

export default function AuthorsPage() {
  const [authors, setAuthors] = useState([]);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ name: '', bio: '', birth_date: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchAuthors = async () => {
    try {
      const { data } = await api.get('/api/authors/');
      setAuthors(Array.isArray(data) ? data : data.results || []);
    } catch { /* silent */ } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAuthors(); }, []);

  const filtered = authors.filter((a) =>
    a.name?.toLowerCase().includes(search.toLowerCase())
  );

  const openCreate = () => {
    setEditId(null);
    setForm({ name: '', bio: '', birth_date: '' });
    setErrors({});
    setShowForm(true);
  };

  const openEdit = (author) => {
    setEditId(author.id);
    setForm({ name: author.name || '', bio: author.bio || '', birth_date: author.birth_date || '' });
    setErrors({});
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(rules, form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    try {
      if (editId) {
        await api.patch(`/api/authors/${editId}/`, form);
      } else {
        await api.post('/api/authors/', form);
      }
      setShowForm(false);
      setEditId(null);
      await fetchAuthors();
    } catch (err) {
      if (err.response?.data) {
        const serverErrors = {};
        for (const [k, v] of Object.entries(err.response.data)) {
          serverErrors[k] = Array.isArray(v) ? v[0] : v;
        }
        setErrors(serverErrors);
      }
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await api.delete(`/api/authors/${deleteTarget.id}/`);
      setDeleteTarget(null);
      await fetchAuthors();
    } catch { /* silent */ }
  };

  if (loading) return <div className="flex items-center justify-center min-h-[50vh] text-muted-foreground">Loading...</div>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Authors</h1>
        <Button onClick={openCreate}><Plus className="mr-2 h-4 w-4" /> Add Author</Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search authors..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Bio</TableHead>
                <TableHead>Birth Date</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center text-muted-foreground py-8">No authors found.</TableCell>
                </TableRow>
              ) : filtered.map((author) => (
                <TableRow key={author.id}>
                  <TableCell className="font-medium">{author.name}</TableCell>
                  <TableCell className="text-muted-foreground max-w-[200px] truncate">{author.bio || '-'}</TableCell>
                  <TableCell className="text-muted-foreground">{author.birth_date || '-'}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" onClick={() => openEdit(author)}><Pencil className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" onClick={() => setDeleteTarget(author)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{editId ? 'Edit Author' : 'New Author'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <FormInput label="Name" required error={errors.name} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Author name" />
            <FormInput label="Bio" error={errors.bio} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} placeholder="Short biography" />
            <FormInput label="Birth Date" error={errors.birth_date} type="date" value={form.birth_date} onChange={(e) => setForm({ ...form, birth_date: e.target.value })} />
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
              <Button type="submit">{editId ? 'Update' : 'Create'}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)} title="Delete Author" description={`Are you sure you want to delete "${deleteTarget?.name}"? This cannot be undone.`} onConfirm={handleDelete} />
    </div>
  );
}
