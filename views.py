from django.contrib.auth.decorators import login_required
from django.core.exceptions import ObjectDoesNotExist
from django.shortcuts import render, HttpResponse
from django.forms.models import model_to_dict
from django.http import JsonResponse
from django.conf import settings
from django.core.files.storage import FileSystemStorage

from VDE.models import vdeSettings

import os, requests, json, io, time, aiohttp, asyncio, shutil
from datetime import datetime
from concurrent.futures import ThreadPoolExecutor

media_back_path = os.path.join(settings.MEDIA_ROOT, "VDE") # back용
media_front_path = '/media/VDE' # front용

esp_server_url = "http://172.16.1.202"
docking_server_url = "http://172.16.1.203"

esp_port = ":8080/"
docking_port = ":8000/"
align_port = ":8100/"

esp_base_url = esp_server_url + esp_port
docking_base_url = docking_server_url + docking_port
align_base_url = docking_server_url + align_port

esp_url = esp_base_url + 'prediction'
pka_adjustment_url = docking_base_url + "pka/"
docking_url = docking_base_url + "dock/"
docking_status_url = docking_base_url + "status/"
docking_result_url = docking_base_url + "result/"
smiles_validate_url = docking_base_url + "smiles/validate/"
align_url = align_base_url + "alignto"

@login_required(login_url='/security/login/')
def vora_molstar_home(request):
    user_name = request.user
    try:
        vdeSettings.objects.get(user = user_name)
    except ObjectDoesNotExist as error: # 처음 접속하는 유저는
        data = {'user': user_name}  
        vdeSettings.objects.create(**data) # vdeSetting 기본 값을 만들어준다
    return render(request, 'vde/vora_base_molstar.html') # vde_home_3.html을 vde_home.html로 변경 시 같이 vde_home.html로 변경

# Create your views here.
@login_required(login_url='/security/login/')
def vde_home(request):
    user_name = request.user
    try:
        vdeSettings.objects.get(user = user_name)
    except ObjectDoesNotExist as error: # 처음 접속하는 유저는
        data = {'user': user_name}  
        vdeSettings.objects.create(**data) # vdeSetting 기본 값을 만들어준다
    return render(request, 'vde/vde_home_3.html') # vde_home_3.html을 vde_home.html로 변경 시 같이 vde_home.html로 변경

def vde_home_0(request):
    return render(request, 'vde/vde_home.html')

def vde_pdb_summary(request):
    return render(request, 'vde/vde_pdb_summary.html')

def vde_home_cif(request):
    return render(request, 'vde/vde_home_cif.html')

@login_required(login_url='/security/login/')
def vde_home_4(request):
    return render(request, 'vde/vde_home_4.html')

@login_required(login_url='/security/login/')
def get_mouse_settings(request):
    # print('get_mouse_settings start!')
    user_name = request.user
    # print("user_name:", user_name)
    mouse_settings = model_to_dict(vdeSettings.objects.get(user=user_name))
    # print("mouse_settings:", mouse_settings)
    return JsonResponse(mouse_settings, json_dumps_params={"indent": 4})
 
@login_required(login_url='/security/login/')
def change_user_mouse_setting(request):
    user_name = request.user
    preset_name = request.POST.get('newPresetName')
    vdeSettings.objects.filter(user=user_name).update(**{'preset_name': preset_name})
    print("db mouse setting changed")
    update_json = {"preset_name": vdeSettings.objects.get(user=user_name).preset_name}
    return JsonResponse(update_json, json_dumps_params={"indent": 4})

@login_required(login_url='/security/login/')
def change_user_rotate_speed_setting(request):
    user_name = request.user
    rotate_speed = request.POST.get('newRotateSpeed')
    vdeSettings.objects.filter(user=user_name).update(**{'rotate_speed': rotate_speed})
    print("db rotate speed setting changed")
    update_json = {"rotate_speed": vdeSettings.objects.get(user=user_name).rotate_speed}
    return JsonResponse(update_json, json_dumps_params={"indent": 4})

