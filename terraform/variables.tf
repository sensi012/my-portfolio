variable "aws_region" {
  description = "AWS region for the S3 origin bucket and deployment"
  type        = string
  default     = "us-east-1"
}

variable "environment" {
  description = "Deployment environment name (e.g. prod)"
  type        = string
  default     = "prod"
}

variable "project_name" {
  description = "Project tag and resource naming prefix"
  type        = string
  default     = "isaiah-portfolio"
}

variable "github_org" {
  description = "GitHub username or organization owning the repository"
  type        = string
  default     = "sensi012"
}

variable "github_repo" {
  description = "GitHub repository name"
  type        = string
  default     = "my-portfolio"
}

variable "github_branch" {
  description = "GitHub branch allowed to assume the OIDC deploy role"
  type        = string
  default     = "main"
}
