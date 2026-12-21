"""Gera o e-book (PDF) da Aula 02 de hebraico a partir da rota /teologia/exegetica/hebraico/aula-02/ebook.
Requisitos: servidor local rodando (npm run dev), Google Chrome e PyMuPDF (pip install pymupdf).
Uso: python scripts/gerar_ebook_hebraico_aula02.py . <pasta-temporária> [porta=3000]
1ª passada: imprime e descobre a página de cada seção (marcadores @@id@@).
2ª passada: imprime de novo com ?pg=… (números no sumário), pinta as margens e carimba o rodapé numerado."""
import subprocess, sys, re, os
import pymupdf as f

sys.stdout.reconfigure(encoding='utf-8')
ROOT, TMP = sys.argv[1], sys.argv[2]
PORTA = sys.argv[3] if len(sys.argv) > 3 else '3000'
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'

RODAPE = 'Hebraico Bíblico · Nível 1 · Aula 02'
COR = (0.984, 0.749, 0.141)
TITULO = 'Aula 02 · Alfabeto e escrita: 22 letras e 5 formas finais'
SERIE = 'Teologia Exegética · Hebraico Bíblico · Nível 1'
NOMES = {'parte-1': '01 · As 27 formas: ficha e ordem dos traços', 'parte-2': '02 · O álef no texto da BHS',
         'parte-3': '03 · Os versículos da aula', 'parte-4': '04 · Para fixar',
         'referencias': 'Notas e referências', 'autor': 'Créditos · elaboração e pesquisa'}
URL = f'http://localhost:{PORTA}/teologia/exegetica/hebraico/aula-02/ebook'
SAIDA = os.path.join(ROOT, 'public', 'ebooks', 'ebook-aula-02-hebraico.pdf')


def imprime(url, destino):
    subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--virtual-time-budget=20000',
                    '--run-all-compositor-stages-before-draw', f'--print-to-pdf={destino}', url],
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)


def paginas(pdf):
    d = f.open(pdf)
    achou = {}
    for i, pg in enumerate(d):
        for m in re.findall(r'@@([\w-]+)@@', pg.get_text()):
            achou.setdefault(m, i + 1)
    return achou, d.page_count


p1 = os.path.join(TMP, 'eb_he02_p1.pdf')
imprime(URL, p1)
mapa, n1 = paginas(p1)
print('1ª passada:', n1, 'páginas', mapa)

p2 = os.path.join(TMP, 'eb_he02_p2.pdf')
imprime(URL + '?pg=' + ','.join(f'{k}:{v:02d}' for k, v in mapa.items()), p2)
mapa2, n2 = paginas(p2)
assert mapa2 == mapa and n2 == n1, ('o sumário mudou a paginação', mapa2, n2)

d = f.open(p2)
CINZA = (0.58, 0.64, 0.72)
fonte = f.Font('helv')
for i, pg in enumerate(d):
    if i == 0:
        continue
    W, H = pg.rect.width, pg.rect.height
    m = 14 / 25.4 * 72 + 0.5
    fundo = (6 / 255, 13 / 255, 31 / 255)
    pg.draw_rect(f.Rect(0, 0, W, m), color=None, fill=fundo, overlay=False)
    pg.draw_rect(f.Rect(0, H - m, W, H), color=None, fill=fundo, overlay=False)
    y = H - 20
    num = str(i + 1)
    pw = 30
    r = f.Rect(W / 2 - pw / 2, y - 11, W / 2 + pw / 2, y + 5)
    pg.draw_rect(r, color=COR, fill=(0.06, 0.1, 0.2), width=0.8, radius=0.5)
    tw = fonte.text_length(num, fontsize=9.5)
    pg.insert_text((W / 2 - tw / 2, y), num, fontsize=9.5, fontname='helv', color=(1, 1, 1))
    pg.insert_text((42, y), RODAPE, fontsize=7.5, fontname='helv', color=CINZA)
    t = f'BíbliaVisual · página {num} de {d.page_count}'
    pg.insert_text((W - 42 - fonte.text_length(t, fontsize=7.5), y), t, fontsize=7.5, fontname='helv', color=CINZA)
    pg.draw_line((42, y - 16), (W / 2 - 24, y - 16), color=(0.2, 0.25, 0.35), width=0.4)
    pg.draw_line((W / 2 + 24, y - 16), (W - 42, y - 16), color=(0.2, 0.25, 0.35), width=0.4)

toc = [[1, 'Capa', 1], [1, 'Sumário', 2]]
for k in ['parte-1', 'parte-2', 'parte-3', 'parte-4', 'referencias', 'autor']:
    if k in mapa:
        toc.append([1, NOMES[k], mapa[k]])
d.set_toc(toc)
d.set_metadata({'title': TITULO, 'subject': SERIE, 'author': 'Prof. Dr. Fabio N. Miranda'})
d.save(SAIDA, garbage=4, deflate=True)
print('salvo', SAIDA, d.page_count, 'páginas', round(os.path.getsize(SAIDA) / 2**20, 1), 'MB')
