/**
 * Kontaktdaten, die im Code gebraucht werden. Redaktionell gepflegte Texte
 * stehen weiterhin in content/, hier liegt nur, was Komponenten direkt
 * benötigen — und zwar genau einmal.
 */

/** Anzeigeform, wie sie in Navigation und Footer erscheint. */
export const PHONE_DISPLAY = '0160 · 9460 5341'

/** Ländervorwahl ohne Plus, für wa.me. */
const COUNTRY_CODE = '49'

/** Nur die Ziffern der nationalen Schreibweise, z.B. 016094605341. */
const PHONE_DIGITS = PHONE_DISPLAY.replace(/\D/g, '')

/**
 * Internationales Format für wa.me: nur Ziffern, ohne Plus, ohne führende
 * Null — aus 0160 9460 5341 wird 4916094605341.
 */
export const PHONE_E164 = COUNTRY_CODE + PHONE_DIGITS.replace(/^0/, '')

export const PHONE_HREF = `tel:${PHONE_DIGITS}`

/** Vorausgefüllte WhatsApp-Nachricht. */
export const WHATSAPP_MESSAGE
  = 'Sag mir kurz wer du bist, welche Leistung du brauchst und wo sich dein garten befindet, dann melde ich mich bei dir'

export const WHATSAPP_HREF
  = `https://wa.me/${PHONE_E164}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
