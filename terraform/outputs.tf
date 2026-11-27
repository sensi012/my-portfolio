output "s3_bucket_name" {
  description = "Private S3 bucket storing the exported Next.js static site"
  value       = module.s3.bucket_id
}

output "cloudfront_distribution_id" {
  description = "CloudFront distribution ID"
  value       = module.cloudfront.distribution_id
}

output "site_url" {
  description = "Public HTTPS CloudFront URL for the portfolio"
  value       = "https://${module.cloudfront.domain_name}"
}

output "github_deploy_role_arn" {
  description = "IAM Role ARN to set as GitHub Actions secret AWS_ROLE_ARN"
  value       = module.iam.deploy_role_arn
}
