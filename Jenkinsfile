pipeline {
    agent any

    options {
        timestamps()
        disableConcurrentBuilds()
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    environment {
        CI = 'true'
    }

    stages {

        // 1. Checkout GitHub repository
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        // 2. Verify Node.js and npm
        stage('Verify Node and npm') {
            steps {
                bat '''
                    "C:/Program Files/nodejs/node.exe" --version
                    call "C:/Program Files/nodejs/npm.cmd" --version
                '''
            }
        }

        // 3. Install dependencies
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

        // 4. Lint and test
        stage('Lint and Test') {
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
                                "C:/Program Files/nodejs/node.exe" --check app.js
                                if errorlevel 1 exit /b 1

                                call "C:/Program Files/nodejs/npm.cmd" test
                                if errorlevel 1 exit /b 1
                            '''
                        }
                    }
                }
            }
        }

        // 5. Build frontend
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

        // 6. Deploy frontend to Vercel
        stage('Deploy to Vercel') {
            steps {
                withCredentials([
                    string(
                        credentialsId: 'vercel-deploy-hook',
                        variable: 'VERCEL_DEPLOY_HOOK'
                    )
                ]) {
                    bat '''
                        curl.exe --fail --silent --show-error --request POST "%VERCEL_DEPLOY_HOOK%"
                        if errorlevel 1 exit /b 1
                    '''
                }
            }
        }

        // 7. Deploy backend to Render
        stage('Deploy Backend to Render') {
            steps {
                withCredentials([
                    string(
                        credentialsId: 'render-deploy-hook',
                        variable: 'RENDER_DEPLOY_HOOK'
                    )
                ]) {
                    bat '''
                        curl.exe --fail --silent --show-error --request POST "%RENDER_DEPLOY_HOOK%"
                        if errorlevel 1 exit /b 1
                    '''
                }
            }
        }
    }

    post {

        success {
            echo 'SUCCESS: Tests passed. Vercel frontend and Render backend deployment hooks triggered.'
        }

        failure {
            echo 'FAILED: Check Jenkins console output for errors.'
        }

        always {
            cleanWs(
                cleanWhenNotBuilt: false,
                deleteDirs: true,
                disableDeferredWipeout: true,
                notFailBuild: true
            )
        }
    }
}