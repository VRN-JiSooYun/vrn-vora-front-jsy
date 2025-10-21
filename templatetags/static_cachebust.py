# your_app/templatetags/custom_static.py

import time
from django import template
from django.templatetags.static import static

register = template.Library()

@register.simple_tag
def static_cachebust(path: str) -> str:
    """
    정적 파일 경로에 현재 시간을 유닉스 타임스탬프로 쿼리 파라미터를 추가합니다.
    예: /static/index.js?t=1678886400
    """
    # 1. 현재 유닉스 타임스탬프(초)를 정수로 가져옵니다.
    timestamp = int(time.time() / 30)
    
    # 2. Django의 기본 static 함수를 사용하여 기본 URL을 가져옵니다.
    static_path = static(path)
    
    # 3. 타임스탬프를 쿼리 파라미터로 추가합니다.
    return f"{static_path}?t={timestamp}"