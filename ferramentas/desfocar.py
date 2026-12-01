# Gera media/campo/*.webp a partir das fotos originais, desfocando logomarcas de terceiros,
# nomes de clientes, nomes de pessoas em roupas e placas de carro (pedido do Lucas em 01/12/2026:
# "desfocar todas as logomarcas para não divulgar sem autorização"). A marca da FT fica.
# Caixas em pixels da imagem JÁ reduzida (lado maior 1400). Sem EXIF/GPS na saída.
# Uso: python -I ferramentas/desfocar.py "<pasta dos originais>"
import sys
from pathlib import Path
from PIL import Image, ImageOps, ImageFilter

ORIG = Path(sys.argv[1])
SAIDA = Path(__file__).resolve().parent.parent / 'media' / 'campo'

FOTOS = {
    'paineis-em-montagem':          ('708fb0f2', [(30, 715, 435, 945), (95, 498, 270, 540), (720, 720, 800, 840)]),
    'painel-energizado':            ('6acb9540', [(500, 345, 645, 490), (390, 645, 465, 725), (510, 615, 650, 665)]),
    'servoconversores-sew-montagem':('eec40bcd', [(0, 860, 350, 1400), (495, 1000, 610, 1180), (150, 780, 250, 840), (420, 725, 540, 785),
                                                  (650, 670, 755, 730), (590, 925, 780, 975), (670, 0, 787, 95), (0, 1190, 90, 1310)]),
    'sala-climatizada-esteiras':    ('ea78efe7', [(830, 690, 955, 770), (535, 970, 610, 1020)]),
    'tecnico-robo-paletizador':     ('97905d96', [(665, 280, 720, 350)]),
    'sede-sao-miguel-do-oeste':     ('04dbcb2c', [(0, 895, 155, 950), (410, 990, 530, 1040), (320, 985, 362, 1010), (600, 1055, 642, 1082)]),
    'responsavel-tecnico':          ('2a6068c9', [(298, 584, 372, 616), (494, 582, 562, 614), (844, 577, 902, 609), (932, 574, 992, 606),
                                                  (1004, 569, 1062, 601), (315, 0, 615, 32)]),
    'arabia-saudita-riad':          ('18764d26', [(268, 928, 322, 962), (432, 905, 482, 930), (684, 928, 742, 956), (685, 800, 905, 885)]),
    'linha-de-frango':              ('7dd34813', []),
    'montagem-de-linha':            ('de3e3ad5', []),
}
# Caixas Siemens grandes no canto: em vez de uma mancha, a foto é cortada acima delas.
CORTE = {
    'servoconversores-sew-montagem': (0, 0, 787, 860),
}

def desfocar(im, caixa):
    x0, y0, x1, y1 = caixa
    x1, y1 = min(x1, im.width), min(y1, im.height)
    reg = im.crop((x0, y0, x1, y1))
    w, h = reg.size
    # pixeliza e depois suaviza: ilegível, mas sem "caixa preta" chamando atenção
    reg = reg.resize((max(1, w // 14), max(1, h // 14)), Image.BILINEAR).resize((w, h), Image.BILINEAR)
    reg = reg.filter(ImageFilter.GaussianBlur(max(4, min(w, h) // 6)))
    im.paste(reg, (x0, y0))

for nome, (orig, caixas) in FOTOS.items():
    src = next(ORIG.glob(f'{orig}*'))
    im = ImageOps.exif_transpose(Image.open(src)).convert('RGB')
    im.thumbnail((1400, 1400))
    for c in caixas:
        desfocar(im, c)
    if nome in CORTE:
        im = im.crop(CORTE[nome])
    im.save(SAIDA / f'{nome}.webp', quality=76, method=6)
    print(f'{nome}: {len(caixas)} área(s) desfocada(s)')
