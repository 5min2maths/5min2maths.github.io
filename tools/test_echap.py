import sys, re
# 14.12 (robot : fracconv-4, « \\frac » devenu saut de page ; 25 cas dans 8 fichiers, surtout « \\; » affiché « ; »).
# Balayage des littéraux de chaîne JS : barre oblique perdue (« \cdot » → « cdot ») ou séquence d'échappement involontaire (« \frac » → saut de page).
OK_SIMPLE = set('\\\'"`$/\n\r0u x'.replace(' ', ''))  # échappements voulus
def scan(path):
    s = open(path, encoding='utf-8').read(); i = 0; n = len(s); out = []; prev = ''
    def line(k): return s.count('\n', 0, k) + 1
    stack = []  # pour ${ } des gabarits
    while i < n:
        c = s[i]
        if c == '/' and s[i+1:i+2] == '/': i = s.find('\n', i); i = n if i < 0 else i; continue
        if c == '/' and s[i+1:i+2] == '*': i = s.find('*/', i+2); i = n if i < 0 else i + 2; continue
        if c == '/' and (prev in '(,=:[!&|?{};+-*%<>~^' or re.search(r'(return|typeof|case)\s*$', s[max(0,i-10):i])):
            j = i + 1; cls = False
            while j < n and s[j] != '\n':
                if s[j] == '\\': j += 2; continue
                if s[j] == '[': cls = True
                elif s[j] == ']': cls = False
                elif s[j] == '/' and not cls: break
                j += 1
            i = j + 1; prev = 'r'; continue
        if c in '"\'`' or (c == '}' and stack and stack[-1] == 'tpl'):
            if c == '}': stack.pop(); q = '`'
            else: q = c
            j = i + 1
            while j < n:
                d = s[j]
                if d == '\\':
                    e = s[j+1]; f = s[j+2:j+3]
                    g = s[j+1:j+8]
                    if (e in 'fbvr' and f.isalpha()) or re.match(r'n(eq|e\b|abla|ot|orm|u\b|eg)|t(imes|ext|frac|heta|an\b|o\b|op|au|riangle|ilde)', g): out.append((line(j), 'échappement \\' + e + f + '…', s[max(0,j-30):j+20]))
                    elif e.isalpha() and e not in 'fbvtrnux': out.append((line(j), 'barre perdue \\' + e, s[max(0,j-30):j+20]))
                    elif not e.isalnum() and e not in OK_SIMPLE and e != '\n': out.append((line(j), 'barre perdue \\' + e, s[max(0,j-30):j+20]))
                    j += 2; continue
                if d == q: break
                if q == '`' and d == '$' and s[j+1:j+2] == '{': stack.append('tpl'); j += 1; break
                j += 1
            i = j + 1; prev = 's'; continue
        if c == '{' and stack: stack.append('{')
        if c == '}' and stack and stack[-1] == '{': stack.pop()
        if not c.isspace(): prev = c
        i += 1
    return out
import glob, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
pb = [f"{p}:{l} {k} ({ctx!r})"[:160] for p in sorted(glob.glob("src/*.js")) for l, k, ctx in scan(p)]
print(("ÉCHEC " + str(len(pb)) + " barre(s) oblique(s) perdue(s) dans une chaîne JS (écrire \\\\ devant la commande TeX) : " + " | ".join(pb[:10])) if pb else "ok aucune barre oblique perdue dans les chaînes JS")
