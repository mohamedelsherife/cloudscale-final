# CloudScale Final Project

CloudScale runs a Node.js and Express application on Azure Kubernetes Service (AKS). The home page displays the team message and the hostname of the pod serving the request. The `/health` endpoint returns HTTP 200 with `{"status":"healthy"}` when the application responds.

[GitHub repository](https://github.com/mohamedelsherife/cloudscale-final) · [Workflow runs](https://github.com/mohamedelsherife/cloudscale-final/actions)

## 1. Team

| Name | Student ID | Responsibilities |
| --- | --- | --- |
| Mohamed Ramy Elsherife | 5882 | Application, Dockerfile, GitHub settings and architecture diagram |
| Issa Rami Elsherife | 5883 | Terraform, Azure infrastructure and Kubernetes Service |
| Ramadan Hussain Aluraibi | 4674 | Kubernetes Deployment, local testing, GitHub Actions and documentation |

## 2. Architecture

![CloudScale architecture showing GitHub Actions, ACR, AKS and the application](docs/architecture.png)

Terraform provisions the infrastructure. GitHub Actions builds the application image, publishes it to Azure Container Registry (ACR) and deploys it to AKS after a reviewer approves production deployment.

| Component | Configuration |
| --- | --- |
| Resource group | `rg-cloudscale-mohamed-issa-ramadan` |
| Container registry | `cloudscalemir2026`, Basic SKU, admin account disabled |
| Kubernetes cluster | `aks-cloudscale`, two `Standard_B2s` nodes |
| Registry access | The AKS kubelet identity has the `AcrPull` role on ACR, so pods need no registry password. |
| Deployment | `cloudscale-app`, three replicas across the cluster |
| Service | `cloudscale-service`, a LoadBalancer forwarding TCP port 80 to container port 3000 |

## 3. Build and test locally

Run the PowerShell examples from the repository root. Local testing requires Docker Desktop with Kubernetes enabled and kubectl. Azure provisioning requires Azure CLI, Terraform 1.5 or later and permission to create resources and assign roles.

### Step 1. Build the Docker image

The [Dockerfile](app/Dockerfile) uses `node:18-alpine`, installs the application dependencies and starts `app.js`.

```powershell
docker build -t cloudscalemir2026.azurecr.io/cloudscale-app:v1.0.0 ./app
```

### Step 2. Test the Kubernetes manifests on Docker Desktop

The local cluster must have access to the image built in step 1. The [Deployment](k8s/deployment.yaml) starts three replicas. The [Service](k8s/service.yaml) selects pods with the label `app: cloudscale-app`.

```powershell
kubectl --context docker-desktop get nodes
kubectl --context docker-desktop apply -f k8s/deployment.yaml
kubectl --context docker-desktop apply -f k8s/service.yaml
kubectl --context docker-desktop rollout status deployment/cloudscale-app --timeout=300s
kubectl --context docker-desktop get pods -l app=cloudscale-app
kubectl --context docker-desktop port-forward service/cloudscale-service 8080:80
```

Keep the terminal open. Visit [the home page](http://localhost:8080) and [the health endpoint](http://localhost:8080/health). Stop port forwarding with Ctrl+C.

Both probes call `/health` on port 3000. Readiness starts after 5 seconds and checks every 10 seconds. Kubernetes routes Service traffic to ready pods. Liveness starts after 15 seconds and checks every 20 seconds. Repeated failures trigger a container restart.

## 4. Provision Azure infrastructure

### Step 3. Configure Terraform

The infrastructure owner runs these steps from the directory containing the team's Terraform state. The [provider configuration](terraform/providers.tf) uses AzureRM `~> 4.0`. The [variables](terraform/variables.tf) define the resource names, node size and tags. The [resources](terraform/main.tf) include the role assignment. The [outputs](terraform/outputs.tf) expose the resource group, registry login server and cluster name.

```powershell
az login
Set-Location terraform
$env:TF_VAR_subscription_id = az account show --query id -o tsv
$env:TF_VAR_location = Read-Host "Enter an Azure region allowed by your subscription"
terraform init
terraform validate
terraform plan
```

Review the selected subscription, region and planned changes. For a separate deployment, choose a globally unique registry name and update the image references in the Deployment and workflow accordingly. Keep state files, private variable files and credentials out of Git.

### Step 4. Apply and check the nodes

```powershell
terraform apply
az aks get-credentials -g rg-cloudscale-mohamed-issa-ramadan -n aks-cloudscale
kubectl --context aks-cloudscale get nodes
Set-Location ..
```

Confirm that both nodes are Ready before deploying. The local test uses Docker Desktop and port forwarding. AKS pulls the image from ACR and exposes the application through an Azure load balancer.

## 5. GitHub Actions and deployment

### Step 5. Configure GitHub

Add the repository secret `AZURE_CREDENTIALS` for Azure login. The identity needs permission to push images to ACR and deploy to AKS. Create the `production` environment and configure required reviewers before the first deployment.

### Step 6. Run the [CI/CD workflow](.github/workflows/ci-cd.yml)

| Job | Trigger | Actions |
| --- | --- | --- |
| Build and test | Every push | Build the image, start a test container and request `/health` with retries. |
| Push to ACR | Successful build on main | Sign in to Azure, rebuild the image and push both the commit SHA and `v1.0.0` tags. |
| Deploy to AKS | Successful push to ACR and production approval | Get AKS credentials, apply both manifests, set the image to the commit SHA, wait for rollout and print the public IP. |

Open the workflow run, review the deployment request and approve the production environment. A documentation-only push to main also triggers this workflow.

### Step 7. Verify the release

```powershell
kubectl --context aks-cloudscale get deployment cloudscale-app
kubectl --context aks-cloudscale get pods -l app=cloudscale-app
kubectl --context aks-cloudscale get service cloudscale-service
```

Check for three ready replicas. Use the Service's external IP to open the site over HTTP and check the team message. The same address with `/health` appended should return the healthy response.

## 6. Screenshots

### 01. Successful Docker build

![Docker image build output](docs/screenshots/01-docker-build.png.jpeg)

### 02. Image in Azure Container Registry

![CloudScale application image in ACR](docs/screenshots/02-acr-image.png.jpeg)

### 03. Terraform apply

![Terraform apply completion](docs/screenshots/03-terraform-apply.png.jpeg)

### 04. AKS nodes

![Two AKS nodes in Ready state](docs/screenshots/04-nodes.png.jpeg)

### 05. Application in the browser

![Deployed CloudScale application](docs/screenshots/05-app-browser.png.jpeg)

### 06. Successful GitHub Actions workflow

![Build, push and deployment jobs completed successfully](docs/screenshots/06-github-actions-success.png.jpeg)

### 07. Manual approval gate

![Production deployment waiting for a reviewer](docs/screenshots/07-approval-gate.png.jpeg)

### 08. Azure resource group

![AKS and ACR in the Azure resource group](docs/screenshots/08-resource-group.png.jpeg)

## 7. Cleanup

After the final deployment, verification and evidence collection, the infrastructure owner runs `terraform destroy` from the original Terraform directory with the correct state, subscription and variables. Review the proposed deletions before confirming. This removes the managed Azure resources and stops their ongoing charges.
