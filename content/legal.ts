// Copyright & intellectual property page, from the prototype (22 Nov 2026).
// The governing-law clause is still awaiting legal review.
import type { Locale } from '@/lib/i18n-config';

export interface LegalSection { heading?: string; text: string }

export const LEGAL: Record<Locale, LegalSection[]> = {
  en: [
    { text: 'All artworks, images, texts and other materials on this site are the exclusive property of Ota Votoček. All rights reserved.' },
    { heading: 'Ownership', text: 'Copyright in every painting reproduced here, and in every photograph of those paintings, belongs solely to the artist. Nothing on this site transfers any right of ownership, licence or use.' },
    { heading: 'Permitted use', text: 'You may view this site and its contents for personal, non-commercial purposes only. No image, text or other material may be copied, reproduced, downloaded, republished or adapted without prior written permission.' },
    { heading: 'Prohibited use', text: 'This includes reproduction in print or digital media, use in advertising or promotional material, resale, and use as training data for machine learning or artificial intelligence systems.' },
    { heading: 'Sale of works', text: 'Acquisition of a painting transfers ownership of the physical object only. Copyright and all reproduction rights remain with the artist unless assigned separately in writing.' },
    { heading: 'Trade marks', text: 'The name Ota Votoček, the Ota wordmark and the domain ota.art are used as marks of the artist and may not be used without permission.' },
    { heading: 'Third-party material', text: 'All photographs on this site are by and © Salome. They may not be reproduced, distributed or used without the photographer’s permission.' },
    { heading: 'Permissions and takedown', text: 'Requests for permission to reproduce any work, and notices of suspected infringement, should be addressed to nini@ota.art.' },
    { heading: 'Governing law', text: 'These terms are governed by the laws of the Czech Republic, and any dispute shall be subject to the exclusive jurisdiction of its courts.' },
  ],
  cs: [
    { text: 'Všechna umělecká díla, obrázky, texty a další materiály na tomto webu jsou výhradním vlastnictvím Oty Votočka. Všechna práva vyhrazena.' },
    { heading: 'Vlastnictví', text: 'Autorská práva ke každému zde reprodukovanému obrazu a ke každé fotografii těchto obrazů náleží výhradně autorovi. Nic na tomto webu nepřevádí žádné vlastnické právo, licenci ani právo užití.' },
    { heading: 'Povolené užití', text: 'Tento web a jeho obsah si můžete prohlížet pouze pro osobní, nekomerční účely. Žádný obrázek, text ani jiný materiál nesmí být bez předchozího písemného svolení kopírován, rozmnožován, stahován, znovu zveřejňován ani upravován.' },
    { heading: 'Zakázané užití', text: 'To zahrnuje rozmnožování v tištěných či digitálních médiích, užití v reklamě či propagačních materiálech, další prodej a užití jako trénovacích dat pro strojové učení nebo systémy umělé inteligence.' },
    { heading: 'Prodej děl', text: 'Koupí obrazu přechází pouze vlastnictví fyzického díla. Autorská práva a veškerá práva k rozmnožování zůstávají autorovi, pokud nejsou písemně převedena samostatnou smlouvou.' },
    { heading: 'Ochranné známky', text: 'Jméno Ota Votoček, slovní značka Ota a doména ota.art slouží jako označení autora a bez svolení je nelze užívat.' },
    { heading: 'Materiály třetích stran', text: 'Autorkou všech fotografií na tomto webu je Salome, © Salome. Bez svolení fotografky je nelze rozmnožovat, šířit ani jinak užívat.' },
    { heading: 'Svolení a odstranění obsahu', text: 'Žádosti o svolení k rozmnožování jakéhokoli díla a oznámení o podezření na porušení práv zasílejte na nini@ota.art.' },
    { heading: 'Rozhodné právo', text: 'Tyto podmínky se řídí právním řádem České republiky a k řešení případných sporů jsou výlučně příslušné její soudy.' },
  ],
  // German, 11 Dec 2026: translated by Claude from the English, not yet legally reviewed (same status as EN/CS).
  de: [
    { text: 'Alle Kunstwerke, Bilder, Texte und sonstigen Materialien auf dieser Website sind ausschließliches Eigentum von Ota Votoček. Alle Rechte vorbehalten.' },
    { heading: 'Eigentum', text: 'Das Urheberrecht an jedem hier wiedergegebenen Gemälde und an jeder Fotografie dieser Gemälde liegt allein beim Künstler. Nichts auf dieser Website überträgt Eigentums-, Lizenz- oder Nutzungsrechte.' },
    { heading: 'Erlaubte Nutzung', text: 'Sie dürfen diese Website und ihre Inhalte ausschließlich zu persönlichen, nicht kommerziellen Zwecken ansehen. Ohne vorherige schriftliche Genehmigung dürfen keine Bilder, Texte oder sonstigen Materialien kopiert, vervielfältigt, heruntergeladen, erneut veröffentlicht oder bearbeitet werden.' },
    { heading: 'Unzulässige Nutzung', text: 'Dazu gehören die Vervielfältigung in gedruckten oder digitalen Medien, die Verwendung in Werbe- oder Promotionmaterial, der Weiterverkauf sowie die Verwendung als Trainingsdaten für maschinelles Lernen oder Systeme künstlicher Intelligenz.' },
    { heading: 'Verkauf von Werken', text: 'Mit dem Erwerb eines Gemäldes geht nur das Eigentum am physischen Werk über. Das Urheberrecht und alle Vervielfältigungsrechte verbleiben beim Künstler, sofern sie nicht gesondert schriftlich übertragen werden.' },
    { heading: 'Marken', text: 'Der Name Ota Votoček, die Wortmarke Ota und die Domain ota.art werden als Kennzeichen des Künstlers verwendet und dürfen nicht ohne Genehmigung genutzt werden.' },
    { heading: 'Material Dritter', text: 'Alle Fotografien auf dieser Website stammen von Salome, © Salome. Sie dürfen ohne Genehmigung der Fotografin nicht vervielfältigt, verbreitet oder verwendet werden.' },
    { heading: 'Genehmigungen und Löschungsanträge', text: 'Anfragen zur Genehmigung der Vervielfältigung eines Werks sowie Hinweise auf mutmaßliche Rechtsverletzungen richten Sie bitte an nini@ota.art.' },
    { heading: 'Anwendbares Recht', text: 'Diese Bedingungen unterliegen dem Recht der Tschechischen Republik; für alle Streitigkeiten sind ausschließlich deren Gerichte zuständig.' },
  ],
  // Italian, 11 Dec 2026: translated by Claude from the English, not yet legally reviewed (same status as EN/CS/DE).
  it: [
    { text: 'Tutte le opere d’arte, le immagini, i testi e gli altri materiali presenti su questo sito sono di proprietà esclusiva di Ota Votoček. Tutti i diritti riservati.' },
    { heading: 'Proprietà', text: 'Il diritto d’autore su ogni dipinto qui riprodotto, e su ogni fotografia di tali dipinti, appartiene esclusivamente all’artista. Nulla su questo sito trasferisce alcun diritto di proprietà, licenza o utilizzo.' },
    { heading: 'Uso consentito', text: 'Potete consultare questo sito e i suoi contenuti esclusivamente per scopi personali e non commerciali. Nessuna immagine, testo o altro materiale può essere copiato, riprodotto, scaricato, ripubblicato o adattato senza previa autorizzazione scritta.' },
    { heading: 'Uso vietato', text: 'Ciò include la riproduzione su supporti stampati o digitali, l’uso in materiale pubblicitario o promozionale, la rivendita e l’uso come dati di addestramento per sistemi di apprendimento automatico o di intelligenza artificiale.' },
    { heading: 'Vendita delle opere', text: 'L’acquisto di un dipinto trasferisce soltanto la proprietà dell’oggetto fisico. Il diritto d’autore e tutti i diritti di riproduzione restano all’artista, salvo cessione separata per iscritto.' },
    { heading: 'Marchi', text: 'Il nome Ota Votoček, il marchio denominativo Ota e il dominio ota.art sono utilizzati come segni distintivi dell’artista e non possono essere usati senza autorizzazione.' },
    { heading: 'Materiale di terzi', text: 'Tutte le fotografie presenti su questo sito sono di Salome, © Salome. Non possono essere riprodotte, distribuite o utilizzate senza l’autorizzazione della fotografa.' },
    { heading: 'Autorizzazioni e richieste di rimozione', text: 'Le richieste di autorizzazione alla riproduzione di qualsiasi opera e le segnalazioni di presunte violazioni devono essere inviate a nini@ota.art.' },
    { heading: 'Legge applicabile', text: 'Le presenti condizioni sono regolate dalla legge della Repubblica Ceca e qualsiasi controversia è soggetta alla giurisdizione esclusiva dei suoi tribunali.' },
  ],
};
