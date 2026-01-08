# Maxit Binary: Compressed & Chunked

## What is Maxit?

Maxit is a software tool from the RCSB used to convert PDB files.

It is used in the VORA Backend to convert CIF files into PDB files.

## Why binary only?

Maxit is distributed as source code only, not as an executable.

Therefore, users typically need to compile it manually.

These files are pre-compiled artifacts provided for ease of use.

## Compressed & Chunked

Some files are too large (> 100MB) to push directly to the GitHub repository.

Using GitHub LFS on a Team Plan is not ideal for this use case.

Additionally, these files do not change often.
