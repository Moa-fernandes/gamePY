def criar_cliente(nome, idade, cadastro=False):
    nome_limpo = str(nome or "").strip()
    if not nome_limpo:
        raise ValueError("Nome do cliente e obrigatorio.")
    idade_int = int(idade)
    if idade_int <= 0 or idade_int > 130:
        raise ValueError("Idade deve estar entre 1 e 130 anos.")
    return {
        "nome": nome_limpo,
        "idade": idade_int,
        "cadastro": bool(cadastro),
        "elegivel_bonus_60": idade_int >= 60,
    }

def calcular_venda(cliente, idade, cadastro, produtos):
    cliente_obj = criar_cliente(cliente, idade, cadastro)
    total_compra = 0.0
    for produto in produtos:
        preco = float(produto["preco"])
        qtd = int(produto["quantidade"])
        if preco <= 0 or qtd <= 0:
            raise ValueError("Preco e quantidade devem ser maiores que zero.")
        total_compra += preco * qtd
    if total_compra < 100:
        desconto = 0
    elif total_compra < 200:
        desconto = 5
    else:
        desconto = 10
    if cliente_obj["cadastro"] or cliente_obj["elegivel_bonus_60"]:
        desconto += 5
    valor_desconto = (total_compra * desconto) / 100.0
    valor_final = total_compra - valor_desconto
    return {
        "cliente": cliente_obj["nome"],
        "idade": cliente_obj["idade"],
        "cadastro": cliente_obj["cadastro"],
        "valor_original": round(total_compra, 2),
        "desconto": desconto,
        "valor_desconto": round(valor_desconto, 2),
        "valor_final": round(valor_final, 2),
    }
