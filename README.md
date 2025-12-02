# Simple Calculator

This is a small, responsive calculator web app with a modern design.

Files:

- `index.html` — main page
- `styles.css` — styling
- `script.js` — calculator logic

Run:

1. Open `d:\DevOps\Assignment#4\index.html` in your browser. In PowerShell you can run:

```powershell
Start-Process -FilePath "d:\DevOps\Assignment#4\index.html"
```

2. Or open the file from any file explorer.

Features:

- Basic operations: + − × ÷
- Decimal support, percent, sign toggle, backspace, clear
- Keyboard support (numbers, + - \* /, Enter, Backspace, Esc, .)

If you'd like, I can add history persistence, theming, or an installer.

## Docker (local)

Build and run the image locally (PowerShell):

```powershell
Set-Location -Path 'd:\DevOps\Assignment#4'
docker --version
# Remove old container if present
$c = docker ps -a -q -f name=simple-calc; if ($c) { docker rm -f simple-calc }
docker build -t simple-calc:local .
docker run -d -p 8080:80 --name simple-calc simple-calc:local
# open in browser
Start-Process -FilePath "http://localhost:8080"
```

Or use `docker-compose`:

```powershell
Set-Location -Path 'd:\DevOps\Assignment#4'
docker-compose up --build
```

The app will be served on `http://localhost:8080`.

## Kubernetes

There are example manifests in `k8s/`:

- `k8s/namespace.yaml` — namespace `simple-calc`
- `k8s/deployment.yaml` — Deployment (image `simple-calc:local`)
- `k8s/service.yaml` — Service exposing port 80
- `k8s/ingress.yaml` — Ingress with host `simple-calc.local`

Notes:

- If you're using `minikube`/`kind` and want to use the local image, load the image into the cluster (e.g. `kind load docker-image simple-calc:local`) or push to a registry and update the `image` field.
- Apply manifests:

````powershell
# create namespace and resources
kubectl apply -f k8s/namespace.yaml
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
# optional: ingress (requires an ingress controller)
kubectl apply -f k8s/ingress.yaml

## Pushing to Docker Hub

I attempted to push `simple-calc:local` to Docker Hub under `maham201/simple-calc:latest`, but push failed due to authentication/authorization. To push the image you can either log in locally or create the repository on Docker Hub and then push. Example commands (PowerShell):

```powershell
Set-Location -Path 'd:\DevOps\Assignment#4'
# Tag the image for your hub repo
docker tag simple-calc:local maham201/simple-calc:latest

# Log in to Docker Hub (you will be prompted)
docker login

# Push the tagged image
docker push maham201/simple-calc:latest
````

If you want me to retry pushing from this environment, I can attempt a push provided you log in via `docker login` here (or provide a Docker access token), or you can run the commands above locally and tell me when it's pushed and I will update and apply manifests for you.

```

```
