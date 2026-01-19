from django.urls import path # type: ignore
from . import views

# https://docs.djangoproject.com/en/3.2/topics/http/urls/#how-django-processes-a-request
# 
# >>>>>> ORDER MATTERS! <<<<<<
# 
# Django runs through each URL pattern, in order, 
# and stops at the **first one** that matches the requested URL, 
# matching against path_info.

urlpatterns = [
    # Static HTML
    path('', views.vora_molstar_home, name = 'vora_molstar_home'),

    # Docking Server APIs
    ## POST APIs
    path('api/docking/pka', views.docking_post_pka, name='docking_post_pka'),
    path('api/docking/smiles/validate', views.docking_post_smiles_validate, name='docking_post_smiles_validate'),
    path('api/docking/3dconformer', views.docking_post_3dconformer, name='docking_post_3dconformer'),
    path('api/docking/dock', views.docking_post_dock, name='docking_post_dock'),
    ## GET APIs
    path('api/docking/health', views.docking_get_health, name='docking_get_health'),
    path('api/docking/my-jobs/running', views.docking_get_my_jobs_on_running, name='docking_get_my_jobs_on_running'),
    path('api/docking/my-jobs/on-month/<int:year>/<int:month>', views.docking_get_my_jobs_on_month, name='docking_get_my_jobs_on_month'),
    path('api/docking/my-jobs/<str:job_id>', views.docking_get_my_job, name='docking_get_my_job'),
    path('api/docking/status/<str:job_id>', views.docking_get_status_job, name='docking_get_status_job'),
    path('api/docking/download/<str:job_id>/<path:filename>', views.docking_get_download_job_file, name='docking_get_download_job_file'),

    # Superpose Server APIs
    ## POST APIs
    path('api/superpose/alignto', views.superpose_post_alignto, name='superpose_post_alignto'),
    ## GET APIs
    path('api/superpose/health', views.superpose_get_health, name='superpose_get_health'),

    # Vora Server APIs
    ## POST APIs
    path('api/vora/convert', views.vora_post_convert, name='vora_post_convert'),
    path('api/vora/fmo', views.vora_post_fmo, name='vora_fmo'),
    ## GET APIs
    path('api/vora/health', views.vora_get_health, name='vora_get_health'),
]
