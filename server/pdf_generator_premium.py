"""
Gerador de Relatório PDF Premium DISC+ YOU
Cria um relatório encantador, interativo e visualmente impactante
"""

from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, Table, TableStyle
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_JUSTIFY, TA_RIGHT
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
        """Gera o PDF premium completo"""
        buffer = io.BytesIO()
        doc = SimpleDocTemplate(buffer, pagesize=letter, topMargin=0.4*inch, bottomMargin=0.4*inch)
        
        elements = []
        
        # Página 1: Capa Visual Impactante
        elements.extend(self._criar_capa_premium())
        elements.append(PageBreak())
        
        # Página 2: Seu Perfil em Uma Frase
        elements.extend(self._criar_perfil_resumido())
        elements.append(PageBreak())
        
        # Página 3: Análise Profunda Personalizada
        elements.extend(self._criar_analise_profunda())
        elements.append(PageBreak())
        
        # Página 4: Seus Superpoderes
        elements.extend(self._criar_superpoderes())
        elements.append(PageBreak())
        
        # Página 5: Desafios a Superar
        elements.extend(self._criar_desafios())
        elements.append(PageBreak())
        
        # Página 6: Carreiras Ideais
        elements.extend(self._criar_carreiras_ideais())
        elements.append(PageBreak())
        
        # Página 7: Como Você Trabalha
        elements.extend(self._criar_estilo_trabalho())
        elements.append(PageBreak())
        
        # Página 8: Relacionamentos
        elements.extend(self._criar_relacionamentos())
        elements.append(PageBreak())
        
        # Página 9: Dicas de Desenvolvimento
        elements.extend(self._criar_desenvolvimento())
        elements.append(PageBreak())
        
        # Página 10: Seu Plano de Ação
        elements.extend(self._criar_plano_acao_premium())
        elements.append(PageBreak())
        
        # Página 11: Conclusão Inspiradora
        elements.extend(self._criar_conclusao_premium())
        
        doc.build(elements)
        buffer.seek(0)
        return buffer.getvalue()
    
    def _criar_capa_premium(self):
        """Capa visual impactante"""
        elements = []
        styles = getSampleStyleSheet()
        
        # Espaçamento superior
        elements.append(Spacer(1, 1.5*inch))
        
        # Logo
        logo_style = ParagraphStyle(
            'Logo',
            parent=styles['Heading1'],
            fontSize=48,
            textColor=colors.HexColor(self.cores[self.perfil_primario]),
            alignment=TA_CENTER,
            fontName='Helvetica-Bold',
            spaceAfter=12
        )
        elements.append(Paragraph("DISC+ YOU", logo_style))
        
        # Tagline
        tagline_style = ParagraphStyle(
            'Tagline',
            parent=styles['Normal'],
            fontSize=16,
            textColor=colors.HexColor('#666666'),
            alignment=TA_CENTER,
            spaceAfter=24
        )
        elements.append(Paragraph("Seu Relatório Personalizado de Personalidade", tagline_style))
        
        # Linha decorativa
        elements.append(Spacer(1, 0.3*inch))
        
        # Perfil primário em destaque
        perfil_style = ParagraphStyle(
            'PerfilDestaque',
            parent=styles['Heading2'],
            fontSize=32,
            textColor=colors.HexColor(self.cores[self.perfil_primario]),
            alignment=TA_CENTER,
            fontName='Helvetica-Bold',
            spaceAfter=12
        )
        elements.append(Paragraph(f"Tipo {self.perfil_primario}", perfil_style))
        
        nome_perfil_style = ParagraphStyle(
            'NomePerfilDestaque',
            parent=styles['Normal'],
            fontSize=18,
            textColor=colors.HexColor('#333333'),
            alignment=TA_CENTER,
            spaceAfter=36
        )
        elements.append(Paragraph(self.nomes_perfis[self.perfil_primario], nome_perfil_style))
        
        # Informações do usuário
        info_style = ParagraphStyle(
            'Info',
            parent=styles['Normal'],
            fontSize=12,
            textColor=colors.HexColor('#666666'),
            alignment=TA_CENTER,
            spaceAfter=6
        )
        
        elements.append(Paragraph(f"<b>{self.nome}</b>", info_style))
        elements.append(Paragraph(f"Gerado em {self.data}", info_style))
        
        return elements
    
    def _criar_perfil_resumido(self):
        """Seu perfil em uma frase + scores"""
        elements = []
        styles = getSampleStyleSheet()
        
        titulo_style = ParagraphStyle(
            'Titulo',
            parent=styles['Heading1'],
            fontSize=24,
            textColor=colors.HexColor(self.cores[self.perfil_primario]),
            alignment=TA_CENTER,
            fontName='Helvetica-Bold',
            spaceAfter=12
        )
        
        # Resumo em uma frase
        resumos = {
            'D': "Você é um líder natural, direto e focado em resultados. Você enfrenta desafios com confiança e não teme tomar decisões difíceis.",
            'I': "Você é um comunicador inspirador, entusiasmado e cheio de energia. Você cria conexões genuínas e motiva as pessoas ao seu redor.",
            'S': "Você é um parceiro confiável, paciente e empático. Você cria harmonia e estabilidade onde quer que vá.",
            'C': "Você é um pensador analítico, preciso e dedicado à excelência. Você busca qualidade e compreensão profunda em tudo que faz."
        }
        
        elements.append(Paragraph("Quem Você É", titulo_style))
        elements.append(Spacer(1, 0.2*inch))
        
        resumo_style = ParagraphStyle(
            'Resumo',
            parent=styles['Normal'],
            fontSize=13,
            alignment=TA_JUSTIFY,
            spaceAfter=24,
            leading=16,
            textColor=colors.HexColor('#333333')
        )
        elements.append(Paragraph(resumos[self.perfil_primario], resumo_style))
        
        # Tabela de scores
        elements.append(Spacer(1, 0.2*inch))
        
        scores_data = [
            ['Dimensão', 'Score', 'Percentual', 'Nível'],
            ['D - Dominância', f'{self.d}/25', f'{int(self.d/25*100)}%', self._nivel_score(self.d)],
            ['I - Influência', f'{self.i}/25', f'{int(self.i/25*100)}%', self._nivel_score(self.i)],
            ['S - Estabilidade', f'{self.s}/25', f'{int(self.s/25*100)}%', self._nivel_score(self.s)],
            ['C - Conformidade', f'{self.c}/25', f'{int(self.c/25*100)}%', self._nivel_score(self.c)]
        ]
        
        scores_table = Table(scores_data, colWidths=[1.8*inch, 1*inch, 1.2*inch, 1.2*inch])
        scores_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor(self.cores[self.perfil_primario])),
            ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
            ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, 0), 11),
            ('BOTTOMPADDING', (0, 0), (-1, 0), 10),
            ('BACKGROUND', (0, 1), (-1, -1), colors.HexColor('#F5F5F5')),
            ('GRID', (0, 0), (-1, -1), 1, colors.HexColor('#CCCCCC')),
            ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, colors.HexColor('#F9F9F9')])
        ]))
        
        elements.append(scores_table)
        
        return elements
    
    def _criar_analise_profunda(self):
        """Análise profunda e personalizada"""
        elements = []
        styles = getSampleStyleSheet()
        
        titulo_style = ParagraphStyle(
            'Titulo',
            parent=styles['Heading1'],
            fontSize=24,
            textColor=colors.HexColor(self.cores[self.perfil_primario]),
            alignment=TA_CENTER,
            fontName='Helvetica-Bold',
            spaceAfter=12
        )
        
        corpo_style = ParagraphStyle(
            'Corpo',
            parent=styles['Normal'],
            fontSize=11,
            alignment=TA_JUSTIFY,
            spaceAfter=12,
            leading=15,
            textColor=colors.HexColor('#333333')
        )
        
        elements.append(Paragraph("Análise Profunda do Seu Perfil", titulo_style))
        elements.append(Spacer(1, 0.2*inch))
        
        analises = {
            'D': """
            <b>Sua Essência:</b> Você é um tipo D - Dominância. Isso significa que você possui uma orientação natural para 
            resultados, ação e liderança. Você vê o mundo como um lugar onde há objetivos a alcançar e problemas a resolver. 
            Sua energia é direcionada para vencer desafios e exercer influência sobre as circunstâncias.<br/><br/>
            
            <b>Como Você Pensa:</b> Você pensa em termos de objetivos e resultados. Você é pragmático e direto, preferindo 
            ir direto ao ponto em vez de perder tempo com detalhes desnecessários. Você avalia rapidamente situações e toma 
            decisões com confiança, mesmo sob pressão.<br/><br/>
            
            <b>Seu Impacto:</b> Você inspira outros através de sua confiança e determinação. As pessoas o veem como alguém 
            que "faz as coisas acontecerem". Você é um catalisador de mudança e ação.
            """,
            'I': """
            <b>Sua Essência:</b> Você é um tipo I - Influência. Isso significa que você possui uma orientação natural para 
            pessoas, relacionamentos e comunicação. Você vê o mundo como um lugar cheio de oportunidades para se conectar, 
            influenciar e inspirar. Sua energia é direcionada para criar entusiasmo e movimento.<br/><br/>
            
            <b>Como Você Pensa:</b> Você pensa em termos de possibilidades e pessoas. Você é otimista e criativo, vendo 
            oportunidades onde outros veem obstáculos. Você é intuitivo sobre as emoções e motivações das pessoas.<br/><br/>
            
            <b>Seu Impacto:</b> Você inspira outros através de seu entusiasmo e carisma. As pessoas o veem como alguém que 
            "torna as coisas divertidas e significativas". Você é um motivador natural.
            """,
            'S': """
            <b>Sua Essência:</b> Você é um tipo S - Estabilidade. Isso significa que você possui uma orientação natural para 
            harmonia, relacionamentos e consistência. Você vê o mundo como um lugar onde a lealdade e a cooperação são importantes. 
            Sua energia é direcionada para criar segurança e apoio.<br/><br/>
            
            <b>Como Você Pensa:</b> Você pensa em termos de relacionamentos e impacto humano. Você é empático e considerado, 
            pensando em como suas ações afetam os outros. Você prefere estabilidade e previsibilidade.<br/><br/>
            
            <b>Seu Impacto:</b> Você inspira outros através de sua confiabilidade e empatia. As pessoas o veem como alguém que 
            "se importa genuinamente". Você é um apoiador natural.
            """,
            'C': """
            <b>Sua Essência:</b> Você é um tipo C - Conformidade. Isso significa que você possui uma orientação natural para 
            qualidade, precisão e compreensão. Você vê o mundo como um lugar complexo que requer análise cuidadosa. 
            Sua energia é direcionada para entender profundamente e alcançar excelência.<br/><br/>
            
            <b>Como Você Pensa:</b> Você pensa em termos de sistemas e padrões. Você é analítico e detalhista, buscando 
            compreender como as coisas funcionam. Você é cuidadoso em suas conclusões e decisões.<br/><br/>
            
            <b>Seu Impacto:</b> Você inspira outros através de sua competência e integridade. As pessoas o veem como alguém que 
            "sabe o que está fazendo". Você é um especialista natural.
            """
        }
        
        elements.append(Paragraph(analises[self.perfil_primario], corpo_style))
        
        return elements
    
    def _criar_superpoderes(self):
        """Seus superpoderes únicos"""
        elements = []
        styles = getSampleStyleSheet()
        
        titulo_style = ParagraphStyle(
            'Titulo',
            parent=styles['Heading1'],
            fontSize=24,
            textColor=colors.HexColor(self.cores[self.perfil_primario]),
            alignment=TA_CENTER,
            fontName='Helvetica-Bold',
            spaceAfter=12
        )
        
        subtitulo_style = ParagraphStyle(
            'Subtitulo',
            parent=styles['Normal'],
            fontSize=12,
            textColor=colors.HexColor(self.cores[self.perfil_primario]),
            fontName='Helvetica-Bold',
            spaceAfter=8
        )
        
        corpo_style = ParagraphStyle(
            'Corpo',
            parent=styles['Normal'],
            fontSize=11,
            alignment=TA_JUSTIFY,
            spaceAfter=10,
            leading=14,
            textColor=colors.HexColor('#333333')
        )
        
        elements.append(Paragraph("Seus Superpoderes 🦸", titulo_style))
        elements.append(Spacer(1, 0.2*inch))
        
        superpoderes = {
            'D': [
                ('Liderança Natural', 'Você tem a capacidade inata de tomar a frente e guiar outros em direção aos objetivos.'),
                ('Decisão Rápida', 'Você pode tomar decisões difíceis rapidamente, mesmo sob pressão e incerteza.'),
                ('Foco em Resultados', 'Você mantém o foco no que realmente importa e não se distrai com detalhes insignificantes.'),
                ('Coragem', 'Você enfrenta desafios e riscos com confiança, inspirando outros a fazer o mesmo.'),
                ('Determinação', 'Você persiste diante de obstáculos e não desiste facilmente de seus objetivos.')
            ],
            'I': [
                ('Comunicação Inspiradora', 'Você tem o dom de comunicar ideias de forma que inspira e motiva as pessoas.'),
                ('Criatividade', 'Você vê possibilidades criativas onde outros veem apenas limitações.'),
                ('Carisma', 'Você atrai as pessoas naturalmente e cria conexões genuínas com facilidade.'),
                ('Otimismo', 'Você vê o lado positivo das situações e transmite esperança aos outros.'),
                ('Flexibilidade', 'Você se adapta facilmente a mudanças e novas situações.')
            ],
            'S': [
                ('Empatia', 'Você compreende genuinamente os sentimentos e necessidades dos outros.'),
                ('Lealdade', 'Você é um parceiro confiável que mantém seus compromissos.'),
                ('Paciência', 'Você pode esperar e apoiar outros no seu próprio ritmo.'),
                ('Harmonia', 'Você cria ambientes onde as pessoas se sentem seguras e valorizadas.'),
                ('Confiabilidade', 'Você é alguém em quem as pessoas podem confiar completamente.')
            ],
            'C': [
                ('Análise Profunda', 'Você pode entender sistemas complexos e identificar padrões que outros perdem.'),
                ('Qualidade', 'Você tem um compromisso genuíno com a excelência em tudo que faz.'),
                ('Integridade', 'Você segue seus princípios e valores com consistência.'),
                ('Atenção aos Detalhes', 'Você não deixa passar nada importante e garante precisão.'),
                ('Pensamento Crítico', 'Você questiona suposições e busca compreensão profunda.')
            ]
        }
        
        for poder, descricao in superpoderes[self.perfil_primario]:
            elements.append(Paragraph(f"✦ {poder}", subtitulo_style))
            elements.append(Paragraph(descricao, corpo_style))
        
        return elements
    
    def _criar_desafios(self):
        """Desafios a superar"""
        elements = []
        styles = getSampleStyleSheet()
        
        titulo_style = ParagraphStyle(
            'Titulo',
            parent=styles['Heading1'],
            fontSize=24,
            textColor=colors.HexColor('#E74C3C'),
            alignment=TA_CENTER,
            fontName='Helvetica-Bold',
            spaceAfter=12
        )
        
        subtitulo_style = ParagraphStyle(
            'Subtitulo',
            parent=styles['Normal'],
            fontSize=12,
            textColor=colors.HexColor('#E74C3C'),
            fontName='Helvetica-Bold',
            spaceAfter=8
        )
        
        corpo_style = ParagraphStyle(
            'Corpo',
            parent=styles['Normal'],
            fontSize=11,
            alignment=TA_JUSTIFY,
            spaceAfter=10,
            leading=14,
            textColor=colors.HexColor('#333333')
        )
        
        elements.append(Paragraph("Desafios a Superar 🎯", titulo_style))
        elements.append(Spacer(1, 0.2*inch))
        
        desafios = {
            'D': [
                ('Impaciência', 'Você pode se impacientar com pessoas que não se movem tão rápido quanto você.'),
                ('Agressividade', 'Sua intensidade pode parecer agressiva para pessoas mais sensíveis.'),
                ('Dificuldade em Ouvir', 'Você pode não dar tempo suficiente para ouvir perspectivas diferentes.'),
                ('Rigidez', 'Você pode ser inflexível quando acredita que tem razão.'),
                ('Falta de Empatia', 'Você pode negligenciar o impacto emocional de suas ações nos outros.')
            ],
            'I': [
                ('Impulsividade', 'Você pode agir sem pensar nas consequências de longo prazo.'),
                ('Falta de Foco', 'Você pode se dispersar entre muitas ideias e projetos.'),
                ('Dificuldade com Detalhes', 'Você pode negligenciar detalhes importantes em favor da visão geral.'),
                ('Superficialidade', 'Você pode não se aprofundar o suficiente em tópicos importantes.'),
                ('Desorganização', 'Você pode lutar com organização e planejamento estruturado.')
            ],
            'S': [
                ('Resistência à Mudança', 'Você pode resistir a mudanças necessárias por medo do desconhecido.'),
                ('Passividade', 'Você pode ser muito passivo e não tomar iniciativa quando necessário.'),
                ('Dificuldade em Decisões', 'Você pode procrastinar em decisões difíceis.'),
                ('Falta de Iniciativa', 'Você pode esperar que outros tomem a liderança.'),
                ('Acomodação Excessiva', 'Você pode ceder demais para manter a paz.')
            ],
            'C': [
                ('Perfeccionismo', 'Você pode ser excessivamente crítico consigo mesmo e com os outros.'),
                ('Crítica Excessiva', 'Você pode focar demais no que está errado em vez do que está certo.'),
                ('Rigidez', 'Você pode ser inflexível quando as regras ou padrões são violados.'),
                ('Dificuldade em Delegar', 'Você pode não confiar que outros façam o trabalho tão bem quanto você.'),
                ('Paralisia Analítica', 'Você pode analisar demais e agir de menos.')
            ]
        }
        
        for desafio, descricao in desafios[self.perfil_primario]:
            elements.append(Paragraph(f"⚡ {desafio}", subtitulo_style))
            elements.append(Paragraph(descricao, corpo_style))
        
        return elements
    
    def _criar_carreiras_ideais(self):
        """Carreiras recomendadas"""
        elements = []
        styles = getSampleStyleSheet()
        
        titulo_style = ParagraphStyle(
            'Titulo',
            parent=styles['Heading1'],
            fontSize=24,
            textColor=colors.HexColor(self.cores[self.perfil_primario]),
            alignment=TA_CENTER,
            fontName='Helvetica-Bold',
            spaceAfter=12
        )
        
        corpo_style = ParagraphStyle(
            'Corpo',
            parent=styles['Normal'],
            fontSize=11,
            alignment=TA_JUSTIFY,
            spaceAfter=12,
            leading=15,
            textColor=colors.HexColor('#333333')
        )
        
        elements.append(Paragraph("Carreiras Ideais Para Você", titulo_style))
        elements.append(Spacer(1, 0.2*inch))
        
        carreiras = {
            'D': """
            Sua natureza de liderança e foco em resultados o torna ideal para carreiras onde você pode 
            tomar decisões, gerenciar pessoas e alcançar objetivos ambiciosos.<br/><br/>
            
            <b>Carreiras Recomendadas:</b> CEO, Diretor Executivo, Gerente de Projetos, Empreendedor, 
            Consultor de Negócios, Vendedor, Militar, Advogado, Cirurgião, Piloto de Avião, Treinador Esportivo, 
            Produtor de Eventos.<br/><br/>
            
            <b>Setor Ideal:</b> Tecnologia, Finanças, Vendas, Consultoria, Empreendedorismo, Gestão.
            """,
            'I': """
            Sua natureza comunicativa e criativa o torna ideal para carreiras onde você pode influenciar, 
            inspirar e criar conexões com as pessoas.<br/><br/>
            
            <b>Carreiras Recomendadas:</b> Apresentador de TV, Palestrante, Vendedor, Gerente de Marketing, 
            Ator, Músico, Jornalista, Professor, Coach, Consultor de Recursos Humanos, Relações Públicas, 
            Produtor de Conteúdo, Influenciador Digital.<br/><br/>
            
            <b>Setor Ideal:</b> Mídia, Marketing, Entretenimento, Educação, Recursos Humanos, Comunicação.
            """,
            'S': """
            Sua natureza empática e confiável o torna ideal para carreiras onde você pode apoiar, cuidar 
            e criar harmonia com as pessoas.<br/><br/>
            
            <b>Carreiras Recomendadas:</b> Enfermeiro, Psicólogo, Assistente Social, Professor, Conselheiro, 
            Gerente de Recursos Humanos, Terapeuta, Médico de Família, Cuidador, Gerente de Operações, 
            Coordenador de Projetos, Especialista em Bem-estar.<br/><br/>
            
            <b>Setor Ideal:</b> Saúde, Educação, Recursos Humanos, Serviço Social, Bem-estar, Operações.
            """,
            'C': """
            Sua natureza analítica e dedicada à qualidade o torna ideal para carreiras onde você pode 
            analisar, pesquisar e garantir excelência.<br/><br/>
            
            <b>Carreiras Recomendadas:</b> Engenheiro, Cientista, Pesquisador, Contador, Auditor, 
            Analista de Sistemas, Arquiteto, Programador, Estatístico, Consultor Técnico, Especialista em 
            Conformidade, Historiador, Crítico de Arte.<br/><br/>
            
            <b>Setor Ideal:</b> Tecnologia, Engenharia, Finanças, Pesquisa, Ciência, Análise de Dados.
            """
        }
        
        elements.append(Paragraph(carreiras[self.perfil_primario], corpo_style))
        
        return elements
    
    def _criar_estilo_trabalho(self):
        """Como você trabalha"""
        elements = []
        styles = getSampleStyleSheet()
        
        titulo_style = ParagraphStyle(
            'Titulo',
            parent=styles['Heading1'],
            fontSize=24,
            textColor=colors.HexColor(self.cores[self.perfil_primario]),
            alignment=TA_CENTER,
            fontName='Helvetica-Bold',
            spaceAfter=12
        )
        
        subtitulo_style = ParagraphStyle(
            'Subtitulo',
            parent=styles['Normal'],
            fontSize=12,
            textColor=colors.HexColor(self.cores[self.perfil_primario]),
            fontName='Helvetica-Bold',
            spaceAfter=8
        )
        
        corpo_style = ParagraphStyle(
            'Corpo',
            parent=styles['Normal'],
            fontSize=11,
            alignment=TA_JUSTIFY,
            spaceAfter=10,
            leading=14,
            textColor=colors.HexColor('#333333')
        )
        
        elements.append(Paragraph("Como Você Trabalha", titulo_style))
        elements.append(Spacer(1, 0.2*inch))
        
        estilos = {
            'D': [
                ('Ambiente Ideal', 'Você prospera em ambientes dinâmicos, desafiadores e orientados para resultados.'),
                ('Motivação', 'Você é motivado por objetivos claros, competição e reconhecimento de suas conquistas.'),
                ('Relacionamento com Colegas', 'Você respeita competência e direto, preferindo comunicação clara e sem rodeios.'),
                ('Liderança', 'Você lidera através do exemplo e da determinação, esperando que outros acompanhem seu ritmo.'),
                ('Conflito', 'Você enfrenta conflitos diretamente e busca resolvê-los rapidamente.')
            ],
            'I': [
                ('Ambiente Ideal', 'Você prospera em ambientes colaborativos, criativos e socialmente ativos.'),
                ('Motivação', 'Você é motivado por reconhecimento, relacionamentos significativos e oportunidades de influenciar.'),
                ('Relacionamento com Colegas', 'Você cria conexões genuínas e busca trabalhar em equipes unidas.'),
                ('Liderança', 'Você lidera através da inspiração e do entusiasmo, motivando outros a seguir sua visão.'),
                ('Conflito', 'Você busca resolver conflitos através de diálogo e compreensão mútua.')
            ],
            'S': [
                ('Ambiente Ideal', 'Você prospera em ambientes estáveis, cooperativos e previsíveis.'),
                ('Motivação', 'Você é motivado por segurança, relacionamentos significativos e reconhecimento de sua lealdade.'),
                ('Relacionamento com Colegas', 'Você constrói relacionamentos profundos e duradouros com seus colegas.'),
                ('Liderança', 'Você lidera através do apoio e da empatia, criando um ambiente seguro para o crescimento.'),
                ('Conflito', 'Você evita conflito e busca soluções que preservem a harmonia.')
            ],
            'C': [
                ('Ambiente Ideal', 'Você prospera em ambientes estruturados, organizados e orientados para a qualidade.'),
                ('Motivação', 'Você é motivado por oportunidades de aprender, alcançar excelência e ser reconhecido por sua competência.'),
                ('Relacionamento com Colegas', 'Você constrói relacionamentos baseados em respeito mútuo e competência.'),
                ('Liderança', 'Você lidera através do exemplo e da excelência, estabelecendo altos padrões.'),
                ('Conflito', 'Você busca resolver conflitos através de análise lógica e compreensão das questões subjacentes.')
            ]
        }
        
        for aspecto, descricao in estilos[self.perfil_primario]:
            elements.append(Paragraph(f"• {aspecto}", subtitulo_style))
            elements.append(Paragraph(descricao, corpo_style))
        
        return elements
    
    def _criar_relacionamentos(self):
        """Relacionamentos"""
        elements = []
        styles = getSampleStyleSheet()
        
        titulo_style = ParagraphStyle(
            'Titulo',
            parent=styles['Heading1'],
            fontSize=24,
            textColor=colors.HexColor(self.cores[self.perfil_primario]),
            alignment=TA_CENTER,
            fontName='Helvetica-Bold',
            spaceAfter=12
        )
        
        corpo_style = ParagraphStyle(
            'Corpo',
            parent=styles['Normal'],
            fontSize=11,
            alignment=TA_JUSTIFY,
            spaceAfter=12,
            leading=15,
            textColor=colors.HexColor('#333333')
        )
        
        elements.append(Paragraph("Seus Relacionamentos", titulo_style))
        elements.append(Spacer(1, 0.2*inch))
        
        relacionamentos = {
            'D': """
            <b>Com Amigos:</b> Você é um amigo leal que valoriza pessoas que compartilham sua determinação e ambição. 
            Você aprecia amigos que podem acompanhar seu ritmo e desafiá-lo.<br/><br/>
            
            <b>Em Relacionamentos Românticos:</b> Você busca um parceiro que respeite sua independência e ambição. 
            Você é apaixonado e protetor, mas pode precisar trabalhar em ser mais atencioso aos sentimentos do seu parceiro.<br/><br/>
            
            <b>Como Membro da Família:</b> Você é um protetor e provedor, sempre pronto para cuidar de sua família. 
            Você pode ser exigente, mas seu compromisso é inabalável.
            """,
            'I': """
            <b>Com Amigos:</b> Você é um amigo divertido e leal que cria memórias significativas. Você é o tipo de 
            pessoa que mantém o grupo unido e motivado.<br/><br/>
            
            <b>Em Relacionamentos Românticos:</b> Você é um parceiro apaixonado e atencioso que valoriza a comunicação 
            e a diversão. Você pode precisar trabalhar em ser mais consistente e confiável emocionalmente.<br/><br/>
            
            <b>Como Membro da Família:</b> Você é o coração da família, sempre criando alegria e conexão. 
            Você pode precisar trabalhar em ser mais responsável com compromissos familiares.
            """,
            'S': """
            <b>Com Amigos:</b> Você é um amigo confiável e empático que está sempre lá quando precisam de você. 
            Você é o tipo de pessoa que as pessoas confiam com seus segredos.<br/><br/>
            
            <b>Em Relacionamentos Românticos:</b> Você é um parceiro dedicado e atencioso que valoriza a estabilidade 
            e a segurança. Você pode precisar trabalhar em ser mais assertivo e expressivo de suas necessidades.<br/><br/>
            
            <b>Como Membro da Família:</b> Você é o pilar da família, sempre oferecendo apoio e compreensão. 
            Você pode precisar trabalhar em estabelecer limites saudáveis.
            """,
            'C': """
            <b>Com Amigos:</b> Você é um amigo leal que valoriza profundidade e autenticidade. Você tem poucos amigos 
            próximos, mas relacionamentos muito significativos.<br/><br/>
            
            <b>Em Relacionamentos Românticos:</b> Você é um parceiro dedicado que valoriza inteligência e integridade. 
            Você pode precisar trabalhar em ser mais expressivo emocionalmente e espontâneo.<br/><br/>
            
            <b>Como Membro da Família:</b> Você é um membro confiável que oferece suporte prático e sábio. 
            Você pode precisar trabalhar em ser mais emocionalmente disponível.
            """
        }
        
        elements.append(Paragraph(relacionamentos[self.perfil_primario], corpo_style))
        
        return elements
    
    def _criar_desenvolvimento(self):
        """Dicas de desenvolvimento"""
        elements = []
        styles = getSampleStyleSheet()
        
        titulo_style = ParagraphStyle(
            'Titulo',
            parent=styles['Heading1'],
            fontSize=24,
            textColor=colors.HexColor('#27AE60'),
            alignment=TA_CENTER,
            fontName='Helvetica-Bold',
            spaceAfter=12
        )
        
        subtitulo_style = ParagraphStyle(
            'Subtitulo',
            parent=styles['Normal'],
            fontSize=12,
            textColor=colors.HexColor('#27AE60'),
            fontName='Helvetica-Bold',
            spaceAfter=8
        )
        
        corpo_style = ParagraphStyle(
            'Corpo',
            parent=styles['Normal'],
            fontSize=11,
            alignment=TA_JUSTIFY,
            spaceAfter=10,
            leading=14,
            textColor=colors.HexColor('#333333')
        )
        
        elements.append(Paragraph("Dicas Para Seu Desenvolvimento 📈", titulo_style))
        elements.append(Spacer(1, 0.2*inch))
        
        dicas = {
            'D': [
                ('Desenvolva Empatia', 'Pratique ouvir ativamente e considerar os sentimentos dos outros antes de agir.'),
                ('Cultive Paciência', 'Lembre-se de que nem todos se movem no seu ritmo. Isso não os torna inferiores.'),
                ('Aprenda a Delegar', 'Confie que outros podem fazer o trabalho bem, mesmo que de forma diferente.'),
                ('Trabalhe a Flexibilidade', 'Esteja aberto a outras perspectivas e formas de alcançar objetivos.'),
                ('Pratique a Vulnerabilidade', 'Compartilhe seus medos e inseguranças com pessoas de confiança.')
            ],
            'I': [
                ('Desenvolva Foco', 'Escolha 3-5 objetivos principais e dedique-se a alcançá-los completamente.'),
                ('Cultive a Profundidade', 'Aprofunde-se em tópicos em vez de apenas arranhar a superfície.'),
                ('Aprenda Organização', 'Implemente sistemas para rastrear compromissos e responsabilidades.'),
                ('Trabalhe a Consistência', 'Siga através de seus compromissos, mesmo quando o entusiasmo inicial diminui.'),
                ('Pratique a Escuta', 'Ouça mais do que fale e realmente compreenda o que os outros dizem.')
            ],
            'S': [
                ('Desenvolva Assertividade', 'Aprenda a expressar suas necessidades e estabelecer limites saudáveis.'),
                ('Cultive a Iniciativa', 'Tome a liderança em situações em vez de sempre esperar que outros o façam.'),
                ('Aprenda a Mudar', 'Veja a mudança como uma oportunidade de crescimento em vez de uma ameaça.'),
                ('Trabalhe a Decisão', 'Pratique tomar decisões rapidamente, mesmo com informações incompletas.'),
                ('Pratique a Autodefesa', 'Não ceda sempre para manter a paz. Suas necessidades também importam.')
            ],
            'C': [
                ('Desenvolva Flexibilidade', 'Aceite que a perfeição é impossível e que "bom o suficiente" é frequentemente bom.'),
                ('Cultive a Ação', 'Tome decisões com as informações que tem em vez de esperar por mais dados.'),
                ('Aprenda a Delegar', 'Confie que outros podem fazer o trabalho bem, mesmo que não seja perfeito.'),
                ('Trabalhe a Positividade', 'Reconheça o que está funcionando bem, não apenas o que está errado.'),
                ('Pratique a Espontaneidade', 'Faça coisas sem planejar completamente. Deixe-se ser surpreendido.')
            ]
        }
        
        for dica, descricao in dicas[self.perfil_primario]:
            elements.append(Paragraph(f"✓ {dica}", subtitulo_style))
            elements.append(Paragraph(descricao, corpo_style))
        
        return elements
    
    def _criar_plano_acao_premium(self):
        """Plano de ação prático"""
        elements = []
        styles = getSampleStyleSheet()
        
        titulo_style = ParagraphStyle(
            'Titulo',
            parent=styles['Heading1'],
            fontSize=24,
            textColor=colors.HexColor(self.cores[self.perfil_primario]),
            alignment=TA_CENTER,
            fontName='Helvetica-Bold',
            spaceAfter=12
        )
        
        corpo_style = ParagraphStyle(
            'Corpo',
            parent=styles['Normal'],
            fontSize=11,
            alignment=TA_JUSTIFY,
            spaceAfter=12,
            leading=15,
            textColor=colors.HexColor('#333333')
        )
        
        elements.append(Paragraph("Seu Plano de Ação", titulo_style))
        elements.append(Spacer(1, 0.2*inch))
        
        planos = {
            'D': """
            <b>Próximos 30 dias:</b><br/>
            1. Defina 3 objetivos ambiciosos mas alcançáveis<br/>
            2. Crie um plano de ação detalhado para cada objetivo<br/>
            3. Pratique ouvir ativamente em suas conversas - reserve 20% do tempo para ouvir<br/>
            4. Identifique uma pessoa que você pode mentorear<br/>
            5. Reflita sobre uma situação em que sua intensidade pode ter afastado alguém<br/><br/>
            
            <b>Próximos 3 meses:</b><br/>
            1. Trabalhe com um coach ou mentor em empatia e comunicação<br/>
            2. Complete um curso sobre liderança emocional<br/>
            3. Estabeleça relacionamentos mais profundos com 2-3 pessoas chave<br/>
            4. Revise seus objetivos e celebre seus progressos<br/>
            5. Comece a documentar suas aprendizagens e insights
            """,
            'I': """
            <b>Próximos 30 dias:</b><br/>
            1. Escolha 3 projetos principais e abandone os outros<br/>
            2. Crie um sistema de rastreamento para seus compromissos<br/>
            3. Aprofunde-se em um tópico que o interessa<br/>
            4. Pratique dizer "não" a oportunidades que não se alinham com seus objetivos<br/>
            5. Estabeleça horários específicos para trabalho focado<br/><br/>
            
            <b>Próximos 3 meses:</b><br/>
            1. Complete um projeto importante do início ao fim<br/>
            2. Trabalhe com um coach em foco e disciplina<br/>
            3. Aprenda uma habilidade técnica profunda em sua área<br/>
            4. Revise seus objetivos e celebre seus progressos<br/>
            5. Comece a documentar suas aprendizagens e insights
            """,
            'S': """
            <b>Próximos 30 dias:</b><br/>
            1. Identifique uma situação em que você precisa ser mais assertivo<br/>
            2. Pratique expressar suas necessidades claramente<br/>
            3. Estabeleça limites saudáveis em um relacionamento<br/>
            4. Tome uma decisão que você tem adiado<br/>
            5. Busque uma oportunidade de crescimento que o desafie<br/><br/>
            
            <b>Próximos 3 meses:</b><br/>
            1. Trabalhe com um coach em assertividade e liderança<br/>
            2. Assuma um papel de liderança em um projeto<br/>
            3. Aprenda a abraçar a mudança como oportunidade<br/>
            4. Revise seus objetivos e celebre seus progressos<br/>
            5. Comece a documentar suas aprendizagens e insights
            """,
            'C': """
            <b>Próximos 30 dias:</b><br/>
            1. Identifique uma área onde você está sendo muito crítico<br/>
            2. Pratique aceitar "bom o suficiente" em vez de perfeição<br/>
            3. Tome uma decisão com 80% das informações em vez de 100%<br/>
            4. Reconheça 5 coisas que estão funcionando bem<br/>
            5. Faça algo espontaneamente sem planejar completamente<br/><br/>
            
            <b>Próximos 3 meses:</b><br/>
            1. Trabalhe com um coach em flexibilidade e ação<br/>
            2. Complete um projeto importante do início ao fim<br/>
            3. Aprenda a confiar em outros para tarefas importantes<br/>
            4. Revise seus objetivos e celebre seus progressos<br/>
            5. Comece a documentar suas aprendizagens e insights
            """
        }
        
        elements.append(Paragraph(planos[self.perfil_primario], corpo_style))
        
        return elements
    
    def _criar_conclusao_premium(self):
        """Conclusão inspiradora"""
        elements = []
        styles = getSampleStyleSheet()
        
        titulo_style = ParagraphStyle(
            'Titulo',
            parent=styles['Heading1'],
            fontSize=24,
            textColor=colors.HexColor(self.cores[self.perfil_primario]),
            alignment=TA_CENTER,
            fontName='Helvetica-Bold',
            spaceAfter=12
        )
        
        corpo_style = ParagraphStyle(
            'Corpo',
            parent=styles['Normal'],
            fontSize=12,
            alignment=TA_JUSTIFY,
            spaceAfter=12,
            leading=16,
            textColor=colors.HexColor('#333333'),
            fontName='Helvetica'
        )
        
        elements.append(Paragraph("Sua Jornada Começa Agora ✨", titulo_style))
        elements.append(Spacer(1, 0.2*inch))
        
        conclusoes = {
            'D': """
            Você é um líder natural com o potencial de alcançar coisas extraordinárias. Sua determinação, 
            coragem e foco são seus maiores ativos. Mas lembre-se: a verdadeira liderança não é apenas sobre 
            alcançar objetivos, é sobre levar outras pessoas com você.<br/><br/>
            
            Seu desafio agora é equilibrar sua ambição com empatia. Quando você fizer isso, você não apenas 
            alcançará seus objetivos - você inspirará outros a alcançarem os deles também.<br/><br/>
            
            <b>Sua mensagem:</b> "Eu sou capaz de alcançar qualquer coisa que me proponho, e estou comprometido 
            em crescer como líder que inspira e capacita outros."
            """,
            'I': """
            Você é um comunicador inspirador com o potencial de criar impacto significativo no mundo. 
            Seu entusiasmo, criatividade e carisma são seus maiores ativos. Mas lembre-se: o verdadeiro impacto 
            vem de profundidade e consistência, não apenas de brilho superficial.<br/><br/>
            
            Seu desafio agora é canalizar sua energia em direções significativas. Quando você fizer isso, 
            você não apenas criará momentos alegres - você criará mudança duradoura.<br/><br/>
            
            <b>Sua mensagem:</b> "Eu tenho o poder de inspirar e motivar, e estou comprometido em usar minha 
            influência para criar impacto positivo e duradouro."
            """,
            'S': """
            Você é um parceiro confiável com o potencial de criar harmonia e segurança onde quer que vá. 
            Sua empatia, lealdade e paciência são seus maiores ativos. Mas lembre-se: o verdadeiro apoio 
            também significa desafiar as pessoas a crescer e se desenvolver.<br/><br/>
            
            Seu desafio agora é equilibrar seu apoio com assertividade. Quando você fizer isso, você não apenas 
            criará ambientes seguros - você capacitará outros a alcançarem seu potencial completo.<br/><br/>
            
            <b>Sua mensagem:</b> "Eu sou um parceiro confiável e empático, e estou comprometido em crescer como 
            líder que também desafia e capacita outros."
            """,
            'C': """
            Você é um pensador profundo com o potencial de criar excelência e compreensão onde quer que vá. 
            Sua inteligência, integridade e atenção aos detalhes são seus maiores ativos. Mas lembre-se: 
            a verdadeira excelência também significa agir com confiança, mesmo com informações incompletas.<br/><br/>
            
            Seu desafio agora é equilibrar sua análise com ação. Quando você fizer isso, você não apenas 
            criará trabalho de qualidade - você criará impacto e mudança.<br/><br/>
            
            <b>Sua mensagem:</b> "Eu sou um pensador profundo e dedicado à excelência, e estou comprometido em 
            agir com confiança para criar impacto significativo."
            """
        }
        
        elements.append(Paragraph(conclusoes[self.perfil_primario], corpo_style))
        elements.append(Spacer(1, 0.3*inch))
        
        # Assinatura
        assinatura_style = ParagraphStyle(
            'Assinatura',
            parent=styles['Normal'],
            fontSize=11,
            alignment=TA_CENTER,
            textColor=colors.HexColor('#666666'),
            spaceAfter=6
        )
        
        elements.append(Paragraph("---", assinatura_style))
        elements.append(Paragraph(f"DISC+ YOU | {self.data}", assinatura_style))
        elements.append(Paragraph("Plataforma de Avaliação de Personalidade e Orientação de Carreira", assinatura_style))
        
        return elements
    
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
