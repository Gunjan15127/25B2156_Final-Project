from django.db import models
from doctors.models import Doctor

class Appointment(models.Model):

    STATUS_CHOICES = [
        ("Pending","Pending"),
        ("Confirmed","Confirmed"),
        ("Cancelled","Cancelled")
    ]

    patient_name=models.CharField(max_length=100)

    email=models.EmailField()

    phone=models.CharField(max_length=15)

    doctor=models.ForeignKey(Doctor,on_delete=models.CASCADE)

    appointment_date=models.DateField()

    appointment_time=models.TimeField()

    reason=models.TextField()

    status=models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="Pending"
    )

    created_at=models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.patient_name