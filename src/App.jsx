import './index.css'
import { Button, RoundFilledButton } from './components'
import { ArrowRightIcon, AddIcon } from './Icons'

// ── Showcase layout helpers ────────────────────────────────────────────────────

function Section({ title, bg, children }) {
  return (
    <section className={`flex flex-col gap-6 p-8 rounded-lg ${bg ?? ''}`}>
      <h2 className={`text-h4 font-demibold ${bg ? 'text-white' : 'text-black'}`}>{title}</h2>
      <div className="flex flex-col gap-8">{children}</div>
    </section>
  )
}

function VariantBlock({ label, bg }) {
  return (
    <p className={`text-xs-strong font-demibold uppercase tracking-wider ${bg ? 'text-black-25' : 'text-black-50'}`}>
      {label}
    </p>
  )
}

function SizeRow({ size, children }) {
  return (
    <div className="flex items-center gap-6">
      <span className="w-12 shrink-0 text-xxs font-medium text-black-25 uppercase tracking-wider">{size}</span>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  )
}

// ── App ───────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="p-10 flex flex-col gap-6 bg-white min-h-screen">
      <h1 className="text-h2 font-demibold text-black">Button</h1>

      {/* ── Default ─────────────────────────────────────────────────────────── */}
      <Section title="Default">

        <div className="flex flex-col gap-3">
          <VariantBlock label="Primary" />
          <SizeRow size="Normal">
            <Button size="normal">Label</Button>
            <Button size="normal" iconLeft={<ArrowRightIcon />}>Label</Button>
            <Button size="normal" iconRight={<ArrowRightIcon />}>Label</Button>
            <Button size="normal" iconOnly={<ArrowRightIcon />} />
          </SizeRow>
          <SizeRow size="Small">
            <Button size="small">Label</Button>
            <Button size="small" iconLeft={<ArrowRightIcon />}>Label</Button>
            <Button size="small" iconRight={<ArrowRightIcon />}>Label</Button>
            <Button size="small" iconOnly={<ArrowRightIcon />} />
          </SizeRow>
        </div>

        <div className="flex flex-col gap-3">
          <VariantBlock label="Secondary" />
          <SizeRow size="Normal">
            <Button variant="secondary" size="normal">Label</Button>
            <Button variant="secondary" size="normal" iconLeft={<ArrowRightIcon />}>Label</Button>
            <Button variant="secondary" size="normal" iconRight={<ArrowRightIcon />}>Label</Button>
            <Button variant="secondary" size="normal" iconOnly={<ArrowRightIcon />} />
          </SizeRow>
          <SizeRow size="Small">
            <Button variant="secondary" size="small">Label</Button>
            <Button variant="secondary" size="small" iconLeft={<ArrowRightIcon />}>Label</Button>
            <Button variant="secondary" size="small" iconRight={<ArrowRightIcon />}>Label</Button>
            <Button variant="secondary" size="small" iconOnly={<ArrowRightIcon />} />
          </SizeRow>
        </div>

      </Section>

      {/* ── Disabled ────────────────────────────────────────────────────────── */}
      <Section title="Disabled">

        <div className="flex flex-col gap-3">
          <VariantBlock label="All variants — same sleep style" />
          <SizeRow size="Normal">
            <Button size="normal" disabled>Label</Button>
            <Button size="normal" iconLeft={<ArrowRightIcon />} disabled>Label</Button>
            <Button size="normal" iconRight={<ArrowRightIcon />} disabled>Label</Button>
            <Button size="normal" iconOnly={<ArrowRightIcon />} disabled />
          </SizeRow>
          <SizeRow size="Small">
            <Button size="small" disabled>Label</Button>
            <Button size="small" iconLeft={<ArrowRightIcon />} disabled>Label</Button>
            <Button size="small" iconRight={<ArrowRightIcon />} disabled>Label</Button>
            <Button size="small" iconOnly={<ArrowRightIcon />} disabled />
          </SizeRow>
        </div>

      </Section>

      {/* ── Alt ─────────────────────────────────────────────────────────────── */}
      <Section title="Alt (ocean)">

        <div className="flex flex-col gap-3">
          <VariantBlock label="Primary alt" />
          <SizeRow size="Normal">
            <Button alt size="normal">Label</Button>
            <Button alt size="normal" iconLeft={<ArrowRightIcon />}>Label</Button>
            <Button alt size="normal" iconRight={<ArrowRightIcon />}>Label</Button>
            <Button alt size="normal" iconOnly={<ArrowRightIcon />} />
          </SizeRow>
          <SizeRow size="Small">
            <Button alt size="small">Label</Button>
            <Button alt size="small" iconLeft={<ArrowRightIcon />}>Label</Button>
            <Button alt size="small" iconRight={<ArrowRightIcon />}>Label</Button>
            <Button alt size="small" iconOnly={<ArrowRightIcon />} />
          </SizeRow>
        </div>

        <div className="flex flex-col gap-3">
          <VariantBlock label="Secondary alt" />
          <SizeRow size="Normal">
            <Button variant="secondary" alt size="normal">Label</Button>
            <Button variant="secondary" alt size="normal" iconLeft={<ArrowRightIcon />}>Label</Button>
            <Button variant="secondary" alt size="normal" iconRight={<ArrowRightIcon />}>Label</Button>
            <Button variant="secondary" alt size="normal" iconOnly={<ArrowRightIcon />} />
          </SizeRow>
          <SizeRow size="Small">
            <Button variant="secondary" alt size="small">Label</Button>
            <Button variant="secondary" alt size="small" iconLeft={<ArrowRightIcon />}>Label</Button>
            <Button variant="secondary" alt size="small" iconRight={<ArrowRightIcon />}>Label</Button>
            <Button variant="secondary" alt size="small" iconOnly={<ArrowRightIcon />} />
          </SizeRow>
        </div>

      </Section>

      {/* ── Danger ──────────────────────────────────────────────────────────── */}
      <Section title="Danger">

        <div className="flex flex-col gap-3">
          <VariantBlock label="Secondary stop" />
          <SizeRow size="Normal">
            <Button intent="danger" size="normal">Delete</Button>
            <Button intent="danger" size="normal" iconLeft={<AddIcon />}>Delete</Button>
            <Button intent="danger" size="normal" iconRight={<AddIcon />}>Delete</Button>
            <Button intent="danger" size="normal" iconOnly={<AddIcon />} />
          </SizeRow>
          <SizeRow size="Small">
            <Button intent="danger" size="small">Delete</Button>
            <Button intent="danger" size="small" iconLeft={<AddIcon />}>Delete</Button>
            <Button intent="danger" size="small" iconRight={<AddIcon />}>Delete</Button>
            <Button intent="danger" size="small" iconOnly={<AddIcon />} />
          </SizeRow>
        </div>

      </Section>

      {/* ── Ghost ───────────────────────────────────────────────────────────── */}
      <Section title="Ghost / Transparent">

        <div className="flex flex-col gap-3">
          <VariantBlock label="Transparent" />
          <SizeRow size="Normal">
            <Button intent="ghost" size="normal">Cancel</Button>
            <Button intent="ghost" size="normal" iconLeft={<ArrowRightIcon />}>Cancel</Button>
            <Button intent="ghost" size="normal" iconRight={<ArrowRightIcon />}>Cancel</Button>
            <Button intent="ghost" size="normal" iconOnly={<ArrowRightIcon />} />
          </SizeRow>
          <SizeRow size="Small">
            <Button intent="ghost" size="small">Cancel</Button>
            <Button intent="ghost" size="small" iconLeft={<ArrowRightIcon />}>Cancel</Button>
            <Button intent="ghost" size="small" iconRight={<ArrowRightIcon />}>Cancel</Button>
            <Button intent="ghost" size="small" iconOnly={<ArrowRightIcon />} />
          </SizeRow>
        </div>

      </Section>

      {/* ── Round Filled ─────────────────────────────────────────────────────── */}
      <h1 className="text-h2 font-demibold text-black mt-4">Round Filled</h1>

      <Section title="Default">
        <div className="flex flex-col gap-3">
          <VariantBlock label="Lime → Ocean on hover" />
          <div className="flex flex-wrap items-center gap-4">
            <RoundFilledButton type="pause" />
            <RoundFilledButton type="play" />
            <RoundFilledButton type="rec" />
            <RoundFilledButton type="moveLeft" />
            <RoundFilledButton type="moveRight" />
          </div>
        </div>
      </Section>


    </div>
  )
}
