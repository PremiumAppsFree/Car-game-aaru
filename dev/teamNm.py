# the game's name. The storage key keeps its old name, so nobody loses coins, cars or settings
s=s.replace('Marine Circuit','Aaru Cargame').replace('MARINE CIRCUIT','AARU CARGAME').replace("fn='marine-circuit-'","fn='aaru-cargame-'")
s=s.replace('Marine City','Aaru City')
import re as _re2
s=_re2.sub(r"MARINE (BAY|CAFE|CITY|ROADWAYS)",r"AARU \1",s)
assert not _re2.search(r'Marine|MARINE',s),_re2.findall(r'.{20}(?:Marine|MARINE).{20}',s)
