import Alpine from 'alpinejs'

Alpine.data('alert', function () {
  return {
    isVisible: false,
    dismiss() {
      this.isVisible = false
    },
    init() {
      setTimeout(() => {
        this.isVisible = true
      }, 80)
      setTimeout(() => {
        this.dismiss()
      }, 5000)
    },
  }
})

/**
 * Bildvorschau mit Prüfung im Browser – wiederverwendbar
 * (Profilfoto in „Profil bearbeiten“, später Foto in „Spot erstellen“).
 *
 * Sobald eine Datei gewählt wird, prüft die Komponente Dateityp und Größe.
 * Ist alles in Ordnung, erscheint das Bild sofort als Vorschau (noch ohne Upload).
 * Ist die Datei ungültig, wird sie zurückgesetzt und eine Fehlermeldung gezeigt.
 * Die echte Prüfung macht weiterhin der Server (app/validators) – das hier ist nur Komfort.
 *
 * Nutzung im Template:
 *   <div
 *     x-data="imagePreview"
 *     data-initial="{{ aktuellesBild }}"      ← aktuelles Bild (leer = keins)
 *     data-max-bytes="2097152"                ← 2 MB
 *     data-error-type="Erlaubt sind nur …"     ← Texte wie im Validator
 *     data-error-size="… höchstens 2 MB …"
 *   >
 *     <img x-show="src" x-bind:src="src" alt="…" />
 *     <span x-show="!src">Ersatz, z. B. Initialen</span>
 *     <input type="file" accept="image/jpeg,image/png,image/webp" x-on:change="pick($event)" />
 *     <p class="field__error" x-show="error" x-text="error"></p>
 *   </div>
 *
 * Erlaubte Typen kommen aus dem accept-Attribut des Datei-Feldes.
 * Das aktuelle Bild wird bewusst über data-initial übergeben und nicht direkt
 * in JavaScript geschrieben: So kann ein Wert aus der Datenbank keinen Code
 * einschleusen (XSS), denn Alpine liest ihn nur als Text.
 */
Alpine.data('imagePreview', function () {
  return {
    src: '',
    initial: '',
    error: '',
    objectUrl: null,

    init() {
      this.initial = this.$root.dataset.initial || ''
      this.src = this.initial
    },

    pick(event) {
      const input = event.target
      const file = input.files && input.files[0]

      this.error = ''
      this.revoke()

      // Auswahl abgebrochen → wieder das aktuelle Bild zeigen
      if (!file) {
        this.src = this.initial
        return
      }

      const message = this.check(file, input.accept)
      if (message) {
        this.error = message
        input.value = '' // ungültige Datei nicht mitschicken
        this.src = this.initial
        return
      }

      // Lokale, temporäre Adresse für die Vorschau (nur in diesem Browser-Tab)
      this.objectUrl = URL.createObjectURL(file)
      this.src = this.objectUrl
    },

    // Gibt die Fehlermeldung zurück oder '' wenn die Datei passt
    check(file, accept) {
      const allowed = (accept || '')
        .split(',')
        .map((type) => type.trim())
        .filter(Boolean)
      const maxBytes = Number(this.$root.dataset.maxBytes) || 0

      if (allowed.length > 0 && !allowed.includes(file.type)) {
        return this.$root.dataset.errorType || 'Dieser Dateityp ist nicht erlaubt.'
      }
      if (maxBytes > 0 && file.size > maxBytes) {
        return this.$root.dataset.errorSize || 'Die Datei ist zu groß.'
      }
      return ''
    },

    // Temporäre Adresse wieder freigeben (Speicher)
    revoke() {
      if (this.objectUrl) {
        URL.revokeObjectURL(this.objectUrl)
        this.objectUrl = null
      }
    },

    destroy() {
      this.revoke()
    },
  }
})

Alpine.start()
