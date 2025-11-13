import requests
# import os, json, io, time, aiohttp, asyncio, shutil, logging
# from datetime import datetime
# from concurrent.futures import ThreadPoolExecutor

from django.http import HttpRequest
from django.shortcuts import render, HttpResponse
from django.contrib.auth.decorators import login_required
from django.views.decorators.csrf import csrf_exempt

# from .models import VoraUserSettings

@login_required(login_url='/security/login/')
def vora_molstar_home(request: HttpRequest):
    # user_name = request.user
    # try:
    #     VoraUserSettings.objects.get(user = user_name)
    # except ObjectDoesNotExist as error: # 처음 접속하는 유저는
    #     data = {'user': user_name}  
    #     VoraUserSettings.objects.create(**data) # VoraUserSettings 기본 값을 만들어준다
    return render(request, 'vora/vora_base_molstar.html') 


docking_server_origin = "http://172.16.1.203:8000"
superpose_server_origin = "http://172.16.1.203:8100"

@login_required(login_url='/security/login/')
@csrf_exempt
def docking_post_pka(request: HttpRequest):
    if(request.method != "POST"): return HttpResponse(status=400)

    url = f'{docking_server_origin}/pka'
    body = request.body
    docking_res = requests.post(url, body)

    return __wrap_reponse_to_httpresponse(docking_res)

@login_required(login_url='/security/login/')
@csrf_exempt
def docking_post_smiles_validate(request: HttpRequest):
    if(request.method != "POST"): return HttpResponse(status=400)

    url = f'{docking_server_origin}/smiles/validate'
    body = request.body
    docking_res = requests.post(url, body)

    return __wrap_reponse_to_httpresponse(docking_res)

@login_required(login_url='/security/login/')
@csrf_exempt
def docking_post_3dconformer(request: HttpRequest):
    if(request.method != "POST"): return HttpResponse(status=400)

    url = f'{docking_server_origin}/3dconformer'
    body = request.body
    docking_res = requests.post(url, body)

    return __wrap_reponse_to_httpresponse(docking_res)

@login_required(login_url='/security/login/')
@csrf_exempt
def docking_post_dock(request: HttpRequest):
    if(request.method != "POST"): return HttpResponse(status=400)
    if(request.content_type is None): return HttpResponse(status=400)
    if(not request.content_type.startswith('multipart/form-data')): return HttpResponse(status=400)

    url = f'{docking_server_origin}/dock'
    docking_req_files = {"file": request.FILES.get('file')}
    docking_req_data = {"request": request.POST.get('request')}
    docking_res = requests.post(url, files=docking_req_files, data=docking_req_data)

    return __wrap_reponse_to_httpresponse(docking_res)

@login_required(login_url='/security/login/')
@csrf_exempt
def docking_post_query_db(request: HttpRequest):
    if(request.method != "POST"): return HttpResponse(status=400)

    url = f'{docking_server_origin}/query_db'
    body = request.body
    docking_res = requests.post(url, body)

    return __wrap_reponse_to_httpresponse(docking_res)

@login_required(login_url='/security/login/')
@csrf_exempt
def docking_get_status_job(request: HttpRequest, job_id: str):
    if(request.method != "GET"): return HttpResponse(status=400)

    url = f'{docking_server_origin}/status/{job_id}'
    docking_res = requests.get(url)

    return __wrap_reponse_to_httpresponse(docking_res)

@login_required(login_url='/security/login/')
@csrf_exempt
def docking_get_result_job(request: HttpRequest, job_id: str):
    if(request.method != "GET"): return HttpResponse(status=400)

    url = f'{docking_server_origin}/result/{job_id}'
    docking_res = requests.get(url)

    return __wrap_reponse_to_httpresponse(docking_res)

@login_required(login_url='/security/login/')
@csrf_exempt
def docking_get_download_job_file(request: HttpRequest, job_id: str, filename: str):
    if(request.method != "GET"): return HttpResponse(status=400)

    url = f'{docking_server_origin}/download/{job_id}/{filename}'
    docking_res = requests.get(url)

    return __wrap_reponse_to_httpresponse(docking_res)

def docking_get_health(request: HttpRequest):
    if(request.method != "GET"): return HttpResponse(status=400)

    url = f'{docking_server_origin}/health'
    superpose_res = requests.get(url)

    return __wrap_reponse_to_httpresponse(superpose_res)

@login_required(login_url='/security/login/')
@csrf_exempt
def superpose_post_alignto(request: HttpRequest):
    if(request.method != "POST"): return HttpResponse(status=400)
    if(request.content_type is None): return HttpResponse(status=400)
    if(not request.content_type.startswith('multipart/form-data')): return HttpResponse(status=400)

    url = f'{superpose_server_origin}/alignto'

    reference_file = request.FILES.get('reference')
    mobile_files = request.FILES.getlist('mobiles')

    if not reference_file or not mobile_files:
      return HttpResponse(status=400)

    # Build list of (fieldname, fileobj) tuples so repeated 'mobiles' are sent correctly
    alignto_req_files = [('reference', reference_file)]
    for mf in mobile_files:
      alignto_req_files.append(('mobiles', mf))

    alignto_req_data = {"request": request.POST.get('request')}

    superpose_res = requests.post(url, files=alignto_req_files, data=alignto_req_data)

    return __wrap_reponse_to_httpresponse(superpose_res)


def superpose_get_health(request: HttpRequest):
    if(request.method != "GET"): return HttpResponse(status=400)

    url = f'{superpose_server_origin}/health'
    superpose_res = requests.get(url)

    return __wrap_reponse_to_httpresponse(superpose_res)

################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 
################################################### 


def __wrap_reponse_to_httpresponse(response: requests.Response):
    http_response = HttpResponse(
      response.content,
      status = response.status_code,
      content_type = response.headers.get('Content-Type')
    )

    # Propagate useful headers
    for header in ('Content-Disposition', 'Content-Length', 'Last-Modified', 'ETag'):
      value = response.headers.get(header)
      if value:
        http_response[header] = value
    
    return http_response