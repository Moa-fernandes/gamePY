def resumo_faturamento(quantidade_vendas, faturamento_total):
    qtd = int(quantidade_vendas)
    total = float(faturamento_total)
    media = (total / qtd) if qtd > 0 else 0.0
    return {
        "quantidade_vendas": qtd,
        "faturamento_total": round(total, 2),
        "media_por_venda": round(media, 2),
    }
