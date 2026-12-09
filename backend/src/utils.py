def ler_float_positivo(mensagem):

    while True:

        try:
            valor = float(input(mensagem))

            if valor > 0:
                return valor

            print('Valor deve ser maior que zero.')

        except ValueError:
            print('Digite um número válido.')


def ler_int_positivo(mensagem):

    while True:

        try:

            valor = int(input(mensagem))

            if valor > 0:
                return valor

            print('Valor deve ser maior que zero.')

        except ValueError:
            print('Digite um número inteiro válido.')
