"""Check both languages of the catalogue, case estimates and enquiry links."""
import json
import re
from html import unescape
from pathlib import Path

from audiences import DATA, build
from card_prices import CARD, price
from pricing import RATES, catalog, market, render, reservations, service_links

ROOT = Path(__file__).resolve().parent.parent


def read(name):
    return (ROOT / name).read_text(encoding="utf-8")


def flat(text):
    return " ".join(unescape(text).split())


def main():
    cases = dict(json.loads(read("brief.js").split("const projects=new Map(", 1)[1].split(");", 1)[0]))
    agreed = dict(landing=29000, sitebiz=49000, website=85000, store=None, bot=15000, crm=35000,
                  app=49000, business=99000, product=179000, ios=None, mobile=250000, audit=9000, care=10000)
    assert {key: r.rub for key, r in market(False).items()} == agreed
    assert set(market(True)) == set(agreed) - {"sitebiz"}
    assert {key for key, r in RATES.items() if r.fixed} == {"audit"}
    assert {key for key, r in RATES.items() if r.monthly} == {"care"}
    assert json.loads(read("pay.js").splitlines()[0].split(" = ")[1].rstrip(";")) == reservations()
    assert "sitebiz" not in reservations()
    assert service_links() in read("llms.txt")
    assert cases["astroday"][0] == "product"
    assert cases["liza"][0] == "website"
    for en, file in enumerate(("index.html", "en.html")):
        body = read(file)
        crm = next(line.strip() for line in body.splitlines()
                   if 'class="rates-examples"' in line and "data-example-crm" in line)
        assert render(en, crm) in body, f"{file} needs tools/pricing.py"
        graph = json.loads(re.search(r'ld\+json">(.*?)</script>', body)[1])["@graph"]
        person = next(item for item in graph if item["@type"] == "Person")
        assert person["hasOfferCatalog"] == catalog(en), file
        assert body.count('<details id="price-') == len(market(en))
        offers = person["hasOfferCatalog"]["itemListElement"]
        for (key, rate), offer in zip(market(en).items(), offers, strict=True):
            assert f'id="brief-{key}"' in body, key
            assert f'value="{key}"' in body, key
            spec = offer.get('priceSpecification', {})
            if en:
                low, high = rate.usd
                assert 0 < low < high and spec['minPrice'] == low and spec['priceCurrency'] == 'USD', key
            elif rate.rub is None:
                assert not spec and rate.price() == "По смете", key
            else:
                assert spec['price' if rate.fixed else 'minPrice'] == rate.rub, key
                assert 'maxPrice' not in spec and spec['priceCurrency'] == 'RUB', key
                assert rate.price().startswith('от') != rate.fixed, key
                assert (spec.get('unitCode') == 'MON') == rate.monthly, key
        cards = list(CARD.finditer(body))
        assert len(cards) == len(cases)
        assert {m[2] for m in cards} == set(cases)
        assert 'name="format-detection" content="telephone=no"' in body
        for m in cards:
            label, slug, key = m[3], m[5], m[6]
            assert m[2] == slug and cases[slug][0] == key, slug
            assert label == price(slug, key, en), (slug, label)
            assert '<a ' not in label and '<button' not in label, slug
            expected_fees = [RATES[k].price(en) for k in (('landing', 'bot') if key == 'duo' else (key,)) if k in RATES]
            if expected_fees:
                assert re.findall('<bdi>([^<]+)</bdi>', label) == expected_fees, slug
            page = re.search(r'class="project-link" href="((?:lab|cases|en)/' + re.escape(slug) + r'\.html)"', body)[1]
            detail = flat(read(page))
            for service in (("landing", "bot") if key == "duo" else (key,)):
                if service in RATES:
                    assert flat(RATES[service].price(en)) in detail, (page, service)
                else:
                    assert key in ("catalog", "dashboard")
                    assert ("custom quote" if en else "по задаче") in detail.lower(), page
        for slug, data in DATA.items():
            path = ("en/" if en else "") + slug + "/index.html"
            assert read(path).strip() == build(slug, data, en).strip(), f"{path} needs tools/audiences.py"
    print(f"{len(RATES)} RUB offers, {len(market(True))} USD ranges, {len(cases)} case estimates and {len(DATA)} audience pages in both languages")


if __name__ == "__main__":
    main()
