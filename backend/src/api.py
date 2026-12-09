from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
import base64
import io
import json
import os
import re
import sys
import threading
from urllib.parse import urlparse

BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
SRC_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "backend", "data")
WEB_DIR = os.path.join(BASE_DIR, "web")
TEORIAS_PATH = os.path.join(DATA_DIR, "teorias_base.json")

if SRC_DIR not in sys.path:
    sys.path.insert(0, SRC_DIR)

import dados
from venda import criar_cliente, calcular_venda
from faturamento import resumo_faturamento

TEORIAS_INICIAIS = [
    {
        "id": "supermercado-cliente-desconto",
        "titulo": "Cliente, Faixas de Desconto e Bonus Unico (+5%)",
        "tags": "cliente idade cadastro fidelidade 60 desconto venda array",
        "motivo": "Evita erro manual de desconto e garante que o bonus de +5% (cadastro ou idade >= 60) seja aplicado apenas uma vez.",
        "conteudo": "Faixas: <100 = 0%, 100..199.99 = 5%, >=200 = 10%. Bonus extra de +5% se cadastro=='sim' ou idade>=60 (aplicado 1x).",
        "codigo": "def calcular_desconto(total, idade, cadastro):\n    if total >= 200:\n        desconto = 10\n    elif total >= 100:\n        desconto = 5\n    else:\n        desconto = 0\n    if str(cadastro).strip().lower() in ('s', 'sim', 'true', '1') or int(idade) >= 60:\n        desconto += 5\n    return desconto"
    },
    {
        "id": "arrays-listas-faturamento",
        "titulo": "Arrays (Listas) para Produtos, Valores e Vendas",
        "tags": "array lista produtos valores vendas append len sum media",
        "motivo": "Listas preservam cada item e cada venda individualmente, permitindo calcular quantidade com len(), total com sum() e media com seguranca.",
        "conteudo": "Use listas paralelas (produtos e valores) na compra e a lista vendas[] no caixa. Se len(vendas) == 0, nao ha vendas registradas.",
        "codigo": "def consultar_faturamento(vendas):\n    if len(vendas) == 0:\n        return {'status': 'sem_vendas', 'mensagem': 'Ainda nao existem vendas registradas.'}\n    total = sum(vendas)\n    qtd = len(vendas)\n    return {'quantidade_vendas': qtd, 'faturamento_total': round(total, 2), 'media_por_venda': round(total / qtd, 2)}"
    },
    {
        "id": "encerramento-expediente",
        "titulo": "Encerramento do Sistema e Fechamento do Expediente",
        "tags": "encerrar sair fechamento expediente total vendas faturamento",
        "motivo": "Apresenta o consolidado final do dia antes de encerrar o loop principal do programa.",
        "conteudo": "Exibe Total de vendas, Faturamento final e encerra o sistema com seguranca.",
        "codigo": "def encerrar_sistema(vendas):\n    total = round(sum(vendas), 2)\n    qtd = len(vendas)\n    print('================================')\n    print('    FECHAMENTO DO EXPEDIENTE')\n    print('================================')\n    print(f'Total de vendas: {qtd}')\n    print(f'Faturamento final: R$ {total:.2f}')\n    print('================================')\n    print('Sistema encerrado com sucesso!')"
    }
]

def extrair_texto_pdf(pdf_base64="", texto_direto=""):
    if texto_direto and texto_direto.strip():
        return texto_direto.strip()
    if not pdf_base64:
        raise ValueError("Envie um arquivo PDF ou cole o texto da avaliacao.")
    raw_pdf = base64.b64decode(pdf_base64)
    try:
        from pypdf import PdfReader
        reader = PdfReader(io.BytesIO(raw_pdf))
        paginas = [p.extract_text() or "" for p in reader.pages]
        texto = "\n".join(paginas).strip()
        if texto:
            return texto
    except Exception:
        pass
    try:
        import pdfplumber
        with pdfplumber.open(io.BytesIO(raw_pdf)) as pdf:
            paginas = [p.extract_text() or "" for p in pdf.pages]
            texto = "\n".join(paginas).strip()
            if texto:
                return texto
    except Exception:
        pass
    raise ValueError("Nao foi possivel extrair texto do PDF. Instale 'pypdf' (pip install pypdf) ou cole o texto da avaliacao.")

