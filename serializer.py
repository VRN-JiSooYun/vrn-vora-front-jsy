from rest_framework import serializers
from VDE.models import *

class vdeSettings_Serializer(serializers.ModelSerializer):
    class Meta:
        model = vdeSettings
        fields = [
            "user",
            "preset_index",
            "rotate_speed",
            "background_color"
        ]