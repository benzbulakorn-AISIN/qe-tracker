"""SRI check for QE Tracker (read-only).

Checks every <script>/<link> with integrity="sha384-..." in index.html (any attribute order, ?v= query allowed)
and the child files whose SRI is embedded in core-v125.min.js (mission / hoshin / mainjobs / report).

  python .claude/skills/qe-release/sri_check.py          # local files vs hashes
  python .claude/skills/qe-release/sri_check.py --prod   # also download each file from Production and compare

Run from the repo root. Exit code 1 when anything does not match.
"""
import base64
import hashlib
import re
import sys
import time
import urllib.request

PROD = 'https://benzbulakorn-aisin.github.io/qe-tracker/'
CORE = 'core-v125.min.js'


def sri(data):
    return base64.b64encode(hashlib.sha384(data).digest()).decode()


def pairs():
    html = open('index.html', encoding='utf-8').read()
    out = []
    for m in re.finditer(r'<(?:script|link)\b[^>]*>', html):
        tag = m.group(0)
        h = re.search(r'integrity="sha384-([^"]+)"', tag)
        u = re.search(r'\b(?:src|href)="([^"#]+)"', tag)
        if h and u:
            out.append(('index.html', u.group(1), h.group(1)))
    core = open(CORE, encoding='utf-8').read()
    for m in re.finditer(r'src:"([^"]+)",integrity:"sha384-([^"]+)"', core):
        out.append((CORE, m.group(1), m.group(2)))
    return out


def main():
    prod = '--prod' in sys.argv
    bad = 0
    items = pairs()
    for where, url, want in items:
        path = url.split('?')[0]
        try:
            local = sri(open(path, 'rb').read())
        except OSError:
            local = 'missing'
        msg = ''
        if local != want:
            msg = 'LOCAL MISMATCH'
        elif prod:
            try:
                data = urllib.request.urlopen(PROD + url + ('&' if '?' in url else '?') + 't=%d' % time.time(), timeout=20).read()
                if sri(data) != want:
                    msg = 'PROD MISMATCH'
            except Exception as e:  # noqa: BLE001
                msg = 'PROD ERROR ' + str(e)[:60]
        if msg:
            bad += 1
            print('FAIL', where, url, msg)
    print('checked', len(items), 'files (index.html + core children)', '+ Production' if prod else '', '-> bad', bad)
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
