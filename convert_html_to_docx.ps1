# Конвертируем HTML в DOCX используя Word

$htmlDir = "C:\Users\Admin\Изучение_возможностей_gigacode\todo-app\requirements_word"
$docxDir = "C:\Users\Admin\Изучение_возможностей_gigacode\todo-app\requirements_word_docx"

# Создаем папку для DOCX
if (-not (Test-Path $docxDir)) {
    New-Item -ItemType Directory -Path $docxDir | Out-Null
}

try {
    # Запускаем Word
    Write-Host "Запуск Microsoft Word..." -ForegroundColor Cyan
    $word = New-Object -ComObject Word.Application
    $word.Visible = $false
    
    $htmlFiles = Get-ChildItem -Path $htmlDir -Filter "*.html"
    $processedCount = 0
    
    foreach ($htmlFile in $htmlFiles) {
        Write-Host "Конвертация: $($htmlFile.Name)" -ForegroundColor Cyan
        
        # Открываем HTML файл
        $doc = $word.Documents.Open($htmlFile.FullName)
        
        # Сохраняем как DOCX
        $docxName = $htmlFile.BaseName + ".docx"
        $docxPath = Join-Path $docxDir $docxName
        
        $doc.SaveAs2($docxPath, 16)  # 16 = wdFormatXMLDocument
        $doc.Close()
        
        Write-Host "✓ Создан: $docxName" -ForegroundColor Green
        $processedCount++
    }
    
    $word.Quit()
    [System.Runtime.Interopservices.Marshal]::ReleaseComObject($word) | Out-Null
    
    Write-Host "`n========================================" -ForegroundColor Yellow
    Write-Host "Готово! Создано DOCX файлов: $processedCount" -ForegroundColor Yellow
    Write-Host "Папка с DOCX: $docxDir" -ForegroundColor Yellow
    Write-Host "========================================" -ForegroundColor Yellow
}
catch {
    Write-Host "Ошибка: $_" -ForegroundColor Red
    Write-Host "Попробуйте открыть HTML файлы в Word и сохранить как DOCX вручную." -ForegroundColor Yellow
}
