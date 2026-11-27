# Isaiah Adepegba — DevOps Portfolio

Personal DevOps & Cloud Infrastructure portfolio built with **Next.js (App Router, static export)** and deployed to **AWS S3 + CloudFront (OAC)** via **Terraform** and **GitHub Actions OIDC**.

> Note: Source project documentation remains preserved under [`README/`](README/).

---

## Local Development

```bash
npm install
npm run dev
```

To build the static production export (`./out/`):

```bash
npm run build
```

---

## Infrastructure & Deployment (Lumina Pattern)

This repository includes modular Terraform configuration under [`terraform/`](terraform/) and a CI/CD workflow at [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml):

- **Private S3 origin** (`terraform/modules/s3`) with Block Public Access, versioning, and AES256 encryption.
- **CloudFront CDN with OAC** (`terraform/modules/cloudfront`) enforcing TLS 1.2+ and attaching a CloudFront Function (`url-rewrite.js`) so Next.js static export routes (such as `/projects/shopnaija/`) resolve cleanly without 403/404 origin errors.
- **GitHub Actions OIDC role** (`terraform/modules/iam`) using `data "aws_iam_openid_connect_provider" "github"` to reference your **existing** `token.actions.githubusercontent.com` provider rather than creating a duplicate.

### Deployment Steps

1. **Bootstrap the Terraform remote state bucket (one-time):**
   ```bash
   bash scripts/backend-bucket.sh
   ```
2. **Configure Terraform variables:**
   ```bash
   cp terraform/terraform.tfvars.example terraform/terraform.tfvars
   # Update github_org / github_repo if your repository name differs
   ```
3. **Provision AWS infrastructure:**
   ```bash
   cd terraform
   terraform init
   terraform fmt -recursive
   terraform validate
   terraform plan -out=tfplan
   terraform apply tfplan
   ```
4. **Add GitHub Actions secret:**
   Copy the `github_deploy_role_arn` output and add it as `AWS_ROLE_ARN` in **GitHub Repository Settings -> Secrets and variables -> Actions**.
5. **Deploy:**
   Push to `main` (or trigger the workflow manually from the Actions tab). The workflow builds `./out/`, discovers the tagged S3 bucket and CloudFront distribution, syncs files with cache-control headers, and invalidates CloudFront.
