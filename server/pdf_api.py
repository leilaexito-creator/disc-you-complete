"""API Flask para gerar PDF do resultado DISC"""
from flask import Flask, request, send_file, jsonify
from flask_cors import CORS
from pdf_generator import gerar_pdf_resultado
import json

app = Flask(__name__)
CORS(app)

@app.route('/api/generate-pdf', methods=['POST', 'OPTIONS'])
def generate_pdf():
    """Gera PDF com resultado do teste DISC"""
    if request.method == 'OPTIONS':
        response = app.make_default_options_response()
        response.headers['Access-Control-Allow-Origin'] = '*'
        response.headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS'
        response.headers['Access-Control-Allow-Headers'] = 'Content-Type'
        return response
    
    try:
        data = request.get_json()
        
        nome = data.get('nome', 'Usuário')
        d = float(data.get('d', 0))
        i = float(data.get('i', 0))
        s = float(data.get('s', 0))
        c = float(data.get('c', 0))
        data_teste = data.get('data', None)
        
        # Gerar PDF
        pdf = gerar_pdf_resultado(nome, d, i, s, c, data_teste)
        
        # Retornar PDF com CORS headers
        response = send_file(
            pdf,
            mimetype='application/pdf',
            as_attachment=True,
            download_name=f'DISC-Report-{nome.replace(" ", "-")}.pdf'
        )
        response.headers['Access-Control-Allow-Origin'] = '*'
        return response
    
    except Exception as e:
        return jsonify({'erro': str(e)}), 400

@app.route('/api/health', methods=['GET'])
def health():
    """Health check"""
    return jsonify({'status': 'ok'})

if __name__ == '__main__':
    app.run(port=5002, debug=False)
