from django.urls import path
from .views import DoctorList

urlpatterns = [
    path('', DoctorList.as_view()),
]