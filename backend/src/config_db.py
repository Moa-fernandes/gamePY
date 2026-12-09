import os

# METODO DE ENSINO - PASSO 1 (CONEXAO):
# Define onde esta o servidor MySQL (Workbench), qual porta ele escuta e quem autentica.
# Por que usar variaveis de ambiente com fallback? Permite que cada aluno use o padrao
# (porta 3303, root, alunolab) ou troque via ambiente sem alterar a logica do programa.

DB_CONFIG = {
    "host": os.environ.get("DB_HOST", "127.0.0.1"),        # Endereco local da maquina (localhost)
    "port": int(os.environ.get("DB_PORT", "3303")),        # Porta configurada no MySQL Workbench
    "user": os.environ.get("DB_USER", "root"),             # Usuario administrativo da instancia
    "password": os.environ.get("DB_PASSWORD", "alunolab"), # Senha de acesso do usuario
    "database": os.environ.get("DB_NAME", "gamepy_supermercado"), # Nome do banco do projeto
    "charset": "utf8mb4",                                  # Suporta acentos, cedilha e emojis
}

GUIA_CONEXAO_E_SQL = {
    "conexao": {
        "titulo": "Como Conectar ao MySQL (Workbench)",
        "por_que": "Sem conexao persistente, clientes, vendas e teorias somem quando o programa fecha ou reinicia.",
        "passos": [
            "1. Abra uma conexao com host='127.0.0.1' e port=3303 usando user='root' e password='alunolab'.",
            "2. Execute CREATE DATABASE IF NOT EXISTS para criar o banco caso o aluno ainda nao tenha criado.",
            "3. Selecione o banco com USE e crie as tabelas com CREATE TABLE IF NOT EXISTS."
        ],
    },
    "comandos_sql": [
        {
            "comando": "CREATE DATABASE IF NOT EXISTS gamepy_supermercado",
            "o_que_faz": "Cria o banco de dados (schema) que agrupa as tabelas do supermercado.",
            "por_que": "IF NOT EXISTS evita erro se o aluno rodar o script mais de uma vez."
        },
        {
            "comando": "USE gamepy_supermercado",
            "o_que_faz": "Define qual banco de dados sera o alvo dos comandos seguintes.",
            "por_que": "Garante que tabelas e consultas caiam no banco certo e nao em outro schema."
        },
        {
            "comando": "CREATE TABLE IF NOT EXISTS ...",
            "o_que_faz": "Cria uma tabela com colunas e tipos de dados definidos.",
            "por_que": "Organiza registros estruturados (clientes, vendas, teorias) em linhas e colunas."
        },
        {
            "comando": "id INT AUTO_INCREMENT PRIMARY KEY",
            "o_que_faz": "Chave primaria numerica inteira que gera o proximo ID automaticamente (1, 2, 3...).",
            "por_que": "Identifica cada registro de forma unica sem o usuario precisar digitar um codigo."
        },
        {
            "comando": "VARCHAR(120) / INT / TINYINT(1) / DECIMAL(10, 2) / JSON",
            "o_que_faz": "Tipos de dados: texto ate 120 chars, inteiro, booleano (0/1), moeda com 2 casas decimais e estrutura JSON.",
            "por_que": "DECIMAL evita erro de arredondamento em dinheiro; TINYINT(1) representa sim/nao; JSON guarda os itens da compra."
        },
        {
            "comando": "TIMESTAMP DEFAULT CURRENT_TIMESTAMP",
            "o_que_faz": "Registra automaticamente a data e hora em que a linha foi inserida.",
            "por_que": "Permite auditar quando cada cliente, venda ou teoria entrou no banco."
        },
        {
            "comando": "INSERT INTO / SELECT / DELETE",
            "o_que_faz": "INSERT grava novos registros; SELECT le os dados salvos; DELETE remove linhas ao zerar o movimento.",
            "por_que": "Sao as operacoes essenciais de persistencia e consulta no banco relacional."
        }
    ]
}
