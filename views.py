from django.contrib.auth.decorators import login_required
from django.core.exceptions import ObjectDoesNotExist
from django.shortcuts import render
from django.forms.models import model_to_dict
from django.http import JsonResponse
from django.conf import settings
from django.core.files.storage import FileSystemStorage

from VDE.models import vdeSettings

import os

# Create your views here.
@login_required(login_url='/security/login/')
def vde_home(request):
    user_name = request.user
    try:
        vdeSettings.objects.get(user = user_name)
    except ObjectDoesNotExist as error: # 처음 접속하는 유저는
        data = {'user': user_name}  
        vdeSettings.objects.create(**data) # vdeSetting 기본 값을 만들어준다
    return render(request, 'VDE/vde_home_3.html') # vde_home_3.html을 vde_home.html로 변경 시 같이 vde_home.html로 변경

def vde_home_0(request):
    return render(request, 'VDE/vde_home.html')

def vde_pdb_summary(request):
    return render(request, 'VDE/vde_pdb_summary.html')

def vde_home_cif(request):
    return render(request, 'VDE/vde_home_cif.html')

@login_required(login_url='/security/login/')
def vde_home_4(request):
    return render(request, 'VDE/vde_home_4.html')

@login_required(login_url='/security/login/')
def get_mouse_settings(request):
    # print('get_mouse_settings start!')
    user_name = request.user
    # print("user_name:", user_name)
    mouse_settings = model_to_dict(vdeSettings.objects.get(user=user_name))
    # print("mouse_settings:", mouse_settings)
    return JsonResponse(mouse_settings)

@login_required(login_url='/security/login/')
def change_user_mouse_setting(request):
    print('change_user_mouse_setting start!')
    user_name = request.user
    preset_name = request.POST.get('newPresetName')
    vdeSettings.objects.filter(user=user_name).update(**{'preset_name': preset_name})
    print("db mouse setting changed")
    update_json = {"preset_name": vdeSettings.objects.get(user=user_name).preset_name}
    return JsonResponse(update_json)

@login_required(login_url='/security/login/')
def change_user_rotate_speed_setting(request):
    user_name = request.user
    rotate_speed = request.POST.get('newRotateSpeed')
    vdeSettings.objects.filter(user=user_name).update(**{'rotate_speed': rotate_speed})
    print("db rotate speed setting changed")
    update_json = {"rotate_speed": vdeSettings.objects.get(user=user_name).rotate_speed}
    return JsonResponse(update_json)    

@login_required(login_url='/security/login/')
def change_user_view_quality_setting(request):
    user_name = request.user
    print(request.user)
    print(request.POST.get('newViewQuality'))
    view_quality = request.POST.get('newViewQuality')
    vdeSettings.objects.filter(user=user_name).update(**{'view_quality': view_quality})
    print("db view quality setting changed")
    update_json = {"view_quality": vdeSettings.objects.get(user=user_name).view_quality}
    return JsonResponse(update_json)

@login_required(login_url='/security/login/')
def vde_file_upload(request):
    if request.method == "POST":
        files = request.FILES.getlist('files')
        media_vde_path = os.path.join(settings.MEDIA_ROOT, "VDE")
        fs = FileSystemStorage(location=media_vde_path)
        file_paths = []
        for file in files:
            file_name = fs.save(file.name, file)
            file_paths.append(os.path.join('/media/vde', file_name))
        for file_path in file_paths:
            print('file_paths: ' + file_path)
        return JsonResponse({'file_paths': file_paths})