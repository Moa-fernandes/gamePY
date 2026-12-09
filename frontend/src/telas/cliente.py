import tkinter as tk
from tkinter import messagebox
from servicos.backend_service import cadastrar_cliente, listar_clientes


def abrir_tela_cliente(root=None):
    tela = tk.Toplevel(root) if root is not None else tk.Tk()
    tela.title("Cadastrar Cliente")
    tela.geometry("650x500")
    tela.configure(bg="#f4f6f9")

    tk.Label(
        tela,
        text="CADASTRO DE CLIENTE",
        font=("Segoe UI", 20, "bold"),
        bg="#f4f6f9",
        fg="#2c3e50",
    ).pack(pady=20)

    form = tk.Frame(tela, bg="#f4f6f9")
    form.pack(pady=10)

    tk.Label(form, text="Nome:", font=("Segoe UI", 11), bg="#f4f6f9").grid(
        row=0, column=0, padx=8, pady=8, sticky="e"
    )
    entry_nome = tk.Entry(form, font=("Segoe UI", 11), width=30)
    entry_nome.grid(row=0, column=1, padx=8, pady=8)

    tk.Label(form, text="Idade:", font=("Segoe UI", 11), bg="#f4f6f9").grid(
        row=1, column=0, padx=8, pady=8, sticky="e"
    )
    entry_idade = tk.Entry(form, font=("Segoe UI", 11), width=12)
    entry_idade.grid(row=1, column=1, padx=8, pady=8, sticky="w")

    var_cadastro = tk.BooleanVar(value=True)
    tk.Checkbutton(
        form,
        text="Possui cadastro fidelidade (+5% desconto)",
        variable=var_cadastro,
        font=("Segoe UI", 10),
        bg="#f4f6f9",
    ).grid(row=2, column=1, padx=8, pady=6, sticky="w")

    lista_clientes = tk.Listbox(tela, font=("Segoe UI", 10), width=68, height=8)
    lista_clientes.pack(pady=10)

    def atualizar_lista():
        lista_clientes.delete(0, tk.END)
        for c in listar_clientes():
            status = "Cadastrado" if c["cadastro"] else "Sem cadastro"
            lista_clientes.insert(
                tk.END, f"{c['nome']} - {c['idade']} anos ({status})"
            )

    def salvar():
        nome = entry_nome.get().strip()
        idade_texto = entry_idade.get().strip()
        if not nome:
            messagebox.showwarning("Aviso", "Informe o nome do cliente.", parent=tela)
            return
        try:
            idade = int(idade_texto)
            if idade <= 0:
                raise ValueError
        except ValueError:
            messagebox.showerror("Erro", "Informe uma idade valida.", parent=tela)
            return

        cadastrar_cliente(nome, idade, var_cadastro.get())
        messagebox.showinfo("Sucesso", f"Cliente '{nome}' cadastrado!", parent=tela)
        entry_nome.delete(0, tk.END)
        entry_idade.delete(0, tk.END)
        atualizar_lista()

    botoes = tk.Frame(tela, bg="#f4f6f9")
    botoes.pack(pady=15)

    tk.Button(
        botoes,
        text="Salvar Cliente",
        bg="#27ae60",
        fg="white",
        font=("Segoe UI", 11, "bold"),
        width=18,
        command=salvar,
    ).grid(row=0, column=0, padx=8)

    tk.Button(
        botoes,
        text="Fechar",
        bg="#c0392b",
        fg="white",
        font=("Segoe UI", 11, "bold"),
        width=15,
        command=tela.destroy,
    ).grid(row=0, column=1, padx=8)

    atualizar_lista()
    return tela