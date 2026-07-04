import random
import string
from reportlab.lib.pagesizes import A4
from reportlab.pdfgen import canvas
from reportlab.lib.units import cm

TOTAL_CARACTERES = 20000
QTD_PDFS = 5
FONTE = "Helvetica"
TAMANHO_FONTE = 13

# Caracteres permitidos
caracteres = string.ascii_letters + string.digits + " "

def gerar_texto(qtd):
    return "".join(random.choice(caracteres) for _ in range(qtd))

def criar_pdf(nome_arquivo, texto):
    c = canvas.Canvas(nome_arquivo, pagesize=A4)
    largura, altura = A4

    c.setFont(FONTE, TAMANHO_FONTE)

    x = 2 * cm
    y = altura - 2 * cm
    max_largura = largura - 4 * cm

    linha = ""

    for char in texto:
        linha += char
        if c.stringWidth(linha, FONTE, TAMANHO_FONTE) > max_largura:
            c.drawString(x, y, linha)
            y -= TAMANHO_FONTE + 4  # espaçamento entre linhas

            if y < 2 * cm:
                c.showPage()
                c.setFont(FONTE, TAMANHO_FONTE)
                y = altura - 2 * cm

            linha = ""

    if linha:
        c.drawString(x, y, linha)

    c.save()

# Gera os 5 PDFs
for i in range(1, QTD_PDFS + 1):
    texto = gerar_texto(TOTAL_CARACTERES)
    nome_pdf = f"texto_aleatorio_{i}.pdf"
    criar_pdf(nome_pdf, texto)
    print(f"{nome_pdf} criado com 20.000 caracteres (fonte 13)")
