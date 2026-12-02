Add-Type -AssemblyName System.Drawing

function New-Canvas([int]$w, [int]$h) {
    $bmp = New-Object System.Drawing.Bitmap($w, $h)
    $bmp.SetResolution(96, 96)
    return $bmp
}

$enc = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$params = New-Object System.Drawing.Imaging.EncoderParameters(1)
$params.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]88)

# ---------- Open Graph image 1200x630 ----------
$og = New-Canvas 1200 630
$g = [System.Drawing.Graphics]::FromImage($og)
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
$g.Clear([System.Drawing.Color]::FromArgb(7, 11, 20))

$glow1 = New-Object System.Drawing.Drawing2D.GraphicsPath
$glow1.AddEllipse(-260, -300, 900, 900)
$b1 = New-Object System.Drawing.Drawing2D.PathGradientBrush($glow1)
$b1.CenterColor = [System.Drawing.Color]::FromArgb(70, 14, 165, 233)
$b1.SurroundColors = @([System.Drawing.Color]::FromArgb(0, 14, 165, 233))
$g.FillPath($b1, $glow1)

$glow2 = New-Object System.Drawing.Drawing2D.GraphicsPath
$glow2.AddEllipse(760, 60, 760, 760)
$b2 = New-Object System.Drawing.Drawing2D.PathGradientBrush($glow2)
$b2.CenterColor = [System.Drawing.Color]::FromArgb(60, 139, 92, 246)
$b2.SurroundColors = @([System.Drawing.Color]::FromArgb(0, 139, 92, 246))
$g.FillPath($b2, $glow2)

$pen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(16, 148, 163, 184), 1)
for ($x = 0; $x -le 1200; $x += 60) { $g.DrawLine($pen, $x, 0, $x, 630) }
for ($y = 0; $y -le 630; $y += 60) { $g.DrawLine($pen, 0, $y, 1200, $y) }
$pen.Dispose()

$monoRect = New-Object System.Drawing.Rectangle(72, 70, 64, 64)
$monoBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush($monoRect, [System.Drawing.Color]::FromArgb(14,165,233), [System.Drawing.Color]::FromArgb(139,92,246), 45)
$g.FillRectangle($monoBrush, $monoRect)
$monoFont = New-Object System.Drawing.Font('Segoe UI', 22, [System.Drawing.FontStyle]::Bold)
$g.DrawString('AS', $monoFont, [System.Drawing.Brushes]::White, 78, 78)

$nameFont = New-Object System.Drawing.Font('Segoe UI', 62, [System.Drawing.FontStyle]::Bold)
$roleFont = New-Object System.Drawing.Font('Segoe UI', 30, [System.Drawing.FontStyle]::Regular)
$smallFont = New-Object System.Drawing.Font('Segoe UI', 20, [System.Drawing.FontStyle]::Regular)

$g.DrawString('Amaanullah Sayyed', $nameFont, [System.Drawing.Brushes]::White, 74, 210)
$g.DrawString('Full Stack Developer', $roleFont, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(125, 211, 252))), 78, 310)
$g.DrawString('Java  /  PHP  /  .NET  /  React  /  Flutter  /  MySQL', $smallFont, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(148, 163, 184))), 78, 380)
$g.DrawString('portfolio-amaanullah.vercel.app', $smallFont, (New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(110, 118, 140))), 78, 500)

$g.Dispose()
$og.Save((Join-Path $PWD 'public\og.jpg'), $enc, $params)
$og.Dispose()
Write-Host 'og: 1200x630'

# ---------- PWA icons ----------
foreach ($size in 192, 512) {
    $icon = New-Canvas $size $size
    $gi = [System.Drawing.Graphics]::FromImage($icon)
    $gi.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $gi.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAliasGridFit
    $gi.Clear([System.Drawing.Color]::FromArgb(7, 11, 20))
    $rect = New-Object System.Drawing.Rectangle(0, 0, $size, $size)
    $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush($rect, [System.Drawing.Color]::FromArgb(14,165,233), [System.Drawing.Color]::FromArgb(139,92,246), 45)
    $rad = [int]($size * 0.22)
    $path = New-Object System.Drawing.Drawing2D.GraphicsPath
    $path.AddArc(0, 0, $rad, $rad, 180, 90)
    $path.AddArc($size - $rad, 0, $rad, $rad, 270, 90)
    $path.AddArc($size - $rad, $size - $rad, $rad, $rad, 0, 90)
    $path.AddArc(0, $size - $rad, $rad, $rad, 90, 90)
    $path.CloseFigure()
    $gi.FillPath($brush, $path)
    $f = New-Object System.Drawing.Font('Segoe UI', [int]($size * 0.34), [System.Drawing.FontStyle]::Bold)
    $fmt = New-Object System.Drawing.StringFormat
    $fmt.Alignment = [System.Drawing.StringAlignment]::Center
    $fmt.LineAlignment = [System.Drawing.StringAlignment]::Center
    $gi.DrawString('AS', $f, [System.Drawing.Brushes]::White, (New-Object System.Drawing.RectangleF(0, 0, $size, $size)), $fmt)
    $gi.Dispose()
    $icon.Save((Join-Path $PWD "public\icon-$size.png"), [System.Drawing.Imaging.ImageFormat]::Png)
    $icon.Dispose()
    Write-Host "icon: $size"
}
