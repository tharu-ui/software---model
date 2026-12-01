CSA10 – NODE.JS EXPRESS NOTES APPLICATION WITH DOCKER
Relevant questions: Set 2 Q4, Set 5 Q3, Set 7 Q2, Set 9 Q3, Set 12 Q4.

REQUIREMENTS
- Install Node.js and Docker Desktop.
- Open this folder in Command Prompt or VS Code terminal.

RUN WITHOUT DOCKER
1. npm install
2. npm start
3. Open http://localhost:3000/notes

TEST THE API (PowerShell)
Add a note:
Invoke-RestMethod -Method Post -Uri http://localhost:3000/notes -ContentType "application/json" -Body '{"text":"Revise Docker"}'
List notes:
Invoke-RestMethod http://localhost:3000/notes

RUN WITH DOCKER
1. docker build -t csa10-notes .
2. docker run --name csa10-notes-container -p 3000:3000 csa10-notes
3. In another terminal, test the two API commands above.
4. Stop with Ctrl+C, then run:
   docker rm csa10-notes-container

OPTIONAL DOCKER HUB PUSH
1. docker login
2. docker tag csa10-notes YOUR_DOCKERHUB_USERNAME/csa10-notes:v1
3. docker push YOUR_DOCKERHUB_USERNAME/csa10-notes:v1

NOTES
- Notes are stored in memory, so they disappear when the container is removed.
- The app intentionally uses a simple in-memory list to match the practical question.
- To run unit tests before containerizing: npm install, then npm test.
