import os
import re
from docx import Document
from docx.shared import Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.style import WD_STYLE_TYPE

def parse_markdown(md_text):
    """Parse markdown text into a structured format for docx conversion."""
    paragraphs = []
    lines = md_text.split('\n')
    
    i = 0
    while i < len(lines):
        line = lines[i]
        
        # Check for headers
        if line.startswith('# '):
            paragraphs.append(('heading', 1, line[2:].strip()))
        elif line.startswith('## '):
            paragraphs.append(('heading', 2, line[3:].strip()))
        elif line.startswith('### '):
            paragraphs.append(('heading', 3, line[4:].strip()))
        elif line.startswith('#### '):
            paragraphs.append(('heading', 4, line[5:].strip()))
        
        # Check for tables
        elif '|' in line and i + 1 < len(lines) and re.match(r'^[\|\-\s:]+$', lines[i+1]):
            table_data = []
            header_row = [cell.strip() for cell in line.split('|')[1:-1]]
            table_data.append(('header', header_row))
            
            i += 1  # Skip separator row
            while i + 1 < len(lines) and '|' in lines[i + 1]:
                i += 1
                row = [cell.strip() for cell in lines[i].split('|')[1:-1]]
                table_data.append(('row', row))
            
            paragraphs.append(('table', table_data))
            continue
        
        # Check for code blocks
        elif line.startswith('```'):
            code_lang = line[3:].strip()
            code_lines = []
            i += 1
            while i < len(lines) and not lines[i].startswith('```'):
                code_lines.append(lines[i])
                i += 1
            paragraphs.append(('code', code_lang, '\n'.join(code_lines)))
        
        # Check for unordered lists
        elif re.match(r'^[\-\*\+]\s+', line):
            bullets = []
            while i < len(lines) and re.match(r'^[\-\*\+]\s+', lines[i]):
                bullet = re.sub(r'^[\-\*\+]\s+', '', lines[i])
                bullets.append(('bullet', bullet))
                i += 1
            paragraphs.append(('list', bullets))
        
        # Check for ordered lists
        elif re.match(r'^\d+\.\s+', line):
            ordered = []
            while i < len(lines) and re.match(r'^\d+\.\s+', lines[i]):
                item = re.sub(r'^\d+\.\s+', '', lines[i])
                ordered.append(('ordered', item))
                i += 1
            paragraphs.append(('ordered_list', ordered))
        
        # Check for bold text
        elif '**' in line:
            bold_parts = []
            current = line
            while '**' in current:
                parts = current.split('**', 2)
                if len(parts) > 1:
                    bold_parts.append(('text', parts[0]))
                    bold_parts.append(('bold', parts[1]))
                    current = '' if len(parts) < 3 else '**' + parts[2]
                else:
                    break
            if current:
                bold_parts.append(('text', current))
            paragraphs.append(('formatted', bold_parts))
        
        # Regular paragraph
        elif line.strip():
            paragraphs.append(('paragraph', line.strip()))
        
        i += 1
    
    return paragraphs

def create_docx(md_file, output_file):
    """Convert a markdown file to a Word document."""
    doc = Document()
    
    # Set default font
    style = doc.styles['Normal']
    font = style.font
    font.name = 'Calibri'
    font.size = Pt(11)
    
    # Read markdown file
    with open(md_file, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Set document properties
    doc.core_properties.author = 'Todo Mobile Project'
    doc.core_properties.subject = 'Project Requirements'
    doc.core_properties.title = os.path.basename(md_file).replace('.md', '')
    
    # Parse markdown
    parsed = parse_markdown(content)
    
    # Convert to docx
    for item in parsed:
        if item[0] == 'heading':
            level = item[1]
            text = item[2]
            heading_style = f'Heading {level}'
            doc.add_heading(text, level=level)
        
        elif item[0] == 'table':
            table_data = item[1]
            if len(table_data) > 0:
                headers = table_data[0][1]
                rows = [row[1] for row in table_data[1:] if len(row[1]) == len(headers)]
                
                table = doc.add_table(rows=1 + len(rows), cols=len(headers))
                table.style = 'Light Grid Accent 1'
                
                # Fill header
                for j, header in enumerate(headers):
                    cell = table.rows[0].cells[j]
                    cell.text = header
                    for paragraph in cell.paragraphs:
                        for run in paragraph.runs:
                            run.bold = True
                
                # Fill data
                for i, row in enumerate(rows):
                    for j, cell_data in enumerate(row):
                        table.rows[i + 1].cells[j].text = cell_data
        
        elif item[0] == 'code':
            code_text = item[2]
            p = doc.add_paragraph()
            run = p.add_run(code_text)
            run.font.name = 'Courier New'
            run.font.size = Pt(9)
            p.paragraph_format.space_before = Pt(6)
            p.paragraph_format.space_after = Pt(6)
            from docx.shared import Pt
            from docx.oxml.ns import qn
            p_elem = p._element
            p_pr = p_elem.get_or_add_pPr()
            p_bdr = p_pr.makeelement(qn('w:pBdr'), {})
            bottom = p_bdr.makeelement(qn('w:bottom'), {
                qn('w:val'): 'single',
                qn('w:sz'): '6',
                qn('w:space'): '1',
                qn('w:color'): '000000'
            })
            p_bdr.append(bottom)
            p_pr.append(p_bdr)
        
        elif item[0] == 'list':
            bullets = item[1]
            for bullet in bullets:
                p = doc.add_paragraph(bullet[1], style='List Bullet')
                if bullet[0] == 'bullet':
                    p.style = doc.styles['List Bullet']
        
        elif item[0] == 'ordered_list':
            ordered = item[1]
            for i, item in enumerate(ordered):
                p = doc.add_paragraph(f"{i + 1}. {item[1]}", style='List Number')
        
        elif item[0] == 'formatted':
            p = doc.add_paragraph()
            for part in item[1]:
                if part[0] == 'bold':
                    run = p.add_run(part[1])
                    run.bold = True
                else:
                    p.add_run(part[1])
        
        elif item[0] == 'paragraph':
            doc.add_paragraph(item[1])
        
        i += 1
    
    # Save
    doc.save(output_file)
    print(f"Created: {output_file}")

# Main execution
requirements_dir = 'C:/Users/Admin/Изучение_возможностей_gigacode/todo-app/requirements'
output_dir = 'C:/Users/Admin/Изучение_возможностей_gigacode/todo-app/requirements_word'

os.makedirs(output_dir, exist_ok=True)

md_files = [f for f in os.listdir(requirements_dir) if f.endswith('.md')]

for md_file in sorted(md_files):
    md_path = os.path.join(requirements_dir, md_file)
    docx_name = md_file.replace('.md', '.docx')
    docx_path = os.path.join(output_dir, docx_name)
    
    try:
        create_docx(md_path, docx_path)
    except Exception as e:
        print(f"Error processing {md_file}: {e}")

print(f"\nAll files converted to: {output_dir}")
