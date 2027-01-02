FROM lipanski/docker-static-website:latest@sha256:438fedd457af7fe1e0800f1dffc97797f437a6e035a5f9c5a9328acb74afaacd

COPY web .
CMD ["/busybox-httpd", "-f", "-v", "-p", "3000"]
