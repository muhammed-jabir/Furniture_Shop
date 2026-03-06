from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework.routers import DefaultRouter
from rest_framework_simplejwt.views import TokenRefreshView

from accounts.views import RegisterView, LoginView, UserProfileView, LogoutView, ChangePasswordView
from products.views import CategoryViewSet, ProductViewSet, FeaturedProductsView
from cart.views import CartViewSet
from orders.views import OrderViewSet

router = DefaultRouter()
router.register(r'categories', CategoryViewSet)
router.register(r'products', ProductViewSet)
router.register(r'cart', CartViewSet, basename='cart')
router.register(r'orders', OrderViewSet, basename='orders')

urlpatterns = [
    path('admin/', admin.site.urls),

    
    # Authentication
    path('accounts/', include('accounts.urls')),
    path('accounts/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),

    
    # Products
    path('api/featured-products/', FeaturedProductsView.as_view(), name='featured_products'),
    
    # API Router
    path('api/', include(router.urls)),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)