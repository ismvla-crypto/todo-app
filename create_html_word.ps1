# Создаем HTML файлы которые можно открыть в Word

$reqDir = "C:\Users\Admin\Изучение_возможностей_gigacode\todo-app\requirements"
$outputDir = "C:\Users\Admin\Изучение_возможностей_gigacode\todo-app\requirements_word"

if (-not (Test-Path $outputDir)) {
    New-Item -ItemType Directory -Path $outputDir | Out-Null
}

$mdFiles = Get-ChildItem -Path $reqDir -Filter "*.md"
$processedCount = 0

foreach ($mdFile in $mdFiles) {
    Write-Host "Создание: $($mdFile.Name)" -ForegroundColor Cyan
    $content = Get-Content -Path $mdFile.FullName -Raw -Encoding UTF8
    
    # Конвертируем markdown в HTML
    $html = @"
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<title>$($mdFile.BaseName)</title>
<style>
    body { font-family: Calibri, sans-serif; font-size: 11pt; line-height: 1.5; }
    h1 { font-size: 16pt; color: #2E74B5; border-bottom: 2px solid #2E74B5; padding-bottom: 5px; }
    h2 { font-size: 14pt; color: #2E74B5; }
    h3 { font-size: 12pt; color: #2E74B5; }
    table { border-collapse: collapse; width: 100%; margin: 10px 0; }
    th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
    th { background-color: #2E74B5; color: white; font-weight: bold; }
    tr:nth-child(even) { background-color: #f2f2f2; }
    pre { background-color: #f5f5f5; padding: 10px; font-family: 'Courier New', monospace; font-size: 9pt; border-radius: 5px; }
    code { background-color: #f5f5f5; padding: 2px 5px; border-radius: 3px; font-family: 'Courier New', monospace; }
    ul { margin: 5px 0; }
    li { margin: 3px 0; }
</style>
</head>
<body>
"@
    
    $lines = $content -split "`n"
    $i = 0
    
    while ($i -lt $lines.Count) {
        $line = $lines[$i].Trim()
        
        if ($line -match '^#{1}\s+(.+)$') {
            $html += "<h1>$($matches[1])</h1>"
        }
        elseif ($line -match '^#{2}\s+(.+)$') {
            $html += "<h2>$($matches[1])</h2>"
        }
        elseif ($line -match '^#{3}\s+(.+)$') {
            $html += "<h3>$($matches[1])</h3>"
        }
        elseif ($line -match '^\|' -and $i + 1 -lt $lines.Count -and $lines[$i + 1] -match '^\|[\s|\-:]+\$') {
            $html += "<table>"
            $headerCells = ($line -split '\|')[1..(($line -split '\|').Count - 2)]
            $html += "<tr>" + ($headerCells | ForEach-Object { "<th>$($_.Trim())</th>" }) + "</tr>"
            
            $i++
            while ($i -lt $lines.Count -and $lines[$i] -match '^\|') {
                $rowCells = ($lines[$i] -split '\|')[1..(($lines[$i] -split '\|').Count - 2)]
                $html += "<tr>" + ($rowCells | ForEach-Object { "<td>$($_.Trim())</td>" }) + "</tr>"
                $i++
            }
            $html += "</table>"
            continue
        }
        elseif ($line -match '^[\-\*\+]\s+(.+)$') {
            $bullets = @()
            while ($i -lt $lines.Count -and $lines[$i] -match '^[\-\*\+]\s+') {
                $match = $lines[$i] -match '^[\-\*\+]\s+(.+)$'
                $bullet = if ($match) { $matches[1] } else { $lines[$i] }
                $bullets += $bullet
                $i++
            }
            
            $html += "<ul>"
            foreach ($bullet in $bullets) {
                $html += "<li>$bullet.Trim()</li>"
            }
            $html += "</ul>"
            continue
        }
        elseif ($line -match '^```') {
            $codeLines = @()
            $i++
            while ($i -lt $lines.Count -and $lines[$i] -notmatch '^```') {
                $codeLines += $lines[$i]
                $i++
            }
            $html += "<pre>" + ($codeLines -join "`n") + "</pre>"
            continue
        }
        elseif ($line -ne "") {
            $html += "<p>$line</p>"
        }
        
        $i++
    }
    
    $html += "</body></html>"
    
    $htmlFile = Join-Path $outputDir ($mdFile.BaseName + ".html")
    $html | Out-File -FilePath $htmlFile -Encoding UTF8
    Write-Host "✓ Создан: $($mdFile.BaseName).html" -ForegroundColor Green
    $processedCount++
}

Write-Host "`n========================================" -ForegroundColor Yellow
Write-Host "Готово! Создано файлов: $processedCount" -ForegroundColor Yellow
Write-Host "Выходная папка: $outputDir" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Yellow
Write-Host "`nСовет: Откройте HTML файлы в Word через Файл -> Открыть." -ForegroundColor Cyan
