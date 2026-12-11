pipeline {
    agent any

    environment {
        SERVICE   = 'valeplus-site'
        IMAGE     = 'valeplus-site'
        STACK_DIR = '/opt/stack'
    }

    parameters {
        booleanParam(name: 'DEPLOY', defaultValue: true,
            description: 'Desmarque para só gerar a imagem, sem trocar o container em produção')
    }

    options {
        disableConcurrentBuilds()
        timeout(time: 20, unit: 'MINUTES')
    }

    stages {
        stage('Clonar Site') {
            steps {
                git branch: 'main',
                    credentialsId: 'github-sumulaplus',
                    url: 'https://github.com/sumulaplus/valeplus-site.git'
            }
        }

        stage('Validar Ambiente') {
            steps {
                sh '''
                    set -e
                    docker version --format 'Docker {{.Server.Version}}'
                    docker compose version
                    test -f ${STACK_DIR}/docker-compose.yml
                '''
            }
        }

        stage('Build Imagem') {
            steps {
                sh '''
                    set -e
                    docker build \
                        -t ${IMAGE}:${BUILD_NUMBER} \
                        -t ${IMAGE}:latest .
                '''
            }
        }

        stage('Deploy') {
            when { expression { params.DEPLOY } }
            steps {
                sh '''
                    set -eu
                    cd ${STACK_DIR}

                    VALEPLUS_SITE_TAG=${BUILD_NUMBER} \
                        docker compose up -d --no-deps ${SERVICE}

                    echo "Aguardando o container ficar saudável..."
                    for i in $(seq 1 12); do
                        STATUS=$(docker inspect -f '{{.State.Health.Status}}' ${SERVICE} 2>/dev/null || echo "inexistente")
                        if [ "$STATUS" = "healthy" ]; then
                            echo "Deploy concluído: ${IMAGE}:${BUILD_NUMBER}"
                            exit 0
                        fi
                        if [ "$STATUS" = "unhealthy" ] || [ "$STATUS" = "inexistente" ]; then
                            break
                        fi
                        sleep 5
                    done

                    echo "ERRO: o container não ficou saudável (status=$STATUS)"
                    docker logs --tail 100 ${SERVICE} || true
                    exit 1
                '''
            }
        }

        stage('Limpeza') {
            when { expression { params.DEPLOY } }
            steps {
                sh 'docker image prune -f || true'
            }
        }
    }

    post {
        success { echo 'Site da Vale Plus Tecnologia implantado com sucesso.' }
        failure { echo 'Falha na pipeline. Verifique os logs da etapa que apresentou erro.' }
    }
}
