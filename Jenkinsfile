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

    stage('Verify Node and npm') {
      steps {
        bat '''
          "C:/Program Files/nodejs/node.exe" --version
          call "C:/Program Files/nodejs/npm.cmd" --version
        '''
      }
    }

    stage('Install Dependencies') {
      parallel {

        stage('Install Server') {
          steps {
            dir('server') {
              bat 'call "C:/Program Files/nodejs/npm.cmd" ci'
            }
          }
        }

        stage('Install Client') {
          steps {
            dir('client') {
              bat 'call "C:/Program Files/nodejs/npm.cmd" ci'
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
              bat 'call "C:/Program Files/nodejs/npm.cmd" run lint'
            }
          }
        }

        stage('Server Tests') {
          steps {
            dir('server') {
              bat '''
                "C:/Program Files/nodejs/node.exe" -e "require('./app.js')"
                if errorlevel 1 exit /b 1

                call "C:/Program Files/nodejs/npm.cmd" test
              '''
            }
          }
        }
      }
    }

    stage('Build Client') {
      steps {
        dir('client') {
          bat 'call "C:/Program Files/nodejs/npm.cmd" run build'
        }

        archiveArtifacts(
          artifacts: 'client/dist/**',
          fingerprint: true,
          allowEmptyArchive: false
        )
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
          def hasDocker = bat(
            script: '@where docker >nul 2>nul',
            returnStatus: true
          ) == 0

          if (!hasDocker) {
            echo 'Docker is not installed on this Jenkins agent; skipping container deployment.'
            return
          }

          withCredentials([
            string(credentialsId: 'jwt-secret', variable: 'JWT_SECRET'),
            string(credentialsId: 'gemini-api-key', variable: 'GEMINI_API_KEY')
          ]) {
            bat '''
              docker compose build
              if errorlevel 1 exit /b 1

              docker compose up -d --remove-orphans
              if errorlevel 1 exit /b 1
            '''
          }
        }
      }
    }
  }

  post {
    success {
      echo 'Pipeline succeeded: dependencies, lint, tests, and frontend build passed.'
    }

    failure {
      echo 'Pipeline failed. Review stage logs above.'
    }

    always {
      cleanWs(
        cleanWhenNotBuilt: false,
        deleteDirs: true,
        disableDeferredWipeout: true,
        notFailBuild: true,
        patterns: [
          [pattern: 'client/dist/**', type: 'INCLUDE']
        ]
      )
    }
  }
}