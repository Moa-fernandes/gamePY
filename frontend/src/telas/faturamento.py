import tkinter as tk
from servicos.backend_service import obter_resumo_faturamento


def abrir_tela_faturamento(root):
    tela = tk.Toplevel(root)
    tela.title("Faturamento")
    tela.geometry("700x500")
    tela.configure(bg="#f4f6f9")

    resumo = obter_resumo_faturamento()
    vendas = resumo["quantidade_vendas"]
    total = resumo["faturamento_total"]
    media = resumo["media_por_venda"]

    tk.Label(
        tela,
        text="FATURAMENTO DO DIA",
        font=("Segoe UI", 22, "bold"),
        bg="#f4f6f9",
        fg="#2c3e50",
    ).pack(pady=30)

    tk.Label(
        tela,
        text=f"Quantidade de vendas: {vendas}",
        font=("Segoe UI", 16),
        bg="#f4f6f9",
    ).pack(pady=10)

    tk.Label(
        tela,
        text=f"Faturamento Total: R$ {total:.2f}",
        font=("Segoe UI", 16),
        bg="#f4f6f9",
    ).pack(pady=10)

    tk.Label(
        tela,
        text=f"Media por Venda: R$ {media:.2f}",
        font=("Segoe UI", 16),
        bg="#f4f6f9",
    ).pack(pady=10)