def carregar_teorias():
    os.makedirs(DATA_DIR, exist_ok=True)
    if not os.path.exists(TEORIAS_PATH):
        with open(TEORIAS_PATH, "w", encoding="utf-8") as f:
            json.dump(TEORIAS_INICIAIS, f, ensure_ascii=False, indent=2)
    with open(TEORIAS_PATH, "r", encoding="utf-8") as f:
        return json.load(f)

def salvar_teoria(titulo, tags, conteudo, codigo="", motivo=""):
    teorias = carregar_teorias()
    t_limpo = str(titulo or "").strip()
    c_limpo = str(conteudo or "").strip()
    if not t_limpo or not c_limpo:
        raise ValueError("Titulo e regra/teoria sao obrigatorios.")
    slug = re.sub(r"[^a-z0-9]+", "-", t_limpo.lower()).strip("-") or "teoria"
    nova = {
        "id": f"{slug}-{len(teorias) + 1}",
        "titulo": t_limpo,
        "tags": str(tags or "avaliacao supermercado funcoes arrays").strip(),
        "motivo": str(motivo or "Organiza a regra em funcao/array para evitar erro manual e facilitar manutencao.").strip(),
        "conteudo": c_limpo,
        "codigo": str(codigo or "").strip()
    }
    teorias.append(nova)
    with open(TEORIAS_PATH, "w", encoding="utf-8") as f:
        json.dump(teorias, f, ensure_ascii=False, indent=2)
    return teorias

def transcrever_avaliacao_pdf(nome_arquivo, texto_pdf):
    linhas = [l.strip() for l in texto_pdf.splitlines() if l.strip()]
    topicos_detectados = []
    for l in linhas:
        if re.match(r"^(\d+(\.\d+)?\s*[-–.)]|menu|registrar|desconto|faturamento|encerrar|teste|funç|func|array|lista)", l.lower()):
            topicos_detectados.append(l)

    teorias = salvar_teoria(
        f"Avaliacao PDF: {nome_arquivo or 'Documento de Estudo'}",
        "avaliacao pdf supermercado funcoes arrays desconto faturamento encerrar",
        " | ".join(topicos_detectados[:8]) if topicos_detectados else " ".join(linhas[:5])[:400],
        (
            "produtos = []\n"
            "valores = []\n"
            "vendas = []\n\n"
            "def registrar_venda(cliente, idade, cadastro, itens):\n"
            "    total_bruto = 0.0\n"
            "    for nome_prod, preco, qtd, disponivel in itens:\n"
            "        if not disponivel:\n"
            "            continue\n"
            "        if preco <= 0 or qtd <= 0:\n"
            "            raise ValueError('Preco e quantidade devem ser maiores que zero.')\n"
            "        produtos.append(nome_prod)\n"
            "        valores.append(preco * qtd)\n"
            "        total_bruto += preco * qtd\n"
            "    if total_bruto == 0:\n"
            "        return None\n"
            "    pct = 10 if total_bruto >= 200 else (5 if total_bruto >= 100 else 0)\n"
            "    if cadastro or idade >= 60:\n"
            "        pct += 5\n"
            "    valor_final = round(total_bruto * (1 - pct / 100), 2)\n"
            "    vendas.append(valor_final)\n"
            "    return {'cliente': cliente, 'original': round(total_bruto, 2), 'desconto': pct, 'final': valor_final}"
        ),
        "Transcreve os requisitos da avaliacao em regras executaveis e arrays para nao perder nenhuma exigencia do enunciado."
    )

    return {
        "arquivo": nome_arquivo or "avaliacao.pdf",
        "total_linhas": len(linhas),
        "topicos_encontrados": topicos_detectados[:12],
        "texto_transcrito": "\n".join(linhas[:60]),
        "teorias": teorias
    }

class GamePyHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=WEB_DIR, **kwargs)

    def _json(self, code, payload):
        raw = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.end_headers()
        self.wfile.write(raw)

    def _body(self):
        n = int(self.headers.get("Content-Length", "0"))
        return json.loads(self.rfile.read(n).decode("utf-8")) if n > 0 else {}

    def do_GET(self):
        p = urlparse(self.path).path
        if p == "/api/estado":
            self._json(200, {
                "clientes": dados.clientes,
                "vendas": dados.vendas,
                "faturamento": resumo_faturamento(dados.quantidade_vendas, dados.faturamento_total),
                "teorias": carregar_teorias(),
            })
            return
        if p == "/api/teorias":
            self._json(200, {"ok": True, "teorias": carregar_teorias()})
            return
        return super().do_GET()

    def do_POST(self):
        p = urlparse(self.path).path
        try:
            b = self._body()
            if p == "/api/cliente":
                cli = criar_cliente(b.get("nome"), b.get("idade"), b.get("cadastro", False))
                dados.clientes.append(cli)
                self._json(201, {"ok": True, "cliente": cli, "clientes": dados.clientes})
                return
            if p == "/api/venda":
                res = calcular_venda(
                    b.get("cliente", "Cliente Avulso"),
                    b.get("idade", 18),
                    b.get("cadastro", False),
                    b.get("produtos", []),
                )
                dados.quantidade_vendas += 1
                dados.faturamento_total += res["valor_final"]
                dados.vendas.append(res)
                self._json(201, {
                    "ok": True,
                    "venda": res,
                    "faturamento": resumo_faturamento(dados.quantidade_vendas, dados.faturamento_total),
                })
                return
            if p == "/api/reset":
                dados.clientes.clear()
                dados.vendas.clear()
                dados.quantidade_vendas = 0
                dados.faturamento_total = 0.0
                self._json(200, {
                    "ok": True,
                    "clientes": dados.clientes,
                    "vendas": dados.vendas,
                    "faturamento": resumo_faturamento(0, 0.0),
                })
                return
            if p == "/api/encerrar":
                resumo = resumo_faturamento(dados.quantidade_vendas, dados.faturamento_total)
                desligar = bool(b.get("desligar_servidor", False))
                self._json(200, {
                    "ok": True,
                    "fechamento": resumo,
                    "mensagem": "Que pena, ja vai embora? Quando quiser volte para aprendermos mais!",
                    "servidor_encerrado": desligar,
                })
                if desligar:
                    threading.Thread(target=self.server.shutdown, daemon=True).start()
                return
            if p == "/api/teorias":
                lista = salvar_teoria(
                    b.get("titulo"),
                    b.get("tags"),
                    b.get("conteudo"),
                    b.get("codigo", ""),
                    b.get("motivo", ""),
                )
                self._json(201, {"ok": True, "teorias": lista})
                return
            if p == "/api/teorias/pdf":
                texto = extrair_texto_pdf(b.get("pdf_base64", ""), b.get("texto_direto", ""))
                resultado = transcrever_avaliacao_pdf(b.get("nome_arquivo", "avaliacao.pdf"), texto)
                self._json(201, {"ok": True, "resultado": resultado})
                return
            self._json(404, {"ok": False, "erro": "Rota nao encontrada"})
        except Exception as exc:
            self._json(400, {"ok": False, "erro": str(exc)})

if __name__ == "__main__":
    carregar_teorias()
    print("GamePy IDE + Cofre PDF/Arrays ativo em http://127.0.0.1:8080")
    ThreadingHTTPServer(("127.0.0.1", 8080), GamePyHandler).serve_forever()
