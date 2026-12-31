#!/usr/bin/env python3
"""Takes out what nobody can see: hidden characters in text, and personal details in Word files.

  scrub.py < in.txt > out.txt
  scrub.py in.docx out.docx
  scrub.py --test
"""
import collections, os, re, sys, unicodedata, zipfile
from xml.sax.saxutils import escape, unescape

JOINERS = '\u200c\u200d'
KEEP = '\n\r\t'


def scrub(text, found):
    out = []
    for i, c in enumerate(text):
        kind = unicodedata.category(c)
        if kind == 'Zs' and c != ' ':
            found[unicodedata.name(c)] += 1
            c = ' '
        elif c in JOINERS and out and 0 < i < len(text) - 1 and joins(text[i - 1], text[i + 1]):
            pass  # part of an emoji, or of Persian, Hindi and other scripts that need it
        elif kind == 'Cf' and not 0xE0020 <= ord(c) <= 0xE007F or kind == 'Cc' and c not in KEEP:
            found[unicodedata.name(c, f'U+{ord(c):04X}')] += 1
            continue
        out.append(c)
    return ''.join(out)


def joins(before, after):
    emoji = lambda c: unicodedata.category(c) in ('So', 'Sk') or c == '\ufe0f'
    script = lambda c: '\u0600' <= c <= '\u08ff' or '\u0900' <= c <= '\u0dff'
    return emoji(before) and emoji(after) or script(before) or script(after)


# Which XML elements hold a person or a company, by file inside the .docx.
PERSONAL = {
    'docProps/core.xml': ('dc:creator', 'cp:lastModifiedBy'),
    'docProps/app.xml': ('Company', 'Manager'),
}


def part(name, xml, found):
    for tag in PERSONAL.get(name, ()):
        def empty(m):
            found[f'{tag}: {unescape(m[2])}'] += bool(m[2])
            return m[1] + m[3]
        xml = re.sub(rf'(<{tag}(?:\s[^>]*)?>)([^<]*)(</{tag}>)', empty, xml)
    if name.startswith('word/'):
        def person(m):
            found[f'reviewer: {unescape(m[2])}'] += 1
            return m[1] + ('A' if 'initials' in m[1] else 'Author') + '"'
        xml = re.sub(r'(\sw(?:15)?:(?:author|initials)=")([^"]*)"', person, xml)
        xml = re.sub(r'(\sw15:userId=")([^"]*)"', r'\1Author"', xml)
        xml = re.sub(r'(<w:(?:t|delText)(?:\s[^>]*)?>)([^<]*)', lambda m: m[1] + escape(scrub(unescape(m[2]), found)), xml)
    return xml


def docx(source, target, found):
    if os.path.exists(target):
        sys.exit(f'{target} exists already. Give another name.')
    with zipfile.ZipFile(source) as old, zipfile.ZipFile(target, 'w', zipfile.ZIP_DEFLATED) as new:
        for item in old.infolist():
            data = old.read(item)
            if item.filename.endswith('.xml'):
                data = part(item.filename, data.decode('utf-8'), found).encode('utf-8')
            new.writestr(item, data)
        if 'docProps/custom.xml' in old.namelist():
            print('Custom properties were left in, look at them in Word: File, Info.', file=sys.stderr)


def test():
    n = collections.Counter()
    assert scrub('a\u200bb\u00a0c\ufeff\u202ed\u00ad', n) == 'ab cd' and sum(n.values()) == 5
    n.clear()
    for same in ('👩\u200d💻', '❤️\u200d🔥', 'می\u200cخواهم', 'Shqipëria – “ok” 5 €\n\tx', '🏴\U000e0067\U000e0062\U000e007f'):
        assert scrub(same, n) == same, same
    assert not n
    n.clear()
    assert part('docProps/core.xml', '<dc:creator>Ann &amp; Co</dc:creator><dc:title>T</dc:title>', n) == '<dc:creator></dc:creator><dc:title>T</dc:title>'
    assert part('word/document.xml', '<w:ins w:id="1" w:author="Ann"><w:t xml:space="preserve">a\u200b &lt; b</w:t></w:ins>', n) == '<w:ins w:id="1" w:author="Author"><w:t xml:space="preserve">a &lt; b</w:t></w:ins>'
    assert n == {'dc:creator: Ann & Co': 1, 'reviewer: Ann': 1, 'ZERO WIDTH SPACE': 1}, n
    print('ok')


def main(args):
    if args == ['--test']:
        return test()
    found = collections.Counter()
    if len(args) == 2:
        docx(*args, found)
    elif not args:
        for stream in (sys.stdin, sys.stdout):
            stream.reconfigure(encoding='utf-8', newline='')
        sys.stdout.write(scrub(sys.stdin.read(), found))
    else:
        sys.exit(__doc__)
    print('\n'.join(f'{n} x {what}' for what, n in found.most_common() if n) or 'Nothing hidden found.', file=sys.stderr)


if __name__ == '__main__':
    main(sys.argv[1:])
