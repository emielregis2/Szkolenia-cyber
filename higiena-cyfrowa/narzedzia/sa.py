import re, sys
def fix(t):
    t = t.replace('Action S.A.', 'Action SA')
    return re.sub(r'(?<![@\w])Action\b(?! SA)', 'Action SA', t)
if __name__ == '__main__':
    p = sys.argv[1]; s = open(p, encoding='utf-8').read()
    open(p, 'w', encoding='utf-8').write(fix(s))
