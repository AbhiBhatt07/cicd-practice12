# cicd-practice12

A simple Node.js (Express) app with a Jenkins CI/CD pipeline.
Every push to `main` is tested, built into a Docker image and deployed on its own.

## App

| Endpoint | Response |
|---|---|
| `GET /` | welcome message + build version |
| `GET /health` | `{ "status": "ok" }` |
| `GET /api/add?a=2&b=3` | `{ "result": 5 }` |

```bash
npm install
npm test      # run tests
npm start     # http://localhost:3000
```

## Pipeline (`Jenkinsfile`)

`Checkout → Install → Test → Build Docker Image → Deploy → Health Check`

- Jenkins checks GitHub every 2 minutes (`pollSCM`). A new commit starts the pipeline on its own.
- If a test fails, the pipeline stops and the old version keeps running.
- Deploy replaces the old container with the new one on port **3000**.

## Run Jenkins locally (needs Docker Desktop)

```bash
cd jenkins
docker compose up -d --build
docker exec jenkins cat /var/jenkins_home/secrets/initialAdminPassword
```

1. Open http://localhost:8080 and paste the password.
2. Choose **Install suggested plugins**, then create an admin user.
3. **New Item** → name `cicd-practice12` → **Pipeline** → OK.
4. Under **Pipeline**: Definition = *Pipeline script from SCM*, SCM = *Git*,
   Repository URL = `https://github.com/AbhiBhatt07/cicd-practice12.git`,
   Branch = `*/main`, Script Path = `Jenkinsfile`. Save.
5. Click **Build Now** once. After that, every push to `main` deploys on its own.
6. Open http://localhost:3000. You should see the app.

## Instant deploy with a webhook (optional)

Polling waits up to 2 minutes. For instant builds, GitHub has to reach Jenkins,
which needs a public URL (for example `ngrok http 8080`):

1. In the job, tick **GitHub hook trigger for GITScm polling**.
2. GitHub repo → Settings → Webhooks → Add webhook →
   Payload URL `https://<public-url>/github-webhook/`, content type `application/json`.
