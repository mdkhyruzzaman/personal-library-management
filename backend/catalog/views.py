from rest_framework import viewsets
from .models import Author, Category, Book, UserBookStatus
from .serializers import AuthorSerializer, CategorySerializer, BookSerializer, UserBookStatusSerializer


class AuthorViewSet(viewsets.ModelViewSet):
    queryset = Author.objects.all()
    serializer_class = AuthorSerializer


class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer


class BookViewSet(viewsets.ModelViewSet):
    queryset = Book.objects.all()
    serializer_class = BookSerializer


class UserBookStatusViewSet(viewsets.ModelViewSet):
    serializer_class = UserBookStatusSerializer

    def get_queryset(self):
        return UserBookStatus.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)
