pipeline {
  agent any
  tools { nodejs 'node20' }
  triggers { pollSCM('* * * * *') }
  environment { IMAGE = 'fabiha19/react-app' }
  stages {
    stage('Checkout') { steps { checkout scm } }
    stage('Install')  { steps { sh 'npm ci' } }
    stage('Test') {
      steps { sh 'npm run test:ci' }
      post { always { junit 'test-results.xml' } }
    }
    stage('Build Image') {
      steps { sh 'docker build -t $IMAGE:$BUILD_NUMBER -t $IMAGE:latest .' }
    }
    stage('Push') {
      steps {
        withCredentials([usernamePassword(credentialsId: 'dockerhub-creds',
            usernameVariable: 'DH_USER', passwordVariable: 'DH_PASS')]) {
          sh 'echo $DH_PASS | docker login -u $DH_USER --password-stdin'
          sh 'docker push $IMAGE:$BUILD_NUMBER && docker push $IMAGE:latest'
        }
      }
    }
    stage('Deploy') {
      steps {
        sh 'docker rm -f react-live || true'
        sh 'docker run -d --name react-live -p 8084:80 $IMAGE:latest'
      }
    }
  }
}
