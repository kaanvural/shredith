// Kullanım şartları, dört dilde. Değiştirince: node kur.mjs
const EULA='https://www.apple.com/legal/internet-services/itunes/dev/stdeula/';
const a=s=>`<a href="${EULA}">${s}</a>`;
export const SART={
en:{ad:'Terms',b:'Terms of Use',g:'These terms cover Shredith, published by {yayinci}. By playing the game you accept them.',L:[
 ['Your licence',`You buy a licence to play the game, not the game itself. The licence is ${a('Apple’s Standard End User Licence Agreement')}. This page adds a few things specific to Shredith. If the two disagree, Apple’s agreement applies.`],
 ['Buying the game','You pay once, through the App Store. There is nothing to buy inside the game. Apple handles payments and refunds; you can ask for a refund at reportaproblem.apple.com.'],
 ['What you may not do','Do not copy, sell or rent the game, take it apart to reuse its code, music or drawings, or publish a changed version of it. If the law where you live allows some of this, that right stays with you.'],
 ['Flashing lights','Fights use bright flashes and screen shake, and both can be turned off in Settings. If you or someone in your family has had seizures caused by flashing light, talk to a doctor before you play. If you feel dizzy or unwell, stop playing.'],
 ['It is a story','The characters are fictional. The game is not connected to, or approved by, any real musician, band or instrument maker.'],
 ['Updates and faults','We may update the game or stop offering it. We fix what we can, but we cannot promise it will always run without faults. Your progress is stored only on your device, so we cannot restore it if it is lost.'],
 ['Our responsibility','As far as the law allows, we are not liable for indirect losses that come from using the game. Nothing here takes away the rights you have as a consumer, or limits liability that cannot be limited by law.'],
 ['Which law applies','Turkish law applies. If you live elsewhere as a consumer, you keep the protection of your own country’s mandatory rules and can use its courts.'],
 ['Changes and contact','If we change these terms, we update this page and the date at the top. Questions: {eposta}']]},
tr:{ad:'Şartlar',b:'Kullanım Şartları',g:'Bu şartlar, {yayinci} tarafından yayımlanan Shredith için geçerlidir. Oyunu oynayarak kabul etmiş olursun.',L:[
 ['Lisansın',`Oyunun kendisini değil, oynama lisansını satın alırsın. Lisans, ${a('Apple’ın Standart Son Kullanıcı Lisans Sözleşmesi')}’dir. Bu sayfa ona Shredith’e özel birkaç madde ekler. İkisi çelişirse Apple’ın sözleşmesi geçerlidir.`],
 ['Satın alma','Oyuna App Store’dan bir kez ödeme yaparsın. Oyunun içinde satılan bir şey yoktur. Ödeme ve iadeyi Apple yürütür, iade talebini reportaproblem.apple.com adresinden yapabilirsin.'],
 ['Yapamayacakların','Oyunu kopyalayamaz, satamaz, kiralayamazsın. Kodunu, müziğini ya da çizimlerini kullanmak için içini açamaz, değiştirilmiş halini yayımlayamazsın. Yaşadığın yerdeki kanun bunlardan birine izin veriyorsa o hakkın saklıdır.'],
 ['Parlayan ışıklar','Dövüşlerde parlak ışıklar ve ekran sarsıntısı var, ikisini de Ayarlar’dan kapatabilirsin. Sen ya da ailenden biri parlayan ışık yüzünden nöbet geçirdiyse oynamadan önce doktora danış. Başın döner ya da kendini kötü hissedersen oyunu bırak.'],
 ['Bu bir hikâye','Karakterler hayal ürünüdür. Oyunun hiçbir gerçek müzisyen, grup ya da çalgı üreticisiyle bağı yoktur, onların onayını da taşımaz.'],
 ['Güncellemeler ve hatalar','Oyunu güncelleyebilir ya da satıştan kaldırabiliriz. Bulduğumuz hataları düzeltiriz ama hiç hata çıkmayacağına söz veremeyiz. İlerlemen yalnız cihazında durduğu için kaybolursa geri getiremeyiz.'],
 ['Sorumluluğumuz','Kanunun izin verdiği ölçüde, oyunun kullanımından doğan dolaylı zararlardan sorumlu değiliz. Buradaki hiçbir madde tüketici haklarını ortadan kaldırmaz, kanunen sınırlanamayan sorumluluğu da sınırlamaz.'],
 ['Hangi hukuk geçerli','Türk hukuku uygulanır. Tüketici olarak başka bir ülkede yaşıyorsan o ülkenin seni koruyan emredici kuralları geçerli kalır, oradaki mahkemelere de başvurabilirsin.'],
 ['Değişiklikler ve iletişim','Şartlar değişirse bu sayfayı ve üstteki tarihi güncelleriz. Sorular için: {eposta}']]},
es:{ad:'Condiciones',b:'Condiciones de uso',g:'Estas condiciones se aplican a Shredith, publicado por {yayinci}. Al jugar, las aceptas.',L:[
 ['Tu licencia',`Compras una licencia para jugar, no el juego en sí. La licencia es el ${a('Contrato de licencia de usuario final estándar de Apple')}. Esta página añade algunos puntos propios de Shredith. Si hay contradicción, prevalece el contrato de Apple.`],
 ['La compra','Pagas una sola vez, en el App Store. Dentro del juego no se vende nada. Apple gestiona los pagos y los reembolsos; puedes pedir uno en reportaproblem.apple.com.'],
 ['Lo que no puedes hacer','No copies, vendas ni alquiles el juego, no lo desmontes para reutilizar su código, su música o sus dibujos, ni publiques una versión modificada. Si la ley de donde vives permite algo de esto, conservas ese derecho.'],
 ['Destellos','Los combates tienen destellos y sacudidas de pantalla. Ambos se pueden desactivar en los ajustes. Si tú o alguien de tu familia ha tenido convulsiones por luces parpadeantes, consulta a un médico antes de jugar. Si te mareas o te encuentras mal, deja de jugar.'],
 ['Es una historia','Los personajes son ficticios. El juego no tiene relación con ningún músico, grupo o fabricante de instrumentos real, ni cuenta con su aprobación.'],
 ['Actualizaciones y fallos','Podemos actualizar el juego o dejar de ofrecerlo. Arreglamos lo que podemos, pero no podemos prometer que nunca falle. Tu progreso solo está en tu dispositivo, así que no podemos recuperarlo si se pierde.'],
 ['Nuestra responsabilidad','En la medida en que la ley lo permita, no respondemos de los daños indirectos derivados del uso del juego. Nada de esto te quita tus derechos como consumidor ni limita una responsabilidad que la ley no permita limitar.'],
 ['Ley aplicable','Se aplica la ley turca. Si eres consumidor y vives en otro país, conservas la protección de sus normas imperativas y puedes acudir a sus tribunales.'],
 ['Cambios y contacto','Si cambiamos estas condiciones, actualizaremos esta página y la fecha de arriba. Preguntas: {eposta}']]},
de:{ad:'Bedingungen',b:'Nutzungsbedingungen',g:'Diese Bedingungen gelten für Shredith, veröffentlicht von {yayinci}. Wenn du das Spiel spielst, stimmst du ihnen zu.',L:[
 ['Deine Lizenz',`Du kaufst eine Lizenz zum Spielen, nicht das Spiel selbst. Es gilt ${a('Apples Standard-Lizenzvertrag für Endbenutzer')}. Diese Seite ergänzt ein paar Punkte, die nur Shredith betreffen. Bei Widersprüchen gilt der Vertrag von Apple.`],
 ['Der Kauf','Du zahlst einmal, über den App Store. Im Spiel selbst wird nichts verkauft. Zahlung und Erstattung wickelt Apple ab. Eine Erstattung kannst du unter reportaproblem.apple.com beantragen.'],
 ['Was nicht erlaubt ist','Du darfst das Spiel nicht kopieren, verkaufen oder vermieten, es nicht zerlegen, um Code, Musik oder Zeichnungen weiterzuverwenden, und keine veränderte Fassung veröffentlichen. Erlaubt dir das Recht an deinem Wohnort etwas davon, bleibt es dabei.'],
 ['Lichtblitze','In den Kämpfen gibt es helle Blitze und Bildschirmwackeln. Beides lässt sich in den Einstellungen abschalten. Hattest du oder jemand in deiner Familie schon einmal Anfälle durch flackerndes Licht, sprich vor dem Spielen mit einem Arzt oder einer Ärztin. Wird dir schwindlig oder unwohl, hör auf zu spielen.'],
 ['Eine erfundene Geschichte','Die Figuren sind erfunden. Das Spiel steht in keiner Verbindung zu echten Musikern, Bands oder Instrumentenherstellern und wurde von ihnen nicht genehmigt.'],
 ['Updates und Fehler','Wir können das Spiel aktualisieren oder nicht mehr anbieten. Wir beheben, was wir können, aber wir können nicht versprechen, dass es immer fehlerfrei läuft. Dein Spielstand liegt nur auf deinem Gerät. Geht er verloren, können wir ihn nicht wiederherstellen.'],
 ['Unsere Haftung','Soweit das Gesetz es zulässt, haften wir nicht für mittelbare Schäden aus der Nutzung des Spiels. Deine Rechte als Verbraucher bleiben davon unberührt, ebenso jede Haftung, die sich gesetzlich nicht beschränken lässt.'],
 ['Welches Recht gilt','Es gilt türkisches Recht. Lebst du als Verbraucher in einem anderen Land, behältst du den Schutz der dort zwingenden Vorschriften und kannst die dortigen Gerichte anrufen.'],
 ['Änderungen und Kontakt','Wenn wir diese Bedingungen ändern, aktualisieren wir diese Seite und das Datum oben. Fragen: {eposta}']]}};
