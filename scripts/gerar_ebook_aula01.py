"""Gera os e-books (PDF) das Aulas 01 de grego e de hebraico a partir das rotas …/aula-01/ebook.
Requisitos: servidor local rodando (npm run dev, porta 3000), Google Chrome e PyMuPDF (pip install pymupdf).
Uso: python scripts/gerar_ebook_aula01.py <grego|hebraico> . <pasta-temporária>
1ª passada: imprime e descobre a página de cada seção (marcadores @@id@@).
2ª passada: imprime de novo com ?pg=… (números no sumário), pinta as margens e carimba o rodapé numerado."""
import subprocess, sys, re, os
import pymupdf as f

sys.stdout.reconfigure(encoding='utf-8')
LINGUA, ROOT, TMP = sys.argv[1], sys.argv[2], sys.argv[3]
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'

COMUNS = {'parte-2': '02 · O que cada um enxerga', 'sintese': '03 · Síntese da aula',
          'referencias': 'Referências', 'notas': 'Notas de rodapé', 'autor': 'Créditos · elaboração e pesquisa'}
CONFIG = {
    'grego': {
        'rodape': 'Grego Bíblico · Nível 1 · Aula 01', 'cor': (0.376, 0.647, 0.98),
        'titulo': 'Aula 01 · Por que estudar grego? Todos leem o mesmo versículo, nem todos enxergam o mesmo',
        'serie': 'Teologia Exegética · Grego Bíblico · Nível 1',
        'nomes': {'parte-1': '01 · Por que estudar grego?', 'caso-1': '2.1 · João 1.1', 'caso-2': '2.2 · Mateus 28.19',
                  'caso-3': '2.3 · João 21.15–17', 'caso-4': '2.4 · Romanos 12.2', 'caso-5': '2.5 · João 3.16'},
    },
    'hebraico': {
        'rodape': 'Hebraico Bíblico · Nível 1 · Aula 01', 'cor': (0.984, 0.749, 0.141),
        'titulo': 'Aula 01 · Por que estudar hebraico? Todos leem o mesmo versículo, nem todos ouvem o mesmo',
        'serie': 'Teologia Exegética · Hebraico Bíblico · Nível 1',
        'nomes': {'parte-1': '01 · Por que estudar hebraico?', 'caso-1': '2.1 · Gênesis 1.1', 'caso-2': '2.2 · Gênesis 2.18',
                  'caso-3': '2.3 · Salmo 1.2', 'caso-4': '2.4 · Salmo 23.6', 'caso-5': '2.5 · Isaías 6.3'},
    },
}
C = CONFIG[LINGUA]
URL = f'http://localhost:3000/teologia/exegetica/{LINGUA}/aula-01/ebook'
SAIDA = os.path.join(ROOT, 'public', 'ebooks', f'ebook-aula-01-{LINGUA}.pdf')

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

p1 = os.path.join(TMP, f'eb_{LINGUA}_p1.pdf')
imprime(URL, p1)
mapa, n1 = paginas(p1)
print('1ª passada:', n1, 'páginas', mapa)

p2 = os.path.join(TMP, f'eb_{LINGUA}_p2.pdf')
imprime(URL + '?pg=' + ','.join(f'{k}:{v:02d}' for k, v in mapa.items()), p2)
mapa2, n2 = paginas(p2)
assert mapa2 == mapa and n2 == n1, ('o sumário mudou a paginação', mapa2, n2)

# Rodapé: numeração em todas as páginas, exceto a capa
d = f.open(p2)
COR = C['cor']
CINZA = (0.58, 0.64, 0.72)
fonte = f.Font('helv')
for i, pg in enumerate(d):
    if i == 0:
        continue
    W, H = pg.rect.width, pg.rect.height
    m = 14 / 25.4 * 72 + 0.5  # margem de 14 mm, pintada com o fundo escuro
    fundo = (6 / 255, 13 / 255, 31 / 255)
    pg.draw_rect(f.Rect(0, 0, W, m), color=None, fill=fundo, overlay=False)
    pg.draw_rect(f.Rect(0, H - m, W, H), color=None, fill=fundo, overlay=False)
    y = H - 20
    num = str(i + 1)
    pw = 30  # pílula com o número
    r = f.Rect(W / 2 - pw / 2, y - 11, W / 2 + pw / 2, y + 5)
    pg.draw_rect(r, color=COR, fill=(0.06, 0.1, 0.2), width=0.8, radius=0.5)
    tw = fonte.text_length(num, fontsize=9.5)
    pg.insert_text((W / 2 - tw / 2, y), num, fontsize=9.5, fontname='helv', color=(1, 1, 1))
    pg.insert_text((42, y), C['rodape'], fontsize=7.5, fontname='helv', color=CINZA)
    t = f'BíbliaVisual · página {num} de {d.page_count}'
    pg.insert_text((W - 42 - fonte.text_length(t, fontsize=7.5), y), t, fontsize=7.5, fontname='helv', color=CINZA)
    pg.draw_line((42, y - 16), (W / 2 - 24, y - 16), color=(0.2, 0.25, 0.35), width=0.4)
    pg.draw_line((W / 2 + 24, y - 16), (W - 42, y - 16), color=(0.2, 0.25, 0.35), width=0.4)

# Marcadores (índice lateral do leitor de PDF)
nomes = {**COMUNS, **C['nomes']}
toc = [[1, 'Capa', 1], [1, 'Sumário', 2]]
for k in ['parte-1', 'parte-2', 'caso-1', 'caso-2', 'caso-3', 'caso-4', 'caso-5', 'sintese', 'referencias', 'notas', 'autor']:
    if k in mapa:
        toc.append([2 if k.startswith('caso') else 1, nomes[k], mapa[k]])
d.set_toc(toc)
d.set_metadata({'title': C['titulo'], 'subject': C['serie'], 'author': 'Prof. Dr. Fabio N. Miranda'})
d.save(SAIDA, garbage=4, deflate=True)
print('salvo', SAIDA, d.page_count, 'páginas', round(os.path.getsize(SAIDA) / 2**20, 1), 'MB')
