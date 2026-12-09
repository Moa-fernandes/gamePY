import tkinter as tk
from tkinter import messagebox, ttk
from servicos.backend_service import finalizar_venda_backend, listar_clientes


def abrir_tela_venda(root=None):
    tela = tk.Toplevel(root) if root is not None else tk.Tk()
    tela.title("Registrar Venda")
    tela.geometry("780x560")
    tela.configure(bg="#f4f6f9")

    itens = []

    tk.Label(
        tela,
        text="REGISTRAR VENDA",
        font=("Segoe UI", 20, "bold"),
        bg="#f4f6f9",
        fg="#2c3e50",
    ).pack(pady=15)

    cliente_frame = tk.Frame(tela, bg="#f4f6f9")
    cliente_frame.pack(pady=5)

    clientes_cadastrados = listar_clientes()
    nomes_clientes = [c["nome"] for c in clientes_cadastrados]

    tk.Label(cliente_frame, text="Cliente:", font=("Segoe UI", 11), bg="#f4f6f9").grid(
        row=0, column=0, padx=5, pady=5
    )
    combo_cliente = ttk.Combobox(
        cliente_frame,
        values=nomes_clientes,
        font=("Segoe UI", 11),
        width=24,
    )
    combo_cliente.grid(row=0, column=1, padx=5, pady=5)
    if nomes_clientes:
        combo_cliente.current(0)

    tk.Label(cliente_frame, text="Idade:", font=("Segoe UI", 11), bg="#f4f6f9").grid(
        row=0, column=2, padx=5, pady=5
    )
    entry_idade = tk.Entry(cliente_frame, font=("Segoe UI", 11), width=8)
    entry_idade.grid(row=0, column=3, padx=5, pady=5)

    var_cadastro = tk.BooleanVar(value=bool(nomes_clientes))
    chk_cadastro = tk.Checkbutton(
        cliente_frame,
        text="Cliente cadastrado",
        variable=var_cadastro,
        font=("Segoe UI", 10),
        bg="#f4f6f9",
    )
    chk_cadastro.grid(row=0, column=4, padx=5, pady=5)

    def ao_selecionar_cliente(_event=None):
        selecionado = combo_cliente.get().strip()
        for c in listar_clientes():
            if c["nome"] == selecionado:
                entry_idade.delete(0, tk.END)
                entry_idade.insert(0, str(c["idade"]))
                var_cadastro.set(bool(c["cadastro"]))
                break

    combo_cliente.bind("<<ComboboxSelected>>", ao_selecionar_cliente)
    if nomes_clientes:
        ao_selecionar_cliente()

    form = tk.Frame(tela, bg="#f4f6f9")
    form.pack(pady=10)

    tk.Label(form, text="Produto:", font=("Segoe UI", 11), bg="#f4f6f9").grid(
        row=0, column=0, padx=5, pady=5
    )
    entry_produto = tk.Entry(form, font=("Segoe UI", 11), width=22)
    entry_produto.grid(row=0, column=1, padx=5, pady=5)

    tk.Label(form, text="Qtd:", font=("Segoe UI", 11), bg="#f4f6f9").grid(
        row=0, column=2, padx=5, pady=5
    )
    entry_qtd = tk.Entry(form, font=("Segoe UI", 11), width=7)
    entry_qtd.insert(0, "1")
    entry_qtd.grid(row=0, column=3, padx=5, pady=5)

    tk.Label(form, text="Preco (R$):", font=("Segoe UI", 11), bg="#f4f6f9").grid(
        row=0, column=4, padx=5, pady=5
    )
    entry_valor = tk.Entry(form, font=("Segoe UI", 11), width=10)
    entry_valor.grid(row=0, column=5, padx=5, pady=5)

    lista_itens = tk.Listbox(tela, font=("Segoe UI", 11), width=70, height=8)
    lista_itens.pack(pady=10)

    lbl_total = tk.Label(
        tela,
        text="Subtotal: R$ 0.00",
        font=("Segoe UI", 13, "bold"),
        bg="#f4f6f9",
    )
    lbl_total.pack(pady=5)

    def atualizar_total():
        subtotal = sum(item["preco"] * item["quantidade"] for item in itens)
        lbl_total.config(text=f"Subtotal: R$ {subtotal:.2f}")

    def adicionar_produto():
        nome = entry_produto.get().strip()
        qtd_texto = entry_qtd.get().strip()
        valor_texto = entry_valor.get().strip().replace(",", ".")

        if not nome or not valor_texto or not qtd_texto:
            messagebox.showwarning(
                "Aviso", "Preencha produto, quantidade e preco.", parent=tela
            )
            return
        try:
            qtd = int(qtd_texto)
            valor = float(valor_texto)
            if qtd <= 0 or valor <= 0:
                raise ValueError
        except ValueError:
            messagebox.showerror(
                "Erro",
                "Quantidade deve ser inteiro > 0 e preco deve ser numero > 0.",
                parent=tela,
            )
            return

        itens.append({"nome": nome, "preco": valor, "quantidade": qtd})
        lista_itens.insert(
            tk.END, f"{qtd}x {nome} - R$ {valor:.2f} (Subtotal: R$ {qtd * valor:.2f})"
        )
        entry_produto.delete(0, tk.END)
        entry_qtd.delete(0, tk.END)
        entry_qtd.insert(0, "1")
        entry_valor.delete(0, tk.END)
        atualizar_total()

    def finalizar():
        if not itens:
            messagebox.showwarning(
                "Aviso", "Adicione pelo menos um produto antes de finalizar.", parent=tela
            )
            return

        cliente_nome = combo_cliente.get().strip() or "Cliente Avulso"
        idade_texto = entry_idade.get().strip()
        try:
            idade = int(idade_texto) if idade_texto else 18
            if idade <= 0:
                raise ValueError
        except ValueError:
            messagebox.showerror("Erro", "Idade do cliente invalida.", parent=tela)
            return

        produtos_formatados = [
            {"preco": item["preco"], "quantidade": item["quantidade"]}
            for item in itens
        ]
        resumo = finalizar_venda_backend(
            cliente_nome, idade, var_cadastro.get(), produtos_formatados
        )

        messagebox.showinfo(
            "Venda Finalizada",
            f"Cliente: {resumo['cliente']}\n"
            f"Valor original: R$ {resumo['valor_original']:.2f}\n"
            f"Desconto: {resumo['desconto']}%\n"
            f"Valor final: R$ {resumo['valor_final']:.2f}",
            parent=tela,
        )
        itens.clear()
        lista_itens.delete(0, tk.END)
        atualizar_total()

    botoes = tk.Frame(tela, bg="#f4f6f9")
    botoes.pack(pady=15)

    tk.Button(
        botoes,
        text="Adicionar Produto",
        bg="#27ae60",
        fg="white",
        font=("Segoe UI", 11, "bold"),
        width=18,
        command=adicionar_produto,
    ).grid(row=0, column=0, padx=8)

    tk.Button(
        botoes,
        text="Finalizar Venda",
        bg="#2980b9",
        fg="white",
        font=("Segoe UI", 11, "bold"),
        width=18,
        command=finalizar,
    ).grid(row=0, column=1, padx=8)

    tk.Button(
        botoes,
        text="Cancelar",
        bg="#c0392b",
        fg="white",
        font=("Segoe UI", 11, "bold"),
        width=18,
        command=tela.destroy,
    ).grid(row=0, column=2, padx=8)

    return tela