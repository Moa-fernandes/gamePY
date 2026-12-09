from backend.src.venda import registrar_venda
from backend.src.faturamento import consultar_faturamento

quantidade_vendas = 0
faturamento_total = 0

while True:

    print()
    print('=' * 40)
    print('SISTEMA DE SUPERMERCADO')
    print('=' * 40)

    print('1 - Registrar venda')
    print('2 - Consultar faturamento')
    print('3 - Encerrar sistema')

    opcao = input(
        'Escolha uma op��o: '
    )

    if opcao == '1':

        venda = registrar_venda()

        if venda is not None:

            quantidade_vendas += 1
            faturamento_total += venda

            print(
                'Venda registrada com sucesso!'
            )

    elif opcao == '2':

        consultar_faturamento(
            quantidade_vendas,
            faturamento_total
        )

    elif opcao == '3':

        print()
        print('=' * 40)
        print(
            'FECHAMENTO DO EXPEDIENTE'
        )
        print('=' * 40)

        print(
            f'Total de vendas: '
            f'{quantidade_vendas}'
        )

        print(
            f'Faturamento final: '
            f'R$ {faturamento_total:.2f}'
        )

        print('=' * 40)

        print(
            'Sistema encerrado com sucesso!'
        )

        break

    else:

        print(
            'Op��o inv�lida.'
        )
