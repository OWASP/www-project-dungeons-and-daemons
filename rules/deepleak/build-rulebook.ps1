$ErrorActionPreference = 'Stop'

Add-Type -AssemblyName System.Drawing
$root = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
$source = Join-Path $root 'static\images\games\deepleak.png'
$assets = Join-Path $PSScriptRoot 'assets'
New-Item -ItemType Directory -Force -Path $assets | Out-Null

$image = [System.Drawing.Bitmap]::new($source)
try {
    $width = $image.Width - ($image.Width % 2)
    $height = [int][Math]::Floor($width * 210 / 297)
    if ($height -gt $image.Height) {
        throw 'The cover image is too wide to crop to an A4 spread without scaling.'
    }
    $halfWidth = [int]($width / 2)
    $parts = @(
        @{ Name = 'deepleak-rulebook-back.png'; X = 0 },
        @{ Name = 'deepleak-rulebook-front.png'; X = $halfWidth }
    )
    foreach ($part in $parts) {
        $rectangle = [System.Drawing.Rectangle]::new($part.X, 0, $halfWidth, $height)
        $crop = $image.Clone($rectangle, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
        try {
            $crop.Save((Join-Path $assets $part.Name), [System.Drawing.Imaging.ImageFormat]::Png)
        } finally {
            $crop.Dispose()
        }
    }
} finally {
    $image.Dispose()
}

$app = New-Object -ComObject 'InDesign.Application'
$scriptPath = (Join-Path $PSScriptRoot 'build-rulebook.jsx').Replace('\', '\\')
$code = 'try { $.evalFile(File("' + $scriptPath + '")); } catch(e) { "ERROR " + e.toString() + " at " + e.fileName + ":" + e.line; }'
$result = $app.DoScript($code, 1246973031)
if ($result -like 'ERROR*') {
    throw $result
}
$downloads = Join-Path $root 'static\downloads\deepleak'
New-Item -ItemType Directory -Force -Path $downloads | Out-Null
foreach ($file in @('DeepLeak-rulebook-A4-booklet.pdf', 'DeepLeak-rulebook-reading.pdf', 'DeepLeak-rulebook.idml')) {
    Copy-Item -Path (Join-Path $PSScriptRoot $file) -Destination (Join-Path $downloads $file) -Force
}
Write-Output $result
