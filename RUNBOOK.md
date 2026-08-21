# RUNBOOK — NexaDesk (1 página)

## Deploy (Docker Compose — recomendado)
```bash
docker compose up -d --build
# API: http://localhost:3000/health
# Grafana: http://localhost:30000  (admin/admin)
```

## Deploy (Kubernetes)
```bash
minikube start --driver=qemu2
eval "$(minikube -p minikube docker-env)"
docker build -t nexadesk-api:1.0.0 .
kubectl apply -f environments/staging/staging.yaml   # ou prod/prod.yaml
kubectl -n nexadesk rollout status deployment/nexadesk
```

## Rollback (K8s)
```bash
kubectl -n nexadesk rollout undo deployment/nexadesk
kubectl -n nexadesk rollout undo deployment/nexadesk --to-revision=2
```

## Verificação de Saúde
```bash
curl -s http://localhost:3000/health
curl -s http://localhost:3000/metrics
docker compose ps
docker logs nexadesk-app --tail=20
```

## Incidentes
| Sintoma | Ação |
|---------|------|
| API não responde | `docker compose restart app` ou `docker logs nexadesk-app` |
| Grafana sem dashboard | `docker restart nexadesk-grafana`; checar provisioning em `docker-compose.yml` |
| `ImagePullBackOff` (K8s) | `eval "$(minikube docker-env)"` + `docker build -t nexadesk-api:1.0.0 .` |
| Porta em uso | troque a porta no `docker-compose.yml` (ex: `"3001:3000"`) |
