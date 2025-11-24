import os
import django


# This script can be run with the virtualenv activated:
# python backend/scripts/create_admin.py

if __name__ == '__main__':
    os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'backend.settings')
    django.setup()

    from django.contrib.auth import get_user_model

    User = get_user_model()
    username = os.getenv('DJANGO_ADMIN_USER', 'admin')
    email = os.getenv('DJANGO_ADMIN_EMAIL', 'admin@example.com')
    password = os.getenv('DJANGO_ADMIN_PASSWORD', 'adminpass')

    if User.objects.filter(username=username).exists():
        print(f"User '{username}' already exists")
    else:
        User.objects.create_superuser(username=username, email=email, password=password)
        print(f"Created superuser '{username}'")
