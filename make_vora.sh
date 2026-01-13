#!/usr/bin/env bash
set -euo pipefail

script_dir="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"

shopt -s nullglob dotglob
paths=("$script_dir"/*)
shopt -u dotglob nullglob

names=()
for p in "${paths[@]}"; do
  names+=("${p##*/}")
done

filtered=()
for n in "${names[@]}"; do
  [[ $n == .* ]] && continue
  [[ $n == vrn-vora-front ]] && continue
  [[ $n == vrn-vora-back ]] && continue
  [[ $n == make_vora.sh ]] && continue
  [[ $n == make_vora.bat ]] && continue
  filtered+=("$n")
done
names=("${filtered[@]}")

# 예시 출력
printf '%s\n' "${names[@]}"

# 필요시 배열 사용: "${names[@]}"


zipfile="$script_dir/vora.zip"
rm -f -- "$zipfile"
(
  cd "$script_dir"
  # -r: 디렉터리 재귀 포함, 파일은 그대로 추가
  zip -r "$zipfile" "${names[@]}"
)
