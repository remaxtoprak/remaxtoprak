// RE/MAX Toprak – yasal bilgiler (15 Aralık 2026).
// Meta işletme doğrulaması ve Taşınmaz Ticareti Hakkında Yönetmelik için sitede tek ve tutarlı
// resmi bilgi: şirket unvanı (vergi levhasındaki gibi), adres, vergi bilgisi ve iki yetki belgesi
// numarası. KVKK'da veri sorumlusu şirket; gizlilik, iletişim, ilan penceresi, alt bilgi ve
// yapılandırılmış veri (JSON-LD) aynı bilgileri gösterir. Bir parça bulunamazsa derleme durur.

const UNVAN = 'TURUNÇ YAZILIM VE EMLAK LİMİTED ŞİRKETİ';
const ADRES = 'Barış Mah. Ali Çebi Cad. Beytown Bey Town Apartmanı No: 44 İç Kapı No: 1 Beylikdüzü / İstanbul';
const VERGI = 'Beylikdüzü Vergi Dairesi, VKN 8721481189';
const YETKI = [['RE/MAX Toprak 1', '3408537'], ['RE/MAX Toprak 2', '3409986']];
const YETKI_TXT = YETKI.map(([a, n]) => a + ': ' + n).join(' · ');

export function yasal(f) {
  let h = f['index.html'], js = f['js/app.js'];
  const rep = (s, a, b, label) => { if (s.indexOf(a) < 0) throw new Error('Yama (yasal): bulunamadı -> ' + label); return s.replace(a, () => b); };

  // 1) KVKK: veri sorumlusu şirketin kendisi
  h = rep(h, 'adresinde faaliyet gösteren RE/MAX Toprak ofisidir (“Ofis”). RE/MAX ofisleri bağımsız olarak sahiplenilmiş ve yönetilmektedir.',
    'adresinde faaliyet gösteren ve RE/MAX Toprak markasıyla hizmet veren <b>' + UNVAN + '</b>’dir (“Şirket”; ' + VERGI + '; resmi adres: ' + ADRES + '). RE/MAX ofisleri bağımsız olarak sahiplenilmiş ve yönetilmektedir.', 'kvkk-veri-sorumlusu');
  h = rep(h, 'Taleplerinizi info@remaxtoprak.com adresine e-posta ile ya da yukarıdaki ofis adresine yazılı olarak iletebilirsiniz.',
    'Taleplerinizi info@remaxtoprak.com adresine e-posta ile ya da ' + UNVAN + ', ' + ADRES + ' adresine yazılı olarak iletebilirsiniz.', 'kvkk-basvuru');
  h = h.replace(/Son güncelleme: 21 Kasım 2026/g, 'Son güncelleme: 15 Aralık 2026');

  // 2) Gizlilik: işleten şirket
  h = rep(h, '<p>Bu politika, remaxtoprak.com internet sitesini ziyaret ettiğinizde bilgilerinizin nasıl ele alındığını açıklar.',
    '<p>Bu politika, ' + UNVAN + ' tarafından RE/MAX Toprak markasıyla işletilen remaxtoprak.com internet sitesini ziyaret ettiğinizde bilgilerinizin nasıl ele alındığını açıklar.', 'gizlilik');

  // 3) İletişim kartı: unvan, resmi adres, vergi ve yetki belgesi
  h = rep(h, '<div><b>RE/MAX Toprak</b>Barış Mahallesi, Ali Çebi Caddesi, Beytown Apartmanı, No:44/1<br>Beylikdüzü / İstanbul</div>',
    '<div><b>RE/MAX Toprak</b>Barış Mahallesi, Ali Çebi Caddesi, Beytown Apartmanı, No:44/1<br>Beylikdüzü / İstanbul<small class="ct-legal">' + UNVAN + '<br>' + VERGI + '<br>Taşınmaz ticareti yetki belgesi no: ' + YETKI_TXT + '</small></div>', 'iletisim-karti');

  // 4) Alt bilgi: yetki belgesi numaraları
  const FT = 'tarafından işletilmektedir.<br>';
  h = rep(h, FT, FT.replace('<br>', '') + ' Taşınmaz ticareti yetki belgesi no: ' + YETKI_TXT + '.<br>', 'footer-yetki');

  // 5) İlan penceresi: yetki belgesi ve unvan (Taşınmaz Ticareti Hakkında Yönetmelik)
  js = rep(js, "'<p class=\"note\">Fotoğraf galerisi, açıklama ve video RE/MAX Türkiye ilan sayfasında yer alır.</p>' +",
    "'<p class=\"note\">Fotoğraf galerisi, açıklama ve video RE/MAX Türkiye ilan sayfasında yer alır.</p>' +\n      '<p class=\"note yetki-note\">" + UNVAN + " (RE/MAX Toprak) · Taşınmaz ticareti yetki belgesi no: " + YETKI_TXT + "</p>' +", 'ilan-yetki');

  // 6) Yapılandırılmış veri: resmi unvan ve vergi numarası
  h = rep(h, ' "telephone": "+902128792828",', ' "legalName": "' + UNVAN + '",\n "taxID": "8721481189",\n "telephone": "+902128792828",', 'jsonld');

  f['css/site.css'] += '\n.ct-legal{display:block;margin-top:10px;font-size:12.5px;line-height:1.6;color:#5b6577;font-weight:400}.yetki-note{font-size:12px;color:#6b7280;margin-top:6px}\n';
  f['index.html'] = h; f['js/app.js'] = js;
  return f;
}
