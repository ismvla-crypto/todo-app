# Простой скрипт для конвертации markdown в word

# Проверяем наличие Word
try {
    $word = New-Object -ComObject Word.Application
    Write-Host "Word запущен" -ForegroundColor Green
} catch {
    Write-Host "Word не найден. Создаем HTML файлы." -ForegroundColor Yellow
    # Создаем HTML файлы которые можно открыть в Word
    $mdFiles = Get-ChildItem -Path "C:\Users\Admin\Изучение_возможностей_gigacode\todo-app\requirements" -Filter "*.md"
    $outputDir = "C:\Users\Admin\Изучение_возможностей_gigacode\todo-app\requirements_word"
    
    if (-not (Test-Path $outputDir)) {
        New-Item -ItemType Directory -Path $outputDir | Out-Null
    }
    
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
    body { font-family: Calibri; font-size: 11pt; }
    h1 { font-size: 16pt; color: #2E74B5; }
    h2 { font-size: 14pt; color: #2E74B5; }
    h3 { font-size: 12pt; color: #2E74B5; }
    table { border-collapse: collapse; width: 100%; }
    th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
    th { background-color: #2E74B5; color: white; }
    pre { background-color: #f5f5f5; padding: 10px; font-family: 'Courier New'; font-size: 9pt; }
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
                $html += "</table><br>"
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
        Write-Host "✓ Создан HTML: $($mdFile.BaseName).html" -ForegroundColor Green
    }
    
    Write-Host "`nHTML файлы созданы. Их можно открыть в Word через Файл -> Открыть." -ForegroundColor Yellow
    exit
}

# Если Word доступен, продолжаем
$reqDir = "C:\Users\Admin\Изучение_возможностей_gigacode\todo-app\requirements"
$outputDir = "C:\Users\Admin\Изучение_возможностей_gigacode\todo-app\requirements_word"

if (-not (Test-Path $outputDir)) {
    New-Item -ItemType Directory -Path $outputDir | Out-Null
}

$mdFiles = Get-ChildItem -Path $reqDir -Filter "*.md" | Sort-Object Name
$processedCount = 0

foreach ($mdFile in $mdFiles) {
    Write-Host "Обработка: $($mdFile.Name)" -ForegroundColor Cyan
    
    $content = Get-Content -Path $mdFile.FullName -Raw -Encoding UTF8
    $doc = $word.Documents.Add()
    $doc.Content.Font.Name = "Calibri"
    $doc.Content.Font.Size = 11
    
    $lines = $content -split "`n"
    $i = 0
    
    while ($i -lt $lines.Count) {
        $line = $lines[$i].Trim()
        
        if ($line -match '^#{1}\s+(.+)$') {
            $doc.Content.InsertAfter($matches[1])
            $doc.Content.Font.Size = 16
            $doc.Content.Font.Bold = $true
            $doc.Content.InsertParagraphAfter()
        }
        elseif ($line -match '^#{2}\s+(.+)$') {
            $doc.Content.InsertAfter($matches[1])
            $doc.Content.Font.Size = 14
            $doc.Content.Font.Bold = $true
            $doc.Content.InsertParagraphAfter()
        }
        elseif ($line -match '^#{3}\s+(.+)$') {
            $doc.Content.InsertAfter($matches[1])
            $doc.Content.Font.Size = 12
            $doc.Content.Font.Bold = $true
            $doc.Content.InsertParagraphAfter()
        }
        elseif ($line -match '^\|' -and $i + 1 -lt $lines.Count -and $lines[$i + 1] -match '^\|[\s|\-:]+\$') {
            $tableData = @()
            $headerCells = ($line -split '\|')[1..(($line -split '\|').Count - 2)]
            $tableData += ,@($headerCells | ForEach-Object { $_.Trim() })
            
            $i++
            while ($i -lt $lines.Count -and $lines[$i] -match '^\|') {
                $rowCells = ($lines[$i] -split '\|')[1..(($lines[$i] -split '\|').Count - 2)]
                $tableData += ,@($rowCells | ForEach-Object { $_.Trim() })
                $i++
            }
            
            $rowCount = $tableData.Count
            $colCount = $tableData[0].Count
            $table = $doc.Tables.Add($doc.Range(), $rowCount, $colCount)
            $table.Style = "Light Grid Accent 1"
            
            for ($r = 0; $r -lt $rowCount; $r++) {
                for ($c = 0; $c -lt $colCount; $c++) {
                    $table.Cell($r + 1, $c + 1).Range.Text = $tableData[$r][$c]
                    if ($r -eq 0) {
                        $table.Cell($r + 1, $c + 1).Range.Font.Bold = $true
                    }
                }
            }
            
            $doc.Content.InsertParagraphAfter()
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
            
            foreach ($bullet in $bullets) {
                $doc.Content.InsertAfter($bullet.Trim())
                $doc.Content.ListFormat.ApplyBulletDefault()
                $doc.Content.InsertParagraphAfter()
            }
            continue
        }
        elseif ($line -match '^```') {
            $codeLines = @()
            $i++
            while ($i -lt $lines.Count -and $lines[$i] -notmatch '^```') {
                $codeLines += $lines[$i]
                $i++
            }
            
            $codeBlock = $codeLines -join "`n"
            $doc.Content.InsertAfter($codeBlock)
            $doc.Content.Font.Name = "Courier New"
            $doc.Content.Font.Size = 9
            $doc.Content.InsertParagraphAfter()
            continue
        }
        elseif ($line -ne "") {
            $doc.Content.InsertAfter($line)
            $doc.Content.InsertParagraphAfter()
        }
        
        $i++
    }
    
    $docxName = $mdFile.Name -replace '\.md$', '.docx'
    $docxPath = Join-Path $outputDir $docxName
    
    $doc.SaveAs2($docxPath, 16)
    $doc.Close()
    
    Write-Host "✓ Создан: $docxName" -ForegroundColor Green
    $processedCount++
}

$word.Quit()
[System.Runtime.Interopservices.Marshal]::ReleaseComObject($word) | Out-Null

Write-Host "`n========================================" -ForegroundColor Yellow
Write-Host "Готово! Обработано файлов: $processedCount" -ForegroundColor Yellow
Write-Host "Выходная папка: $outputDir" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Yellow
