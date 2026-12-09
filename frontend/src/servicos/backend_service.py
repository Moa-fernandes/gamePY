import sys
import os

BACKEND_PATH = os.path.abspath(
    os.path.join(os.path.dirname(__file__), "..", "..", "..", "backend", "src")
)

if not os.path.isdir(BACKEND_PATH):
    BACKEND_PATH = os.path.abspath(
        os.path.join(os.path.dirname(__file__), "..", "..", "backend", "src")
    )

if BACKEND_PATH not in sys.path:
    sys.path.insert(0, BACKEND_PATH)

from venda import calcular_venda
import dados

if not hasattr(dados, "clientes"):
    dados.clientes = []


def cadastrar_cliente(nome, idade, tem_cadastro=True):
    cliente = {
        "nome": nome.strip(),
        "idade": int(idade),
        "cadastro": bool(tem_cadastro),
    }
    dados.clientes.append(cliente)
    return cliente


def listar_clientes():
    return list(dados.clientes)


def finalizar_venda_backend(cliente_nome, idade, tem_cadastro, produtos):
    resumo = calcular_venda(cliente_nome, idade, tem_cadastro, produtos)
    valor_final = float(resumo["valor_final"])
    dados.quantidade_vendas += 1
    dados.faturamento_total += valor_final
    dados.vendas.append(resumo)
    return resumo


def obter_resumo_faturamento():
    vendas_qtd = int(dados.quantidade_vendas)
    total = float(dados.faturamento_total)
    media = (total / vendas_qtd) if vendas_qtd > 0 else 0.0
    return {
        "quantidade_vendas": vendas_qtd,
        "faturamento_total": total,
        "media_por_venda": media,
    }