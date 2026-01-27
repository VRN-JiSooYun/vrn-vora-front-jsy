from typing import Callable, Any, TypeVar, Union, Optional, cast
from datetime import datetime, timezone
import json

from functools import wraps
import requests

from django.http import HttpRequest, HttpResponse, JsonResponse
from django.shortcuts import render
from django.contrib.auth.decorators import login_required
from django.views.decorators.csrf import csrf_exempt

# from .models import VoraUserSettings

@login_required(login_url='/security/login/')
def vora_molstar_home(request: HttpRequest):
    return render(request, 'vora/vora_base_molstar.html') 

vora_server_origin = "http://172.16.1.182:20261"
docking_server_origin = "http://172.16.1.203:8000"
superpose_server_origin = "http://172.16.1.203:8100"

# 제네릭 타입을 선언하여 원래 뷰 함수의 타입을 보존합니다.
F = TypeVar('F', bound=Callable[..., Any])

def api_login_required(view_func: F) -> F:
    @wraps(view_func)
    def _wrapped_view(request: HttpRequest, *args: Any, **kwargs: Any) -> JsonResponse:
        if not request.user.is_authenticated: # type: ignore
            return JsonResponse(
                data={'error': 'Authentication required'},
                status=401
            )
        
        return view_func(request, *args, **kwargs)
    
    return cast(F, _wrapped_view)

################################################### 
##############        DOCKING       ############### 
################################################### 

@api_login_required
@csrf_exempt
def docking_post_pka(request: HttpRequest):
    if(request.method != "POST"): return HttpResponse(status=405)

    url = f'{docking_server_origin}/pka'
    body = request.body
    docking_res = requests.post(url, body)

    return __wrap_reponse_to_httpresponse(docking_res)

@api_login_required
@csrf_exempt
def docking_post_smiles_validate(request: HttpRequest):
    if(request.method != "POST"): return HttpResponse(status=405)

    url = f'{docking_server_origin}/smiles/validate'
    body = request.body
    docking_res = requests.post(url, body)

    return __wrap_reponse_to_httpresponse(docking_res)

@api_login_required
@csrf_exempt
def docking_post_3dconformer(request: HttpRequest):
    if(request.method != "POST"): return HttpResponse(status=405)

    url = f'{docking_server_origin}/3dconformer'
    body = request.body
    docking_res = requests.post(url, body)

    return __wrap_reponse_to_httpresponse(docking_res)

@api_login_required
@csrf_exempt
def docking_post_dock(request: HttpRequest):
    if(request.method != "POST"): return HttpResponse(status=405)
    if(request.content_type is None): return HttpResponse(status=400)
    if(not request.content_type.startswith('multipart/form-data')): return HttpResponse(status=400)

    req_temp = json.loads(request.POST.get('request')) # type: ignore 
    req_temp["user_id"] = request.user.username # type: ignore

    url = f'{docking_server_origin}/dock'
    docking_req_files = {"file": request.FILES.get('file')}
    docking_req_data = {"request": json.dumps(req_temp)}
    docking_res = requests.post(url, files=docking_req_files, data=docking_req_data) # type: ignore

    return __wrap_reponse_to_httpresponse(docking_res)

def docking_query_db(
        sql: str,
        params: dict[str, Union[str, int]],
        limit: Optional[int] = None,
        offset: Optional[int] = None,
        ):
    """
    param 사용할 때는 sql에 :paramName 형태로 사용

    params 없을때는 빈 obj === {}

    결과 값은 SQL query에 따라 달라짐
    
    PostgreSQL 문법을 따름
    """
    url = f'{docking_server_origin}/query_db'

    body: dict[str, Any] = {
        "sql": sql,
        "params": params,
    }
    if limit is not None:
        body["limit"] = limit
    if offset is not None:
        body["offset"] = offset

    docking_res = requests.post(url, json=body) 

    return __wrap_reponse_to_httpresponse(docking_res)

@api_login_required
@csrf_exempt
def docking_get_my_job(request: HttpRequest, job_id: str):
    if(request.method != "GET"): return HttpResponse(status=400)

    return docking_query_db(
        sql = "SELECT docking_jobs.*, proteins.original_pdb, proteins.prepared_pdb FROM docking_jobs JOIN proteins on docking_jobs.id = proteins.docking_job_id WHERE user_id = :uid and docking_jobs.id = :jid",
        params = { "uid": request.user.username, "jid": job_id }, # type: ignore
        limit = 1,
        offset = 0,
    )

@api_login_required
@csrf_exempt
def docking_get_my_jobs_on_running(request: HttpRequest):
    if(request.method != "GET"): return HttpResponse(status=400)

    return docking_query_db(
        sql = "SELECT id, name, created_at, status FROM docking_jobs WHERE user_id = :uid AND status NOT IN ('failed', 'completed') AND created_at >= now() - interval '7 days'",
        params = { "uid": request.user.username } # type: ignore
    )

