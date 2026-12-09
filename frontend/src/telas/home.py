import tkinter as tk
from telas.cliente import abrir_tela_cliente
from telas.venda import abrir_tela_venda
from telas.faturamento import abrir_tela_faturamento


def abrir_home(root):
    titulo = tk.Label(
        root,
        text="GAMEPY MERCADO",
        font=("Segoe UI", 28, "bold"),
        bg="#f4f6f9",
        fg="#2c3e50",
    )
    titulo.pack(pady=25)

    subtitulo = tk.Label(
        root,
        text="Sistema de Gestao de Supermercado",
        font=("Segoe UI", 14),
        bg="#f4f6f9",
        fg="#7f8c8d",
    )
    subtitulo.pack(pady=8)

    btn_cliente = tk.Button(
        root,
        text="Cadastrar Cliente",
        bg="#8e44ad",
        fg="white",
        font=("Segoe UI", 14, "bold"),
        width=25,
        height=2,
        relief="flat",
        command=lambda: abrir_tela_cliente(root),
    )
    btn_cliente.pack(pady=14)

    btn_venda = tk.Button(
        root,
        text="Registrar Venda",
        bg="#27ae60",
        fg="white",
        font=("Segoe UI", 14, "bold"),
        width=25,
        height=2,
        relief="flat",
        command=lambda: abrir_tela_venda(root),
    )
    btn_venda.pack(pady=14)

    btn_faturamento = tk.Button(
        root,
        text="Consultar Faturamento",
        bg="#2980b9",
        fg="white",
        font=("Segoe UI", 14, "bold"),
        width=25,
        height=2,
        relief="flat",
        command=lambda: abrir_tela_faturamento(root),
    )
    btn_faturamento.pack(pady=14)

    btn_sair = tk.Button(
        root,
        text="Encerrar Sistema",
        bg="#c0392b",
        fg="white",
        font=("Segoe UI", 14, "bold"),
        width=25,
        height=2,
        relief="flat",
        command=root.destroy,
    )
    btn_sair.pack(pady=14)