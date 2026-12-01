CSA10 – MULTI-STAGE DOCKER BUILD FOR A REACT APPLICATION
Relevant question: Set 4 Q2.

REQUIREMENTS
- Install Node.js/npm and Docker Desktop.
- Open this folder in a terminal.

BUILD AND RUN THE MULTI-STAGE IMAGE
1. docker build -t csa10-react-multistage:v1 .
2. docker run --name csa10-react -p 8080:80 csa10-react-multistage:v1
3. Open http://localhost:8080
4. Stop with Ctrl+C; in another terminal run docker rm csa10-react.

COMPARE WITH THE SINGLE-STAGE DEVELOPMENT IMAGE
1. docker build -f Dockerfile.single-stage -t csa10-react-single:v1 .
2. Run: docker images
3. Compare the IMAGE SIZE values for csa10-react-single and csa10-react-multistage.
The multi-stage final image contains only the built static files and Nginx, not Node.js, npm or development dependencies.

DOCKER HUB
1. docker login
2. docker tag csa10-react-multistage:v1 YOUR_DOCKERHUB_USERNAME/csa10-react:v1
3. docker push YOUR_DOCKERHUB_USERNAME/csa10-react:v1
4. docker pull YOUR_DOCKERHUB_USERNAME/csa10-react:v1
5. docker run --rm -p 8080:80 YOUR_DOCKERHUB_USERNAME/csa10-react:v1

Use your own Docker Hub username in place of the placeholder.