@login_required(login_url='/security/login/')
def change_user_view_quality_setting(request):
    user_name = request.user
    # print(request.user)
    # print(request.POST.get('newViewQuality'))
    view_quality = request.POST.get('newViewQuality')
    vdeSettings.objects.filter(user=user_name).update(**{'view_quality': view_quality})
    print("db view quality setting changed")
    update_json = {"view_quality": vdeSettings.objects.get(user=user_name).view_quality}
    return JsonResponse(update_json, json_dumps_params={"indent": 4})

@login_required(login_url='/security/login/')
def change_user_background_setting(request):
    user_name = request.user
    # print(request.user)
    # print(request.POST.get('newBackgroundColor'))
    background_color = request.POST.get('newBackgroundColor')
    vdeSettings.objects.filter(user=user_name).update(**{'background_color': background_color})
    print("db background color setting changed")
    update_json = {"background_color": vdeSettings.objects.get(user=user_name).background_color}
    return JsonResponse(update_json, json_dumps_params={"indent": 4})

@login_required(login_url='/security/login/')
def vde_file_upload(request):
    if request.method == "POST":
        files = request.FILES.getlist('files')
        fs = FileSystemStorage(location=media_back_path)
        file_paths = []
        for file in files:
            file_name = fs.save(file.name, file)
            file_paths.append(os.path.join(media_front_path, file_name))
        # for file_path in file_paths:
        #     print('file_paths: ' + file_path)
        return JsonResponse({'file_paths': file_paths}, json_dumps_params={"indent": 4})
    
@login_required(login_url='/security/login/')
def eps(request):
    if (request.method == "POST"):
        # front에서 변수 받아서
        userEmail = request.user
        userName = f'{userEmail}'.replace('@voronoi.io', '')
        # dateTime = datetime.now().strftime("%Y%m%d_%H%M%S")
        fileName = request.POST.get('fileName')
        sdf_data = request.POST.get('SdfData')

        # 파일 이름 설정
        sdf_file_name = f'{userName}_{fileName}.sdf'
        pqr_file_name = sdf_file_name.replace(".sdf", '.pqr')
        mol_file_name = sdf_file_name.replace(".sdf", '.mol')
        
        old_sdf_back_path = os.path.join(media_back_path, sdf_file_name)

        # sdf만 저장 한 뒤
        with open(old_sdf_back_path, 'w') as file:
            file.write(sdf_data)
        my_file = ""
        with open(old_sdf_back_path, 'r') as file:
            my_file = file.read()
        if os.name == 'nt': # Windows
            my_file = my_file.replace('\n\n', '\n')
        with open(old_sdf_back_path, 'w') as file:
            file.write(my_file)

        # api 보낸 후 res 받아서
        parse = ''
        with open(old_sdf_back_path, 'r') as f:
            my_file = {'ligand': f}
            res = requests.post(esp_url, files=my_file)
            parse = json.loads(res.text)

        # pid에 맞춰 폴더 생성하고
        dir_path = os.path.join(media_back_path, f'esp_result/{parse["pid"]}/')
        os.makedirs(dir_path, exist_ok=True)
        print(dir_path)

        new_sdf_back_path = os.path.join(dir_path, sdf_file_name)
        shutil.move(old_sdf_back_path, new_sdf_back_path)
        pqr_back_path = os.path.join(dir_path, pqr_file_name)
        mol_back_path = os.path.join(dir_path, mol_file_name)
        with open(pqr_back_path, 'w') as file:
            file.write(parse['output_pqr_file'])
        with open(mol_back_path, 'w') as file:
            file.write(parse['input_mol_file'])

        esp_result_front_path = os.path.join(media_front_path, f'esp_result/{parse["pid"]}/')
        pqr_front_path = os.path.join(esp_result_front_path, pqr_file_name)
        mol_front_path = os.path.join(esp_result_front_path, mol_file_name)

        return JsonResponse({
            'output_pqr_file': pqr_front_path,
            'input_mol_file': mol_front_path
                             }, json_dumps_params={"indent": 4})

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
            return JsonResponse(res.json(), json_dumps_params={"indent": 4})
        else:
            print("Error:", res.status_code, res.json())
            return JsonResponse(res.json(), json_dumps_params={"indent": 4})

