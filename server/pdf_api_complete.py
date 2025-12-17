"""
API Flask para gerar PDF completo do teste DISC
"""

from flask import Flask, request, send_file
import io
from flask_cors import CORS
from pdf_generator_premium import gerar_relatorio_pdf_premium as gerar_relatorio_pdf
import logging

app = Flask(__name__)
CORS(app)

# Configurar logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('/tmp/pdf_api_complete.log'),
        logging.StreamHandler()
    ]
)

logger = logging.getLogger(__name__)

@app.route('/api/health', methods=['GET'])
def health():
    """Health check"""
    return {'status': 'ok', 'service': 'PDF API Completo'}, 200

@app.route('/api/generate-pdf-complete', methods=['POST'])
def generate_pdf_complete():
    """Gera PDF completo do teste DISC"""
    try:
        data = request.get_json()
        
        nome = data.get('nome', 'Usuário DISC')
        d = int(data.get('d', 0))
        i = int(data.get('i', 0))
        s = int(data.get('s', 0))
        c = int(data.get('c', 0))
        
        logger.info(f"Gerando PDF para {nome}: D={d}, I={i}, S={s}, C={c}")
        
        # Gerar PDF Premium
        pdf_bytes = gerar_relatorio_pdf(nome, d, i, s, c)
        
        # Retornar PDF
        return send_file(
            io.BytesIO(pdf_bytes),
            mimetype='application/pdf',
            as_attachment=True,
            download_name=f'DISC-Report-{nome.replace(" ", "_")}.pdf'
        )
        
    except Exception as e:
        logger.error(f"Erro ao gerar PDF: {str(e)}")
        return {'error': str(e)}, 500

if __name__ == '__main__':
    logger.info("Iniciando API de PDF Completo na porta 5003")
    app.run(host='0.0.0.0', port=5003, debug=False)