# @api_login_required
@csrf_exempt
def docking_get_my_jobs_on_month(request: HttpRequest, year: int, month: int):
    if(request.method != "GET"): return HttpResponse(status=400)

    first_of_month = datetime(year=year, month=month, day=1)
    if month == 12:
      first_of_next_month = datetime(year=year + 1, month=1, day=1)
    else:
      first_of_next_month = datetime(year=year, month=month + 1, day=1)

    return docking_query_db(
        sql = "SELECT id, name, created_at, ended_at, status, result FROM docking_jobs WHERE user_id = :uid AND created_at >= :sd AND created_at < :ed ORDER BY created_at DESC",
        params = { 
          "uid": request.user.username, # type: ignore
          "sd": first_of_month.astimezone(timezone.utc).isoformat(), 
          "ed": first_of_next_month.astimezone(timezone.utc).isoformat()
        }
    )

@api_login_required
@csrf_exempt
def docking_get_status_job(request: HttpRequest, job_id: str):
    if(request.method != "GET"): return HttpResponse(status=400)

    url = f'{docking_server_origin}/status/{job_id}'
    docking_res = requests.get(url)

    return __wrap_reponse_to_httpresponse(docking_res)

@api_login_required
@csrf_exempt
def docking_get_download_job_file(request: HttpRequest, job_id: str, filename: str):
    if(request.method != "GET"): return HttpResponse(status=400)

    url = f'{docking_server_origin}/download/{job_id}/{filename}'
    docking_res = requests.get(url)

    return __wrap_reponse_to_httpresponse(docking_res)

@csrf_exempt
def docking_get_health(request: HttpRequest):
    if request.method != "GET": return HttpResponse(status=400)

    url = f'{docking_server_origin}/health'
    try:
        health_res = requests.get(url)
        return __wrap_reponse_to_httpresponse(health_res)
    except requests.exceptions.Timeout:
        return JsonResponse({"error": "Request timed out"}, status=504)
    except requests.exceptions.ConnectionError:
        return JsonResponse({"error": "Unable to connect to server"}, status=503)
    except requests.exceptions.HTTPError as e:
        return JsonResponse({"error": f"HTTP error occurred: {str(e)}"}, status=502)
    except requests.exceptions.RequestException as e:
        return JsonResponse({"error": f"Other request error: {str(e)}"}, status=500)

################################################### 
##############       SUPERPOSE      ############### 
################################################### 

@api_login_required
@csrf_exempt
def superpose_post_alignto(request: HttpRequest):
    if(request.method != "POST"): return HttpResponse(status=405)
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

@csrf_exempt
def superpose_get_health(request: HttpRequest):
    if request.method != "GET": return HttpResponse(status=400)

    url = f'{superpose_server_origin}/health'
    try:
        health_res = requests.get(url)
        return __wrap_reponse_to_httpresponse(health_res)
    except requests.exceptions.Timeout:
        return JsonResponse({"error": "Request timed out"}, status=504)
    except requests.exceptions.ConnectionError:
        return JsonResponse({"error": "Unable to connect to server"}, status=503)
    except requests.exceptions.HTTPError as e:
        return JsonResponse({"error": f"HTTP error occurred: {str(e)}"}, status=502)
    except requests.exceptions.RequestException as e:
        return JsonResponse({"error": f"Other request error: {str(e)}"}, status=500)

################################################### 
##############         VORA         ############### 
################################################### 

@api_login_required
@csrf_exempt
def vora_post_convert(request: HttpRequest):
    if(request.method != "POST"): return HttpResponse(status=405)
    if(request.content_type is None): return HttpResponse(status=400)
    if(not request.content_type.startswith('multipart/form-data')): return HttpResponse(status=400)

    url = f'{vora_server_origin}/api/convert'

    input_file = request.FILES.get('inputFile')
    if not input_file:
        return HttpResponse(status=400)
    
    input_type = request.POST.get('inputType')
    output_type = request.POST.get('outputType')

    req_data = { 'inputType': input_type, 'outputType': output_type }
    req_files = [('inputFile', input_file)]

    convert_res = requests.post(url, files=req_files, data=req_data)

    return __wrap_reponse_to_httpresponse(convert_res)

@api_login_required
@csrf_exempt
def vora_post_fmo(request: HttpRequest):
    if request.method != "POST": return HttpResponse(status=405)
    if request.content_type is None: return HttpResponse(status=400)
    if not request.content_type.startswith('multipart/form-data'): return HttpResponse(status=400)

    url = f'{vora_server_origin}/api/fmo'

    pdb_file = request.FILES.get('pdb_file')
    sdf_file = request.FILES.get('sdf_file')

    formdict = request.POST.dict()

    req_files = [
        (field, file)
        for field, file in (("pdb_file", pdb_file), ("sdf_file", sdf_file))
        if file is not None
    ]

    res = requests.post(url, files=req_files, data=formdict)
    
    return __wrap_reponse_to_httpresponse(res)

@csrf_exempt
def vora_get_health(request: HttpRequest):
    if(request.method != "GET"): return HttpResponse(status=400)

    url = f'{vora_server_origin}/api/health'
    try:
        health_res = requests.get(url)
        return __wrap_reponse_to_httpresponse(health_res)
    except requests.exceptions.Timeout:
        return JsonResponse({"error": "Request timed out"}, status=504)
    except requests.exceptions.ConnectionError:
        return JsonResponse({"error": "Unable to connect to server"}, status=503)
    except requests.exceptions.HTTPError as e:
        return JsonResponse({"error": f"HTTP error occurred: {str(e)}"}, status=502)
    except requests.exceptions.RequestException as e:
        return JsonResponse({"error": f"Other request error: {str(e)}"}, status=500)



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