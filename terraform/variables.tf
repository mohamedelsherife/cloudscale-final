variable "subscription_id" {
  description = "Azure subscription ID"
  type        = string
}

variable "location" {
  description = "Azure region"
  type        = string
}

variable "resource_group_name" {
  type    = string
  default = "rg-cloudscale-mohamed-issa-ramadan"
}

variable "acr_name" {
  description = "Globally unique, lowercase letters and numbers only"
  type        = string
  default     = "cloudscalemir2026"
}

variable "aks_name" {
  type    = string
  default = "aks-cloudscale"
}

variable "node_size" {
  type    = string
  default = "Standard_B2s"
}

variable "tags" {
  type = map(string)
  default = {
    Project     = "Final"
    StudentName = "Mohamed, Issa, Ramadan"
  }
}
