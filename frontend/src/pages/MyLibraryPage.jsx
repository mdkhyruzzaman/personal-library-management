import { useState, useEffect } from 'react';
import api from '@/api/axios';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { FormInput, FormSelect } from '@/components/form';
import { ConfirmDialog } from '@/components/form';
import { validate } from '@/lib/validate';
import { Plus, Pencil, Trash2, Search } from 'lucide-react';

const STATUS_OPTIONS = [
  { value: 'UNREAD', label: 'Unread' },
  { value: 'READING', label: 'Reading' },
  { value: 'COMPLETED', label: 'Completed' },
  { value: 'ABANDONED', label: 'Abandoned' },
];

const rules = {
  book: ['required'],
  status: ['required'],
};

export default function MyLibraryPage() {
  const [items, setItems] = useState([]);
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ book: '', status: 'want_to_read', rating: 0 });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchData = async () => {
    try {
      const [libRes, booksRes] = await Promise.all([
        api.get('/api/my-library/'),
        api.get('/api/books/'),
      ]);
      setItems(Array.isArray(libRes.data) ? libRes.data : libRes.data.results || []);
      setBooks(Array.isArray(booksRes.data) ? booksRes.data : booksRes.data.results || []);
    } catch { /* silent */ } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const filtered = items.filter((item) =>
    item.book_details?.title?.toLowerCase().includes(search.toLowerCase()) ||
    item.status?.toLowerCase().includes(search.toLowerCase())
  );

  const bookTitle = (id) => books.find((b) => b.id === id)?.title || id;

  const statusBadge = (status) => {
    const colors = { UNREAD: 'bg-slate-100 text-slate-800', READING: 'bg-yellow-100 text-yellow-800', COMPLETED: 'bg-green-100 text-green-800', ABANDONED: 'bg-red-100 text-red-800' };
    return <Badge className={colors[status] || ''}>{status}</Badge>;
  };

  const openCreate = () => { setEditId(null); setForm({ book: '', status: 'UNREAD', rating: '0' }); setErrors({}); setShowForm(true); };

  const openEdit = (item) => {
    setEditId(item.id);
    setForm({ book: String(item.book || ''), status: item.status || 'UNREAD', rating: String(item.rating || 0) });
    setErrors({});
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(rules, form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    try {
      const payload = { book: Number(form.book), status: form.status, rating: Number(form.rating || 0) };
      if (editId) {
        await api.patch(`/api/my-library/${editId}/`, payload);
      } else {
        await api.post('/api/my-library/', payload);
      }
      setShowForm(false);
      setEditId(null);
      await fetchData();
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
      await api.delete(`/api/my-library/${deleteTarget.id}/`);
      setDeleteTarget(null);
      await fetchData();
    } catch { /* silent */ }
  };

  if (loading) return <div className="flex items-center justify-center min-h-[50vh] text-muted-foreground">Loading...</div>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">My Library</h1>
        <Button onClick={openCreate}><Plus className="mr-2 h-4 w-4" /> Add to Library</Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input placeholder="Search your library..." value={search} onChange={(e) => setSearch(e.target.value)} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 pl-10 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Book</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={4} className="text-center text-muted-foreground py-8">No library entries found.</TableCell>
                </TableRow>
              ) : filtered.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.book_details?.title || bookTitle(item.book)}</TableCell>
                  <TableCell>{statusBadge(item.status)}</TableCell>
                  <TableCell className="text-muted-foreground">{item.rating}/5</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" onClick={() => openEdit(item)}><Pencil className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" onClick={() => setDeleteTarget(item)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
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
            <DialogTitle>{editId ? 'Edit Entry' : 'Add to Library'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <FormSelect label="Book" required error={errors.book} placeholder="Select a book" value={form.book} onValueChange={(v) => setForm({ ...form, book: v })} options={books.map((b) => ({ value: b.id, label: b.title }))} />
            <FormSelect label="Status" required error={errors.status} value={form.status} onValueChange={(v) => setForm({ ...form, status: v })} options={STATUS_OPTIONS} />
            <FormInput label="Rating" error={errors.rating} type="number" min="0" max="5" value={form.rating} onChange={(e) => setForm({ ...form, rating: e.target.value })} placeholder="0-5" />
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
              <Button type="submit">{editId ? 'Update' : 'Create'}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)} title="Remove from Library" description="Are you sure you want to remove this book from your library?" onConfirm={handleDelete} />
    </div>
  );
}
