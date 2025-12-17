"""
Gerador de Relatório PDF Completo DISC+ YOU
Cria um relatório profissional com 10-15 páginas, colorido e interativo
"""

from reportlab.lib.pagesizes import letter, A4
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, Table, TableStyle, Image
from reportlab.pdfgen import canvas
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_JUSTIFY
import io
from datetime import datetime
import json

class DiscReportGenerator:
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
        
    def gerar_pdf(self):
        """Gera o PDF completo"""
        buffer = io.BytesIO()
        doc = SimpleDocTemplate(buffer, pagesize=letter, topMargin=0.5*inch, bottomMargin=0.5*inch)
        
        # Estilos
        styles = getSampleStyleSheet()
        
        # Estilos customizados
        titulo_style = ParagraphStyle(
            'CustomTitle',
            parent=styles['Heading1'],
            fontSize=32,
            textColor=colors.HexColor('#008B8B'),
            spaceAfter=6,
            alignment=TA_CENTER,
            fontName='Helvetica-Bold'
        )
        
        subtitulo_style = ParagraphStyle(
            'CustomSubtitle',
            parent=styles['Heading2'],
            fontSize=14,
            textColor=colors.HexColor('#666666'),
            spaceAfter=12,
            alignment=TA_CENTER
        )
        
        secao_style = ParagraphStyle(
            'Secao',
            parent=styles['Heading2'],
            fontSize=18,
            textColor=colors.HexColor('#008B8B'),
            spaceAfter=12,
            spaceBefore=12,
            fontName='Helvetica-Bold'
        )
        
        corpo_style = ParagraphStyle(
            'Corpo',
            parent=styles['BodyText'],
            fontSize=11,
            alignment=TA_JUSTIFY,
            spaceAfter=12,
            leading=14
        )
        
        # Conteúdo do documento
        elements = []
        
        # Página 1: Capa
        elements.extend(self._criar_capa(titulo_style, subtitulo_style))
        elements.append(PageBreak())
        
        # Página 2: Índice
        elements.extend(self._criar_indice(secao_style, corpo_style))
        elements.append(PageBreak())
        
        # Página 3: Resultado Geral
        elements.extend(self._criar_resultado_geral(secao_style, corpo_style))
        elements.append(PageBreak())
        
        # Página 4: Perfil Natural
        elements.extend(self._criar_perfil_natural(secao_style, corpo_style))
        elements.append(PageBreak())
        
        # Página 5: Perfil Adaptado
        elements.extend(self._criar_perfil_adaptado(secao_style, corpo_style))
        elements.append(PageBreak())
        
        # Página 6: Análise de Valores
        elements.extend(self._criar_analise_valores(secao_style, corpo_style))
        elements.append(PageBreak())
        
        # Página 7: Análise Psicológica
        elements.extend(self._criar_analise_psicologica(secao_style, corpo_style))
        elements.append(PageBreak())
        
        # Página 8: Características Principais
        elements.extend(self._criar_caracteristicas(secao_style, corpo_style))
        elements.append(PageBreak())
        
        # Página 9: Profissões Recomendadas
        elements.extend(self._criar_profissoes(secao_style, corpo_style))
        elements.append(PageBreak())
        
        # Página 10: Estilo de Comunicação
        elements.extend(self._criar_comunicacao(secao_style, corpo_style))
        elements.append(PageBreak())
        
        # Página 11: Pontos Fortes
        elements.extend(self._criar_pontos_fortes(secao_style, corpo_style))
        elements.append(PageBreak())
        
        # Página 12: Áreas de Desenvolvimento
        elements.extend(self._criar_areas_desenvolvimento(secao_style, corpo_style))
        elements.append(PageBreak())
        
        # Página 13: Plano de Ação
        elements.extend(self._criar_plano_acao(secao_style, corpo_style))
        elements.append(PageBreak())
        
        # Página 14: Conclusão
        elements.extend(self._criar_conclusao(secao_style, corpo_style))
        
        # Gerar PDF
        doc.build(elements)
        buffer.seek(0)
        return buffer.getvalue()
    
    def _criar_capa(self, titulo_style, subtitulo_style):
        """Cria a página de capa"""
        elements = []
        
        # Espaçamento
        elements.append(Spacer(1, 2*inch))
        
        # Logo/Título
        elements.append(Paragraph("DISC+ YOU", titulo_style))
        elements.append(Spacer(1, 0.3*inch))
        
        # Subtítulo
        elements.append(Paragraph("Resultado Personalizado do Teste DISC", subtitulo_style))
        elements.append(Spacer(1, 1*inch))
        
        # Informações do usuário
        info_style = ParagraphStyle(
            'Info',
            parent=getSampleStyleSheet()['Normal'],
            fontSize=12,
            alignment=TA_CENTER,
            spaceAfter=6
        )
        
        elements.append(Paragraph(f"<b>Nome:</b> {self.nome}", info_style))
        elements.append(Paragraph(f"<b>Data:</b> {self.data}", info_style))
        elements.append(Spacer(1, 1.5*inch))
        
        # Perfil primário destacado
        perfil_info = {
            'D': ('Dominância', '#FF6B6B'),
            'I': ('Influência', '#FFA500'),
            'S': ('Estabilidade', '#4ECDC4'),
            'C': ('Conformidade', '#45B7D1')
        }
        
        nome_perfil, cor = perfil_info[self.perfil_primario]
        
        perfil_style = ParagraphStyle(
            'Perfil',
            parent=getSampleStyleSheet()['Normal'],
            fontSize=16,
            alignment=TA_CENTER,
            textColor=colors.HexColor(cor),
            fontName='Helvetica-Bold'
        )
        
        elements.append(Paragraph(f"Seu Perfil Primário: <b>{self.perfil_primario}</b> - {nome_perfil}", perfil_style))
        
        return elements
    
    def _criar_indice(self, secao_style, corpo_style):
        """Cria a página de índice"""
        elements = []
        
        elements.append(Paragraph("Índice", secao_style))
        elements.append(Spacer(1, 0.2*inch))
        
        indice_items = [
            "1. Resultado Geral do Teste",
            "2. Perfil Natural (Como você é)",
            "3. Perfil Adaptado (Como você se comporta)",
            "4. Análise de Valores",
            "5. Análise Psicológica",
            "6. Características Principais",
            "7. Profissões Recomendadas",
            "8. Estilo de Comunicação",
            "9. Pontos Fortes",
            "10. Áreas de Desenvolvimento",
            "11. Plano de Ação",
            "12. Conclusão"
        ]
        
        for item in indice_items:
            elements.append(Paragraph(item, corpo_style))
        
        return elements
    
    def _criar_resultado_geral(self, secao_style, corpo_style):
        """Cria a seção de resultado geral"""
        elements = []
        
        elements.append(Paragraph("Resultado Geral do Teste", secao_style))
        elements.append(Spacer(1, 0.2*inch))
        
        # Tabela de resultados
        data = [
            ['Perfil', 'Pontuação', 'Intensidade', 'Descrição'],
            ['D - Dominância', f'{self.d}/25', f'{int(self.d/25*100)}%', 'Direto, decidido, competitivo'],
            ['I - Influência', f'{self.i}/25', f'{int(self.i/25*100)}%', 'Comunicativo, entusiasmado, criativo'],
            ['S - Estabilidade', f'{self.s}/25', f'{int(self.s/25*100)}%', 'Paciente, confiável, empático'],
            ['C - Conformidade', f'{self.c}/25', f'{int(self.c/25*100)}%', 'Preciso, analítico, inteligente']
        ]
        
        table = Table(data, colWidths=[1.5*inch, 1.2*inch, 1.2*inch, 2*inch])
        table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#008B8B')),
            ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
            ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, 0), 12),
            ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
            ('BACKGROUND', (0, 1), (-1, -1), colors.beige),
            ('GRID', (0, 0), (-1, -1), 1, colors.black)
        ]))
        
        elements.append(table)
        elements.append(Spacer(1, 0.3*inch))
        
        # Descrição
        descricao = f"""
        Seu perfil primário é <b>{self.perfil_primario}</b>, o que significa que você possui características 
        predominantes deste tipo comportamental. No entanto, todos os perfis DISC estão presentes em você em 
        diferentes intensidades, criando um padrão único e individual.
        """
        elements.append(Paragraph(descricao, corpo_style))
        
        return elements
    
    def _criar_perfil_natural(self, secao_style, corpo_style):
        """Cria a seção de perfil natural"""
        elements = []
        
        elements.append(Paragraph("Perfil Natural (Como você é)", secao_style))
        elements.append(Spacer(1, 0.2*inch))
        
        descricoes = {
            'D': """
            <b>Dominância (D):</b> Você é uma pessoa direta, decidida e focada em resultados. 
            Gosta de desafios, competição e liderança. Você é ambicioso, confiante e toma decisões rapidamente. 
            Prefere ambientes dinâmicos onde pode exercer controle e influência.
            """,
            'I': """
            <b>Influência (I):</b> Você é comunicativo, entusiasmado e gosta de estar cercado de pessoas. 
            Você é criativo, otimista e possui grande carisma. Você influencia outros com facilidade e 
            busca reconhecimento e aprovação social. Você é inspirador e motivador.
            """,
            'S': """
            <b>Estabilidade (S):</b> Você é paciente, confiável e valoriza a harmonia e a estabilidade. 
            Você é leal, empático e um bom ouvinte. Você prefere ambientes previsíveis e trabalha bem em equipe. 
            Você é estável emocionalmente e oferece suporte aos outros.
            """,
            'C': """
            <b>Conformidade (C):</b> Você é cuidadoso, preciso e valoriza a qualidade e a excelência. 
            Você é analítico, detalhista e segue regras e procedimentos. Você busca perfeição e é crítico 
            consigo mesmo. Você é confiável em tarefas complexas que exigem atenção.
            """
        }
        
        elements.append(Paragraph(descricoes[self.perfil_primario], corpo_style))
        
        return elements
    
    def _criar_perfil_adaptado(self, secao_style, corpo_style):
        """Cria a seção de perfil adaptado"""
        elements = []
        
        elements.append(Paragraph("Perfil Adaptado (Como você se comporta)", secao_style))
        elements.append(Spacer(1, 0.2*inch))
        
        descricao = """
        O perfil adaptado reflete como você se comporta em situações de pressão ou quando está tentando 
        se ajustar às expectativas dos outros. Pode ser diferente do seu perfil natural, indicando flexibilidade 
        comportamental. Quanto maior a diferença entre os dois perfis, maior o esforço que você faz para se adaptar.
        """
        elements.append(Paragraph(descricao, corpo_style))
        elements.append(Spacer(1, 0.2*inch))
        
        elementos_adaptacao = [
            "• Você tende a se adaptar bem a diferentes situações",
            "• Você é flexível em seu comportamento quando necessário",
            "• Você consegue ajustar seu estilo para trabalhar com diferentes tipos de pessoas",
            "• Você busca equilíbrio entre suas preferências naturais e as demandas do ambiente"
        ]
        
        for elemento in elementos_adaptacao:
            elements.append(Paragraph(elemento, corpo_style))
        
        return elements
    
    def _criar_analise_valores(self, secao_style, corpo_style):
        """Cria a seção de análise de valores"""
        elements = []
        
        elements.append(Paragraph("Análise de Valores", secao_style))
        elements.append(Spacer(1, 0.2*inch))
        
        valores = {
            'D': ['Poder', 'Controle', 'Eficiência', 'Resultados', 'Independência'],
            'I': ['Reconhecimento', 'Relacionamentos', 'Diversão', 'Criatividade', 'Influência'],
            'S': ['Lealdade', 'Harmonia', 'Segurança', 'Apoio', 'Estabilidade'],
            'C': ['Qualidade', 'Precisão', 'Ordem', 'Análise', 'Excelência']
        }
        
        descricao = f"""
        Seus valores principais refletem o que é importante para você e o que motiva seu comportamento. 
        Como perfil {self.perfil_primario}, seus valores principais são:
        """
        elements.append(Paragraph(descricao, corpo_style))
        elements.append(Spacer(1, 0.1*inch))
        
        for valor in valores[self.perfil_primario]:
            elements.append(Paragraph(f"• <b>{valor}</b>", corpo_style))
        
        return elements
    
    def _criar_analise_psicologica(self, secao_style, corpo_style):
        """Cria a seção de análise psicológica"""
        elements = []
        
        elements.append(Paragraph("Análise Psicológica", secao_style))
        elements.append(Spacer(1, 0.2*inch))
        
        analises = {
            'D': """
            Psicologicamente, você é orientado para ação e resultados. Você possui um locus de controle interno forte, 
            acreditando que pode influenciar os eventos ao seu redor. Você é assertivo, confiante e às vezes pode ser 
            percebido como agressivo. Você busca dominar situações e evita situações onde não tem controle.
            """,
            'I': """
            Psicologicamente, você é orientado para pessoas e relacionamentos. Você busca aprovação social e reconhecimento. 
            Você é otimista e vê o lado positivo das situações. Você pode ser impulsivo em suas decisões e às vezes 
            negligencia detalhes importantes. Você prospera em ambientes sociais e colaborativos.
            """,
            'S': """
            Psicologicamente, você é orientado para estabilidade e segurança. Você é avesso ao risco e prefere manter 
            o status quo. Você é confiável e leal, mas pode ser resistente à mudança. Você busca harmonia nos relacionamentos 
            e evita conflitos. Você é emocionalmente estável e oferece suporte aos outros.
            """,
            'C': """
            Psicologicamente, você é orientado para qualidade e precisão. Você é crítico e analítico, buscando entender 
            completamente as situações antes de agir. Você é perfeccionista e pode ser autocrítico. Você valoriza regras 
            e procedimentos. Você é confiável em tarefas complexas que exigem atenção aos detalhes.
            """
        }
        
        elements.append(Paragraph(analises[self.perfil_primario], corpo_style))
        
        return elements
    
    def _criar_caracteristicas(self, secao_style, corpo_style):
        """Cria a seção de características principais"""
        elements = []
        
        elements.append(Paragraph("Características Principais", secao_style))
        elements.append(Spacer(1, 0.2*inch))
        
        caracteristicas = {
            'D': {
                'Pontos Fortes': ['Liderança', 'Decisão rápida', 'Competitividade', 'Foco em resultados', 'Coragem'],
                'Desafios': ['Impaciência', 'Agressividade', 'Dificuldade em ouvir', 'Rigidez', 'Falta de empatia']
            },
            'I': {
                'Pontos Fortes': ['Comunicação', 'Entusiasmo', 'Criatividade', 'Carisma', 'Otimismo'],
                'Desafios': ['Impulsividade', 'Falta de foco', 'Dificuldade com detalhes', 'Superficialidade', 'Falta de disciplina']
            },
            'S': {
                'Pontos Fortes': ['Paciência', 'Confiabilidade', 'Harmonia', 'Lealdade', 'Empatia'],
                'Desafios': ['Resistência à mudança', 'Passividade', 'Dificuldade em tomar decisões', 'Falta de iniciativa', 'Medo do novo']
            },
            'C': {
                'Pontos Fortes': ['Atenção aos detalhes', 'Qualidade', 'Análise', 'Precisão', 'Organização'],
                'Desafios': ['Perfeccionismo', 'Crítica excessiva', 'Rigidez', 'Dificuldade em delegar', 'Análise paralisante']
            }
        }
        
        carac = caracteristicas[self.perfil_primario]
        
        elements.append(Paragraph("<b>Pontos Fortes:</b>", corpo_style))
        for ponto in carac['Pontos Fortes']:
            elements.append(Paragraph(f"• {ponto}", corpo_style))
        
        elements.append(Spacer(1, 0.2*inch))
        elements.append(Paragraph("<b>Desafios:</b>", corpo_style))
        for desafio in carac['Desafios']:
            elements.append(Paragraph(f"• {desafio}", corpo_style))
        
        return elements
    
    def _criar_profissoes(self, secao_style, corpo_style):
        """Cria a seção de profissões recomendadas"""
        elements = []
        
        elements.append(Paragraph("Profissões Recomendadas", secao_style))
        elements.append(Spacer(1, 0.2*inch))
        
        profissoes = {
            'D': ['Executivo', 'Gerente de Projetos', 'Empreendedor', 'Advogado', 'Militar', 'Vendedor', 'Consultor'],
            'I': ['Apresentador', 'Ator', 'Vendedor', 'Publicitário', 'Relações Públicas', 'Professor', 'Jornalista'],
            'S': ['Enfermeiro', 'Assistente Social', 'Professor', 'Psicólogo', 'Recursos Humanos', 'Contador', 'Secretário'],
            'C': ['Engenheiro', 'Contador', 'Analista de Sistemas', 'Pesquisador', 'Auditor', 'Técnico', 'Programador']
        }
        
        descricao = f"""
        Com base em seu perfil {self.perfil_primario}, as seguintes profissões podem ser bem adequadas para você:
        """
        elements.append(Paragraph(descricao, corpo_style))
        elements.append(Spacer(1, 0.1*inch))
        
        for prof in profissoes[self.perfil_primario]:
            elements.append(Paragraph(f"• {prof}", corpo_style))
        
        return elements
    
    def _criar_comunicacao(self, secao_style, corpo_style):
        """Cria a seção de estilo de comunicação"""
        elements = []
        
        elements.append(Paragraph("Estilo de Comunicação", secao_style))
        elements.append(Spacer(1, 0.2*inch))
        
        comunicacao = {
            'D': """
            Seu estilo de comunicação é direto, objetivo e focado em resultados. Você prefere comunicação clara e concisa. 
            Você é assertivo e não hesita em expressar suas opiniões. Para se comunicar melhor com você, as pessoas devem 
            ser diretas, focadas em resultados e respeitarem sua autonomia.
            """,
            'I': """
            Seu estilo de comunicação é entusiasmado, expressivo e focado em relacionamentos. Você gosta de conversar e 
            compartilhar histórias. Você é expressivo e usa muitos gestos. Para se comunicar melhor com você, as pessoas 
            devem ser amigáveis, entusiasmadas e reconhecer suas contribuições.
            """,
            'S': """
            Seu estilo de comunicação é paciente, atencioso e focado em harmonia. Você é um bom ouvinte e se preocupa 
            com os sentimentos dos outros. Você prefere comunicação calma e respeitosa. Para se comunicar melhor com você, 
            as pessoas devem ser pacientes, consideradas e reconhecer sua lealdade.
            """,
            'C': """
            Seu estilo de comunicação é preciso, analítico e focado em detalhes. Você gosta de fatos e dados. Você é 
            cuidadoso em suas palavras e prefere comunicação estruturada. Para se comunicar melhor com você, as pessoas 
            devem ser precisas, fornecer dados e respeitar sua necessidade de análise.
            """
        }
        
        elements.append(Paragraph(comunicacao[self.perfil_primario], corpo_style))
        
        return elements
    
    def _criar_pontos_fortes(self, secao_style, corpo_style):
        """Cria a seção de pontos fortes"""
        elements = []
        
        elements.append(Paragraph("Seus Pontos Fortes", secao_style))
        elements.append(Spacer(1, 0.2*inch))
        
        descricao = f"""
        Como perfil {self.perfil_primario}, você possui habilidades e características únicas que o tornam valioso 
        em muitos contextos. Aqui estão seus principais pontos fortes:
        """
        elements.append(Paragraph(descricao, corpo_style))
        elements.append(Spacer(1, 0.2*inch))
        
        pontos = {
            'D': [
                ('Liderança', 'Você naturalmente assume posições de liderança e inspira outros a alcançarem objetivos.'),
                ('Decisão Rápida', 'Você toma decisões rapidamente, mesmo sob pressão.'),
                ('Foco em Resultados', 'Você mantém o foco em objetivos e trabalha para alcançá-los.'),
                ('Coragem', 'Você não tem medo de desafios e está disposto a correr riscos calculados.'),
                ('Competitividade', 'Você prospera em ambientes competitivos e busca constantemente melhorar.')
            ],
            'I': [
                ('Comunicação', 'Você é um comunicador natural e consegue expressar suas ideias de forma clara e atrativa.'),
                ('Entusiasmo', 'Seu entusiasmo é contagiante e motiva outros ao seu redor.'),
                ('Criatividade', 'Você pensa de forma criativa e gera ideias inovadoras.'),
                ('Carisma', 'Você tem uma presença atrativa que atrai e influencia outras pessoas.'),
                ('Otimismo', 'Você vê o lado positivo das situações e mantém a esperança mesmo em tempos difíceis.')
            ],
            'S': [
                ('Paciência', 'Você é paciente e consegue lidar com situações difíceis sem se frustrar.'),
                ('Confiabilidade', 'Você é alguém em quem as pessoas podem confiar e contar.'),
                ('Harmonia', 'Você trabalha para manter a paz e a harmonia nos relacionamentos.'),
                ('Lealdade', 'Você é leal aos seus amigos e colegas e mantém relacionamentos duradouros.'),
                ('Empatia', 'Você consegue se colocar no lugar dos outros e entender seus sentimentos.')
            ],
            'C': [
                ('Atenção aos Detalhes', 'Você nota detalhes que outros perdem e garante qualidade.'),
                ('Qualidade', 'Você busca excelência em tudo que faz e não aceita trabalho medíocre.'),
                ('Análise', 'Você consegue analisar situações complexas e encontrar soluções lógicas.'),
                ('Precisão', 'Você é preciso e confiável em tarefas que exigem atenção.'),
                ('Organização', 'Você mantém tudo organizado e segue procedimentos estruturados.')
            ]
        }
        
        for titulo, descricao_ponto in pontos[self.perfil_primario]:
            elements.append(Paragraph(f"<b>{titulo}:</b> {descricao_ponto}", corpo_style))
            elements.append(Spacer(1, 0.1*inch))
        
        return elements
    
    def _criar_areas_desenvolvimento(self, secao_style, corpo_style):
        """Cria a seção de áreas de desenvolvimento"""
        elements = []
        
        elements.append(Paragraph("Áreas de Desenvolvimento", secao_style))
        elements.append(Spacer(1, 0.2*inch))
        
        descricao = f"""
        Todos temos áreas onde podemos crescer e melhorar. Como perfil {self.perfil_primario}, aqui estão algumas 
        áreas onde você pode focar seu desenvolvimento:
        """
        elements.append(Paragraph(descricao, corpo_style))
        elements.append(Spacer(1, 0.2*inch))
        
        areas = {
            'D': [
                ('Empatia', 'Desenvolva sua capacidade de entender e se preocupar com os sentimentos dos outros.'),
                ('Escuta Ativa', 'Trabalhe em ouvir atentamente o que os outros têm a dizer.'),
                ('Paciência', 'Cultive a paciência e a disposição de esperar pelos resultados.'),
                ('Flexibilidade', 'Seja mais flexível e aberto a diferentes perspectivas.'),
                ('Delegação', 'Aprenda a confiar em outros e delegar tarefas.')
            ],
            'I': [
                ('Foco', 'Desenvolva sua capacidade de se concentrar em uma tarefa por mais tempo.'),
                ('Detalhes', 'Preste mais atenção aos detalhes e à precisão.'),
                ('Disciplina', 'Cultive a disciplina e a consistência em suas ações.'),
                ('Análise', 'Desenvolva suas habilidades analíticas e de pensamento crítico.'),
                ('Responsabilidade', 'Assuma mais responsabilidade pelas suas ações.')
            ],
            'S': [
                ('Iniciativa', 'Desenvolva sua capacidade de tomar iniciativa e ser proativo.'),
                ('Assertividade', 'Trabalhe em ser mais assertivo e defender suas opiniões.'),
                ('Mudança', 'Seja mais aberto à mudança e à inovação.'),
                ('Decisão', 'Desenvolva sua capacidade de tomar decisões rapidamente.'),
                ('Ambição', 'Cultive a ambição e o desejo de crescimento pessoal.')
            ],
            'C': [
                ('Flexibilidade', 'Seja mais flexível e menos rígido em suas expectativas.'),
                ('Delegação', 'Aprenda a confiar em outros e delegar tarefas.'),
                ('Ação', 'Desenvolva sua capacidade de agir mesmo com informações incompletas.'),
                ('Relacionamentos', 'Trabalhe em construir relacionamentos mais calorosos e pessoais.'),
                ('Otimismo', 'Cultive uma perspectiva mais otimista da vida.')
            ]
        }
        
        for titulo, descricao_area in areas[self.perfil_primario]:
            elements.append(Paragraph(f"<b>{titulo}:</b> {descricao_area}", corpo_style))
            elements.append(Spacer(1, 0.1*inch))
        
        return elements
    
    def _criar_plano_acao(self, secao_style, corpo_style):
        """Cria a seção de plano de ação"""
        elements = []
        
        elements.append(Paragraph("Plano de Ação", secao_style))
        elements.append(Spacer(1, 0.2*inch))
        
        descricao = """
        Para maximizar seu potencial e alcançar seus objetivos, aqui está um plano de ação personalizado:
        """
        elements.append(Paragraph(descricao, corpo_style))
        elements.append(Spacer(1, 0.2*inch))
        
        plano = {
            'D': [
                'Estabeleça objetivos claros e mensuráveis para os próximos 3-6 meses.',
                'Trabalhe em desenvolver sua empatia através de coaching ou treinamento.',
                'Pratique escuta ativa em suas conversas diárias.',
                'Delegue tarefas e confie em seus colegas.',
                'Busque feedback regularmente para entender como seus comportamentos afetam outros.',
                'Considere um mentor que possa ajudá-lo a desenvolver sua liderança de forma mais inclusiva.'
            ],
            'I': [
                'Estabeleça sistemas para manter o foco em tarefas importantes.',
                'Trabalhe em melhorar sua atenção aos detalhes através de checklist e processos.',
                'Desenvolva uma rotina de trabalho estruturada.',
                'Busque aprender mais sobre análise e pensamento crítico.',
                'Assuma responsabilidade pelas suas ações e compromissos.',
                'Encontre um mentor que possa ajudá-lo a desenvolver disciplina e consistência.'
            ],
            'S': [
                'Estabeleça objetivos de crescimento pessoal e profissional.',
                'Trabalhe em ser mais assertivo e defender suas opiniões.',
                'Busque oportunidades para liderar projetos pequenos.',
                'Desenvolva sua capacidade de tomar decisões rapidamente.',
                'Cultive a ambição e o desejo de crescimento.',
                'Encontre um mentor que possa ajudá-lo a sair da zona de conforto.'
            ],
            'C': [
                'Trabalhe em ser mais flexível em suas expectativas.',
                'Aprenda a confiar em outros e delegar tarefas.',
                'Desenvolva sua capacidade de tomar ação mesmo com informações incompletas.',
                'Trabalhe em construir relacionamentos mais calorosos e pessoais.',
                'Cultive uma perspectiva mais otimista da vida.',
                'Encontre um mentor que possa ajudá-lo a equilibrar perfeição com progresso.'
            ]
        }
        
        for i, acao in enumerate(plano[self.perfil_primario], 1):
            elements.append(Paragraph(f"<b>{i}.</b> {acao}", corpo_style))
            elements.append(Spacer(1, 0.1*inch))
        
        return elements
    
    def _criar_conclusao(self, secao_style, corpo_style):
        """Cria a seção de conclusão"""
        elements = []
        
        elements.append(Paragraph("Conclusão", secao_style))
        elements.append(Spacer(1, 0.2*inch))
        
        conclusoes = {
            'D': """
            Seu perfil DISC é Dominância. Você é um líder natural, focado em resultados e sempre buscando novos desafios. 
            Sua capacidade de tomar decisões rápidas e sua determinação são seus maiores ativos. Lembre-se de que o sucesso 
            verdadeiro vem não apenas de alcançar objetivos, mas também de levar outras pessoas com você. Desenvolva sua empatia 
            e sua capacidade de ouvir, e você se tornará um líder ainda mais eficaz e respeitado.
            """,
            'I': """
            Seu perfil DISC é Influência. Você é um comunicador natural, criativo e inspirador. Sua capacidade de motivar 
            outros e sua visão otimista são seus maiores ativos. Lembre-se de que o sucesso verdadeiro vem não apenas de 
            inspirar outros, mas também de entregar resultados consistentes. Desenvolva sua disciplina e sua atenção aos detalhes, 
            e você se tornará um profissional ainda mais valioso e confiável.
            """,
            'S': """
            Seu perfil DISC é Estabilidade. Você é confiável, leal e um grande apoio para aqueles ao seu redor. Sua capacidade 
            de manter a harmonia e sua empatia são seus maiores ativos. Lembre-se de que o sucesso verdadeiro vem não apenas de 
            manter a paz, mas também de buscar crescimento e mudança. Desenvolva sua assertividade e sua disposição de tomar 
            riscos calculados, e você se tornará um profissional ainda mais eficaz e realizado.
            """,
            'C': """
            Seu perfil DISC é Conformidade. Você é preciso, analítico e dedicado à qualidade. Sua capacidade de pensar criticamente 
            e sua atenção aos detalhes são seus maiores ativos. Lembre-se de que o sucesso verdadeiro vem não apenas de buscar 
            perfeição, mas também de ser flexível e de confiar em outros. Desenvolva sua flexibilidade e sua capacidade de tomar 
            ação mesmo com informações incompletas, e você se tornará um profissional ainda mais eficaz e realizado.
            """
        }
        
        elements.append(Paragraph(conclusoes[self.perfil_primario], corpo_style))
        elements.append(Spacer(1, 0.3*inch))
        
        # Rodapé
        rodape = """
        <b>Próximos Passos:</b><br/>
        1. Reflita sobre os insights fornecidos neste relatório.<br/>
        2. Identifique uma ou duas áreas de desenvolvimento para focar nos próximos meses.<br/>
        3. Compartilhe este relatório com um mentor ou coach que possa ajudá-lo em seu desenvolvimento.<br/>
        4. Revise este relatório periodicamente para acompanhar seu progresso.<br/>
        <br/>
        <i>© 2025 DISC+ YOU - Todos os direitos reservados</i>
        """
        
        elements.append(Paragraph(rodape, corpo_style))
        
        return elements


def gerar_relatorio_pdf(nome, d, i, s, c):
    """Função auxiliar para gerar o PDF"""
    gerador = DiscReportGenerator(nome, d, i, s, c)
    return gerador.gerar_pdf()
