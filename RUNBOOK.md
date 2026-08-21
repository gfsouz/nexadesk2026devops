# RUNBOOK — NexaDesk

## Subir (Docker)
```bash
cd ~/nexadesk-devops
docker compose up -d --build
```

## Acessar
- API:     http://localhost:3000/health
- Grafana: http://localhost:30000  (admin / admin)
- Dashboard: pasta "NexaDesk" → "NexaDesk API"

## Ver saúde
```bash
curl http://localhost:3000/health
curl http://localhost:3000/metrics
docker ps
docker logs nexadesk-app
```

## Parar
```bash
docker compose down
docker compose -p nexaprod -f docker-compose.prod.yml down
```

## Kubernetes (opcional)
```bash
minikube start --driver=qemu2
eval "$(minikube -p minikube docker-env)"
docker build -t nexadesk-api:1.0.0 .
kubectl apply -f environments/staging/staging.yaml
kubectl -n nexadesk get pods
# rollback:
kubectl -n nexadesk rollout undo deployment/nexadesk
```
