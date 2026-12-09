def calcular_venda(
    cliente,
    idade,
    cadastro,
    produtos
):

    total_compra = 0

    for produto in produtos:

        subtotal = (
            produto["preco"]
            * produto["quantidade"]
        )

        total_compra += subtotal

    if total_compra < 100:
        desconto = 0

    elif total_compra < 200:
        desconto = 5

    else:
        desconto = 10

    if cadastro or idade >= 60:
        desconto += 5

    valor_desconto = (
        total_compra * desconto
    ) / 100

    valor_final = (
        total_compra -
        valor_desconto
    )

    return {

        "cliente": cliente,

        "valor_original":
        total_compra,

        "desconto":
        desconto,

        "valor_final":
        valor_final

    }
