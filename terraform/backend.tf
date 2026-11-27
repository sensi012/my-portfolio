terraform {
  backend "s3" {
    bucket       = "isaiah-portfolio-terraform-state-210450948229"
    key          = "portfolio/prod/terraform.tfstate"
    region       = "us-east-1"
    encrypt      = true
    use_lockfile = true
  }
}
