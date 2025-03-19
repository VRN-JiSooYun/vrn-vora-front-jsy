from django.contrib.auth.decorators import login_required
from django.core.exceptions import ObjectDoesNotExist
from django.shortcuts import render, HttpResponse
from django.forms.models import model_to_dict
from django.http import JsonResponse
from django.conf import settings
from django.core.files.storage import FileSystemStorage

from VDE.models import vdeSettings

import os, requests, json, io, time
from datetime import datetime

eps_url = "http://172.16.1.202:8080/prediction"
pka_adjustment_url = "http://172.16.1.203:8000/pka/"
docking_url = "http://172.16.1.203:8000/dock/"
docking_status_url = "http://172.16.1.203:8000/status/"
docking_result_url = "http://172.16.1.203:8000/result/"
smiles_validate_url = "http://172.16.1.203:8000/smiles/validate"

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
    
@login_required(login_url='/security/login/')
def eps(request):
    if (request.method == "POST"):
        userName = request.user
        dateTime = datetime.now().strftime("%Y%m%d_%H%M%S")
        fileName = request.POST.get('fileName')
        sdfFilePath = f'media/vde/{userName}_{fileName}_{dateTime}.sdf'

        SdfData = request.POST.get('SdfData')
        # print(SdfData)
        
        my_file = ''
        with open(sdfFilePath, 'w') as file:
            file.write(SdfData)
        with open(sdfFilePath, 'r') as file:
            my_file = file.read()
        my_file = my_file.replace('\n\n', '\n')
        with open(sdfFilePath, 'w') as file:
            file.write(my_file)

        files = {'ligand': open(sdfFilePath, 'r')}
        res = requests.post(eps_url, files=files)
        info = res.text
        parse = json.loads(info)
        # print(parse)

        pqr_file_path = sdfFilePath.replace(".sdf", '.pqr')
        mol_file_path = sdfFilePath.replace(".sdf", '.mol')
        with open(pqr_file_path, 'w') as file:
            file.write(parse['output_pqr_file'])
        with open(mol_file_path, 'w') as file:
            file.write(parse['input_mol_file'])

        return JsonResponse({
            'output_pqr_file': pqr_file_path,
            'input_mol_file': mol_file_path
                             })

@login_required(login_url='/security/login/')
def pka_adjustment(request):
    if (request.method == "POST"):
        smiles = request.POST.get('smiles')
        ph = request.POST.get('ph')
        payload = {
            "smiles": smiles,
            "ph": ph
        }
        res = requests.post(pka_adjustment_url,
                                 json=payload,
                                 headers={"Content-Type": "application/json"})
        if res.status_code == 200:
            return JsonResponse(res.json())
        else:
            print("Error:", res.status_code, res.json())
            return JsonResponse(res.json())

@login_required(login_url='/security/login/')
def docking(request):
    if (request.method == "POST"):
        d = json.loads(request.body)
        # print(d)

        file_text = d.pop('file')

        d['pka'] = {'auto': False}
        d['user_id'] = 'junkyulee'
        d['protein']['filename'] = d['protein']['filename'].replace('.cif', '.pdb')
        print(d)

        file_content = io.BytesIO(file_text.encode('utf-8'))
        files = {"file": (d['protein']['filename'], file_content, "chemical/x-pdb")}

        print("sending api")
        response = requests.post(docking_url, files=files, data={"request": json.dumps(d)})
        # print(json.dumps(response.json(), indent=4))
        return JsonResponse(response.json(), json_dumps_params={"indent": 4})

@login_required(login_url='/security/login/')
def docking_status(request):
    if (request.method == "POST"):
        job_id = request.POST.get('job_id')
        current_docking_status_url = docking_status_url + job_id
        print("current_docking_status_url:", current_docking_status_url)

        while True:
            response = requests.get(current_docking_status_url)
            print("response:", response.json()['job_status'])
            if response.json()['job_status'] == 'completed':
                result_response = docking_get_result(job_id)
                return JsonResponse(result_response.json(), json_dumps_params={"indent": 4})
            elif response.json()['job_status'] == 'failed':
                return JsonResponse(response.json(), json_dumps_params={"indent": 4})
            elif response.json()['job_status'] == 'running':
                time.sleep(3)

def docking_get_result(job_id):
    current_docking_result_url = docking_result_url + job_id
    return requests.get(current_docking_result_url)

@login_required(login_url='/security/login/')
def smiles_valid_check(request):
    if request.method == 'GET':
        query = request.GET.get('smiles')
        print(query)
        if query:
            params = {"smiles": "C[NH+]1CCC[C@H]1c1cccnc1"}
            response = requests.get(smiles_validate_url, params=params)
            return HttpResponse(status=response.status_code)

    

    

        


