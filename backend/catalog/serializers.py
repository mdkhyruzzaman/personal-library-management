from rest_framework import serializers
from .models import Author, Category, Book, UserBookStatus


class AuthorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Author
        fields = '__all__'


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = '__all__'


class BookSerializer(serializers.ModelSerializer):
    authors = serializers.PrimaryKeyRelatedField(
        queryset=Author.objects.all(), many=True
    )
    categories = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(), many=True
    )

    class Meta:
        model = Book
        fields = ('id', 'title', 'isbn', 'pages', 'cover_image_url', 'authors', 'categories')

    def to_representation(self, instance):
        representation = super().to_representation(instance)
        representation['authors'] = AuthorSerializer(instance.authors.all(), many=True).data
        representation['categories'] = CategorySerializer(instance.categories.all(), many=True).data
        return representation


class UserBookStatusSerializer(serializers.ModelSerializer):
    book_details = BookSerializer(source='book', read_only=True)

    class Meta:
        model = UserBookStatus
        exclude = ('user',)
