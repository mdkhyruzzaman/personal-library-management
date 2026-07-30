import { useState, useEffect } from 'react';
import api from '@/api/axios';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { BookOpen, Users, Layers, Library, Search } from 'lucide-react';

export default function DashboardPage() {
  const [books, setBooks] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [categories, setCategories] = useState([]);
  const [library, setLibrary] = useState([]);
  const [activeTab, setActiveTab] = useState('books');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [bRes, aRes, cRes, lRes] = await Promise.all([
          api.get('/api/books/'),
          api.get('/api/authors/'),
          api.get('/api/categories/'),
          api.get('/api/my-library/'),
        ]);
        setBooks(Array.isArray(bRes.data) ? bRes.data : bRes.data.results || []);
        setAuthors(Array.isArray(aRes.data) ? aRes.data : aRes.data.results || []);
        setCategories(Array.isArray(cRes.data) ? cRes.data : cRes.data.results || []);
        setLibrary(Array.isArray(lRes.data) ? lRes.data : lRes.data.results || []);
      } catch { /* silent */ } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const filteredBooks = books.filter((b) => b.title?.toLowerCase().includes(search.toLowerCase()));
  const filteredAuthors = authors.filter((a) => a.name?.toLowerCase().includes(search.toLowerCase()));
  const filteredCategories = categories.filter((c) => c.name?.toLowerCase().includes(search.toLowerCase()));
  const filteredLibrary = library.filter((i) => i.book_details?.title?.toLowerCase().includes(search.toLowerCase()));

  const tabs = [
    { key: 'books', label: 'Books', icon: BookOpen, count: books.length },
    { key: 'authors', label: 'Authors', icon: Users, count: authors.length },
    { key: 'categories', label: 'Categories', icon: Layers, count: categories.length },
    { key: 'library', label: 'My Library', icon: Library, count: library.length },
  ];

  const displayNames = (items) => {
    if (!items || !Array.isArray(items) || items.length === 0) return '-';
    return items.map((i) => i.name || i).join(', ');
  };

  if (loading) return <div className="flex items-center justify-center min-h-[50vh] text-muted-foreground">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      <h1 className="text-3xl font-bold">Dashboard</h1>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <Card
              key={tab.key}
              className={`cursor-pointer transition-all hover:shadow-md ${isActive ? 'ring-2 ring-primary' : ''}`}
              onClick={() => { setActiveTab(tab.key); setSearch(''); }}
            >
              <CardContent className="flex items-center gap-4 p-4">
                <div className={`p-3 rounded-lg ${isActive ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{tab.count}</p>
                  <p className="text-sm text-muted-foreground">{tab.label}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder={`Search ${activeTab}...`} value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
      </div>

      {activeTab === 'books' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredBooks.length === 0 ? (
            <p className="col-span-full text-center text-muted-foreground py-8">No books found.</p>
          ) : filteredBooks.map((book) => (
            <Card key={book.id} className="overflow-hidden hover:shadow-md transition">
              {book.cover_image_url && (
                <img src={book.cover_image_url} alt={book.title} className="w-full h-48 object-cover" />
              )}
              <CardContent className="p-4">
                <h3 className="font-semibold text-lg leading-tight mb-1">{book.title}</h3>
                <p className="text-sm text-muted-foreground mb-2">{displayNames(book.authors)}</p>
                <div className="flex flex-wrap gap-1">
                  {book.categories?.map((c) => (
                    <Badge key={c.id || c} variant="secondary" className="text-xs">{c.name || c}</Badge>
                  ))}
                </div>
                {book.pages && <p className="text-xs text-muted-foreground mt-2">{book.pages} pages</p>}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'authors' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredAuthors.length === 0 ? (
            <p className="col-span-full text-center text-muted-foreground py-8">No authors found.</p>
          ) : filteredAuthors.map((author) => (
            <Card key={author.id} className="hover:shadow-md transition">
              <CardContent className="p-4">
                <h3 className="font-semibold text-lg">{author.name}</h3>
                {author.bio && <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{author.bio}</p>}
                {author.birth_date && <p className="text-xs text-muted-foreground mt-2">Born: {author.birth_date}</p>}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'categories' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredCategories.length === 0 ? (
            <p className="col-span-full text-center text-muted-foreground py-8">No categories found.</p>
          ) : filteredCategories.map((cat) => (
            <Card key={cat.id} className="hover:shadow-md transition">
              <CardContent className="p-4">
                <h3 className="font-semibold text-lg">{cat.name}</h3>
                {cat.description && <p className="text-sm text-muted-foreground mt-1">{cat.description}</p>}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {activeTab === 'library' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredLibrary.length === 0 ? (
            <p className="col-span-full text-center text-muted-foreground py-8">No library entries found.</p>
          ) : filteredLibrary.map((item) => (
            <Card key={item.id} className="overflow-hidden hover:shadow-md transition">
              {item.book_details?.cover_image_url && (
                <img src={item.book_details.cover_image_url} alt={item.book_details.title} className="w-full h-40 object-cover" />
              )}
              <CardContent className="p-4">
                <h3 className="font-semibold leading-tight mb-1">{item.book_details?.title || 'Unknown Book'}</h3>
                <Badge className={
                  item.status === 'COMPLETED' ? 'bg-green-100 text-green-800' :
                  item.status === 'READING' ? 'bg-yellow-100 text-yellow-800' :
                  item.status === 'ABANDONED' ? 'bg-red-100 text-red-800' :
                  'bg-slate-100 text-slate-800'
                }>
                  {item.status}
                </Badge>
                {item.rating > 0 && <p className="text-sm text-muted-foreground mt-2">Rating: {item.rating}/5</p>}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
