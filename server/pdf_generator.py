"""Gerador de PDF para resultado do teste DISC"""
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Table, TableStyle, Paragraph, Spacer, Image, PageBreak
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.pdfgen import canvas
from datetime import datetime
import io
import matplotlib.pyplot as plt
import matplotlib
matplotlib.use('Agg')

def gerar_grafico_disc(d, i, s, c):
    """Gera gráfico de barras com os valores DISC"""
    fig, ax = plt.subplots(figsize=(8, 4))
    
    perfis = ['D\n(Dominância)', 'I\n(Influência)', 'S\n(Estabilidade)', 'C\n(Conformidade)']
    valores = [d, i, s, c]
    cores = ['#FF6B6B', '#FFA500', '#4ECDC4', '#45B7D1']
    
    bars = ax.bar(perfis, valores, color=cores, edgecolor='black', linewidth=1.5)
    
    # Adicionar valores nas barras
    for bar, valor in zip(bars, valores):
        height = bar.get_height()
        ax.text(bar.get_x() + bar.get_width()/2., height,
                f'{int(valor)}',
                ha='center', va='bottom', fontsize=12, fontweight='bold')
    
    ax.set_ylim(0, 100)
    ax.set_ylabel('Intensidade (%)', fontsize=12, fontweight='bold')
    ax.set_title('Seu Perfil DISC', fontsize=14, fontweight='bold', pad=20)
    ax.grid(axis='y', alpha=0.3, linestyle='--')
    ax.set_axisbelow(True)
    
    plt.tight_layout()
    
    # Salvar em bytes
    img_bytes = io.BytesIO()
    plt.savefig(img_bytes, format='png', dpi=150, bbox_inches='tight')
    img_bytes.seek(0)
    plt.close()
    
    return img_bytes

def gerar_pdf_resultado(nome, d, i, s, c, data=None):
    """Gera PDF com resultado do teste DISC"""
    
    if data is None:
        data = datetime.now().strftime('%d/%m/%Y')
    
    # Criar PDF em memória
    pdf_bytes = io.BytesIO()
    doc = SimpleDocTemplate(pdf_bytes, pagesize=letter,
                           topMargin=0.5*inch, bottomMargin=0.5*inch,
                           leftMargin=0.75*inch, rightMargin=0.75*inch)
    
    # Estilos
    styles = getSampleStyleSheet()
    title_style = ParagraphStyle(
        'CustomTitle',
        parent=styles['Heading1'],
        fontSize=28,
        textColor=colors.HexColor('#1B9B9E'),
        spaceAfter=6,
        alignment=1,  # Centro
        fontName='Helvetica-Bold'
    )
    
    subtitle_style = ParagraphStyle(
        'CustomSubtitle',
        parent=styles['Normal'],
        fontSize=14,
        textColor=colors.HexColor('#666666'),
        spaceAfter=12,
        alignment=1,  # Centro
    )
    
    name_style = ParagraphStyle(
        'NameStyle',
        parent=styles['Normal'],
        fontSize=16,
        textColor=colors.HexColor('#1B9B9E'),
        spaceAfter=6,
        fontName='Helvetica-Bold'
    )
    
    label_style = ParagraphStyle(
        'LabelStyle',
        parent=styles['Normal'],
        fontSize=11,
        textColor=colors.HexColor('#333333'),
        spaceAfter=4,
    )
    
    # Conteúdo
    elements = []
    
    # Cabeçalho
    elements.append(Paragraph('DISC+ YOU', title_style))
    elements.append(Paragraph('Resultado do Teste DISC', subtitle_style))
    elements.append(Spacer(1, 0.2*inch))
    
    # Informações pessoais
    elements.append(Paragraph(f'<b>Nome:</b> {nome}', name_style))
    elements.append(Paragraph(f'<b>Data:</b> {data}', label_style))
    elements.append(Spacer(1, 0.3*inch))
    
    # Gráfico
    grafico = gerar_grafico_disc(d, i, s, c)
    img = Image(grafico, width=5.5*inch, height=2.75*inch)
    elements.append(img)
    elements.append(Spacer(1, 0.3*inch))
    
    # Resultados em tabela
    data_table = [
        ['Perfil', 'Intensidade', 'Descrição'],
        ['D - Dominância', f'{int(d)}%', 'Direto, decidido, ambicioso, competitivo'],
        ['I - Influência', f'{int(i)}%', 'Comunicativo, entusiasmado, criativo, carismático'],
        ['S - Estabilidade', f'{int(s)}%', 'Paciente, confiável, leal, empático'],
        ['C - Conformidade', f'{int(c)}%', 'Preciso, analítico, meticuloso, inteligente'],
    ]
    
    table = Table(data_table, colWidths=[1.5*inch, 1.2*inch, 2.8*inch])
    table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#1B9B9E')),
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, 0), 11),
        ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
        ('BACKGROUND', (0, 1), (-1, -1), colors.beige),
        ('GRID', (0, 0), (-1, -1), 1, colors.black),
        ('FONTSIZE', (0, 1), (-1, -1), 10),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, colors.HexColor('#F0F0F0')]),
    ]))
    
    elements.append(table)
    elements.append(Spacer(1, 0.2*inch))
    
    # Rodapé
    footer_style = ParagraphStyle(
        'FooterStyle',
        parent=styles['Normal'],
        fontSize=9,
        textColor=colors.HexColor('#999999'),
        alignment=1,
    )
    elements.append(Paragraph('© 2025 DISC+ YOU - Todos os direitos reservados', footer_style))
    
    # Construir PDF
    doc.build(elements)
    pdf_bytes.seek(0)
    
    return pdf_bytes

# Teste
if __name__ == '__main__':
    pdf = gerar_pdf_resultado('João Silva', 75, 60, 55, 70)
    with open('/tmp/teste_disco.pdf', 'wb') as f:
        f.write(pdf.getvalue())
    print("✅ PDF gerado: /tmp/teste_disco.pdf")
