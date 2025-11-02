$ErrorActionPreference = 'Stop'
$projectRoot = $PSScriptRoot | Split-Path -Parent
$publicDir = Join-Path $projectRoot "public"
$outputFile = Join-Path $projectRoot "src\lib\mockData.ts"

Write-Host "Scanning directory: $publicDir"

# Get all image files except those in hero image directory
$images = Get-ChildItem -Path $sourceDir -Recurse -File -Include @("*.jpg","*.jpeg","*.png","*.gif","*.webp") | 
    Where-Object { $_.FullName -notlike "*$excludeDir*" } |
    ForEach-Object {
        $relativePath = $_.FullName.Substring($sourceDir.Length).Replace("\","/")
        $folder = $relativePath.Split("/")[1]
        @{
            path = $relativePath
            folder = $folder
            filename = $_.Name
        }
    }

Write-Host "Found $($images.Count) images (excluding hero images)"

# Category mapping
$categoryMap = @{
    'accessories' = '1'
    'baby clothes' = '2'
    'bags' = '3'
    'clothing' = '4'
    'electronics' = '5'
    'hat' = '6'
    'health' = '7'
    'laptops' = '8'
    'pant' = '9'
    'shirt' = '10'
    'shoes' = '11'
    'suit' = '12'
    'watch' = '13'
    'Handcrafted Frame' = '14'
    'Handcrafted Statue' = '15'
    'towel' = '16'
    'jbl' = '1'
}

# Generate products
$products = $images | ForEach-Object -Begin { $id = 1 } {
    $name = $_.filename -replace '\.(jpg|jpeg|png|gif|webp)$','' -replace '[-_]',' '
    $slug = $name.ToLower() -replace '[^a-z0-9]+','-' -replace '^-|-$',''
    
    @{
        id = $id.ToString()
        category_id = if ($categoryMap.ContainsKey($_.folder.ToLower())) { $categoryMap[$_.folder.ToLower()] } else { '1' }
        name = $name
        slug = $slug
        description = "High quality $name"
        price = Get-Random -Minimum 10000 -Maximum 100000
        purchase_price = $null
        currency = "RWF"
        sku = "PRD-$id"
        stock_quantity = Get-Random -Minimum 10 -Maximum 100
        images = @($_.path)
        dimensions = @{
            width = 30
            height = 40
            depth = 5
            unit = "cm"
        }
        weight = [math]::Round((Get-Random -Minimum 0 -Maximum 300) / 100, 2)
        tags = @($_.folder.ToLower())
        is_featured = (Get-Random -Minimum 0 -Maximum 100) -lt 20
        is_active = $true
        rating = [math]::Round((Get-Random -Minimum 300 -Maximum 500) / 100, 1)
        review_count = Get-Random -Minimum 1 -Maximum 100
        created_at = "2025-10-15T18:43:53.652Z"
        updated_at = "2025-10-15T18:43:53.652Z"
    }
    $id++
}

# Convert to JSON and save
$json = ConvertTo-Json $products -Depth 10
$content = "// Generated on $(Get-Date)`n/** @type {import('../types/product').Product[]} */`nexport const products = $json;`n"
Set-Content -Path $outputFile -Value $content -Encoding UTF8

Write-Host "Successfully generated $($products.Count) products"