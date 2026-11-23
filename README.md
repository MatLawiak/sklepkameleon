# Kameleon – sklep zoologiczny, sandbox Akademii Integratora

Fikcyjny sklep internetowy z 6 produktami. Służy do nagrań: GTM, GA4 e-commerce, piksel Meta, konwersje Google Ads, UTM i deduplikacja zakupów.

Zwykły HTML + Tailwind z CDN + czysty JS, bez buildu. Działa na GitHub Pages, VPS albo z lokalnego serwera. Koszyk i zamówienia zapisują się w `localStorage` przeglądarki, nic nie trafia na serwer.

Zdjęcia w `img/` wygenerował Gemini (`gemini-3-pro-image-preview`). Sklep, produkty, ceny i opinie są fikcyjne, co zaznacza stopka. Strony mają `noindex, nofollow`.

## Podstrony

| Plik | Co to jest | Zdarzenia |
|---|---|---|
| `index.html` | strona główna, siatka 6 produktów, newsletter | `view_item_list`, `select_item`, `add_to_cart`, `generate_lead_newsletter` |
| `produkt.html?id=<slug>` | karta produktu i 3 produkty powiązane | `view_item`, `add_to_cart`, `view_item_list`, `select_item` |
| `koszyk.html` | koszyk, zmiana ilości, kod rabatowy | `view_cart`, `add_to_cart`, `remove_from_cart`, `coupon_applied` |
| `zamowienie.html` | dane, dostawa, płatność | `begin_checkout`, `add_shipping_info`, `add_payment_info` |
| `dziekujemy.html?order=<id>` | potwierdzenie zamówienia | `purchase` |

Każda strona ma na `<body>` atrybut `data-page-type`: `home`, `product`, `cart`, `checkout`, `purchase`. Przydaje się jako zmienna DOM w GTM.

Wspólny kod leży w `assets/app.js` (katalog, koszyk, dataLayer, nagłówek, stopka, pasek demo).

## Gdzie wkleić GTM

Na **każdej** z pięciu podstron:

- `<!-- GTM HEAD PLACEHOLDER -->` na górze `<head>`: fragment `<script>` kontenera.
- `<!-- GTM BODY PLACEHOLDER -->` zaraz po `<body>`: fragment `<noscript>`.

## Produkty

| `item_id` | Nazwa | `item_category` / `item_category2` | Cena | Uwagi |
|---|---|---|---|---|
| `KAM-PIES-001` | Karma sucha Natural Adult z jagnięciną 12 kg | Pies / Karma sucha | 189,99 zł | promocja z 219,99 zł, w items jest `discount: 30` |
| `KAM-PIES-002` | Legowisko ortopedyczne Otulina M | Pies / Legowiska | 159,00 zł | |
| `KAM-KOT-001` | Drapak Wieża Brzoza 150 cm | Kot / Drapaki | 289,00 zł | |
| `KAM-TER-001` | Terrarium szklane 60 × 45 × 45 cm z dekoracją | Terrarystyka / Terraria | 549,00 zł | |
| `KAM-AKW-001` | Zestaw akwarium 60 l z oświetleniem LED | Akwarystyka / Zestawy akwariowe | 399,00 zł | |
| `KAM-TER-002` | Zestaw oświetlenia UVB T5 + lampa grzewcza | Terrarystyka / Oświetlenie | 149,00 zł | |

Ceny brutto, waluta `PLN`. Kod rabatowy `KAMELEON10` obniża produkty o 10%. Dostawa: Paczkomat 12,99 zł, kurier 16,99 zł, odbiór w sklepie 0 zł, od 199 zł (po rabacie) zawsze gratis.

## dataLayer

Zdarzenia e-commerce mają format GA4. Przed każdym leci `dataLayer.push({ ecommerce: null })`, żeby nie mieszały się dane z poprzedniego zdarzenia.

Przykład `purchase`:

```js
{
  event: 'purchase',
  ecommerce: {
    currency: 'PLN',
    transaction_id: 'KAM-20261123-NEO1X',
    value: 494.1,        // produkty po rabacie, bez dostawy
    tax: 92.39,          // VAT zawarty w kwocie do zapłaty
    shipping: 0,
    coupon: 'KAMELEON10',
    items: [{ item_id: 'KAM-TER-001', item_name: '…', item_brand: 'TerraGlass',
              item_category: 'Terrarystyka', item_category2: 'Terraria',
              price: 549, quantity: 1, coupon: 'KAMELEON10', index: 0 }]
  },
  payment_type: 'blik',            // blik / karta / przelew / pobranie
  shipping_tier: 'paczkomat',      // paczkomat / kurier / odbior
  user_data: {                     // do konwersji rozszerzonych i Advanced Matching
    email: 'jan.kowalski@example.com',
    phone_number: '+48 500 600 700',
    address: { first_name, last_name, street, postal_code, city, country: 'PL' }
  },
  newsletter_optin: false,
  utm_source: 'facebook', utm_medium: 'cpc', utm_campaign: '…', fbclid: '…'
}
```

`value` w `purchase` to wartość produktów po rabacie. Kwota do zapłaty to `value + shipping`.

Kontekst listy (`item_list_id`, `item_list_name`) przechodzi z kliknięcia na liście (`select_item`) do `view_item` i `add_to_cart` na karcie produktu.

### Newsletter (lead)

Formularz `id="newsletter-form"`, zdarzenie `generate_lead_newsletter`:

`form_type: newsletter`, `pet_type` (`pies`, `kot`, `gady`, `ryby`, `inne`), `user_email` + parametry UTM i click ID.

## Deduplikacja zakupu

`purchase` wysyła się raz na numer zamówienia. Numery wysłanych zamówień są w `localStorage` pod kluczem `kameleon_purchase_sent`. Odświeżenie strony podziękowania niczego nie wyśle, a strona to pokaże. Przycisk **Zdejmij blokadę i odśwież** w pasku demo pozwala wysłać ten sam `purchase` drugi raz, np. żeby pokazać, jak GA4 i Meta radzą sobie z duplikatem.

## UTM i click ID

Przy wejściu skrypt czyta z adresu `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `gclid`, `fbclid`, zapisuje je w `sessionStorage` (klucz `kameleon_attribution`), wpisuje do ukrytych pól formularzy i dokleja do `generate_lead_newsletter` oraz `purchase`. Nowe parametry w URL nadpisują zapisane.

Adres testowy:

```
index.html?utm_source=facebook&utm_medium=cpc&utm_campaign=zoologiczny_remarketing&utm_content=terrarium_karuzela&fbclid=TEST123
```

## Pasek „Tryb Demo Akademii”

Na dole każdej strony:

- **Podgląd dataLayer**: zdarzenia z całej sesji, także z poprzednich podstron (to samo trafia do konsoli).
- **Wyczyść koszyk**: czyści koszyk i kod rabatowy bez wysyłania `remove_from_cart`.
- przycisk zależny od strony: **Wypełnij newsletter** (główna), **Dodaj 2 szt. do koszyka** (produkt), **Dodaj przykładowe produkty** (koszyk), **Wypełnij testowymi danymi** (kasa: dane Jana Kowalskiego; dostawę i płatność klikasz sam, żeby zobaczyć `add_shipping_info` i `add_payment_info`), **Zdejmij blokadę i odśwież** (podziękowanie).

## Lokalne uruchomienie

Strona działa po dwukliku w `index.html`, ale do pracy z GTM lepszy jest serwer, np.:

```
npx serve .
```
