pipeline {
    agent any

    tools{
	nodejs 'nodejs'
	}
	stages {
        stage('Build') {
            steps {
                echo 'Building application...'
                sh 'npm install'
            }
        }

        stage('Test') {
            steps {
                echo 'Testing application...'
                sh 'node --check src/index.js'
            }
        }

        stage('Image') {
            steps {
                echo 'Building Docker image...'
                sh 'docker build -t swastikasingh2025-spec/sample-app:v3 .'
            }
        }

        stage('Deploy') {
            steps {
                echo 'Deploying application...'
                sh 'docker rm -f m3-app || true'
                sh 'docker run -d --name m3-app -p 3003:3000 swastikasingh2025-spec/sample-app:v3'
            }
        }
    }
}
