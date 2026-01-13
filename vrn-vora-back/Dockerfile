#################################################### STAGE: SERVER 
FROM oven/bun:latest AS server-base
WORKDIR /app

COPY . .
RUN bun run build

#################################################### MAIN IMAGE
FROM ubuntu:24.04 AS runtime
WORKDIR /app

# set timezone to UTC when Voronoi becomes global-big-tech
ENV TZ=Asia/Seoul

# install openbabel 3.1.1
RUN apt update && apt upgrade -y && apt install -y build-essential openbabel

# copy maxit version 11.400-prod (require `GLIBC_2.38', so ubuntu 24.04 is needed)
COPY ./maxit/maxit-v11.400-prod /app/maxit
ENV RCSBROOT="/app/maxit"
ENV PATH="$RCSBROOT/bin:$PATH"

# copy bun server
COPY --from=server-base /app/server /app/server

ENTRYPOINT [ "/app/server" ]
