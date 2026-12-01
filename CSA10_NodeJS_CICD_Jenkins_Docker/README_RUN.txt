CSA10 – CI/CD PIPELINE FOR A CONTAINERIZED NODE.JS APPLICATION
Relevant questions: Set 1 Q4 and Set 11 Q4.

REQUIREMENTS
- Node.js, npm, Git, Docker Desktop and Jenkins installed.
- Jenkins must run under an account that can execute git, npm and docker.
- This sample deploys to a LOCAL TEST CONTAINER. It does not require cloud credentials.

TEST LOCALLY FIRST
1. Open this folder in Command Prompt.
2. Run: npm install
3. Run: npm test
4. Run: docker build -t csa10-cicd-sample:manual .
5. Run: docker run --rm -p 3000:3000 csa10-cicd-sample:manual
6. Open http://localhost:3000/health

JENKINS SETUP
1. Put this project in a GitHub repository and push it.
2. In Jenkins, choose New Item -> Pipeline.
3. Select Pipeline script from SCM.
4. Choose Git, enter your repository URL and branch (usually */main).
5. Set Script Path to Jenkinsfile and save.
6. Click Build Now. Check Console Output for each stage.

AUTOMATIC TRIGGERS
- For a simple local practical, enable Poll SCM in the job configuration (for example, H/5 * * * *).
- A GitHub webhook requires a reachable Jenkins URL and suitable webhook configuration; it is not configured automatically by this ZIP.

IMPORTANT WINDOWS/JENKINS NOTE
The Jenkins service account must have permission to use Docker Desktop. If the docker command works in your own terminal but fails in Jenkins, check the service account, PATH and Docker access. You may need to run Jenkins under a suitable account or use a Jenkins agent configured for Docker.

FAILURE DEMONSTRATION
Temporarily change the expected value in app.test.js so the test fails, commit/push, and run the pipeline. The Build Docker Image and Deploy stages should be skipped because the test stage failed. Restore the test afterwards.

ROLLBACK
Run the previous image tag, for example:
docker rm -f csa10-cicd-test
docker run -d --name csa10-cicd-test -p 3000:3000 csa10-cicd-sample:4
Replace 4 with the previous successful build number.

This is a practical demonstration pipeline, not a production cloud deployment. A cloud deployment would need credentials and a platform-specific deploy stage.