@login_required(login_url='/security/login/')
def docking(request):
    if (request.method == "POST"):
        d = json.loads(request.body)
        # print(d)

        file_text = d.pop('file')

        d['pka'] = {'auto': False}
        userEmail = request.user
        userName = f'{userEmail}'.replace('@voronoi.io', '')
        d['user_id'] = userName
        d['protein']['filename'] = d['protein']['filename'].replace('.cif', '.pdb')
        print(d)

        file_content = io.BytesIO(file_text.encode('utf-8'))
        files = {"file": (d['protein']['filename'], file_content, "chemical/x-pdb")}

        print("sending api")
        response = requests.post(docking_url, files=files, data={"request": json.dumps(d)}) 
        job_id = response.json()['job_id']
        docking_file_path = os.path.join(media_back_path, f'docking_result/{job_id}')
        os.mkdir(docking_file_path)
        return JsonResponse(response.json(), json_dumps_params={"indent": 4})

@login_required(login_url='/security/login/')
def docking_status(request):
    if request.method == "POST":
        job_id = request.POST.get('job_id')
        current_docking_status_url = docking_status_url + job_id
        print("current_docking_status_url:", current_docking_status_url)

        while True:
            response = requests.get(current_docking_status_url)
            print("response:", response.json()['job_status'])
            if response.json()['job_status'] == 'completed':
                result_response = docking_get_result(job_id)
                save_docking_result(result_response.json())
                return JsonResponse(result_response.json(), json_dumps_params={"indent": 4})
            elif response.json()['job_status'] == 'failed':
                return JsonResponse(response.json(), json_dumps_params={"indent": 4})
            elif response.json()['job_status'] == 'running':
                time.sleep(2)

def docking_get_result(job_id):
    current_docking_result_url = docking_result_url + job_id
    return requests.get(current_docking_result_url)

def download_file(url, path):
    response = requests.get(url)
    if response.status_code == 200:
        with open(path, 'wb') as f:
            f.write(response.content)
        return True
    return False

def save_docking_result(result_json):
    # job id로 경로 만들어서
    docking_result_path = os.path.join(media_back_path, 'docking_result')
    job_id = result_json['job_id']
    job_path = os.path.join(docking_result_path, job_id)
    
    # 결과 텍스트 저장 후
    j_path = f"{job_path}/result_json.json"
    with open(j_path, "w") as json_file:
        json.dump(result_json, json_file)

    # 결과 sdf 파일 폴더 생성
    docked_sdf_path = os.path.join(job_path, 'docked_sdf')
    os.mkdir(docked_sdf_path)
    # 결과 pdb 파일 폴더 생성
    complex_pdb_path = os.path.join(job_path, 'complex_pdb')
    os.mkdir(complex_pdb_path)

    # 
    urls = []
    paths = []

    protein_url = result_json['job_result']['protein']
    protein_file = protein_url.rsplit('/', 1)[-1]
    protein_file_path = os.path.join(job_path, protein_file)
    urls.append(protein_url)
    paths.append(protein_file_path)

    ligands = result_json['job_result']['ligands']
    for ligand in ligands:
        pdb_url = ligand['complex_pdb']
        pdb_file = pdb_url.rsplit('/', 1)[-1]
        pdb_file_path = os.path.join(complex_pdb_path, pdb_file)
        urls.append(pdb_url)
        paths.append(pdb_file_path)

        for ligand_result in ligand['results']:
            sdf_url = ligand_result['docked_sdf']
            sdf_file = sdf_url.rsplit('/', 1)[-1]
            sdf_file_path = os.path.join(docked_sdf_path, sdf_file)
            urls.append(sdf_url)
            paths.append(sdf_file_path)

    with ThreadPoolExecutor(max_workers=20) as executor:
        for url, path in zip(urls, paths):
            executor.submit(download_file, url, path)

