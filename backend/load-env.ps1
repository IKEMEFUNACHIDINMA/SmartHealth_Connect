# PowerShell script to load .env file and run Spring Boot
# Usage: .\load-env.ps1

if (Test-Path .env) {
    Get-Content .env | ForEach-Object {
        if ($_ -match '^\s*([^#][^=]*)\s*=\s*(.*)\s*$') {
            $name = $matches[1].Trim()
            $value = $matches[2].Trim()
            [Environment]::SetEnvironmentVariable($name, $value, "Process")
            Write-Host "Loaded: $name"
        }
    }
    Write-Host "Environment variables loaded from .env file"
    .\mvnw.cmd spring-boot:run
} else {
    Write-Host "Error: .env file not found in backend directory"
    Write-Host "Please create a .env file with your configuration"
}

