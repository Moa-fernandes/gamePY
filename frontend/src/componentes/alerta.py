import tkinter as tk

def alerta_grande(titulo, mensagem):

    janela = tk.Toplevel()

    janela.title(titulo)

    largura = 650
    altura = 400

    largura_tela = janela.winfo_screenwidth()
    altura_tela = janela.winfo_screenheight()

    x = int((largura_tela - largura) / 2)
    y = int((altura_tela - altura) / 2)

    janela.geometry(
        f"{largura}x{altura}+{x}+{y}"
    )

    janela.configure(bg="white")

    tk.Label(
        janela,
        text=titulo,
        font=("Segoe UI",20,"bold"),
        bg="white"
    ).pack(pady=20)

    tk.Label(
        janela,
        text=mensagem,
        font=("Segoe UI",12),
        bg="white",
        wraplength=550
    ).pack(pady=20)

    tk.Button(
        janela,
        text="Fechar",
        width=20,
        height=2,
        bg="#3498db",
        fg="white",
        command=janela.destroy
    ).pack(pady=20)
