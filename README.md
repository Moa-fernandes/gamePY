# GamePy Supermercado — Avaliação 1 e Avaliação 2

Projeto acadêmico em **Python** (com interface web interativa em HTML/CSS/JS e API HTTP) desenvolvido para automatizar o controle de vendas de um pequeno supermercado e evoluir a arquitetura com **funções** e **arrays (listas)**.

---

## O que foi construído (Avaliação 1 + Avaliação 2)

### Avaliação 1 — Sistema de Supermercado
* **Menu principal em loop:** `1 Registrar venda`, `2 Consultar faturamento`, `3 Encerrar sistema`, retornando ao menu após cada operação e exibindo erro em opções inválidas.
* **Registro de vendas e validações:** coleta nome, idade, cadastro (`sim`/`não`) e quantidade de produtos; valida preços e quantidades maiores que zero (solicitando novamente se inválidos), ignora produtos indisponíveis em estoque e cancela a venda se nenhum produto estiver disponível[cite: 5].
* **Política de descontos:**
  * Abaixo de R$ 100,00: `0%`
  * De R$ 100,00 até menos de R$ 200,00: `5%`
  * A partir de R$ 200,00: `10%`
  * Bônus adicional de `+5%` para cliente cadastrado ou com idade `>= 60` anos, aplicado **apenas uma vez** mesmo quando ambas as condições são atendidas.
* **Resumo da compra, faturamento e encerramento:** exibe resumo formatado, acumula faturamento, calcula quantidade/total/média (avisando quando não há vendas) e apresenta o **Fechamento do Expediente** ao encerrar.
* **Bateria de testes obrigatórios (1 a 11):** cobre compras abaixo de R$ 100, R$ 150, acima de R$ 200, cliente cadastrado, cliente 60+, produto indisponível, preço/quantidade negativos, consulta sem vendas, consulta após várias vendas, opção inválida e encerramento[cite: 8].

### Avaliação 2 — Funções e Arrays (Listas) em Python
* **Organização em funções:** separa responsabilidades em funções com parâmetros e `return` (`exibir_menu()`, `registrar_venda()`, `calcular_desconto(total, idade, cadastro)`, `consultar_faturamento(vendas)`, `encerrar_sistema(vendas)`), evitando duplicação de lógica e dependências desnecessárias de variáveis globais
* **Uso de arrays (`list`):** armazena `produtos`, `valores` e `vendas` em listas mutáveis usando `append()`, acessando por índice (`[0]`, `[1]`), percorrendo com `for` / `range(len(...))` e calculando contagem e soma com `len()` e `sum()
* **Cofre de Teorias, Leitor de PDF e Controles:** transcreve avaliações em PDF para o cofre persistente (`backend/data/teorias_base.json`), gera código com arrays e explica o motivo/porquê de cada escolha, além de permitir zerar contadores e encerrar o sistema com janela de fechamento

---

## Bibliotecas e Instalação

O núcleo do projeto usa a **Biblioteca Padrão do Python 3** (`http.server`, `json`, `base64`, `io`, `os`, `re`, `sys`, `threading`). Para extração automática de texto de arquivos **PDF** no Cofre de Teorias, instale `pypdf` (ou `pdfplumber` como alternativa):

```powershell
python --version
pip install --upgrade pip
pip install pypdf

Como Rodar o Projeto

1. Rodar o servidor web + API (GamePy IDE e Cofre de Teorias)
PowerShell
Set-Location "C:\?????\gamePy"

python .\backend\src\api.py

Acesse http://127.0.0.1:8080 no navegador.

2. Rodar o script em modo terminal (se aplicável no seu ambiente)
PowerShell
python .\backend\src\main.py
