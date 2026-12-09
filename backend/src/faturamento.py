def consultar_faturamento(
        quantidade_vendas,
        faturamento_total):

    print()
    print('=' * 40)
    print('FATURAMENTO DO DIA')
    print('=' * 40)

    if quantidade_vendas == 0:

        print('Nenhuma venda registrada.')

    else:

        media = faturamento_total / quantidade_vendas

        print(
            f'Quantidade de vendas: {quantidade_vendas}'
        )

        print(
            f'Faturamento total: R$ {faturamento_total:.2f}'
        )

        print(
            f'Média por venda: R$ {media:.2f}'
        )

    print('=' * 40)
