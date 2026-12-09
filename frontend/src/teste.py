from servicos.backend_service import *

resultado = calcular_venda(

    "Pedro",

    65,

    True,

    [
        {
            "nome":"Arroz",
            "preco":50,
            "quantidade":2
        }
    ]
)

print(resultado)
