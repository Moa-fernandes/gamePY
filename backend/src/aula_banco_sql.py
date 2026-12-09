# MÓDULO DIDÁTICO: COMO CONECTAR E ENTENDER SQL (PRIMEIRO CONTATO DO ALUNO)
# Nota: Este arquivo serve como material de estudo e referência dentro do projeto.
# Ele NÃO abre conexão real com o banco para o aluno aprender o conceito primeiro.

PARAMETROS_CONEXAO_EXEMPLO = {
    "host": "127.0.0.1",
    "porta": 3303,
    "usuario": "root",
    "senha": "alunolab",
    "banco": "gamepy_supermercado",
}

POR_QUE_USAR_BANCO = (
    "Quando guardamos dados apenas em variáveis ou arrays na memória, tudo se apaga "
    "quando o programa fecha. Um banco de dados relacional organiza os dados em tabelas "
    "e mantém o histórico salvo com segurança."
)

COMO_CONECTAR_PASSO_A_PASSO = [
    "1. Identifique o endereço (host: 127.0.0.1 / localhost) e a porta (3303) onde o MySQL está rodando.",
    "2. Informe as credenciais de acesso (usuário 'root' e senha 'alunolab') e o charset 'utf8mb4' para acentos.",
    "3. Abra a conexão, crie o banco se ele ainda não existir, selecione o banco e crie as tabelas.",
    "4. Sempre feche cursor e conexão após concluir as operações para não deixar conexões abertas."
]

COMANDOS_SQL_EXPLICADOS = [
    {
        "comando": "CREATE DATABASE IF NOT EXISTS gamepy_supermercado DEFAULT CHARACTER SET utf8mb4;",
        "o_que_faz": "Cria o banco de dados (schema) chamado gamepy_supermercado com suporte a acentos e emojis (utf8mb4).",
        "por_que": "O 'IF NOT EXISTS' evita erro caso o comando seja rodado mais de uma vez quando o banco já existe."
    },
    {
        "comando": "USE gamepy_supermercado;",
        "o_que_faz": "Seleciona o banco gamepy_supermercado como o banco ativo da sessão.",
        "por_que": "Garante que as próximas tabelas e consultas sejam criadas ou lidas dentro do banco certo."
    },
    {
        "comando": "CREATE TABLE IF NOT EXISTS clientes (...);",
        "o_que_faz": "Cria uma tabela estruturada em linhas e colunas para armazenar os dados dos clientes.",
        "por_que": "Separa entidades diferentes (clientes, vendas, teorias) em tabelas próprias em vez de misturar tudo."
    },
    {
        "comando": "id INT AUTO_INCREMENT PRIMARY KEY",
        "o_que_faz": "Cria uma coluna numérica inteira que identifica cada linha de forma única e aumenta sozinha (1, 2, 3...).",
        "por_que": "Evita dois registros iguais sem identificação e dispensa digitar um código manual a cada cadastro."
    },
    {
        "comando": "VARCHAR(120), INT, TINYINT(1), DECIMAL(10, 2), JSON",
        "o_que_faz": "Define o tipo de cada coluna: texto até 120 caracteres, inteiro, booleano (0/1), valor monetário com 2 casas decimais e estrutura JSON.",
        "por_que": "DECIMAL(10, 2) evita problemas de precisão em dinheiro; TINYINT(1) representa sim/não; JSON guarda a lista de itens da compra."
    },
    {
        "comando": "TIMESTAMP DEFAULT CURRENT_TIMESTAMP",
        "o_que_faz": "Grava automaticamente a data e a hora em que o registro foi inserido.",
        "por_que": "Ajuda a acompanhar quando cada venda ou cadastro aconteceu sem depender de preenchimento manual."
    },
    {
        "comando": "INSERT INTO ... / SELECT ... / DELETE ...",
        "o_que_faz": "INSERT insere novos registros; SELECT consulta/lê os dados salvos; DELETE apaga registros.",
        "por_que": "São os comandos básicos para gravar, consultar e limpar dados no banco."
    }
]

SQL_CRIACAO_MODELO = """CREATE DATABASE IF NOT EXISTS gamepy_supermercado
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE gamepy_supermercado;

CREATE TABLE IF NOT EXISTS clientes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(120) NOT NULL,
  idade INT NOT NULL,
  cadastro TINYINT(1) NOT NULL DEFAULT 0,
  elegivel_bonus_60 TINYINT(1) NOT NULL DEFAULT 0,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS vendas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  cliente_nome VARCHAR(120) NOT NULL,
  cliente_idade INT NOT NULL,
  cliente_cadastro TINYINT(1) NOT NULL DEFAULT 0,
  valor_original DECIMAL(10, 2) NOT NULL,
  desconto_pct DECIMAL(5, 2) NOT NULL,
  valor_desconto DECIMAL(10, 2) NOT NULL,
  valor_final DECIMAL(10, 2) NOT NULL,
  itens_json JSON NULL,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS teorias (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(160) NOT NULL,
  titulo VARCHAR(200) NOT NULL,
  tags VARCHAR(255) NOT NULL,
  motivo TEXT NOT NULL,
  conteudo TEXT NOT NULL,
  codigo MEDIUMTEXT NULL,
  criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);"""
