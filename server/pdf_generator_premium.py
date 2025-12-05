"""
Gerador de Relatório PDF Premium DISC+ YOU - Versão Compacta
Cria um relatório encantador em uma única coluna contínua
"""

from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_JUSTIFY
import io
from datetime import datetime

class DiscPremiumReportGenerator:
    def __init__(self, nome, d, i, s, c):
        self.nome = nome
        self.d = d
        self.i = i
        self.s = s
        self.c = c
        self.data = datetime.now().strftime("%d/%m/%Y")
        
        # Determinar perfil primário
        scores = {'D': d, 'I': i, 'S': s, 'C': c}
        self.perfil_primario = max(scores, key=scores.get)
        
        # Cores por tipo
        self.cores = {
            'D': '#FF6B6B',
            'I': '#FFA500',
            'S': '#4ECDC4',
            'C': '#45B7D1'
        }
        
        # Nomes dos perfis
        self.nomes_perfis = {
            'D': 'Dominância',
            'I': 'Influência',
            'S': 'Estabilidade',
            'C': 'Conformidade'
        }
        
    def gerar_pdf(self):
        """Gera o PDF premium compacto"""
        buffer = io.BytesIO()
        doc = SimpleDocTemplate(buffer, pagesize=letter, topMargin=0.5*inch, bottomMargin=0.5*inch)
        
        elements = []
        styles = getSampleStyleSheet()
        
        # Estilos customizados
        titulo_principal = ParagraphStyle(
            'TituloPrincipal',
            parent=styles['Heading1'],
            fontSize=28,
            textColor=colors.HexColor(self.cores[self.perfil_primario]),
            alignment=TA_CENTER,
            fontName='Helvetica-Bold',
            spaceAfter=6
        )
        
        titulo_secao = ParagraphStyle(
            'TituloSecao',
            parent=styles['Heading2'],
            fontSize=14,
            textColor=colors.HexColor(self.cores[self.perfil_primario]),
            fontName='Helvetica-Bold',
            spaceAfter=6,
            spaceBefore=8
        )
        
        corpo = ParagraphStyle(
            'Corpo',
            parent=styles['Normal'],
            fontSize=10,
            alignment=TA_JUSTIFY,
            spaceAfter=8,
            leading=12,
            textColor=colors.HexColor('#333333')
        )
        
        corpo_pequeno = ParagraphStyle(
            'CorpoPequeno',
            parent=styles['Normal'],
            fontSize=9,
            alignment=TA_JUSTIFY,
            spaceAfter=6,
            leading=11,
            textColor=colors.HexColor('#333333')
        )
        
        # ===== CAPA =====
        elements.append(Spacer(1, 0.8*inch))
        elements.append(Paragraph("DISC+ YOU", titulo_principal))
        elements.append(Paragraph("Seu Relatório Personalizado de Personalidade", 
            ParagraphStyle('Subtitulo', parent=styles['Normal'], fontSize=12, 
            textColor=colors.HexColor('#666666'), alignment=TA_CENTER, spaceAfter=12)))
        
        elements.append(Spacer(1, 0.2*inch))
        elements.append(Paragraph(f"<b>Tipo {self.perfil_primario}</b> - {self.nomes_perfis[self.perfil_primario]}", 
            ParagraphStyle('Perfil', parent=styles['Normal'], fontSize=14, 
            textColor=colors.HexColor(self.cores[self.perfil_primario]), alignment=TA_CENTER, spaceAfter=8)))
        
        elements.append(Paragraph(f"{self.nome} | {self.data}", 
            ParagraphStyle('Info', parent=styles['Normal'], fontSize=10, 
            textColor=colors.HexColor('#666666'), alignment=TA_CENTER, spaceAfter=12)))
        
        elements.append(Spacer(1, 0.3*inch))
        
        # ===== SCORES =====
        scores_data = [
            ['Dimensão', 'Score', '%', 'Nível'],
            ['D - Dominância', f'{self.d}/25', f'{int(self.d/25*100)}%', self._nivel_score(self.d)],
            ['I - Influência', f'{self.i}/25', f'{int(self.i/25*100)}%', self._nivel_score(self.i)],
            ['S - Estabilidade', f'{self.s}/25', f'{int(self.s/25*100)}%', self._nivel_score(self.s)],
            ['C - Conformidade', f'{self.c}/25', f'{int(self.c/25*100)}%', self._nivel_score(self.c)]
        ]
        
        scores_table = Table(scores_data, colWidths=[1.5*inch, 0.9*inch, 0.7*inch, 1*inch])
        scores_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor(self.cores[self.perfil_primario])),
            ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
            ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, 0), 9),
            ('BOTTOMPADDING', (0, 0), (-1, 0), 6),
            ('BACKGROUND', (0, 1), (-1, -1), colors.HexColor('#F9F9F9')),
            ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#CCCCCC')),
            ('FONTSIZE', (0, 1), (-1, -1), 9)
        ]))
        
        elements.append(scores_table)
        elements.append(Spacer(1, 0.15*inch))
        
        # ===== ANÁLISE PROFUNDA =====
        elements.append(Paragraph("Quem Você É", titulo_secao))
        
        analises = {
            'D': "Você é um tipo D - Dominância. Você possui uma orientação natural para resultados, ação e liderança. Você vê o mundo como um lugar onde há objetivos a alcançar e problemas a resolver. Você é pragmático e direto, preferindo ir direto ao ponto. Você avalia rapidamente situações e toma decisões com confiança.",
            'I': "Você é um tipo I - Influência. Você possui uma orientação natural para pessoas, relacionamentos e comunicação. Você vê o mundo como um lugar cheio de oportunidades para se conectar e inspirar. Você é otimista e criativo, vendo possibilidades onde outros veem obstáculos. Você é intuitivo sobre as emoções das pessoas.",
            'S': "Você é um tipo S - Estabilidade. Você possui uma orientação natural para harmonia, relacionamentos e consistência. Você vê o mundo como um lugar onde a lealdade e a cooperação são importantes. Você é empático e considerado, pensando em como suas ações afetam os outros. Você prefere estabilidade e previsibilidade.",
            'C': "Você é um tipo C - Conformidade. Você possui uma orientação natural para qualidade, precisão e compreensão. Você vê o mundo como um lugar complexo que requer análise cuidadosa. Você é analítico e detalhista, buscando compreender como as coisas funcionam. Você é cuidadoso em suas conclusões e decisões."
        }
        
        elements.append(Paragraph(analises[self.perfil_primario], corpo_pequeno))
        elements.append(Spacer(1, 0.1*inch))
        
        # ===== SUPERPODERES =====
        elements.append(Paragraph("Seus Superpoderes", titulo_secao))
        
        superpoderes = {
            'D': [
                ('Liderança Natural', 'Você tem a capacidade inata de tomar a frente e guiar outros.'),
                ('Decisão Rápida', 'Você pode tomar decisões difíceis rapidamente, mesmo sob pressão.'),
                ('Foco em Resultados', 'Você mantém o foco no que realmente importa.'),
                ('Coragem', 'Você enfrenta desafios com confiança, inspirando outros.')
            ],
            'I': [
                ('Comunicação Inspiradora', 'Você tem o dom de comunicar ideias de forma que inspira.'),
                ('Criatividade', 'Você vê possibilidades criativas onde outros veem limitações.'),
                ('Carisma', 'Você atrai as pessoas naturalmente e cria conexões genuínas.'),
                ('Otimismo', 'Você vê o lado positivo das situações e transmite esperança.')
            ],
            'S': [
                ('Empatia', 'Você compreende genuinamente os sentimentos e necessidades dos outros.'),
                ('Lealdade', 'Você é um parceiro confiável que mantém seus compromissos.'),
                ('Paciência', 'Você pode apoiar outros no seu próprio ritmo.'),
                ('Harmonia', 'Você cria ambientes onde as pessoas se sentem seguras.')
            ],
            'C': [
                ('Análise Profunda', 'Você pode entender sistemas complexos e identificar padrões.'),
                ('Qualidade', 'Você tem um compromisso genuíno com a excelência.'),
                ('Integridade', 'Você segue seus princípios com consistência.'),
                ('Pensamento Crítico', 'Você questiona suposições e busca compreensão profunda.')
            ]
        }
        
        for poder, desc in superpoderes[self.perfil_primario]:
            elements.append(Paragraph(f"<b>✦ {poder}:</b> {desc}", corpo_pequeno))
        
        elements.append(Spacer(1, 0.1*inch))
        
        # ===== DESAFIOS =====
        elements.append(Paragraph("Desafios a Superar", titulo_secao))
        
        desafios = {
            'D': [
                ('Impaciência', 'Você pode se impacientar com pessoas que não se movem tão rápido.'),
                ('Dificuldade em Ouvir', 'Você pode não dar tempo suficiente para ouvir perspectivas diferentes.'),
                ('Falta de Empatia', 'Você pode negligenciar o impacto emocional de suas ações.')
            ],
            'I': [
                ('Impulsividade', 'Você pode agir sem pensar nas consequências de longo prazo.'),
                ('Falta de Foco', 'Você pode se dispersar entre muitas ideias e projetos.'),
                ('Dificuldade com Detalhes', 'Você pode negligenciar detalhes importantes.')
            ],
            'S': [
                ('Resistência à Mudança', 'Você pode resistir a mudanças necessárias por medo.'),
                ('Passividade', 'Você pode ser muito passivo e não tomar iniciativa.'),
                ('Acomodação Excessiva', 'Você pode ceder demais para manter a paz.')
            ],
            'C': [
                ('Perfeccionismo', 'Você pode ser excessivamente crítico consigo e com os outros.'),
                ('Rigidez', 'Você pode ser inflexível quando as regras são violadas.'),
                ('Paralisia Analítica', 'Você pode analisar demais e agir de menos.')
            ]
        }
        
        for desafio, desc in desafios[self.perfil_primario]:
            elements.append(Paragraph(f"<b>⚡ {desafio}:</b> {desc}", corpo_pequeno))
        
        elements.append(Spacer(1, 0.1*inch))
        
        # ===== CARREIRAS =====
        elements.append(Paragraph("Carreiras Ideais", titulo_secao))
        
        carreiras = {
            'D': "CEO, Diretor Executivo, Gerente de Projetos, Empreendedor, Consultor, Vendedor, Militar, Advogado, Cirurgião, Piloto, Treinador Esportivo.",
            'I': "Apresentador, Palestrante, Vendedor, Gerente de Marketing, Ator, Músico, Jornalista, Professor, Coach, Relações Públicas, Influenciador Digital.",
            'S': "Enfermeiro, Psicólogo, Assistente Social, Professor, Conselheiro, Gerente de RH, Terapeuta, Médico de Família, Coordenador de Projetos.",
            'C': "Engenheiro, Cientista, Pesquisador, Contador, Auditor, Analista de Sistemas, Arquiteto, Programador, Estatístico, Especialista em Conformidade."
        }
        
        elements.append(Paragraph(carreiras[self.perfil_primario], corpo_pequeno))
        elements.append(Spacer(1, 0.1*inch))
        
        # ===== ESTILO DE TRABALHO =====
        elements.append(Paragraph("Como Você Trabalha", titulo_secao))
        
        estilos = {
            'D': "<b>Ambiente:</b> Dinâmico e desafiador. <b>Motivação:</b> Objetivos claros e reconhecimento. <b>Liderança:</b> Pelo exemplo e determinação. <b>Conflito:</b> Enfrenta diretamente.",
            'I': "<b>Ambiente:</b> Colaborativo e criativo. <b>Motivação:</b> Reconhecimento e relacionamentos. <b>Liderança:</b> Pela inspiração. <b>Conflito:</b> Busca diálogo e compreensão.",
            'S': "<b>Ambiente:</b> Estável e cooperativo. <b>Motivação:</b> Segurança e relacionamentos. <b>Liderança:</b> Pelo apoio e empatia. <b>Conflito:</b> Evita e busca harmonia.",
            'C': "<b>Ambiente:</b> Estruturado e organizado. <b>Motivação:</b> Aprender e alcançar excelência. <b>Liderança:</b> Pelo exemplo e qualidade. <b>Conflito:</b> Análise lógica."
        }
        
        elements.append(Paragraph(estilos[self.perfil_primario], corpo_pequeno))
        elements.append(Spacer(1, 0.1*inch))
        
        # ===== DICAS DE DESENVOLVIMENTO =====
        elements.append(Paragraph("Dicas Para Seu Desenvolvimento", titulo_secao))
        
        dicas = {
            'D': [
                "Pratique ouvir ativamente e considerar os sentimentos dos outros.",
                "Lembre-se de que nem todos se movem no seu ritmo.",
                "Confie que outros podem fazer o trabalho bem, mesmo que de forma diferente.",
                "Esteja aberto a outras perspectivas e formas de alcançar objetivos."
            ],
            'I': [
                "Escolha 3-5 objetivos principais e dedique-se a alcançá-los completamente.",
                "Aprofunde-se em tópicos em vez de apenas arranhar a superfície.",
                "Implemente sistemas para rastrear compromissos e responsabilidades.",
                "Siga através de seus compromissos, mesmo quando o entusiasmo inicial diminui."
            ],
            'S': [
                "Aprenda a expressar suas necessidades e estabelecer limites saudáveis.",
                "Tome a liderança em situações em vez de sempre esperar que outros o façam.",
                "Veja a mudança como uma oportunidade de crescimento em vez de uma ameaça.",
                "Pratique tomar decisões rapidamente, mesmo com informações incompletas."
            ],
            'C': [
                "Aceite que a perfeição é impossível e que 'bom o suficiente' é frequentemente bom.",
                "Tome decisões com as informações que tem em vez de esperar por mais dados.",
                "Confie que outros podem fazer o trabalho bem, mesmo que não seja perfeito.",
                "Reconheça o que está funcionando bem, não apenas o que está errado."
            ]
        }
        
        for dica in dicas[self.perfil_primario]:
            elements.append(Paragraph(f"• {dica}", corpo_pequeno))
        
        elements.append(Spacer(1, 0.1*inch))
        
        # ===== CONCLUSÃO =====
        elements.append(Paragraph("Sua Jornada Começa Agora", titulo_secao))
        
        conclusoes = {
            'D': "Você é um líder natural com o potencial de alcançar coisas extraordinárias. Sua determinação e foco são seus maiores ativos. Seu desafio agora é equilibrar sua ambição com empatia. Quando você fizer isso, você não apenas alcançará seus objetivos - você inspirará outros a alcançarem os deles também.",
            'I': "Você é um comunicador inspirador com o potencial de criar impacto significativo. Seu entusiasmo e carisma são seus maiores ativos. Seu desafio agora é canalizar sua energia em direções significativas. Quando você fizer isso, você criará mudança duradoura, não apenas momentos alegres.",
            'S': "Você é um parceiro confiável com o potencial de criar harmonia e segurança. Sua empatia e lealdade são seus maiores ativos. Seu desafio agora é equilibrar seu apoio com assertividade. Quando você fizer isso, você capacitará outros a alcançarem seu potencial completo.",
            'C': "Você é um pensador profundo com o potencial de criar excelência. Sua inteligência e integridade são seus maiores ativos. Seu desafio agora é equilibrar sua análise com ação. Quando você fizer isso, você criará impacto e mudança significativa."
        }
        
        elements.append(Paragraph(conclusoes[self.perfil_primario], corpo_pequeno))
        
        elements.append(Spacer(1, 0.15*inch))
        
        # ===== RODAPÉ =====
        footer_style = ParagraphStyle(
            'Footer',
            parent=styles['Normal'],
            fontSize=8,
            alignment=TA_CENTER,
            textColor=colors.HexColor('#999999')
        )
        
        elements.append(Paragraph("---", footer_style))
        elements.append(Paragraph(f"DISC+ YOU | {self.data}", footer_style))
        elements.append(Paragraph("Plataforma de Avaliação de Personalidade e Orientação de Carreira", footer_style))
        
        doc.build(elements)
        buffer.seek(0)
        return buffer.getvalue()
    
    def _nivel_score(self, score):
        """Retorna o nível do score"""
        if score >= 20:
            return "Muito Alto"
        elif score >= 15:
            return "Alto"
        elif score >= 10:
            return "Moderado"
        else:
            return "Baixo"

def gerar_relatorio_pdf_premium(nome, d, i, s, c):
    """Função wrapper para gerar PDF premium"""
    generator = DiscPremiumReportGenerator(nome, d, i, s, c)
    return generator.gerar_pdf()
