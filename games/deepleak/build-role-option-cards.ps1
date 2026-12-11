$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
$source = Join-Path $root 'static\images\characters\deepleak\card-back-a4.png'
$frontSource = Join-Path $root 'static\images\characters\deepleak\anonymous-resistance-fighter.png'
$joeSource = Join-Path $root 'static\images\characters\deepleak\joe-gonnor.png'
$cyborgSource = Join-Path $root 'static\images\characters\deepleak\rogue-cyborg.png'
$dogSource = Join-Path $root 'static\images\games\deepleak\sabotaged-robot-dog.png'
$friendlyDogSource = Join-Path $root 'static\images\games\deepleak\friendly-robot-dog.png'
$artwork = Join-Path ([System.IO.Path]::GetTempPath()) ('deepleak-card-back-' + [guid]::NewGuid() + '.jpg')
$frontArtwork = Join-Path ([System.IO.Path]::GetTempPath()) ('deepleak-card-front-' + [guid]::NewGuid() + '.jpg')
$joeArtwork = Join-Path ([System.IO.Path]::GetTempPath()) ('deepleak-card-joe-' + [guid]::NewGuid() + '.jpg')
$cyborgArtwork = Join-Path ([System.IO.Path]::GetTempPath()) ('deepleak-card-cyborg-' + [guid]::NewGuid() + '.jpg')
$dogArtwork = Join-Path ([System.IO.Path]::GetTempPath()) ('deepleak-card-dog-' + [guid]::NewGuid() + '.jpg')
$friendlyDogArtwork = Join-Path ([System.IO.Path]::GetTempPath()) ('deepleak-card-friendly-dog-' + [guid]::NewGuid() + '.jpg')

Add-Type -AssemblyName System.Drawing
function Save-Jpeg($image, $path) {
    $codec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
        Where-Object MimeType -eq 'image/jpeg'
    $parameters = [System.Drawing.Imaging.EncoderParameters]::new(1)
    try {
        $parameters.Param[0] = [System.Drawing.Imaging.EncoderParameter]::new(
            [System.Drawing.Imaging.Encoder]::Quality, [long]90)
        $image.Save($path, $codec, $parameters)
    } finally {
        $parameters.Dispose()
    }
}

try {
    $image = [System.Drawing.Image]::FromFile($source)
    try {
        $bitmap = [System.Drawing.Bitmap]::new(1240, 1754)
        try {
            $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
            try {
                $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
                $graphics.DrawImage($image, 0, 0, 1240, 1754)
            } finally {
                $graphics.Dispose()
            }
            Save-Jpeg $bitmap $artwork
        } finally {
            $bitmap.Dispose()
        }
    } finally {
        $image.Dispose()
    }
    foreach ($pair in @(
        @{ Source = $frontSource; Destination = $frontArtwork },
        @{ Source = $joeSource; Destination = $joeArtwork },
        @{ Source = $cyborgSource; Destination = $cyborgArtwork },
        @{ Source = $dogSource; Destination = $dogArtwork },
        @{ Source = $friendlyDogSource; Destination = $friendlyDogArtwork }
    )) {
        $image = [System.Drawing.Image]::FromFile($pair.Source)
        try {
            Save-Jpeg $image $pair.Destination
        } finally {
            $image.Dispose()
        }
    }

    $app = New-Object -ComObject 'InDesign.Application'
    $scriptPath = (Join-Path $PSScriptRoot 'build-role-option-cards.jsx').Replace('\', '\\')
    $artPath = $artwork.Replace('\', '\\')
    $frontPath = $frontArtwork.Replace('\', '\\')
    $joePath = $joeArtwork.Replace('\', '\\')
    $cyborgPath = $cyborgArtwork.Replace('\', '\\')
    $dogPath = $dogArtwork.Replace('\', '\\')
    $friendlyDogPath = $friendlyDogArtwork.Replace('\', '\\')
    $code = '(function () { var p = $.global.deepLeakSmallCardArt, f = $.global.deepLeakSmallCardFrontArt, j = $.global.deepLeakSmallCardJoeArt, c = $.global.deepLeakSmallCardCyborgArt, d = $.global.deepLeakSmallCardDogArt, g = $.global.deepLeakSmallCardFriendlyDogArt; try { $.global.deepLeakSmallCardArt = "' + $artPath + '"; $.global.deepLeakSmallCardFrontArt = "' + $frontPath + '"; $.global.deepLeakSmallCardJoeArt = "' + $joePath + '"; $.global.deepLeakSmallCardCyborgArt = "' + $cyborgPath + '"; $.global.deepLeakSmallCardDogArt = "' + $dogPath + '"; $.global.deepLeakSmallCardFriendlyDogArt = "' + $friendlyDogPath + '"; return $.evalFile(File("' + $scriptPath + '")); } catch(e) { return "ERROR " + e.toString() + " at " + e.fileName + ":" + e.line; } finally { $.global.deepLeakSmallCardArt = p; $.global.deepLeakSmallCardFrontArt = f; $.global.deepLeakSmallCardJoeArt = j; $.global.deepLeakSmallCardCyborgArt = c; $.global.deepLeakSmallCardDogArt = d; $.global.deepLeakSmallCardFriendlyDogArt = g; } }())'
    $result = $app.DoScript($code, 1246973031)
    if ($result -like 'ERROR*') { throw $result }
    Write-Output $result
} finally {
    if (Test-Path -LiteralPath $artwork) { Remove-Item -LiteralPath $artwork -Force }
    if (Test-Path -LiteralPath $frontArtwork) { Remove-Item -LiteralPath $frontArtwork -Force }
    if (Test-Path -LiteralPath $joeArtwork) { Remove-Item -LiteralPath $joeArtwork -Force }
    if (Test-Path -LiteralPath $cyborgArtwork) { Remove-Item -LiteralPath $cyborgArtwork -Force }
    if (Test-Path -LiteralPath $dogArtwork) { Remove-Item -LiteralPath $dogArtwork -Force }
    if (Test-Path -LiteralPath $friendlyDogArtwork) { Remove-Item -LiteralPath $friendlyDogArtwork -Force }
}
