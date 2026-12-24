pipeline {
    agent any

    // Check GitHub every 2 minutes. If there is a new commit, the pipeline runs on its own.
    // (Once a public webhook is set up, this can be removed.)
    triggers {
        pollSCM('H/2 * * * *')
    }

    options {
        timestamps()
        disableConcurrentBuilds()
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    environment {
        IMAGE_NAME     = 'cicd-practice12'
        CONTAINER_NAME = 'cicd-practice12-app'
        APP_PORT       = '3000'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                sh 'git log -1 --oneline'
            }
        }

        stage('Install') {
            steps {
                sh 'node --version && npm --version'
                sh 'npm ci'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh '''
                    docker build \
                      --build-arg APP_VERSION=${BUILD_NUMBER} \
                      -t ${IMAGE_NAME}:${BUILD_NUMBER} \
                      -t ${IMAGE_NAME}:latest .
                '''
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                    docker rm -f ${CONTAINER_NAME} || true
                    docker run -d \
                      --name ${CONTAINER_NAME} \
                      --restart unless-stopped \
                      -p ${APP_PORT}:3000 \
                      ${IMAGE_NAME}:${BUILD_NUMBER}
                '''
            }
        }

        stage('Health Check') {
            steps {
                sh '''
                    for i in 1 2 3 4 5 6 7 8 9 10; do
                      if docker exec ${CONTAINER_NAME} wget -qO- http://localhost:3000/health; then
                        echo ""
                        echo "App is healthy"
                        exit 0
                      fi
                      echo "Waiting for app... ($i)"
                      sleep 3
                    done
                    echo "App did not become healthy"
                    docker logs ${CONTAINER_NAME}
                    exit 1
                '''
            }
        }
    }

    post {
        success {
            echo "Deployed build #${BUILD_NUMBER} -> http://localhost:${APP_PORT}"
            // Remove old images that are no longer used
            sh 'docker image prune -f || true'
        }
        failure {
            echo 'Pipeline failed. Check the stage logs above.'
        }
    }
}
