# Jenkins image with Node.js 20 and the Docker CLI,
# so the pipeline can run npm and docker commands.
FROM jenkins/jenkins:lts-jdk21

USER root

# Node.js 20
RUN apt-get update \
 && apt-get install -y --no-install-recommends curl ca-certificates gnupg \
 && curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
 && apt-get install -y --no-install-recommends nodejs \
 && rm -rf /var/lib/apt/lists/*

# Docker CLI + buildx plugin (it talks to the host's Docker through the mounted socket)
COPY --from=docker:cli /usr/local/bin/docker /usr/local/bin/docker
COPY --from=docker:cli /usr/local/libexec/docker/cli-plugins/docker-buildx /usr/local/libexec/docker/cli-plugins/docker-buildx

# Install the plugins the pipeline needs
RUN jenkins-plugin-cli --plugins \
    workflow-aggregator \
    git \
    github \
    timestamper \
    pipeline-stage-view
