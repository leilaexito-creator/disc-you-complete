"""
Gerador de PDF com análise personalizada da IA
"""

from reportlab.lib.pagesizes import letter, A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, Image
from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_JUSTIFY
from io import BytesIO
from ai_analysis import gerar_analise_disc
import matplotlib.pyplot as plt
import matplotlib
matplotlib.use('Agg')

def criar_grafico_disc(d, i, s, c):
    """Cria gráfico de barras DISC"""
    fig, ax = plt.subplots(figsize=(8, 4))
    
    perfis = ['D\nDominância', 'I\nInfluência', 'S\nEstabilidade', 'C\nConformidade']
    valores = [d, i, s, c]
    cores = ['#FF6B6B', '#FFA500', '#4ECDC4', '#45B7D1']
    
    bars = ax.bar(perfis, valores, color=cores, edgecolor='black', linewidth=1.5)
    
    # Adicionar valores nas barras
    for bar, valor in zip(bars, valores):
        height = bar.get_height()
        ax.text(bar.get_x() + bar.get_width()/2., height,
                f'{int(valor)}/25\n({int((valor/25)*100)}%)',
                ha='center', va='bottom', fontsize=10, fontweight='bold')
    
    ax.set_ylim(0, 30)
    ax.set_ylabel('Pontuação', fontsize=11, fontweight='bold')
    ax.set_title('Seu Perfil DISC', fontsize=14, fontweight='bold', pad=20)
    ax.grid(axis='y', alpha=0.3, linestyle='--')
    
    plt.tight_layout()
    
    # Salvar em BytesIO
    img_buffer = BytesIO()
    plt.savefig(img_buffer, format='png', dpi=100, bbox_inches='tight')
    img_buffer.seek(0)
    plt.close()
    
    return img_buffer

def gerar_relatorio_pdf_com_ia(nome: str, d: int, i: int, s: int, c: int) -> bytes:
    """
    Gera PDF com análise personalizada da IA
    """
    
    # Gerar análise da IA
    print(f"Gerando análise da IA para {nome}...")
    analise = gerar_analise_disc(nome, d, i, s, c)
    
    # Criar PDF
    buffer = BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=A4, topMargin=0.5*inch, bottomMargin=0.5*inch)
    
    # Estilos
    styles = getSampleStyleSheet()
    
    title_style = ParagraphStyle(
        'CustomTitle',
        parent=styles['Heading1'],
        fontSize=28,
        textColor=colors.HexColor('#0D9488'),
        spaceAfter=6,
        alignment=TA_CENTER,
        fontName='Helvetica-Bold'
    )
    
    subtitle_style = ParagraphStyle(
        'CustomSubtitle',
        parent=styles['Heading2'],
        fontSize=14,
        textColor=colors.HexColor('#0D9488'),
        spaceAfter=12,
        alignment=TA_CENTER,
        fontName='Helvetica'
    )
    
    heading_style = ParagraphStyle(
        'CustomHeading',
        parent=styles['Heading2'],
        fontSize=14,
        textColor=colors.HexColor('#0D9488'),
        spaceAfter=10,
        spaceBefore=12,
        fontName='Helvetica-Bold'
    )
    
    body_style = ParagraphStyle(
        'CustomBody',
        parent=styles['BodyText'],
        fontSize=11,
        alignment=TA_JUSTIFY,
        spaceAfter=10,
        leading=14
    )
    
    # Conteúdo
    story = []
    
    # Página 1 - Capa
    story.append(Spacer(1, 1.5*inch))
    story.append(Paragraph("DISC+ YOU", title_style))
    story.append(Spacer(1, 0.3*inch))
    story.append(Paragraph("Resultado Personalizado do Teste DISC", subtitle_style))
    story.append(Spacer(1, 1*inch))
    
    info_data = [
        ['Nome:', nome],
        ['Data:', '01/12/2025'],
        ['Perfil Primário:', 'I - Influência']
    ]
    
    info_table = Table(info_data, colWidths=[2*inch, 3*inch])
    info_table.setStyle(TableStyle([
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('FONTNAME', (0, 0), (0, -1), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, -1), 11),
        ('TEXTCOLOR', (0, 0), (0, -1), colors.HexColor('#0D9488')),
    ]))
    
    story.append(info_table)
    story.append(PageBreak())
    
    # Página 2 - Resumo Executivo
    story.append(Paragraph("Resumo Executivo", heading_style))
    story.append(Paragraph(analise.get('resumo_executivo', 'Análise em progresso...'), body_style))
    story.append(Spacer(1, 0.3*inch))
    
    # Gráfico DISC
    img_buffer = criar_grafico_disc(d, i, s, c)
    img = Image(img_buffer, width=5*inch, height=2.5*inch)
    story.append(img)
    story.append(PageBreak())
    
    # Página 3 - Perfil Natural
    story.append(Paragraph("Seu Perfil Natural (Como você é)", heading_style))
    story.append(Paragraph(analise.get('perfil_natural', ''), body_style))
    story.append(PageBreak())
    
    # Página 4 - Perfil Adaptado
    story.append(Paragraph("Seu Perfil Adaptado (Como você se comporta)", heading_style))
    story.append(Paragraph(analise.get('perfil_adaptado', ''), body_style))
    story.append(PageBreak())
    
    # Página 5 - Pontos Fortes
    story.append(Paragraph("Seus Pontos Fortes", heading_style))
    pontos_fortes = analise.get('pontos_fortes', [])
    if isinstance(pontos_fortes, list):
        for ponto in pontos_fortes:
            story.append(Paragraph(f"• {ponto}", body_style))
    story.append(PageBreak())
    
    # Página 6 - Áreas de Desenvolvimento
    story.append(Paragraph("Áreas de Desenvolvimento", heading_style))
    areas = analise.get('areas_desenvolvimento', [])
    if isinstance(areas, list):
        for area in areas:
            story.append(Paragraph(f"• {area}", body_style))
    story.append(PageBreak())
    
    # Página 7 - Estilo de Comunicação
    story.append(Paragraph("Seu Estilo de Comunicação", heading_style))
    story.append(Paragraph(analise.get('estilo_comunicacao', ''), body_style))
    story.append(PageBreak())
    
    # Página 8 - Profissões Recomendadas
    story.append(Paragraph("Profissões Recomendadas", heading_style))
    profissoes = analise.get('profissoes_recomendadas', [])
    if isinstance(profissoes, list):
        for prof in profissoes:
            story.append(Paragraph(f"• {prof}", body_style))
    story.append(PageBreak())
    
    # Página 9 - Relacionamentos
    story.append(Paragraph("Como Você se Relaciona com Outros Perfis", heading_style))
    story.append(Paragraph(analise.get('dicas_relacionamentos', ''), body_style))
    story.append(PageBreak())
    
    # Página 10 - Plano de Ação
    story.append(Paragraph("Seu Plano de Ação", heading_style))
    plano = analise.get('plano_acao', [])
    if isinstance(plano, list):
        for i, acao in enumerate(plano, 1):
            story.append(Paragraph(f"{i}. {acao}", body_style))
    story.append(PageBreak())
    
    # Página 11 - Conclusão
    story.append(Paragraph("Conclusão", heading_style))
    story.append(Paragraph(analise.get('conclusao', ''), body_style))
    
    # Gerar PDF
    doc.build(story)
    
    return buffer.getvalue()

if __name__ == "__main__":
    pdf = gerar_relatorio_pdf_com_ia("João Silva", 22, 24, 18, 16)
    with open('/tmp/teste_relatorio_ia.pdf', 'wb') as f:
        f.write(pdf)
    print("PDF gerado com sucesso!")