@login_required(login_url='/security/login/')
def smiles_valid_check(request):
    if request.method == 'POST':
        smiles = request.POST.get('smiles')
        print("smiles:", smiles)
        if smiles:
            smiles_json = {"smiles": smiles}
            response = requests.post(smiles_validate_url, json=smiles_json)
            return HttpResponse(status=response.status_code)
        
def change2file_from(name, text, mode):
    text_io = io.BytesIO(text.encode('utf-8'))
    if mode == "pdb":
        return (name, text_io, "chemical/x-pdb")
    
@login_required(login_url='/security/login/')
def align(request):
    if request.method == 'POST':
        d = json.loads(request.body)
        reference_dict = d['reference'] # {"reference": {"name": "6lub.pdb", "content": "text"}, "mobiles": [("1m17.pdb", "text1"), ("1m14.pdb", "text2")]}
        mobiles = d['mobiles'] 
        # print("reference_dict:", reference_dict)
        # print("mobiles:", mobiles)

        data = {
            'method': 'align', # ['align', 'super', 'cealign']
            'return_format': 'pdb' # ['pdb', 'cif']
        }

        reference_name = reference_dict['name'].replace('.cif', '.pdb')
        ref_file = change2file_from(reference_name, reference_dict['content'], 'pdb')
        files = [("reference",  ref_file)]
        for mobile in mobiles:
            mobile_name = mobile[0].replace('.cif', '.pdb')
            mobile_content = mobile[1]
            mobile_file = change2file_from(mobile_name, mobile_content, 'pdb')
            files.append(('mobiles', mobile_file)) 
        response = requests.post(align_url, files=files, data={'request': json.dumps(data)})
        
        # respose ex) {'job_id': '3406997b-fb2b-414a-83d0-9479210894f2', 'method': 'align', 'return_format': 'cif', 'reference': 'http://172.16.1.203:8100/download/3406997b-fb2b-414a-83d0-9479210894f2/6lub.pdb', 'mobiles': ['http://172.16.1.203:8100/download/3406997b-fb2b-414a-83d0-9479210894f2/1m17.cif']}
        result_json = response.json()
        align_result_path = os.path.join(media_back_path, 'align_result')
        job_id = result_json['job_id']
        job_path = os.path.join(align_result_path, job_id)
        os.makedirs(job_path, exist_ok=True)

        # 결과 텍스트 저장 후
        j_path = f"{job_path}/result_json.json"
        with open(j_path, "w") as json_file:
            json.dump(result_json, json_file)

        # 결과 reference 파일 폴더 생성
        # reference_path = os.path.join(job_path, 'reference')
        # os.makedirs(reference_path, exist_ok=True)
        # 결과 mobiles 파일 폴더 생성
        mobiles_path = os.path.join(job_path, 'mobiles')
        os.makedirs(mobiles_path, exist_ok=True)

        mobiles_url = result_json['mobiles']
        mobiles_paths = []
        for m_url in mobiles_url:
            m_name = m_url.rsplit('/', 1)[-1]
            m_path = os.path.join(mobiles_path, m_name)
            mobiles_paths.append(m_path)
        
        with ThreadPoolExecutor(max_workers=20) as executor:
            for m_url, m_path in zip(mobiles_url, mobiles_paths):
                # m_name = m_url.rsplit('/', 1)[-1]
                # m_path = os.path.join(mobiles_path, m_name)
                executor.submit(download_file, m_url, m_path)

        align_back_path = os.path.join(media_front_path, 'align_result', job_id, 'mobiles')
        result_json['mobiles'] = [os.path.join(align_back_path, m_url.rsplit('/', 1)[-1]) for m_url in mobiles_url]
        print("result_json.mobiles:", result_json['mobiles'])
        return JsonResponse(result_json, json_dumps_params={"indent": 4})
def sleep(request):
    print("sleep")
    time.sleep(0.1)
    return JsonResponse({"bool": True}, json_dumps_params={"indent": 4})


    

        


