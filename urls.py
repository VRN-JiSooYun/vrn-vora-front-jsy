from django.urls import path
from VDE.views import *

urlpatterns = [
    path('', vora_molstar_home, name = 'vora_molstar_home'),
    path('0', vde_home_0, name = 'vde-home-0'),
    path('4', vde_home_4, name = 'vde-home-4'),
    path('5', vde_pdb_summary, name = 'vde-pdb-summary'),
    path('cif', vde_home_cif, name = 'vde-home-cif'),
    path('get_mouse_settings', get_mouse_settings, name = 'get-mouse-settings'),
    path('change_user_mouse_setting', change_user_mouse_setting, name = 'change-user-mouse-setting'),
    path('change_user_rotate_speed_setting', change_user_rotate_speed_setting, name = 'change-user-rotate-speed-setting'),
    path('change_user_view_quality_setting', change_user_view_quality_setting, name = 'change-user-view-quality-setting'),
    path('change_user_background_setting', change_user_background_setting, name = 'change-user-background-setting'),
    path('vde_file_upload', vde_file_upload, name='vde-file-upload'),
    path('eps', eps, name='eps'),
    path('pka_adjustment', pka_adjustment, name='pka_adjustment'),
    path('docking', docking, name='docking'),
    path('docking_status', docking_status, name='docking_status'),
    path('smiles_valid_check', smiles_valid_check, name='smiles_valid_check'),
    path('align', align, name='align'),
    path('sleep', sleep, name='sleep'),
]
