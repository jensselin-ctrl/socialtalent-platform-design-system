/**
 * LanguageSelector — Language picker for login / onboarding pages
 *
 * Figma node 5755-26562. A 32px `LanguagesIcon` paired with a 298px
 * single-select `FilterDropdown` of language options. Closed, the
 * trigger shows the currently selected language on a white field;
 * open, the trigger flips to emerald and reveals a 274px-tall
 * scrollable list with an overlay scrollbar (identical pattern to
 * the rest of the `FilterDropdown` family).
 *
 * Atomic composition — the full visual is assembled from existing
 * primitives (`LanguagesIcon` + `FilterDropdown` with `panelMaxHeight`).
 *
 * Default language set covers the languages shipped in the Figma
 * variant (English US, Deutsch, Español LATAM, 日本語, Português do
 * Brasil, 中文 Zh-Cn, Pусский, 한국어, 中國人 Zh-Hk). Override via
 * `options` for custom language lists.
 *
 * Props
 *   options   `{ value, label }[]` — available languages.
 *                                     Default: the 9-language set above.
 *   value     string   — currently selected language value
 *   onChange  function — `(value: string) => void`
 *   width     number   — dropdown field width. Default 298
 *   panelMaxHeight number — scrollable panel height. Default 274
 *                            (matches Figma)
 *   className string   — applied to the outer wrapper
 *
 * Usage
 *   const [lang, setLang] = useState('en-us')
 *   <LanguageSelector value={lang} onChange={setLang} />
 */

import { LanguagesIcon } from '../Icons'
import FilterDropdown from './FilterDropdown'

const DEFAULT_LANGUAGES = [
  { value: 'en-us', label: 'English (US)' },
  { value: 'de',    label: 'Deutsch (De)' },
  { value: 'es',    label: 'Español (LATAM)' },
  { value: 'ja',    label: '日本語 (Ja)' },
  { value: 'pt-br', label: 'Português do Brasil (Pt-Br)' },
  { value: 'zh-cn', label: '中文 (Zh-Cn)' },
  { value: 'ru',    label: 'Pусский (Ru)' },
  { value: 'ko',    label: '한국어 (Ko)' },
  { value: 'zh-hk', label: '中國人 (Zh-Hk)' },
]

export default function LanguageSelector({
  options = DEFAULT_LANGUAGES,
  value = 'en-us',
  onChange,
  width = 298,
  panelMaxHeight = 274,
  className = '',
}) {
  return (
    <div
      className={[
        'inline-flex items-center gap-[20px]',
        className,
      ].filter(Boolean).join(' ')}
    >
      <LanguagesIcon size={32} />
      <FilterDropdown
        options={options}
        value={value}
        onChange={onChange}
        width={width}
        panelMaxHeight={panelMaxHeight}
      />
    </div>
  )
}
