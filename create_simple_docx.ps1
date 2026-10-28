# Простая конвертация HTML в DOCX без COM объектов

# Получаем список HTML файлов
$htmlDir = "C:\Users\Admin\Изучение_возможностей_gigacode\todo-app\requirements_word"
$docxDir = "C:\Users\Admin\Изучение_возможностей_gigacode\todo-app\requirements_word_docx"

# Создаем папку для DOCX
if (-not (Test-Path $docxDir)) {
    New-Item -ItemType Directory -Path $docxDir | Out-Null
}

# Добавляем нужные сборки
Add-Type -AssemblyName "System.IO.Compression.FileSystem"

# Получаем HTML файлы
$htmlFiles = Get-ChildItem -Path $htmlDir -Filter "*.html"
$processedCount = 0

foreach ($htmlFile in $htmlFiles) {
    Write-Host "Обработка: $($htmlFile.Name)" -ForegroundColor Cyan
    
    # Читаем HTML
    $htmlContent = Get-Content -Path $htmlFile.FullName -Raw -Encoding UTF8
    
    # Создаем DOCX как ZIP архив (упрощенная структура)
    $docxName = $htmlFile.BaseName + ".docx"
    $docxPath = Join-Path $docxDir $docxName
    
    # Создаем временный ZIP
    $tempZip = Join-Path $docxDir ($htmlFile.BaseName + "_temp.zip")
    
    # Создаем структуру DOCX
    $docxDirTemp = Join-Path $docxDir ($htmlFile.BaseName + "_temp")
    if (Test-Path $docxDirTemp) {
        Remove-Item -Path $docxDirTemp -Recurse -Force
    }
    
    New-Item -ItemType Directory -Path $docxDirTemp | Out-Null
    New-Item -ItemType Directory -Path (Join-Path $docxDirTemp "[Content_Types]") | Out-Null
    
    # content_types.xml
    $contentTypes = @"
<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
    <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
    <Default Extension="xml" ContentType="application/xml"/>
    <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>
"@
    $contentTypes | Out-File -FilePath (Join-Path $docxDirTemp "[Content_Types].xml") -Encoding UTF8
    
    # _rels/.rels
    $relsDir = Join-Path $docxDirTemp "_rels"
    New-Item -ItemType Directory -Path $relsDir | Out-Null
    
    $rels = @"
<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
    <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>
"@
    $rels | Out-File -FilePath (Join-Path $relsDir ".rels") -Encoding UTF8
    
    # word/document.xml
    $wordDir = Join-Path $docxDirTemp "word"
    New-Item -ItemType Directory -Path $wordDir | Out-Null
    
    # Преобразуем HTML в упрощенный DOCX формат
    $docXml = @"
<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
    <w:body>
"@
    
    # Парсим HTML и преобразуем в DOCX формат (упрощенно)
    $htmlLines = $htmlContent -split "`n"
    $inTable = $false
    $inCode = $false
    
    foreach ($line in $htmlLines) {
        if ($line -match '<h1>(.+)</h1>') {
            $docXml += "<w:p><w:r><w:t xml:space=" + "`"preserve`" + ">" + $matches[1] + "</w:t></w:r></w:p>"
        }
        elseif ($line -match '<h2>(.+)</h2>') {
            $docXml += "<w:p><w:r><w:t xml:space=" + "`"preserve`" + ">" + $matches[1] + "</w:t></w:r></w:p>"
        }
        elseif ($line -match '<h3>(.+)</h3>') {
            $docXml += "<w:p><w:r><w:t xml:space=" + "`"preserve`" + ">" + $matches[1] + "</w:t></w:r></w:p>"
        }
        elseif ($line -match '<td>(.+)</td>') {
            if (-not $inTable) {
                $docXml += "<w:tbl><w:tblPr><w:tblStyle w:val=" + "`"TableGrid`" + "/></w:tblPr>"
                $inTable = $true
            }
            $docXml += "<w:tr><w:tc><w:p><w:r><w:t xml:space=" + "`"preserve`" + ">" + $matches[1] + "</w:t></w:r></w:p></w:tc></w:tr>"
        }
        elseif ($line -match '</table>') {
            if ($inTable) {
                $docXml += "</w:tbl>"
                $inTable = $false
            }
        }
        elseif ($line -match '<li>(.+)</li>') {
            $docXml += "<w:p><w:r><w:t xml:space=" + "`"preserve`" + ">• $($matches[1])</w:t></w:r></w:p>"
        }
        elseif ($line -match '<pre>(.+)</pre>') {
            $docXml += "<w:p><w:r><w:rPr><w:rFonts w:ascii=" + "`"Courier New`" w:hAnsi=" + "`"Courier New`" + "/></w:rPr><w:t xml:space=" + "`"preserve`" + ">$($matches[1])</w:t></w:r></w:p>"
        }
        elseif ($line -match '<p>(.+)</p>') {
            $docXml += "<w:p><w:r><w:t xml:space=" + "`"preserve`" + ">" + $matches[1] + "</w:t></w:r></w:p>"
        }
    }
    
    $docXml += "    </w:body></w:document>"
    $docXml | Out-File -FilePath (Join-Path $wordDir "document.xml") -Encoding UTF8
    
    # Создаем ZIP файл (DOCX это ZIP)
    if (Test-Path $tempZip) {
        Remove-Item -Path $tempZip -Force
    }
    
    [System.IO.Compression.ZipFile]::CreateFromDirectory($docxDirTemp, $tempZip)
    
    # Переименовываем в DOCX
    Move-Item -Path $tempZip -Destination $docxPath -Force
    
    # Удаляем временную папку
    Remove-Item -Path $docxDirTemp -Recurse -Force
    
    Write-Host "✓ Создан: $docxName" -ForegroundColor Green
    $processedCount++
}

Write-Host "`n========================================" -ForegroundColor Yellow
Write-Host "Готово! Создано DOCX файлов: $processedCount" -ForegroundColor Yellow
Write-Host "Папка с DOCX: $docxDir" -ForegroundColor Yellow
Write-Host "========================================" -ForegroundColor Yellow
Write-Host "`nПримечание: DOCX файлы созданы с базовым форматированием." -ForegroundColor Cyan
Write-Host "Для лучшего оформления откройте HTML в Word и сохраните как DOCX." -ForegroundColor Cyan
