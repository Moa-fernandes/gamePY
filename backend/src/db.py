import json
import mysql.connector
from config_db import DB_CONFIG, GUIA_CONEXAO_E_SQL

SCHEMA_SQL = [
    """
    CREATE TABLE IF NOT EXISTS clientes (
      id INT AUTO_INCREMENT PRIMARY KEY,
      nome VARCHAR(120) NOT NULL,
      idade INT NOT NULL,
      cadastro TINYINT(1) NOT NULL DEFAULT 0,
      elegivel_bonus_60 TINYINT(1) NOT NULL DEFAULT 0,
      criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    """,
    """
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
    )
    """,
    """
    CREATE TABLE IF NOT EXISTS teorias (
      id INT AUTO_INCREMENT PRIMARY KEY,
      slug VARCHAR(160) NOT NULL,
      titulo VARCHAR(200) NOT NULL,
      tags VARCHAR(255) NOT NULL,
      motivo TEXT NOT NULL,
      conteudo TEXT NOT NULL,
      codigo MEDIUMTEXT NULL,
      criado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
    """,
]

def get_connection():
    conn = mysql.connector.connect(
        host=DB_CONFIG["host"],
        port=DB_CONFIG["port"],
        user=DB_CONFIG["user"],
        password=DB_CONFIG["password"],
        charset=DB_CONFIG["charset"],
    )
    cur = conn.cursor()
    cur.execute(
        f"CREATE DATABASE IF NOT EXISTS `{DB_CONFIG['database']}` "
        "DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
    )
    cur.execute(f"USE `{DB_CONFIG['database']}`")
    cur.close()
    return conn

def init_db():
    conn = get_connection()
    cur = conn.cursor()
    for ddl in SCHEMA_SQL:
        cur.execute(ddl)
    conn.commit()
    cur.close()
    conn.close()

def db_listar_clientes():
    conn = get_connection()
    cur = conn.cursor(dictionary=True)
    cur.execute("SELECT id, nome, idade, cadastro, elegivel_bonus_60 FROM clientes ORDER BY id ASC")
    rows = cur.fetchall()
    cur.close()
    conn.close()
    for r in rows:
        r["cadastro"] = bool(r["cadastro"])
        r["elegivel_bonus_60"] = bool(r["elegivel_bonus_60"])
    return rows

def db_inserir_cliente(cli):
    conn = get_connection()
    cur = conn.cursor()
    cur.execute(
        "INSERT INTO clientes (nome, idade, cadastro, elegivel_bonus_60) VALUES (%s, %s, %s, %s)",
        (cli["nome"], int(cli["idade"]), int(bool(cli["cadastro"])), int(bool(cli["elegivel_bonus_60"]))),
    )
    conn.commit()
    cur.close()
    conn.close()
    return db_listar_clientes()

def db_listar_vendas():
    conn = get_connection()
    cur = conn.cursor(dictionary=True)
    cur.execute("""
        SELECT id, cliente_nome AS cliente, cliente_idade AS idade, cliente_cadastro AS cadastro,
               valor_original, desconto_pct AS desconto, valor_desconto, valor_final, itens_json
        FROM vendas ORDER BY id ASC
    """)
    rows = cur.fetchall()
    cur.close()
    conn.close()
    for r in rows:
        r["cadastro"] = bool(r["cadastro"])
        r["valor_original"] = float(r["valor_original"])
        r["desconto"] = float(r["desconto"])
        r["valor_desconto"] = float(r["valor_desconto"])
        r["valor_final"] = float(r["valor_final"])
    return rows

def db_inserir_venda(venda):
    conn = get_connection()
    cur = conn.cursor()
    cur.execute(
        """
        INSERT INTO vendas (cliente_nome, cliente_idade, cliente_cadastro, valor_original, desconto_pct, valor_desconto, valor_final, itens_json)
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
        """,
        (
            venda["cliente"],
            int(venda["idade"]),
            int(bool(venda["cadastro"])),
            float(venda["valor_original"]),
            float(venda["desconto"]),
            float(venda["valor_desconto"]),
            float(venda["valor_final"]),
            json.dumps(venda.get("produtos", []), ensure_ascii=False),
        ),
    )
    conn.commit()
    cur.close()
    conn.close()
    return db_listar_vendas()

def db_listar_teorias(teorias_padrao):
    conn = get_connection()
    cur = conn.cursor(dictionary=True)
    cur.execute("SELECT id, slug, titulo, tags, motivo, conteudo, codigo FROM teorias ORDER BY id ASC")
    rows = cur.fetchall()
    if not rows:
        for t in teorias_padrao:
            cur.execute(
                "INSERT INTO teorias (slug, titulo, tags, motivo, conteudo, codigo) VALUES (%s, %s, %s, %s, %s, %s)",
                (t["id"], t["titulo"], t["tags"], t.get("motivo", ""), t["conteudo"], t.get("codigo", "")),
            )
        conn.commit()
        cur.execute("SELECT id, slug, titulo, tags, motivo, conteudo, codigo FROM teorias ORDER BY id ASC")
        rows = cur.fetchall()
    cur.close()
    conn.close()
    return rows

def db_inserir_teoria(nova, teorias_padrao):
    conn = get_connection()
    cur = conn.cursor()
    cur.execute(
        "INSERT INTO teorias (slug, titulo, tags, motivo, conteudo, codigo) VALUES (%s, %s, %s, %s, %s, %s)",
        (nova["id"], nova["titulo"], nova["tags"], nova["motivo"], nova["conteudo"], nova["codigo"]),
    )
    conn.commit()
    cur.close()
    conn.close()
    return db_listar_teorias(teorias_padrao)

def db_zerar_movimento():
    conn = get_connection()
    cur = conn.cursor()
    cur.execute("DELETE FROM vendas")
    cur.execute("DELETE FROM clientes")
    conn.commit()
    cur.close()
    conn.close()

def imprimir_aula_conexao_e_sql():
    print("=" * 64)
    print("AULA INTERATIVA: COMO CONECTAR E O QUE SIGNIFICA CADA COMANDO SQL")
    print("=" * 64)
    print(f"Conexao: host={DB_CONFIG['host']} | porta={DB_CONFIG['port']} | user={DB_CONFIG['user']} | banco={DB_CONFIG['database']}")
    print("Por que:", GUIA_CONEXAO_E_SQL["conexao"]["por_que"])
    for p in GUIA_CONEXAO_E_SQL["conexao"]["passos"]:
        print(" ", p)
    print("-" * 64)
    for item in GUIA_CONEXAO_E_SQL["comandos_sql"]:
        print(f"SQL : {item['comando']}")
        print(f"O que faz : {item['o_que_faz']}")
        print(f"Por que   : {item['por_que']}")
        print("-" * 64)

if __name__ == "__main__":
    init_db()
    imprimir_aula_conexao_e_sql()
    print(f"OK: Banco '{DB_CONFIG['database']}' e tabelas criados na porta {DB_CONFIG['port']}!")
