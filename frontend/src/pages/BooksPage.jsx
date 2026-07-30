import { useState, useEffect } from 'react';
import api from '@/api/axios';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { FormInput, FormCheckbox } from '@/components/form';
import { ConfirmDialog } from '@/components/form';
import { validate } from '@/lib/validate';
import { Plus, Pencil, Trash2, Search } from 'lucide-react';

const rules = {
  title: ['required'],
  authors: ['required'],
  categories: ['required'],
};

export default function BooksPage() {
  const [books, setBooks] = useState([]);
  const [allAuthors, setAllAuthors] = useState([]);
  const [allCategories, setAllCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({ title: '', isbn: '', pages: '', cover_image_url: '', authors: [], categories: [] });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchData = async () => {
    try {
      const [bRes, aRes, cRes] = await Promise.all([
        api.get('/api/books/'),
        api.get('/api/authors/'),
        api.get('/api/categories/'),
      ]);
      setBooks(Array.isArray(bRes.data) ? bRes.data : bRes.data.results || []);
      setAllAuthors(Array.isArray(aRes.data) ? aRes.data : aRes.data.results || []);
      setAllCategories(Array.isArray(cRes.data) ? cRes.data : cRes.data.results || []);
    } catch { /* silent */ } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchData(); }, []);

  const filtered = books.filter((b) => b.title?.toLowerCase().includes(search.toLowerCase()));

  const displayNames = (items) => {
    if (!items || !Array.isArray(items) || items.length === 0) return '-';
    return items.map((i) => i.name || i).join(', ');
  };

  const resetForm = () => setForm({ title: '', isbn: '', pages: '', cover_image_url: '', authors: [], categories: [] });

  const openCreate = () => { setEditId(null); resetForm(); setErrors({}); setShowForm(true); };

  const openEdit = (book) => {
    setEditId(book.id);
    const authorIds = (book.authors || []).map((a) => typeof a === 'object' ? a.id : a);
    const categoryIds = (book.categories || []).map((c) => typeof c === 'object' ? c.id : c);
    setForm({ title: book.title || '', isbn: book.isbn || '', pages: book.pages || '', cover_image_url: book.cover_image_url || '', authors: authorIds, categories: categoryIds });
    setErrors({});
    setShowForm(true);
  };

  const toggleItem = (arr, val) => arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val];

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(rules, form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    try {
      const payload = { title: form.title, isbn: form.isbn, pages: form.pages ? Number(form.pages) : null, cover_image_url: form.cover_image_url, authors: form.authors, categories: form.categories };
      if (editId) {
        await api.put(`/api/books/${editId}/`, payload);
      } else {
        await api.post('/api/books/', payload);
      }
      setShowForm(false);
      setEditId(null);
      resetForm();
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
      await api.delete(`/api/books/${deleteTarget.id}/`);
      setDeleteTarget(null);
      await fetchData();
    } catch { /* silent */ }
  };

  if (loading) return <div className="flex items-center justify-center min-h-[50vh] text-muted-foreground">Loading...</div>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Books</h1>
        <Button onClick={openCreate}><Plus className="mr-2 h-4 w-4" /> Add Book</Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input placeholder="Search books by title..." value={search} onChange={(e) => setSearch(e.target.value)} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 pl-10 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Title</TableHead>
                <TableHead>Authors</TableHead>
                <TableHead>Categories</TableHead>
                <TableHead>Pages</TableHead>
                <TableHead>ISBN</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center text-muted-foreground py-8">No books found.</TableCell>
                </TableRow>
              ) : filtered.map((book) => (
                <TableRow key={book.id}>
                  <TableCell className="font-medium">{book.title}</TableCell>
                  <TableCell className="text-muted-foreground">{displayNames(book.authors)}</TableCell>
                  <TableCell className="text-muted-foreground">{displayNames(book.categories)}</TableCell>
                  <TableCell className="text-muted-foreground">{book.pages || '-'}</TableCell>
                  <TableCell className="text-muted-foreground">{book.isbn || '-'}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon" onClick={() => openEdit(book)}><Pencil className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" onClick={() => setDeleteTarget(book)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={showForm} onOpenChange={setShowForm}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editId ? 'Edit Book' : 'New Book'}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FormInput label="Title" required error={errors.title} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Book title" />
              <FormInput label="ISBN" error={errors.isbn} value={form.isbn} onChange={(e) => setForm({ ...form, isbn: e.target.value })} placeholder="978-..." />
              <FormInput label="Pages" error={errors.pages} type="number" min="1" value={form.pages} onChange={(e) => setForm({ ...form, pages: e.target.value })} placeholder="Number of pages" />
              <FormInput label="Cover Image URL" error={errors.cover_image_url} value={form.cover_image_url} onChange={(e) => setForm({ ...form, cover_image_url: e.target.value })} placeholder="https://..." />
            </div>

            <div>
              <label className="text-sm font-medium">Authors <span className="text-destructive">*</span></label>
              {errors.authors && <p className="text-sm text-destructive">{errors.authors}</p>}
              <div className="grid grid-cols-2 gap-2 mt-2 border rounded-md p-3">
                {allAuthors.map((a) => (
                  <FormCheckbox key={a.id} label={a.name} checked={form.authors.includes(a.id)} onCheckedChange={() => setForm({ ...form, authors: toggleItem(form.authors, a.id) })} />
                ))}
                {allAuthors.length === 0 && <p className="text-sm text-muted-foreground col-span-2">No authors available</p>}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium">Categories <span className="text-destructive">*</span></label>
              {errors.categories && <p className="text-sm text-destructive">{errors.categories}</p>}
              <div className="grid grid-cols-2 gap-2 mt-2 border rounded-md p-3">
                {allCategories.map((c) => (
                  <FormCheckbox key={c.id} label={c.name} checked={form.categories.includes(c.id)} onCheckedChange={() => setForm({ ...form, categories: toggleItem(form.categories, c.id) })} />
                ))}
                {allCategories.length === 0 && <p className="text-sm text-muted-foreground col-span-2">No categories available</p>}
              </div>
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
              <Button type="submit">{editId ? 'Update' : 'Create'}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)} title="Delete Book" description={`Are you sure you want to delete "${deleteTarget?.title}"? This cannot be undone.`} onConfirm={handleDelete} />
    </div>
  );
}
