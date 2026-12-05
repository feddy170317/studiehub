# -*- coding: utf-8 -*-
"""Lægger den nyeste SEP3-rapport på Studiehub, så den kan læses på telefonen:
https://feddy170317.github.io/studiehub/sep3-rapport/

Brug:  python tools/publicer_sep3_rapport.py [sti/til/main.pdf] [--ingen-push]
Standard-PDF: C:/Users/pif-m/SEP3_gennemgang/Rapport/main.pdf (kompilér den først).
Skriver sep3-rapport/SEP3_Rapport.pdf + meta.json (sideformater, indholdsfortegnelse, version)
og committer/pusher kun sep3-rapport/."""
import sys, os, json, hashlib, shutil, subprocess, datetime
import fitz

HUB = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MAAL = os.path.join(HUB, 'sep3-rapport')
GRUPPE = r'C:\Users\pif-m\SEP3_gennemgang'
args = [a for a in sys.argv[1:] if not a.startswith('--')]
KILDE = args[0] if args else os.path.join(GRUPPE, 'Rapport', 'main.pdf')


def git(*a, cwd=HUB):
    return subprocess.run(['git', *a], cwd=cwd, capture_output=True, text=True, encoding='utf-8')


def main():
    data = open(KILDE, 'rb').read()
    v = hashlib.sha1(data).hexdigest()[:10]
    d = fitz.open(stream=data, filetype='pdf')
    sider = [[round(p.rect.width, 1), round(p.rect.height, 1)] for p in d]
    toc = [[lvl, titel.strip(), side] for lvl, titel, side in d.get_toc(simple=True) if side >= 1]
    # afsnitsnumre (1, 3.2.3, B, F.1) fra LaTeX' main.toc; bogmærkerne har dem ikke
    tocfil = os.path.splitext(KILDE)[0] + '.toc'
    if os.path.exists(tocfil):
        import re
        nr = re.findall(r'\\contentsline \{\w+\}\{(?:\\numberline \{([^}]*)\})?', open(tocfil, encoding='utf-8').read())
        if len(nr) == len(toc):
            for t, n in zip(toc, nr):
                if n:
                    t[1] = '%s  %s' % (n, t[1])
        else:
            print('Advarsel: main.toc (%d) passer ikke med bogmærkerne (%d); ingen numre' % (len(nr), len(toc)))
    commit = git('log', '-1', '--format=%h', cwd=GRUPPE).stdout.strip()
    meta = dict(pdf='SEP3_Rapport.pdf', filnavn='SEP3_Rapport_%s.pdf' % datetime.date.today().isoformat(), v=v,
                opdateret=datetime.datetime.now().astimezone().isoformat(timespec='seconds'),
                gruppe_commit=commit, sider=sider, toc=toc)
    os.makedirs(MAAL, exist_ok=True)
    gammel = os.path.join(MAAL, 'meta.json')
    if os.path.exists(gammel) and json.load(open(gammel, encoding='utf-8')).get('v') == v:
        print('Uændret rapport (v %s), intet at publicere.' % v)
        return
    shutil.copyfile(KILDE, os.path.join(MAAL, 'SEP3_Rapport.pdf'))
    json.dump(meta, open(gammel, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('Rapport v %s: %d sider, %d punkter i indholdsfortegnelsen, %.1f MB' % (v, len(sider), len(toc), len(data) / 1e6))
    if '--ingen-push' in sys.argv:
        return
    git('add', 'sep3-rapport')
    r = git('commit', '-m', 'SEP3-rapport til telefon: %d sider (gruppe-repo %s)' % (len(sider), commit),
            '-m', 'Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>')
    print(r.stdout.strip() or r.stderr.strip())
    for a in (('pull', '--rebase', '-q'), ('push', '-q')):
        r = git(*a)
        if r.returncode:
            print('FEJL i git %s: %s' % (a[0], r.stderr.strip()))
            sys.exit(1)
    print('Live om ca. 1 minut: https://feddy170317.github.io/studiehub/sep3-rapport/')


if __name__ == '__main__':
    main()
