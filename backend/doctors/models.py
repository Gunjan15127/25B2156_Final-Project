from django.db import models
from departments.models import Department

class Doctor(models.Model):
    name = models.CharField(max_length=100)
    specialization = models.CharField(max_length=100)
    qualification = models.CharField(max_length=200)
    experience = models.IntegerField()
    consultation_fee = models.IntegerField()
    available = models.BooleanField(default=True)
    image = models.URLField(blank=True)

    department = models.ForeignKey(
        Department,
        on_delete=models.CASCADE,
        related_name="doctors"
    )

    def __str__(self):
        return self.name
# Create your models here.
