variable "region" {
  default = "ap-south-1"
}

variable "project" {
  description = "Project name prefix"
  default     = "private-express"
}

variable "image_url" {
  description = "ECR image URL"
  type        = string
}
