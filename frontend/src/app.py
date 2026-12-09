import tkinter as tk
from telas.home import abrir_home

root = tk.Tk()
root.title("GamePy Mercado")

largura = 1000
altura = 700

largura_tela = root.winfo_screenwidth()
altura_tela = root.winfo_screenheight()

x = int((largura_tela / 2) - (largura / 2))
y = int((altura_tela / 2) - (altura / 2))

root.configure(bg="#f4f6f9")
root.geometry(f"{largura}x{altura}+{x}+{y}")

abrir_home(root)

root.mainloop()