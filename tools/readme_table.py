"""data/shop.js의 내용으로 README.md의 부품 표를 다시 만든다. 저장소 폴더에서: python tools/readme_table.py"""
import json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
src = (root / 'data/shop.js').read_text(encoding='utf-8')
shop = json.loads(src[src.index('window.SHOP = ') + 14:src.rindex(';')])
date = src.split("SHOP_DATE = '")[1][:10]
SOLDER = {'jlc': '🏭 JLCPCB', 'hand': '🔧 직접 납땜', 'plug': '🔌 꽂음', 'bolt': '🔩 나사 조립'}
out = ['부품 이름을 누르면 구매 페이지가 열립니다. 가격과 재고는 ' + date + '에 확인했고 부가세 별도입니다. 주문 전에 다시 확인하세요.', '',
       '- **🏭 JLCPCB**: EasyEDA로 기판을 주문할 때 JLCPCB에서 납땜돼 오게 할 예정입니다. 조립을 못 맡기게 되면 링크에서 사서 직접 납땜합니다.',
       '- **🔧 직접 납땜**, **🔌 꽂음**, **🔩 나사 조립**: 우리가 사서 조립합니다.', '- **⚠️**: 사기 전이나 받은 뒤에 더 확인할 것이 있습니다.', '']
group = None
for p in shop.values():
    if p['group'] != group:
        group = p['group']
        out += ['', '### ' + group, '', '| 부품 (구매 링크) | 무엇인가 | 조립 | 필요 | 가격 | 재고 | 확인할 것 | 데이터시트 |', '| --- | --- | --- | --- | --- | --- | --- | --- |']
    alt = f"<br>[{p['alt'][0]}]({p['alt'][1]})" if p.get('alt') else ''
    row = [f"[{p['name']}]({p['url']}){alt}", f"{p['what']} ({p['use']})", SOLDER[p['solder']], p['qty'], p['price'], p['stock'], ('' if p['ok'] else '⚠️ ') + p['check'], f"[열기]({p['doc']})" if p['doc'] else '-']
    out.append('| ' + ' | '.join(c if '](' in c else c.replace('~', '\\~') for c in row) + ' |')
f = root / 'README.md'
t = f.read_text(encoding='utf-8')
a, b = '<!-- 부품표 시작 -->', '<!-- 부품표 끝 -->'
f.write_text(t[:t.index(a) + len(a)] + '\n\n' + '\n'.join(out) + '\n\n' + t[t.index(b):], encoding='utf-8', newline='\n')
print(len(shop), '개 부품')
