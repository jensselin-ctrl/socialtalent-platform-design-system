/**
 * Transcript — Scrollable transcript card (Figma node 1005-4350).
 *
 * 845×461 rounded card with a thin black-50 ring, scrollable body text
 * and an overlay vertical `Scrollbar` (matches the dropdown / picker
 * pattern). Paragraphs may include inline DemiBold spans by passing
 * `{ text, parts: [{ text, bold }] }` shape.
 *
 * Props:
 *   paragraphs   Array<string | Paragraph>   transcript paragraphs
 *                  Paragraph = { text, bold? } or { parts: [{ text, bold }] }
 *   width        number  default 845
 *   height       number  default 461
 *   className    string
 */

import { useCallback, useEffect, useRef, useState } from 'react'
import Scrollbar from './Scrollbar'

const DEFAULT_PARAGRAPHS = [
  { text: '[Beginning of transcript]' },
  { text: 'Yasmin Sheikh’s story', bold: true },
  '',
  { text: '[Yasmin] It’s so quiet here.' },
  '',
  { text: '[Interviewer] Yeah.' },
  '',
  {
    text:
      '[Yasmin] My name is Yasmin Sheikh, my pronouns are she/her. So, I am the founder of Diverse Matters which is a training consultancy. So I’m an entrepreneur, that sounds funny even saying that actually. I love watching tennis, I love current affairs, politics, I would call myself an activist as well. I grew up in Essex, I was there for 20 odd years, went to school there and I’ve got an interesting background. I’m mixed race, my dad is from Pakistan, his mother tongue is Urdu. I wish I spoke Urdu but unfortunately I just know the swear words, but maybe I shouldn’t say that. And my mum is from Switzerland, so I do speak Swiss German.',
  },
  '',
  {
    parts: [
      { text: 'My background is, ' },
      { text: 'I’m a former lawyer', bold: true },
      {
        text:
          '. I was a lawyer for 12 years in the city and the reason I changed my career really, is because I had a significant life event on the 18th of March, 2008. I went to bed one day, fit, healthy, 29 year old, just like any other 29 year old, really, and within probably two or three hours I just couldn’t move my legs at all. There was no warning, no accident, no idea what had happened. To cut a very long story short, I got to the hospital and the neurologist’s consultant said that I’d had something called a spinal stroke, which I’d never heard of.',
      },
    ],
  },
  '',
  {
    text:
      'Completely random, no medical history, no family history of anything like that. So, it completely turned my world and my family and friends world upside down. And it was just the psychological impact as well, how do I look at myself now? How do I identify? How do other people look at me? It was a really massive psychological shift. I did go back to work as a lawyer, but I had lost a hell of a lot of confidence wondering, you know, what value do I bring now? Would I be a burden on my employers? Would I add anything? I really suffered with a lot of lack of confidence.',
  },
  '',
  {
    parts: [
      { text: 'I have experienced overt discrimination', bold: true },
      {
        text:
          ', I think a lot of disabled people experience subtle discrimination a lot of the time, because I do think we live in an ableist society and workplaces are merely microcosms of that. The incident that I recall is I hadn’t been back at work that long after my injury and my boss said in my appraisal, you know, Yasmin, if I employed everyone with your disability, the business would collapse.',
      },
    ],
  },
  '',
  { text: '[End of transcript]' },
]

function ParagraphLine({ p }) {
  if (typeof p === 'string') {
    // Empty line — match Figma's "​" zero-width spacer rows
    return <p className="leading-[20px] text-[16px]">&#8203;</p>
  }
  if (p.parts) {
    return (
      <p className="text-[16px] leading-[20px]">
        {p.parts.map((part, i) => (
          <span
            key={i}
            className={part.bold ? 'font-demibold' : 'font-regular'}
          >
            {part.text}
          </span>
        ))}
      </p>
    )
  }
  return (
    <p
      className={`text-[16px] leading-[20px] ${p.bold ? 'font-demibold' : 'font-regular'}`}
    >
      {p.text}
    </p>
  )
}

export default function Transcript({
  paragraphs = DEFAULT_PARAGRAPHS,
  width = 845,
  height = 461,
  className = '',
}) {
  const scrollRef = useRef(null)
  const [scrollState, setScrollState] = useState({ progress: 0, thumbRatio: 1 })
  const [overflows, setOverflows] = useState(false)

  const updateScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const hasOverflow = el.scrollHeight > el.clientHeight
    setOverflows(hasOverflow)
    if (hasOverflow) {
      const progress = el.scrollTop / (el.scrollHeight - el.clientHeight)
      const thumbRatio = el.clientHeight / el.scrollHeight
      setScrollState({ progress, thumbRatio })
    }
  }, [])

  useEffect(() => {
    updateScroll()
  }, [paragraphs, updateScroll])

  return (
    <div
      className={`relative bg-white rounded-[10px] ring-1 ring-inset ring-black-50 overflow-hidden ${className}`}
      style={{ width, height }}
    >
      <div
        ref={scrollRef}
        onScroll={updateScroll}
        className="h-full overflow-y-auto scrollbar-hide text-black"
        style={{
          scrollbarWidth: 'none',
          paddingTop: 70,
          paddingBottom: 70,
          paddingLeft: 85,
          paddingRight: 85,
        }}
      >
        <div className="flex flex-col">
          {paragraphs.map((p, i) => (
            <ParagraphLine key={i} p={p} />
          ))}
        </div>
      </div>

      {overflows && (
        <div className="absolute right-[8px] top-[18px] bottom-[18px]">
          <Scrollbar
            thumbRatio={scrollState.thumbRatio}
            scrollProgress={scrollState.progress}
            className="h-full"
          />
        </div>
      )}
    </div>
  )
}
