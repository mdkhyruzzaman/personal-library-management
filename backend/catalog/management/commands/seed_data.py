from django.core.management.base import BaseCommand
from django.contrib.auth.models import User
from catalog.models import Author, Category, Book, UserBookStatus


class Command(BaseCommand):
    help = 'Seed the database with sample data'

    def handle(self, *args, **options):
        user, _ = User.objects.get_or_create(username='demo', defaults={'email': 'demo@example.com'})
        user.set_password('demo123')
        user.save()

        author1, _ = Author.objects.get_or_create(
            name='J.K. Rowling',
            defaults={'biography': 'British author, best known for the Harry Potter series.'}
        )
        author2, _ = Author.objects.get_or_create(
            name='George R.R. Martin',
            defaults={'biography': 'American novelist and short story writer, author of A Song of Ice and Fire.'}
        )
        author3, _ = Author.objects.get_or_create(
            name='Harper Lee',
            defaults={'biography': 'American novelist widely known for To Kill a Mockingbird.'}
        )

        cat_fiction, _ = Category.objects.get_or_create(name='Fiction')
        cat_fantasy, _ = Category.objects.get_or_create(name='Fantasy')
        cat_classic, _ = Category.objects.get_or_create(name='Classic')

        book1, _ = Book.objects.get_or_create(
            title='Harry Potter and the Philosopher\'s Stone',
            isbn='9780747532699',
            pages=223,
            cover_image_url='https://covers.openlibrary.org/b/id/8231856-L.jpg',
        )
        book1.authors.add(author1)
        book1.categories.add(cat_fiction, cat_fantasy)

        book2, _ = Book.objects.get_or_create(
            title='A Game of Thrones',
            isbn='9780553593716',
            pages=694,
            cover_image_url='https://covers.openlibrary.org/b/id/8560633-L.jpg',
        )
        book2.authors.add(author2)
        book2.categories.add(cat_fiction, cat_fantasy)

        book3, _ = Book.objects.get_or_create(
            title='To Kill a Mockingbird',
            isbn='9780061120084',
            pages=281,
            cover_image_url='https://covers.openlibrary.org/b/id/8229694-L.jpg',
        )
        book3.authors.add(author3)
        book3.categories.add(cat_fiction, cat_classic)

        statuses = [
            UserBookStatus(user=user, book=book1, status='COMPLETED', rating=5, notes='A magical journey!'),
            UserBookStatus(user=user, book=book2, status='READING', rating=4, notes='Winter is coming...'),
            UserBookStatus(user=user, book=book3, status='UNREAD', rating=None, notes='Heard great things.'),
        ]
        for s in statuses:
            UserBookStatus.objects.get_or_create(user=s.user, book=s.book, defaults={
                'status': s.status, 'rating': s.rating, 'notes': s.notes
            })

        self.stdout.write(self.style.SUCCESS('Seed data inserted successfully'))
