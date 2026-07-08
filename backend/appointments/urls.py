from django.urls import path
from .views import AppointmentCreate

urlpatterns = [
    path('', AppointmentCreate.as_view()),
]