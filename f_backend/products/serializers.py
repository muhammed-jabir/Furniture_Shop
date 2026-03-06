from rest_framework import serializers
from .models import Category, Product

class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'name']

class ProductSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.all(),
        source='category',
        write_only=True
    )
    image = serializers.ImageField(required=False, allow_null=True)  # Handle null images
    
    class Meta:
        model = Product
        fields = [
            'id', 'name', 'description', 'price',
            'image', 'stock', 'category', 'category_id'
        ]