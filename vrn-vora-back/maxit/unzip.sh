command -v zip >/dev/null 2>&1 || { echo "install zip"; exit 1; }
command -v unzip >/dev/null 2>&1 || { echo "install unzip"; exit 1; }

zip -F maxit-v11.400-prod.zip --out merged.zip
unzip merged.zip 
rm merged.zip