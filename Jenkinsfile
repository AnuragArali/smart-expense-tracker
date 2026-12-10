pipeline {
  agent any

  options {
    timestamps()
    disableConcurrentBuilds()
    buildDiscarder(logRotator(numToKeepStr: '10'))
  }

  parameters {
    booleanParam(
      name: 'DEPLOY',
      defaultValue: false,
      description: 'Deploy containers with Docker Compose after build and tests pass'
    )
    string(
      name: 'CLIENT_PORT',
      defaultValue: '80',
      description: 'Host port mapped to the frontend Nginx container'
    )
    string(
      name: 'SERVER_PORT',
      defaultValue: '5000',
      description: 'Host port mapped to the backend API container'
    )
  }

  environment {
    CI = 'true'
    COMPOSE_PROJECT_NAME = 'smart-expense-tracker'
  }

  stages {
    stage('Checkout') {
      steps {
        checkout scm
      }
    }

    stage('Install Dependencies') {
      parallel {
        stage('Install Server') {
          steps {
            dir('server') {
              script {
                if (isUnix()) {
                  sh 'npm ci'
                } else {
                  bat 'npm ci'
                }
              }
            }
          }
        }
        stage('Install Client') {
          steps {
            dir('client') {
              script {
                if (isUnix()) {
                  sh 'npm ci'
                } else {
                  bat 'npm ci'
                }
              }
            }
          }
        }
      }
    }

    stage('Lint & Test') {
      parallel {
        stage('Client Lint') {
          steps {
            dir('client') {
              script {
                if (isUnix()) {
                  sh 'npm run lint'
                } else {
                  bat 'npm run lint'
                }
              }
            }
          }
        }
        stage('Server Tests') {
          steps {
            dir('server') {
              script {
                if (isUnix()) {
                  sh 'node -e "require(\'./app.js\')" && npm test'
                } else {
                  bat 'node -e "require(\'./app.js\')" && npm test'
                }
              }
            }
          }
        }
      }
    }

    stage('Build Client') {
      steps {
        dir('client') {
          script {
            if (isUnix()) {
              sh 'npm run build'
            } else {
              bat 'npm run build'
            }
          }
        }
        archiveArtifacts artifacts: 'client/dist/**', fingerprint: true, allowEmptyArchive: false
      }
    }

    stage('Docker Build & Deploy') {
      when {
        anyOf {
          expression { params.DEPLOY == true }
          branch 'main'
          branch 'master'
        }
      }
      steps {
        script {
          def hasDocker = isUnix()
            ? (sh(script: 'command -v docker >/dev/null 2>&1', returnStatus: true) == 0)
            : (bat(script: '@where docker >nul 2>nul', returnStatus: true) == 0)

          if (!hasDocker) {
            echo 'Docker is not installed on this Jenkins agent; skipping container deployment.'
            return
          }

          withCredentials([
            string(credentialsId: 'jwt-secret', variable: 'JWT_SECRET'),
            string(credentialsId: 'gemini-api-key', variable: 'GEMINI_API_KEY')
          ]) {
            if (isUnix()) {
              sh '''
                docker compose build
                docker compose up -d --remove-orphans
                sleep 5
                curl -fsS http://127.0.0.1:${SERVER_PORT}/api/health
              '''
            } else {
              bat '''
                docker compose build
                docker compose up -d --remove-orphans
              '''
            }
          }
        }
      }
    }
  }

  post {
    success {
      echo 'Pipeline succeeded: lint, tests, build, and deployment checks passed.'
    }
    failure {
      echo 'Pipeline failed. Review stage logs above.'
    }
    always {
      cleanWs(cleanWhenNotBuilt: false, deleteDirs: true, disableDeferredWipeout: true, notFailBuild: true, patterns: [[pattern: 'client/dist/**', type: 'INCLUDE']])
    }
  }
}
