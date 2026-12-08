﻿﻿﻿# PowerShell скрипт для конвертации Markdown в Word

# Устанавливаем переменные
$projectDir = "C:\Users\Admin\Изучение_возможностей_gigacode\todo-app"
$reqDir = Join-Path $projectDir "requirements"
$outputDir = Join-Path $projectDir "requirements_word"

# Создаем папку для выхода, если не существует
if (-not (Test-Path $outputDir)) {
    New-Item -ItemType Directory -Path $outputDir | Out-Null
}

# Создаем объект Word
try {
    $word = New-Object -ComObject Word.Application
    $word.Visible = $false
} catch {
    Write-Error "Не удалось запустить Microsoft Word. Убедитесь, что Office установлен."
    exit 1
}

# Получаем все markdown файлы
$mdFiles = Get-ChildItem -Path $reqDir -Filter "*.md" | Sort-Object Name

$processedCount = 0

foreach ($mdFile in $mdFiles) {
    Write-Host "`nОбработка: $($mdFile.Name)" -ForegroundColor Cyan
    
    # Читаем markdown файл
    $content = Get-Content -Path $mdFile.FullName -Raw -Encoding UTF8
    
    # Создаем новый документ Word
    $doc = $word.Documents.Add()
    
    # Устанавливаем шрифт по умолчанию
    $doc.Content.Font.Name = "Calibri"
    $doc.Content.Font.Size = 11
    
    # Конвертируем markdown
    $lines = $content -split "`n"
    $i = 0
    
    while ($i -lt $lines.Count) {
        $line = $lines[$i].Trim()
        
        # Заголовки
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
        
        # Таблицы
        elseif ($line -match '^\|' -and $i + 1 -lt $lines.Count -and $lines[$i + 1] -match '^\|[\s|\-:]+\$') {
            $tableData = @()
            $headerCells = ($line -split '\|')[1..(($line -split '\|').Count - 2)]
            $tableData += ,@($headerCells | ForEach-Object { $_.Trim() })
            
            $i++  # Пропускаем разделитель
            
            while ($i -lt $lines.Count -and $lines[$i] -match '^\|') {
                $rowCells = ($lines[$i] -split '\|')[1..(($lines[$i] -split '\|').Count - 2)]
                $tableData += ,@($rowCells | ForEach-Object { $_.Trim() })
                $i++
            }
            
            # Создаем таблицу
            $rowCount = $tableData.Count
            $colCount = $tableData[0].Count
            $table = $doc.Tables.Add($doc.Range(), $rowCount, $colCount)
            $table.Style = "Light Grid Accent 1"
            
            # Заполняем таблицу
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
        
        # Списки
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
        
        # Код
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
        
        # Обычный параграф
        elseif ($line -ne "") {
            $doc.Content.InsertAfter($line)
            $doc.Content.InsertParagraphAfter()
        }
        
        $i++
    }
    
    # Сохраняем документ
    $docxName = $mdFile.Name -replace '.md$', '.docx'
    $docxPath = Join-Path $outputDir $docxName
    
    $doc.SaveAs([ref]$docxPath, [ref]16) | Out-Null
    $doc.Close([ref]$false)
    
    Write-Host "✓ Создан: $docxName" -ForegroundColor Green
    $processedCount++
}

# Закрываем Word
$word.Quit()
[System.Runtime.Interopservices.Marshal]::ReleaseComObject($word) | Out-Null

Write-Host "`n========================================" -ForegroundColor Yellow
Write-Host "Готово! Обработано файлов: $processedCount" -ForegroundColor Yellow
Write-Host "Выходная папка: $outputDir" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Yellow
