# CLAUDE.md — SocialTalent Platform Design System

## Project Overview

This is the **SocialTalent Platform Design System** — a React + Vite project that codifies all visual standards (colors, typography, icons, gradients) for the SocialTalent product. It is the single source of truth for design tokens and UI building blocks.

---

## Tech Stack

| Layer | Tool |
|---|---|
| Framework | React 19.2.0 |
| Build Tool | Vite 7.3.1 |
| Styling | Tailwind CSS 3.4.19 |
| CSS Processing | PostCSS + Autoprefixer |
| Linting | ESLint 9 (flat config) |
| Module System | ES Modules (`"type": "module"`) |
| Package Manager | npm |
| SVG imports | vite-plugin-svgr (SVGs imported as React components via `?react`) |

---

## Commands

```bash
npm run dev        # Start dev server with HMR
npm run build      # Production build (outputs to dist/)
npm run preview    # Preview production build locally
npm run lint       # Run ESLint
```

---

## Project Structure

```
src/
├── main.jsx              # React entry point (StrictMode)
├── App.jsx               # Root component / design token showcase
├── index.css             # @tailwind directives + @font-face declarations
├── App.css               # App-level styles
├── components/
│   ├── index.js              # Barrel export for all components
│   ├── Button.jsx            # General-purpose CTA button
│   ├── RoundFilledButton.jsx # Round media-control button
│   ├── NpsSmileyButton.jsx   # NPS survey smiley face button
│   ├── MoveButton.jsx        # Scroll-to-top / scroll-to-bottom button
│   ├── TabButton.jsx         # Navigation tab button
│   ├── FilterButton.jsx      # Pill-shaped filter/chip button
│   ├── Checkbox.jsx          # Small form control
│   ├── RadioButton.jsx       # Radio button (small/big)
│   ├── CheckItem.jsx         # Labeled checkbox row (checkbox or radio)
│   ├── SearchTag.jsx         # Applied search term pill with remove button
│   ├── AlertBadge.jsx        # Notification count badge (lime, max 9+)
│   ├── ProgressCircle.jsx    # Circular progress indicator
│   ├── ItemsPerPage.jsx      # Items-per-page selector with dropdown
│   ├── Scrollbar.jsx         # Vertical custom scrollbar
│   ├── Tooltip.jsx           # Dark tooltip bubble with downward caret
│   ├── Toggle.jsx            # On/Off and Yes/No toggle switch
│   ├── ContentFilter.jsx     # Labelled row of pill filter buttons
│   ├── ProgressBadge.jsx     # Progress ring with icon + label overlay
│   ├── Pagination.jsx        # Page navigation with prev/next arrows and page numbers
│   ├── ProgressBar.jsx       # Horizontal progress bar (pastel track, emerald fill)
│   ├── InfoBar.jsx           # Content badge: New / Added AI / Refreshed
│   ├── BrowserDownloadButton.jsx # Browser download row button
│   ├── SurveyOption.jsx      # Survey / Likert-scale selection card
│   ├── LoadSpinner.jsx       # Animated circular loading indicator (default CSS spin / leaf Lottie with `playing` prop)
│   ├── AiWorkingIndicator.jsx # 24px leaf Lottie + streaming label molecule — cycles "Thinking..." / "Fetching data..." / "Building dashboard..." with cara-fade-in gradient; logo pauses at frame 0 between phrases
│   ├── CarouselDots.jsx      # Slide/carousel position indicator dots
│   ├── IconActionButton.jsx  # Small icon button with lime hover + tooltip
│   ├── AccessIndicator.jsx   # Yes/No access state indicator with coloured icon
│   ├── PerformanceCard.jsx   # Stat card with percentage progress ring + description
│   ├── ContentMetaRow.jsx    # Horizontal metadata row for content type cards (LP/mission/course)
│   ├── Avatar.jsx            # Circular avatar: initials (nav-bar/big/tag/my-progress) or photo (photo-small/chat/feedback)
│   ├── StepIndicator.jsx     # Step/choice dot: choice-default, choice-selected, step-default, step-current, step-completed
│   ├── PresenterImageCircle.jsx # Circular presenter photo with face zoom (big/small)
│   ├── FilterApply.jsx       # Apply/Clear filter action flow (4 states)
│   ├── Dropdown.jsx          # Filter dropdown trigger (open/closed × count)
│   ├── DropdownList.jsx      # Dropdown panel with titled columns of checklist items
│   ├── DropdownMenuItem.jsx  # Single dropdown menu option (default/hover/selected)
│   ├── DropdownMenu.jsx      # Dropdown options panel wrapping DropdownMenuItems
│   ├── UserRow.jsx           # User list item row (avatar + name + email + optional certified badge)
│   ├── SearchInput.jsx       # Search text input with icon and clear button
│   ├── TextInput.jsx         # Text input field / textarea / password with label and hint
│   ├── DateInput.jsx         # Date input field with calendar icon
│   ├── CalendarDate.jsx      # Single calendar date cell (regular/today/selected/disabled/outside)
│   ├── CalendarDayOfWeek.jsx # Day-of-week header row (Mo Tu We...)
│   ├── CalendarMonthButton.jsx # Month selector trigger with lime triangle
│   ├── CalendarYearButton.jsx  # Year selector trigger with lime triangle
│   ├── CalendarDropdownItem.jsx # Selectable month/year option row
│   ├── CalendarDropdown.jsx  # Scrollable month/year picker panel
│   ├── CalendarHeader.jsx    # Calendar top bar: arrows + month/year triggers
│   ├── Calendar.jsx          # Fully functional month/year date picker
│   ├── DatePicker.jsx        # DateInput + Calendar popup combo
│   ├── LoginInput.jsx        # Floating-label input for login / sign-up pages
│   ├── Popup.jsx             # Modal confirmation / informational popup window
│   ├── Message.jsx           # Status / notification banner card (success/info/warning/error)
│   ├── DateRangePopup.jsx    # Custom date range picker popup (From/To + range-aware calendar)
│   ├── InterviewMethodBlock.jsx       # Launch-interview stage: pick Teams / Zoom / in-person
│   ├── InterviewRoundBlock.jsx        # Launch-interview stage: pick Round 1 / 2 / 3
│   ├── InterviewCandidateBlock.jsx    # Launch-interview stage: candidate list/search/selected/empty
│   ├── InterviewAddCandidateBlock.jsx # Launch-interview stage: add candidate form
│   ├── LaunchInterviewPopup.jsx       # Modal shell wrapping the launch-interview stages
│   ├── SidebarOption.jsx              # Sidebar menu row (menu / aiChat variants)
│   ├── SidebarSubOption.jsx           # Child row inside an open SidebarSection
│   ├── SidebarSection.jsx             # Expandable sidebar group (pastel container + header + children)
│   ├── Sidebar.jsx                    # Titled 302px navigation column (wraps option rows)
│   ├── AiChatSidebar.jsx              # 273px AI chat history sidebar (New chat + dated groups + scroll overlay)
│   ├── NavbarItem.jsx                 # Top-navigation item (icon + label + optional dropdown chevron)
│   ├── NavBlock.jsx                   # Horizontal row of NavbarItems (primary 40px gap / secondary 12px gap)
│   ├── AskCara.jsx                    # "Ask Cara" AI pill (40px Cara photo + label on gradient-8 bg, gradient-6 on hover)
│   ├── MenuRow.jsx                    # 1280px menu row shell (brand + primary + optional AskCara + secondary)
│   ├── NavbarDropdownItem.jsx         # Row inside a top-nav dropdown panel (20px icon + label + optional AlertBadge)
│   ├── NavbarDropdown.jsx             # Dropdown panel shell (user/title header + optional CTA + children sections)
│   ├── Navbar.jsx                     # Full top-nav bar — fluid width, 1280px content column, managed dropdown state
│   ├── ViewByToggle.jsx               # Two-option "View by" segmented toggle (frost track + lime active pill)
│   ├── WeeklyGoalBlock.jsx            # 411×65 frost pill showing weekly learning-goal progress
│   ├── WeeklyGoalCard.jsx             # WeeklyGoalBlock + two-up streak row (Current / Best streak)
│   ├── SearchLearningBlock.jsx        # 410px SearchInput + outlined CTA + optional autocomplete panel
│   ├── FilterDropdown.jsx             # 200px header filter select (single-select list / multi-select checklist modes)
│   ├── FilterBar.jsx                  # Row of filter dropdowns + FilterApply action flow (Apply/Loading/Clear/Apply-and-Clear)
│   ├── PageHeader.jsx                 # 1280px page-header card — slot-based shell covering all 11 Figma variants
│   ├── OnboardingBackground.jsx       # Animated gradient-8 backdrop for login / onboarding (shifting background-position)
│   ├── LoginFooter.jsx                # Copyright footer (LogoHorizontal + auto-injected current year)
│   ├── LanguageSelector.jsx           # LanguagesIcon + 298px FilterDropdown with 274px scrollable language list
│   ├── LoginSignupPanel.jsx           # 817×900 marketing panel for login split layout (heading / brand + language + app badges)
│   ├── FreeTrialBlock.jsx             # Selectable learning-path card with presenter image + meta row + radio selector
│   ├── HomeGreeting.jsx               # Home-page greeting header (date caption + "Good morning/afternoon/night, {name}" + smile icon)
│   ├── HomeBlock.jsx                  # 564px home-page content widget (notification / interview / media / empty × green / grey, hover reveals View CTA + Remove)
│   ├── InterviewMetricsBlock.jsx      # Horizontal three-up metrics row (small / long / roles) composing three `PerformanceCard` instances
│   ├── HiringBlock.jsx                # 628px home-page section shell — header (icon + title + View all) + slot body + optional Scrollbar
│   ├── ResumeLearning.jsx             # 564×317 (size="home") / 596×335 (size="learn") learning card — start/continue hero, quiz/challenge/activity/locked/completed gradient panels
│   ├── AssignedLearningBlock.jsx      # 628px "currently assigned learning path" wrapper — composes HiringBlock + ResumeLearning + two ProgressBar rows
│   ├── LearnAssignedBlock.jsx         # 1280px Learn/Explore version — horizontal two-column: 596×335 ResumeLearning hero + H3 title + description + due date + two-up progress row
│   ├── ResumeContentBlock.jsx         # 302px in-progress course card — image + 7.675px primary-green progress bar + eyebrow + 12px course title + 14px description + clock/time row; reuses overlay flags (newBadge / brand / playOverlay)
│   ├── NewestContentCarousel.jsx      # 1280px content-suggestion carousel — H3 title + horizontal scroll row of NewContentBlock / ResumeContentBlock cards + outboard 32px move-left/right RoundFilledButton arrows that drop below the row at narrow widths
│   ├── SortButton.jsx                 # Inline table-header sort control — 3 states (none / asc / desc), uses dropdown arrow icons
│   ├── InsightsRow.jsx                # 1216px insights table row — header (SortButton cells) / data (green/grey zebra). Default trailer = 200px emerald View CTA (feedback table); pass `trailer` + `trailerWidth` for any custom slot, e.g. 32px DotsMenu (user-blocks-insights / interviewer-performance table, Figma 15552-10091). Per-cell `sortable` array hides the sort indicator on individual columns (e.g. "Candidate talk ratio %")
│   ├── PerformanceMetricsBlock.jsx    # 1280px Insights performance card (Figma 15553-10354, 2 variants: interviewer / team) — composes IconBlockHeader + 131px Export FilterDropdown + 7-col InsightsRow table (header + zebra rows + 32px DotsMenu trailer) + ItemsPerPage + Pagination footer. Interviewer variant ships the full footer; team variant strips both. Default rows + headers per Figma seed (10 interviewer / 5 team)
│   ├── LearningGraphs.jsx             # 1216px Insights chart (Figma 15932-42176, 7 type variants). Single component with shared y-axis + dashed gridline + x-axis label scaffold; bars/line + scale + legend differ per `type`: assigned (3 bars moss/lime/forest, 0–100%, 8 LPs, 3-up legend) / nonAssigned (2 bars, 0–100%, 8 LPs, 2-up legend) / skills (1 moss→lime bar, 0–10000, 6 skills) / recruiting / hiring (1 emerald→ocean bar, 0–4000, 7 cats) / lpMostCompleted (1 pastel→moss bar, 0–200, 8 LPs) / weeklyEngagement (leaf line + leaf→pastel area, 0–30, 12 weeks). Plot is a fixed 187px band (100% line at y=13, 0% line at y=200) regardless of chartHeight. L-shaped solid ocean axis (left vertical + bottom horizontal) drawn AFTER the bars so it paints over the data; the 0-baseline dashed gridline is suppressed (the L-axis carries it). Hover-reveals canonical Tooltip with Figma sample copy
│   ├── BarGraph.jsx                   # 1216×222 Insights bar chart (3 type gradients: hiringCriteria emerald→ocean / riskyInterviews forest→lime / candidateTalk moss→lime). Up to 12 bars × 56px wide on a 0–100% scale, 4 dashed horizontal gridlines + L-shaped solid ocean axis (left vertical + bottom horizontal drawn over bars). Per-cell vertical dashed gridlines through bar centres. Hover-reveals canonical Tooltip
│   ├── Histogram.jsx                  # 1186×222 Insights distribution chart (same 3 gradients as BarGraph). Configurable yMax + yLabels + bin label, rotated y-axis title (12px Regular black) on the left, x-axis title centred below. 5-bin charts default to 200px cells × 160px bars; 6-bin charts to 120px cells × 120px bars. Same L-axis treatment as BarGraph (no 0-baseline gridline; solid ocean axes drawn over the bars)
│   ├── SentimentCell.jsx              # 122×46 sentiment-distribution tile (Figma 15937-3776, 4 Likert variants: stronglyAgree emerald/white / agree pistache/black / disagree forest/white / stronglyDisagree stop/white). Right-aligned 12px DemiBold label. `width` prop: number → fixed px, "fill" → flex-1, undefined → default 122px. `value` accepts number ("{n}%") or custom string
│   ├── SentimentRow.jsx               # Horizontal stacked-bar sentiment row (Figma 15938-3806, 12 variants = 2 types × 6 seeds). `lp` (597px wide, 4 cells with pistache "agree" flex-filling the middle) / `course` (568px wide, 3 cells, emerald flex-fills the lead). Drive via `number="01"…"06"` (Figma seed pixel widths + percentages verbatim) or `values={{stronglyAgree, agree?, disagree, stronglyDisagree}}` (proportional widths). `width="full"` lets the bar inherit its parent's width when embedded in another card (e.g. `LpFeedbackBlock`). `rounded-[10px] overflow-clip`
│   ├── LpFeedbackBlock.jsx            # 568px Insights LP/course feedback card (Figma 15986-39003) — 1px pistache border, 32px padding, 24px gap. Composes `LearningPathIcon` + inline "View detailed feedback" CTA + H4 title + 14px caption + 3-up sentiment legend (`FaceHappyIcon` emerald / `FaceNeutralIcon` forest / `FaceSadIcon` stop) + full-width `SentimentRow type="course"` + Open feedback heading + free-text quote. Drive sentiment via `sentimentNumber` ("01"–"06") or `sentimentValues`
│   ├── SurveyResults.jsx              # Insights survey-results panel (Figma 15939-4067, 2 variants). `questions` — 597×auto column (H4 "User feedback scores" + 6 question rows of 14px text + full-width `SentimentRow type="lp"`) + 4-dot legend (emerald/pistache/warning/stop). `openFeedback` — 597 wide column with H4 + scrollable list of dated entries + right-edge overlay `Scrollbar` driven by `useRef` + scroll listener (mirrors `AiChatSidebar` overlay pattern). Pass `height={null}` for stretch mode (used by `TeamLearningFeedback`); default 720
│   ├── TeamLearningFeedback.jsx       # 1280px Insights team-learning feedback card (Figma 15941-4442). 32px padding + 1218px inner column. Header: 32px `LearningPathIcon` + H3 title + indented 14px caption ("Completed by N users") + 24px close `XIcon`. Body: `gap-24 items-start` flex row composing `SurveyResults variant="questions"` (left, 597px) + `SurveyResults variant="openFeedback"` (right, 597px, `self-stretch` + `height={null}` so its scroll viewport fills the column). Pure composition
│   ├── LearningInsightBlocks.jsx      # 1280px Insights summary card (Figma 16639-6092, 4 variants: `learningDetails` / `practiceHub` / `skillsDevelopment` / `userSentiment`). Shared shell (32px padding, 60px gap, icon + H3 + indented 14px caption header). Bodies compose existing primitives: 3 `LearningGraphs` (assigned/lpMostCompleted/weeklyEngagement), 2 `LearningGraphs` (recruiting/hiring), 1 `LearningGraphs` (skills), 2-up `LpFeedbackBlock` grid + top-right "View all" link respectively. Per-variant defaults seed Figma sample copy; override via `sections` (chart variants) or `sentimentBlocks` (userSentiment). Optional `nudge` prop (`true` or `NudgeBlocksProps[]`) inserts a 1216px `justify-between` row of 3 `NudgeBlocks` (390px each) after the first body section, matching Figma 16639-6171 — `true` seeds Warning "Learners falling behind" + Calender "Completion deadline approaching" + Content "Celebrate learner success"
│   ├── InterviewFeedbackBlock.jsx     # 1280px "Your interview feedback" insights table card — empty / list / paginated variants
│   ├── InterviewPerformanceBlock.jsx  # 1280px "Your interview performance" KPI card — header + InterviewMetricsBlock size="long"
│   ├── RoleHeader.jsx                 # Hire-page 1280×60 pear pill — single "Your roles" label
│   ├── RolesBlock.jsx                 # Hire-page 1280px row — role / template × green / grey × edit (owner) vs viewer; embeds DotsMenu in owner mode
│   ├── DotsMenu.jsx                   # DotsVertical trigger + right-aligned DropdownMenu panel — hover-open, Escape closes
│   ├── RolesPanel.jsx                 # Hire-page 1280px card — tab row (2 or 3 tabs) + SearchLearningBlock + RoleHeader + row slot / empty-state pill + optional Pagination footer
│   ├── ScoringBadge.jsx               # Interview-intelligence NPS sentiment smiley + optional count (wraps NpsSmileyButton)
│   ├── InterviewPlanTabs.jsx          # Interview-plan round tab row — 193×50 forest/frost pills (2 / 3 / 4 rounds), 1px full-width underline
│   ├── InterviewPlanTopbar.jsx        # Interview-plan 1062px sticky top bar — heading + CTAs + InterviewPlanTabs (default / role-owner / interviewer variants)
│   ├── ScoringRubric.jsx              # 998px rubric row — title + horizontal scoring criteria, data-driven items
│   ├── InterviewContentBlock.jsx      # Interview-plan content pill — question / follow-up / AI summary / my notes (15 variants)
│   ├── InterviewPlanBlock.jsx         # Interview-plan 1062px collapsible section card — 7 types × 4 attributes, slot-based body
│   ├── CandidateHeader.jsx            # Hire-page 40px initials avatar + name (default "Role: …" / link "Link to ATS profile…") row
│   ├── CandidateBlock.jsx             # Hire-page 1062px candidate row — CandidateHeader + Review-interviews CTA + optional DotsMenu
│   ├── CoPilotHeader.jsx              # 375px white header for the AI assistant side panel inside MS Teams / Zoom marketplace apps
│   ├── ConsentBlock.jsx               # 295px frost recording-consent card — ask / confirmOff / allowed / denied
│   ├── CoPilotContentBlock.jsx        # 295px pear/frost content pill — leading 20px icon + ordered (pear) or bulleted (frost) list
│   ├── CoPilotScoringPanel.jsx        # 295px row of 6 small NpsSmileyButton — hover tooltips Non existing / Poor / Fair / Good / Great / Excellent
│   ├── CoPilotSection.jsx             # 327px section card shell for the in-call AI assistant — header + chevron + slot body, all 7 types × 4 states
│   ├── InterviewCompleteButton.jsx    # Footer CTA — pending (outlined emerald `Mark interview as completed`) / completed (read-only label + check)
│   ├── TalkingIndicator.jsx           # In-person interview voice-activity indicator — 4 pills × 5 frames (Start + Talking 1–4), auto-animates
│   ├── RecordingComponent.jsx         # In-person interview recording control — label + TalkingIndicator + 48px RoundFilledButton (Rec/Pause toggle)
│   ├── InPersonInterviewHeader.jsx    # In-person interview 1062px page header — brand row + role + round + 24px candidate name + RecordingComponent
│   ├── InPersonHintBlock.jsx          # 487px pear hint pill — leading 20px icon + numbered DemiBold title + Regular description (live in-person body content)
│   ├── InPersonNotes.jsx              # Bordered white textarea (60px min-height) for in-person interview note-taking — controlled or uncontrolled
│   ├── InPersonInterviewBlock.jsx     # 1062px in-person interview section card — 8 types × 2 attributes, slot-based body, ocean border for Question-assigned
│   ├── CandidateNavRow.jsx            # Compact 16px-disc + 14px-DemiBold-name pill for navigating between candidates being reviewed (default / hover / Selected states)
│   ├── SpiderChartBlock.jsx           # 1061px hiring-criteria radar chart card — 10-axis A–J spider, 5 ring scale, 1+ candidate polygons, optional legend + summary, supports `selectedSeries` for compare-mode highlight
│   ├── PostReviewBlock.jsx            # 1062px post-interview review section card — 6 types × 2 panel attributes, slot-based body + closedSummary slot (score/no-score/panel-scores), Overall feedback variant has H3 round header
│   ├── ReviewQACard.jsx               # 314px black-5 read-only screening Q/A card — EditPencil + question + bordered answer frame; flex-grow answer box for equal-height grid rows
│   ├── ThinkingIndicator.jsx          # Cara reply-pending loader — 5 × 24px circles with rotating complementary palette (pear / pistache / moss / forest / ocean) producing a soft wave; auto-animates, `animated={false}` + `frame` for static showcases
│   ├── CaraChatMessage.jsx            # Cara chat thread row — 6 variants (response / user / loading / error / template / criteria); response variant accepts `paragraphs` + `typing` for streaming with `CaraTypewriter`
│   ├── CaraTypewriter.jsx             # Streaming-text animation for Cara replies — characters reveal at `cps` chars/sec inside `animate-cara-fade-in` spans (black-25 → black with blur + drift) so a soft grey→black gradient slides along the leading edge of typing text; default 79 cps
│   ├── CaraChatInput.jsx              # 628px Cara chat input pill — 5 Figma variants reachable via `mic` / `speaking` / `value` props (Start / Writing / speaking / Start no mic / Writing no mic); composes `TalkingIndicator` for the speaking state
│   ├── AiPoweredActivity.jsx          # "Ai powered activity" badge — `AiPoweredIcon` + 2-line 12px DemiBold label, optional `BetaIcon` chip
│   ├── TalkingBlock.jsx               # Hero voice / thinking block — 18 Figma variants collapsed into 4 states (start / ready / talking / thinking); talking auto-cycles 4 wave frames, thinking auto-pulses vertical↔horizontal capsule inside a fixed-height bounding box
│   ├── VoiceBackgroundAnimation.jsx   # 400×400 ambient backdrop for the voice experience — soft blurred pastel-green bloom orbiting clockwise (top → right → bottom → left); 1.5× oversized rotating layer + pixel-pinned radial mask guarantee no edge cutoff at any frame
│   ├── TalkingToCara.jsx              # Cara chat voice-input control — composes `TalkingIndicator` + 48px `RoundFilledButton` (mic ↔ send), controlled or uncontrolled; Paused / Recording states. Lives in the Small components tab next to TalkingIndicator
│   ├── ContentMetaTitle.jsx           # Stacked 2-line content type-title + meta block (Figma 7684-9844) — 16px type icon + 14px DemiBold label on top, indented 24px duration/divider/(count·points·BETA·AI activities) below; reuses the same icon mapping as ContentMetaRow
│   ├── NewContentBlock.jsx            # 302px vertical "Newest content" card (Figma 10298-5232 / 1728-1947, 3 variants: Default / New tag / Co branding) — composes `ContentMetaTitle` + image + optional overlays (`InfoBar type="new"` top-left, `PresentedByBadge` bottom-left, 40px lime `playOverlay` bottom-right) + 18px DemiBold title + optional 14px Regular `description` + optional emerald "Learn more" `Button` (pass `ctaLabel={null}` to hide). 20px radius + `overflow-hidden` so the image follows the corners
│   ├── FadeBackground.jsx             # 1440×831 Cara hero emerald→ocean backdrop (Figma 14003-19229, 4 variants) — square gradient layer sized to the container's diagonal rotates 360°/16s so the bright emerald hot-spot orbits the 4 corners (TL→TR→BR→BL); sister motion of `VoiceBackgroundAnimation`
│   ├── ExploreFilterDropdown.jsx      # Generic trigger + popover panel for the Explore filter row (Figma 16054-41296) — sister of `FilterDropdown` with a slot panel body. Trigger states match the canonical `Dropdown`: closed+count=0 → white bg + black border, closed+count>0 → white + lime `AlertBadge` + chevron down, open → emerald bg + white text + chevron up. Outer flex uses `width ? 'gap-[12px]' : 'gap-[42px]'` so fixed-width triggers absorb the badge via `justify-between` slack while content-width triggers keep the Figma 42px label-to-chevron gap. Panel: `bg-white border-black rounded-[4px]` + Drop-1 shadow, absolute overlay with `top-full mt-[4px] z-30`
│   ├── ExploreFilterBar.jsx           # Explore page 1280px filter + search header (Figma 16054-41296, 16 variants = 2 modes × 8 panels) — composes `SearchInput` + 7 `ExploreFilterDropdown` triggers (all widths fixed, identical in default vs selected: Sort 120 / Skills 132 / Presenters 171 / AI activities 178 / Content type 178 / Levels 138 / Created by 172) + `Checkbox` / `RadioButton` (panel items) + `IconActionButton` (+/− More-filters toggle with "More filters" / "Less filters" tooltips, `AddIcon` + bare-stroke minus glyph) + `FilterApply` (Apply CTA). More-mode renders Levels + Created by on a second row. Presenters panel uses an internal `ScrollPanel` helper (386px max-height + overlay `Scrollbar` at `right-[4px] top-[4px] bottom-[4px]` per CLAUDE.md scrollbar geometry, paired with `panelClassName="p-0"` so the inset is measured from the panel border). Search field renders the canonical `SearchLearningBlock` "Typing with suggestions" variant — pass a `searchSuggestions` pool and a panel of matching items (filtered via `includes(query)`) floats as an **absolute overlay** (`absolute left-0 right-0 top-full mt-[4px] z-30`, same convention as every dropdown panel in the bar) 4px below the field with the standard white card + Drop-1 shadow + `hover:bg-frost` rows. Card height stays stable — the panel hovers above the filter row underneath rather than expanding the card. Panel hides once the user picks a suggestion (committed) and reappears as soon as they type something different. Apply lifecycle is a full state machine: 'sleep' (no pending change, no applied filters) → 'apply' (pending change) → 'loading' (~600ms) → 'clear' (applied, no pending) → 'apply-and-clear' (applied + further pending change). Search keystrokes count as a pending change. Clear resets every filter + search back to empty
│   ├── LeaderboardHeader.jsx          # 515×169 leaderboard panel header (Figma 1759-1410, 3 variants: Default / Points open / Year to date open) — composes the canonical `FilterDropdown` (single-select) twice in a 4px-gap row so closed white + black border vs open emerald + white text vs the frost-row popup all align with the rest of the dropdown family. 28×28 `IconActionButton` (right arrow, lime hover + "Hide leaderboard" tooltip) at (24, 20) for `onHide`, H3 "Leaderboard" heading at (24, 68), two 186px triggers at (24, 108). Coordinates a single `openPanel` state internally so only one popup is ever open
│   ├── LeaderboardBlock.jsx           # 60px leaderboard entry row (Figma 1719-2533, 12 variants = 4 `type` × 3 `state`). State drives border colour + rank colour + trend indicator: `up` → emerald + `ArrowUpIcon`, `down` → stop + `ArrowDownIcon`, `neutral` → black + 16px `bg-black-10` filled disc (no arrow). Type swaps the left cluster: `home` (27px stroked rank circle + 154px wrapping name column), `fullBoard` (411px wide + `justify-between` + nowrap name), `myProgress` (270px left column + 231px nowrap name), `emailReport` (no circle — bold 44px-wide standalone rank + 263px Regular-weight name). Points label is Montserrat Medium 12px black on every variant (inline `style` since Montserrat isn't in `@font-face` — same convention as `LearningCard` / `QuizMaxedOutMessage`)
│   ├── LeaderboardCard.jsx            # 411×461 vertical leaderboard widget for the My-progress page (Figma 1789-2384, 2 variants: Default / dropdown open). Composes H4 "Leaderboard" + 186px `FilterDropdown` (single-select period) in a header row + 5 `LeaderboardBlock type="myProgress"` rows stacked with 8px gaps + bottom-right "Full leaderboard" `text-link` blue link. Header is z-stacked above the row stack so the open period popup floats over the rows. The H4 sits 22px from the card's left edge (6px inset further than the row stack's 16px) so the FilterDropdown's right edge aligns with the row-stack right edge per the Figma `+3px` centring shift
│   ├── NextLevelProgressBlock.jsx     # 411×580 (or 616 with `coBranding`) "Next level progress" widget (Figma 1808-2343). White rounded-20 card composing: H4 "Next level progress" at (16, 33) + top frost progress panel (380×90) with a 16px fully-rounded chunky progress bar + 56×36 emerald level badge (white `StIcon` + level number) + 12px DemiBold caption + 14px DemiBold task header at (16, 211) + 3 frost task panels (380×90 each, 4px gap) for Badges (`MissionBadgeIcon`) / Points (Montserrat Bold caption, no icon) / Weekly Goals (`GoalIcon`) + bottom-right `text-link` "More info regarding Points, Badges, Skills and levels" link. Inline `ProgressBar16` helper since this card uses 16px-tall fully-rounded bars (chunkier than the canonical 10px `ProgressBar`)
│   ├── LeaderboardSlideIn.jsx         # 515px right-side slide-in panel that hosts the full leaderboard (Figma 1759-2758). **Production mode (default):** `position: fixed`, top:0 right:0, `h-screen` (always full window height per spec), `bg-white z-50`. Slides in via `translate-x-full → translate-x-0` over 300ms; Escape closes (`role="dialog" aria-modal="true"`). **Embedded mode (`embedded` prop):** strips the fixed positioning, transition, slide-toggle, and dialog ARIA so the panel renders inline statically (used by the design-system showcase at `h-[840px]`). The App.jsx showcase opts in via `<LeaderboardSlideIn embedded className="h-[840px]" />`; do **not** use `embedded` in production — that mode exists only so the panel can sit alongside other components in the showcase. Composes `LeaderboardHeader` pinned at the top (right-arrow hide button is wired to `onClose`) + an `overflow-y-auto scrollbar-hide` row stack of `LeaderboardBlock type="fullBoard"` rows positioned at left:24, top:199, right:72, bottom:0 + an overlay `Scrollbar` at left:439 that only renders when the list overflows (canonical pattern from `AiChatSidebar` / `FeedbackBlock`). Default seed is the 16-row Figma sample; `entries` prop overrides
│   ├── SkillsPointBlock.jsx           # Compact skill / point summary stub (Figma 1808-2557) — 16px DemiBold title + 1px-gap 12px DemiBold subtitle (e.g. "0 total points") + 12px gap + canonical `Button variant="secondary" size="small"` with `ArrowRightIcon`. Pure composition; no new visual primitives. Used on the My-progress page to show per-skill point totals
│   ├── SkillsProgressBarBlock.jsx     # 30×212 segment of a skills progress bar (Figma 1811-2643, 4 variants = 2 colour × 2 end-shape). `hover` flips moss → pistache; `rounded` applies 15px right-end radius for the last segment in a stack. ⚠ COLOUR DISCREPANCY: Figma's "Complemantary/Moss" exports as `#659A7E`, but the project's global `moss` token in `tailwind.config.js` is `#6B9F83`. The Figma value is hard-coded as `bg-[#659A7E]` to keep this component pixel-faithful; the global token isn't touched. If the design team confirms `#659A7E` is the canonical moss, update `tailwind.config.js` and replace the literal here with `bg-moss`
│   ├── MyProgressInfoBlock.jsx        # 845×761 "Skill Points" panel for the My-progress page (Figma 1822-2206). Composes H4 + `InfoIcon` header at (41, 33) + left column of 5 `SkillsPointBlock` instances at (41, 93, gap-48) + right-side stacked bar chart at (195, 117, gap-95) + 6 vertical 1px `bg-pastel` gridlines (top:81, h:611) with 10px DemiBold axis labels below (0/660/1320/1980/2640/3300) — Figma's static export reads grey but the production design call is pastel so the gridlines blend with the chart palette. Each bar row uses the existing `SkillsProgressBarBlock` segments (with the new `width` prop accepting per-segment pixel widths) separated by explicit 2px `bg-white` dividers — last segment per row gets `rounded` for the 15px right-end radius. Each segment is wrapped in a `relative group` so its hover tooltip (canonical `Tooltip`) can absolute-position above with caret pointing down + `opacity-0 group-hover:opacity-100 transition-opacity`. Segment shape accepts `number` (width only) OR `{ width, tooltip }` where `tooltip` is a multi-line string (the `Tooltip` component now uses `whitespace-pre-line` so `\n` renders as line breaks). Default seed tooltips use the Figma format "{sub-skill}\n{x/y} points\n\nClick to view all content related\nto this skill"
│   ├── AssignedLearningInfoBlock.jsx  # 413px self-contained metadata + progress block (Figma 1724-3179, 18 variants = 2 type × 3 state × 3 modifier). `type` (`learningPath` / `program`) controls the eyebrow ("My currently assigned …") and the units row icon (`MissionBadgeIcon` for LP / `LearningPathIcon` for Program); `state` (`start` / `ongoing` / `complete`) drives `ProgressBar` fill, time-left text, and units-completed counter (per-state defaults so the common case is a one-liner). Mutually-exclusive modifiers: `beta` adds a `BetaIcon` + 1px vertical divider before the due-date meta; `brand` (PresentedByBadge logo key) swaps the header into the co-brand layout (PresentedByBadge + 40px vertical divider + 2-line eyebrow above the H4 title). Pure composition — no new visual primitives. Distinct from the older `AssignedLearningBlock` (which is a 628px card with hero); this is the metadata-only Figma redesign for the home surface
│   ├── MyLearningProgressBlock.jsx    # 845px white rounded-20 card (Figma 1788-5903) wrapping `AssignedLearningInfoBlock` on the left + a vertical column of two CTAs on the right (ghost "More info" + `InfoIcon` pinned top-right; primary emerald "Resume my learning" + white-circle/emerald-triangle play glyph pinned bottom-right). Right column uses `self-stretch flex flex-col items-end justify-between` so the buttons hug the corners while the left info block governs intrinsic height. All `AssignedLearningInfoBlock` props are forwarded — caller configures metadata without piercing past this wrapper. Pure composition; the only inline helper is `PlayInCircle` (raw `play-filled.svg?react` styled `[&_circle]:fill-white [&_path]:fill-emerald` — same override as `Trailer` / `MyNotificationsBlock`)
│   ├── NudgeBlocks.jsx                # 390px snow Insights "nudge" card (Figma 17527-48450) — lime icon tile + small `IconActionButton` Remove in the header, 14px DemiBold title + 12px Regular description, ghost `Button size="small"` CTA bottom-right. Pure composition; defaults seed the "Learners falling behind" sample copy + Warning/Email icons
│   ├── LatestAchievementsBlock.jsx    # 1280px white rounded-20 "Latest achievements" gallery card (Figma 1871-28489). Header: H4 + `InfoIcon` on the left, 186px `FilterDropdown` ("All") on the right. Body: `flex flex-wrap gap-[24px] justify-center` grid of `AchievementBlock` cards (default seed = 6 alternating Certificate/Badge per Figma); each card carries a 5px diffuse "Drop-1" shadow (`drop-shadow-[0px_0px_5px_rgba(29,29,27,0.13)]`) via `className`. Footer: bottom-right outlined ocean `Button variant="secondary" alt size="small"` ("More Badges, Certificates" + `ArrowRightIcon`). Pure composition — no new visual primitives
│   ├── Presenter.jsx                  # Content-information pop-up presenter row (Figma 9423-13322) — 60px `PresenterImageCircle size="big"` + 24px gap + stacked name (text-accent DemiBold 16/20) + role (text-sm Regular 14/18, 376px column). Pure composition
│   ├── CsatScore.jsx                  # Content-information CSAT score (Figma 9440-15233) — 60px emerald `HeartFilledIcon` with centred white percentage (text-accent DemiBold 16/20) + 12px gap + text-h4 DemiBold caption. `value` (number → "{n}%" or custom string) and `label` props
│   ├── LevelLabel.jsx                 # Content-information difficulty-level chip (Figma 9444-1307) — 4 variants ramping through the black-* scale (fundamentals → black-5, intermediate → black-10, advanced → black-25, expert → black-75 + white text). 16px `Level*Icon` paired with a text-body Regular 16/20 label; px-20 py-12 rounded-10 pill
│   ├── SpecialTagRow.jsx              # Content-information special-tag row (Figma 9499-24704, 9 variants = 3 leading tags × 3 content types). Composes `PresentedByBadge` / `InfoBar type="new"` / `BetaIcon` as the leading chip + 1px black vertical divider (40px tall for co-branding, 24px for new / beta) + `ContentMetaRow` with `badge="ai"` for the right-side meta row. Outer gap 20px (co-branding) / 16px (new + beta)
│   ├── CourseDetailsBlock.jsx         # Content-information course-details accordion row (Figma 9423-13142, 8 variants = 2 type × 2 open × 2 newTag). 1280px (big) / 1136px (insideMission) outer width with two full-width 1px black hairline rules above and below. Closed: eyebrow meta + H4 title + 40px arrow-down. Open: same header + 80px-gap body row (description + Skills covered pistache pills + "Presenters include" column with `Presenter`). Legacy eyebrow uses Montserrat Medium 12px for values; newTag eyebrow swaps to `InfoBar size="small"` + 24px divider + canonical "Course" meta row. Controlled (open/onToggle) or uncontrolled (defaultOpen)
│   ├── MissionDetailsBlock.jsx        # Content-information mission-details accordion row (Figma 9420-12731, 6 variants = 3 type × 2 open). 1280px outer width with full-width 1px black hairline rules. Closed: eyebrow + H4 title + arrow-down. Open: same header + 80px-gap body row (description + Skills covered + "This mission contains N courses" caption / Presenters include column with N `Presenter`s) followed by a stacked column of nested `CourseDetailsBlock type="insideMission"` cards. type="default" → legacy Montserrat eyebrow (Mission N \| clock \| courses \| points \| AI activities); type="new" / "refreshed" → small InfoBar + 24px divider + canonical Mission meta row
│   ├── ContentPageTopBlock.jsx        # Content-information pop up top section (Figma 9795-42737, 16 variants = 4 type × 2 newTag × 2 coBranding × 2 beta). 1280px two-column layout — 519px left (eyebrow meta + H2 title + description + Level + 1–2 ProgressBadges + Target roles + Skills + "What you'll learn" bullets) + 133px gap + 628px right (hero image + Play CTA + optional admin "Assign to learners" CTA + `CsatScore` + Presenters list with "+N more" tail). Tagging axes mirror `SpecialTagRow`
│   └── ContentInfoPopup.jsx           # Content-information pop up shell (Figma 17648-13319, 4 variants: LP admin / LP / Mission / Course). 1444×886 white rounded-20 card composing a 1280×866 scrollable column + a 52px right column with the close X (top, left of the bar) and a live overlay `Scrollbar` (full height, right edge). Body composes `ContentPageTopBlock` followed by per-type sections: LP/LP-admin → "This learning path includes N missions" H3 + closed `MissionDetailsBlock` stack (default 3); Mission → "This mission includes N courses" H3 + 2 closed `CourseDetailsBlock` stack, then "This mission is included in these Learning Paths:" H3 + 2 `ExploreContentBlock contentType="lp"` suggestion cards; Course → "This course is included in these missions:" H3 + 2 `ExploreContentBlock contentType="mission"` suggestion cards
├── Icons/
│   ├── index.jsx         # Icon library — all icons exported here
│   └── svg/              # Raw SVG files (import via ?react, not directly)
├── Fonts/
│   ├── TT_Hoves_Pro_Regular.woff2
│   ├── TT_Hoves_Pro_Medium.woff2
│   └── TT_Hoves_Pro_DemiBold.woff2
├── assets/               # Small in-app image assets referenced from components (e.g. cara.png, debbie.png)
└── prototype-images/     # Design reference photos — presenter headshots, partner logos, and hiring mockups used in Figma prototypes
```

---

## Design Tokens (Tailwind)

All design tokens live in `tailwind.config.js`. Always use these tokens — never hardcode hex values or raw pixel sizes.

### Colors

| Token | Value | Usage |
|---|---|---|
| `emerald` | `#147D5C` | Primary brand, CTAs |
| `ocean` | `#02271F` | Dark backgrounds, deep accents |
| `black` | `#1D1D1B` | Default text |
| `white` | `#FFFFFF` | Backgrounds |
| `leaf` | `#00A75D` | Accent |
| `lime` | `#97F881` | Highlight accent |
| `warning` | `#E1931D` | Warning states |
| `stop` | `#D91919` | Error/danger states |
| `link` | `#0038FF` | Links |
| `overlay` | `rgba(29,29,27,0.35)` | Modal overlays |

**Gray scale:** `black-75`, `black-50`, `black-25`, `black-10`, `black-5`, `black-2-5` (`#F3F3F2`)

**Complementary palette** (canonical order, dark → light): `forest`, `leaf`, `moss`, `lime`, `pistache`, `pastel`, `pear`, `frost`, `snow` (`#F2F6F2`)

**Gradients:** `gradient-1` through `gradient-8` (all 135deg, emerald-based), `overlay-gradient`

### Typography

Font family: **TT Hoves Pro** (custom, loaded via `@font-face` in `index.css`)

| Token | Size | Weight |
|---|---|---|
| `h1` | 64px | demibold (600) |
| `h2` | 40px | demibold (600) |
| `h3` | 24px | demibold (600) |
| `h4` | 18px | demibold (600) |
| `accent` / `semi` / `body` | 16px | varies |
| `sm-strong` / `sm` | 14px | varies |
| `xs-strong` / `xs-semi` / `xs` | 12px | varies |
| `xxs-strong` / `xxs-semi` / `xxs` | 10px | varies |

**Font weight tokens:** `regular` (400), `medium` (500), `demibold` (600), `bold` (700)

Usage example:
```jsx
<h1 className="text-h1 font-demibold text-emerald">Heading</h1>
<p className="text-body font-regular text-black">Body copy</p>
```

---

## Icon System

All icons are in `src/Icons/index.jsx`. Import from there — never import SVGs directly in product code.

### Usage

```jsx
import { ArrowRightIcon, HomeIcon, CheckIcon } from './Icons'

<ArrowRightIcon />                          // Default: size=24, color=currentColor
<ArrowRightIcon size={16} color="#147D5C" />
<ArrowRightIcon size={32} className="opacity-50" />
```

### Icon API (all icons share this interface)

| Prop | Type | Default |
|---|---|---|
| `size` | number | `24` |
| `color` | string | `"currentColor"` |
| `className` | string | `""` |

All icons render with `aria-hidden="true"` — pair with visible text or an `aria-label` on the parent for accessibility.

### How the icon system works internally

- SVGs live in `src/Icons/svg/` and are imported as React components via `?react` (vite-plugin-svgr): `import MySvg from './svg/name.svg?react'`
- The `wrap()` function in `index.jsx` turns a raw SVG component into a sized, colourable icon. It applies `[&_path]:fill-current [&_circle]:fill-current [&_rect]:fill-current [&_polygon]:fill-current [&_ellipse]:fill-current` so all SVG shapes inherit `currentColor` and respond to `text-{color}` or the `color` prop.
- **Do NOT use `wrap()` for filled icons that need two-tone theming** (e.g. `RoundFilledButton`). Import the raw `?react` SVG directly in the component instead — see the Filled Icons section below.

### Special Icons

- `LogoHorizontal` / `LogoTextUnder` — accept `width` prop instead of `size`
- `BetaIcon` — inline badge component, no size/color props

### Filled (self-contained) SVG icons

The media-control filled icons (`pause-filled`, `play-filled`, `rec-filled`, `slide-left`, `slide-right`) are **self-contained**: each SVG includes its own dark circle background (`#1D1D1B`) plus a white inner shape. They are designed to be themed at the component level, not via `wrap()`.

To apply two-tone lime/ocean theming, import the raw SVG directly and use Tailwind arbitrary variant selectors on the SVG element:

```jsx
import PlayFilledSvg from '../Icons/svg/play-filled.svg?react'

// circle+path icons (pause, play, moveLeft, moveRight):
<PlayFilledSvg className="[&_circle]:fill-lime [&_path]:fill-ocean group-hover:[&_circle]:fill-ocean group-hover:[&_path]:fill-lime" />

// rec-filled has TWO circles and no path — target by child order:
import RecFilledSvg from '../Icons/svg/rec-filled.svg?react'
<RecFilledSvg className="[&_circle:first-child]:fill-lime [&_circle:last-child]:fill-ocean group-hover:[&_circle:first-child]:fill-ocean group-hover:[&_circle:last-child]:fill-lime" />
```

Add `group` to the parent button and `transition-colors` to the SVG for a smooth hover transition.

### Face SVG icons (NPS smiley)

Five face SVGs live in `src/Icons/svg/`: `face-happy`, `face-neutral`, `face-sad`, `face-somewhat-happy`, `face-somewhat-sad`. Each is 60×60 viewBox with 4 elements: 2 `<circle>` eyes + ring `<path>` + mouth `<path>`, all `fill="#1D1D1B"`.

Used exclusively by `NpsSmileyButton` — do not wrap with `wrap()`. The component applies `fill-current` for the outlined state and `fill-white` for the filled state via Tailwind arbitrary variants.

### Icon Categories

Brand, Content Types (Course, Certificate, Learning Path), Navigation, Arrows & Direction, Actions (Add, Edit, Delete, etc.), Content/Media (Video, Article, Podcast), Status/Feedback (Warning, Lock, Star), Levels (Fundamentals → Expert), Third-party Logos (Google, Microsoft, Teams, Zoom, browsers, App Stores), Media Controls (pause, play, rec, move-left, move-right — bare + filled variants)

---

## Components

All components live in `src/components/` and are exported from `src/components/index.js`.

```jsx
import { Button, RoundFilledButton, NpsSmileyButton, MoveButton, TabButton, FilterButton,
  Checkbox, RadioButton, CheckItem, SearchTag, AlertBadge, ProgressCircle, ItemsPerPage, Scrollbar, Tooltip, Toggle, ContentFilter, ProgressBadge, Pagination, ProgressBar, InfoBar, BrowserDownloadButton, SurveyOption, LoadSpinner, CarouselDots, IconActionButton, AccessIndicator, PerformanceCard, PresentedByBadge, OnboardingChoice, ContentMetaRow, Avatar, StepIndicator, PresenterImageCircle, FilterApply, Dropdown, DropdownList, CalendarDate, CalendarDayOfWeek, CalendarMonthButton, CalendarYearButton, CalendarDropdownItem, CalendarDropdown, CalendarHeader, Calendar, DatePicker, LoginInput, Popup, Message, DateRangePopup, InterviewMethodBlock, InterviewRoundBlock, InterviewCandidateBlock, InterviewAddCandidateBlock, LaunchInterviewPopup, SidebarOption, SidebarSubOption, SidebarSection, Sidebar, AiChatSidebar, NavbarItem, NavBlock, AskCara, MenuRow, NavbarDropdownItem, NavbarDropdown, Navbar, ViewByToggle, WeeklyGoalBlock, WeeklyGoalCard, SearchLearningBlock, FilterDropdown, FilterBar, PageHeader, OnboardingBackground, LoginFooter, LanguageSelector, LoginSignupPanel, FreeTrialBlock, HomeGreeting, HomeBlock, InterviewMetricsBlock, HiringBlock, ResumeLearning, AssignedLearningBlock, SortButton, InsightsRow, InterviewFeedbackBlock, InterviewPerformanceBlock, RoleHeader, RolesBlock, DotsMenu, RolesPanel, ScoringBadge, InterviewPlanTabs, InterviewPlanTopbar, ScoringRubric, InterviewContentBlock, InterviewPlanBlock, CandidateHeader, CandidateBlock, CoPilotHeader, ConsentBlock, CoPilotContentBlock, CoPilotScoringPanel, CoPilotSection, InterviewCompleteButton, TalkingIndicator, RecordingComponent, InPersonInterviewHeader, InPersonHintBlock, InPersonNotes, InPersonInterviewBlock, CandidateNavRow, SpiderChartBlock, PostReviewBlock, ReviewQACard, ThinkingIndicator, CaraChatMessage, CaraTypewriter, CaraChatInput, AiPoweredActivity, TalkingBlock, VoiceBackgroundAnimation, TalkingToCara, ContentMetaTitle, NewContentBlock, FadeBackground, ExploreFilterDropdown, ExploreFilterBar, AiWorkingIndicator, NudgeBlocks,
  PlayerHeader, CloseOpenArrows, PlayerNavToggle, LearningItem,
  CourseBlockNumberCircle, CourseBlock, MissionBlockArrows, ChallengeBlock, MissionBlock,
  PlayerSidebar, PlayerChoice,
  Volume, Speed, CcLanguageChoice, Fullscreen,
  PlayerHoverControlBar, Player, PlayerWithSidebar } from './components'
```

---

### Button

General-purpose button used throughout the platform.

```jsx
<Button>Label</Button>
<Button variant="secondary" size="small" iconRight={<ArrowRightIcon />}>Label</Button>
<Button alt intent="danger" disabled>Delete</Button>
<Button intent="ghost" iconOnly={<ArrowRightIcon />} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `variant` | `"primary"` \| `"secondary"` | `"primary"` | |
| `size` | `"normal"` \| `"small"` | `"normal"` | |
| `intent` | `"default"` \| `"danger"` \| `"ghost"` | `"default"` | |
| `alt` | boolean | `false` | Switches to ocean/lime colour scheme |
| `iconLeft` | JSX | — | Icon rendered before label |
| `iconRight` | JSX | — | Icon rendered after label |
| `iconOnly` | JSX | — | Icon-only button (no children rendered) |
| `ariaLabel` | string | — | Required when using `iconOnly` (WCAG 4.1.2) |
| `disabled` | boolean | `false` | |
| `onClick` | function | — | |
| `type` | string | `"button"` | Maps to HTML `type` attribute |
| `className` | string | `""` | |

**Colour scheme summary:**
- Default primary: emerald bg → emerald-dark on hover
- Default secondary: emerald border/text → filled on hover
- Alt primary: ocean bg → lime bg on hover
- Alt secondary: ocean border/text
- Danger: stop-coloured border/text
- Ghost/transparent: no background or border, text only

---

### RoundFilledButton

Circular filled media-control button. The SVG provides its own circle — the button has no background of its own. Default diameter is 60px; pass `size` to resize (calendar header uses 44px).

```jsx
<RoundFilledButton type="pause" />
<RoundFilledButton type="play" />
<RoundFilledButton type="rec" />
<RoundFilledButton type="moveLeft" />
<RoundFilledButton type="moveRight" />
<RoundFilledButton type="send" />       {/* up arrow — Cara chat / Send */}
<RoundFilledButton type="speaking" />   {/* microphone — Cara chat / Speaking */}
<RoundFilledButton type="moveLeft" size={44} />  {/* calendar header */}
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `type` | `"pause"` \| `"play"` \| `"rec"` \| `"moveLeft"` \| `"moveRight"` \| `"send"` \| `"speaking"` | `"pause"` | `send` (up arrow) + `speaking` (microphone) reuse the same lime-on-hover-ocean palette as the other media types |
| `size` | number | `60` | Diameter in px — scales both button and SVG |
| `ariaLabel` | string | — | Overrides default label (Pause/Play/Record/Previous/Next) |
| `disabled` | boolean | `false` | Applies `opacity-40 pointer-events-none` |
| `onClick` | function | — | |
| `buttonType` | string | `"button"` | |
| `className` | string | `""` | |

**Colours:** lime circle + ocean icon shape by default; inverts to ocean + lime on hover (`transition-colors`).

Uses the self-contained filled SVGs directly (bypasses `wrap()`) with Tailwind `group`/`group-hover:` two-tone targeting — see Filled Icons section above.

---

### NpsSmileyButton

NPS survey smiley face button. Outlined (default) or filled (selected) in 6 sentiment states, two sizes.

```jsx
<NpsSmileyButton state="happy" />
<NpsSmileyButton state="sad" size="small" />
<NpsSmileyButton state="neutral" selected />
<NpsSmileyButton state="nonExisting" selected size="small" />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `state` | `"nonExisting"` \| `"sad"` \| `"somewhatSad"` \| `"neutral"` \| `"somewhatHappy"` \| `"happy"` | `"nonExisting"` | |
| `size` | `"big"` \| `"small"` | `"big"` | `72px` / `32px` |
| `selected` | boolean | `false` | `false` = outlined, `true` = filled |
| `disabled` | boolean | `false` | Applies `opacity-40 pointer-events-none` |
| `ariaLabel` | string | — | Overrides default label (WCAG 4.1.2) |
| `onClick` | function | — | |
| `buttonType` | string | `"button"` | |
| `className` | string | `""` | |

**Default `aria-label` per state:** `nonExisting` → "Not applicable", `sad` → "Very dissatisfied", `somewhatSad` → "Dissatisfied", `neutral` → "Neutral", `somewhatHappy` → "Satisfied", `happy` → "Very satisfied".

**Colours:** `nonExisting` = link (blue), `sad` = stop (red), `somewhatSad` = warning (orange), `neutral` = forest (dark green), `somewhatHappy` = emerald (mid green), `happy` = leaf (bright green).

**Outlined:** state colour via `fill-current`. **Filled:** full-size coloured disc background (buttonSize) with white face SVG at 4px smaller (faceSize) — creating a 2px coloured outer ring matching the Figma design.

**`nonExisting`** has no face SVG — rendered as an inline SVG with the ring path + a diagonal cross (`\`).

---

### MoveButton

60×60 circular floating button for scroll-to-top / scroll-to-bottom. No disabled state.

```jsx
<MoveButton direction="up" onClick={scrollToTop} />
<MoveButton direction="down" onClick={scrollToBottom} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `direction` | `"up"` \| `"down"` | `"down"` | Controls icon and default aria-label |
| `ariaLabel` | string | — | Overrides "Scroll to top" / "Scroll to bottom" |
| `onClick` | function | — | |
| `buttonType` | string | `"button"` | |
| `className` | string | `""` | |

**Appearance:** white bg → frost on hover, 10px diffuse shadow, `ArrowUpIcon` / `ArrowDownIcon` at 24px.

---

### TabButton

Navigation tab button. Use inside a `role="tablist"` container. No disabled state.

```jsx
<TabButton active>Overview</TabButton>
<TabButton size="small">Details</TabButton>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `children` | string | — | Tab label |
| `size` | `"big"` \| `"small"` | `"big"` | `big`: 16px demibold, taller; `small`: 14px demibold, text-hugging with 16px h-padding, `whitespace-nowrap` |
| `active` | boolean | `false` | Current/selected tab |
| `onClick` | function | — | |
| `buttonType` | string | `"button"` | |
| `className` | string | `""` | |

**States:** default = frost bg; hover = pistache bg; active = forest bg + white text. Rounded top corners only (`rounded-t-[5px]`). Has `role="tab"` and `aria-selected` for WCAG compliance.

---

### FilterButton

Pill-shaped filter/chip button. No disabled state.

```jsx
<FilterButton>All</FilterButton>
<FilterButton active>Courses</FilterButton>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `children` | string | — | Filter label |
| `active` | boolean | `false` | Filled black selected state |
| `onClick` | function | — | |
| `buttonType` | string | `"button"` | |
| `className` | string | `""` | |

**States:** default = transparent bg, black border + text; hover = pistache bg + border; active = black bg + border, white demibold text. Uses `aria-pressed` for WCAG compliance.

---

### Checkbox

Small form control. Controlled component — always pass `checked` + `onChange` together.

```jsx
<Checkbox ariaLabel="Option" />
<Checkbox checked onChange={handleChange} label="Option A" />
<Checkbox indeterminate onChange={handleChange} label="Select all" />
<Checkbox disabled label="Disabled option" />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `checked` | boolean | `false` | Controlled checked state |
| `indeterminate` | boolean | `false` | Indeterminate (–) state |
| `disabled` | boolean | `false` | |
| `onChange` | function | — | `(e) => void` |
| `label` | string | — | Optional visible label |
| `ariaLabel` | string | — | Required if no `label` (WCAG 4.1.2) |
| `id` | string | — | Ties label to input |
| `className` | string | `""` | |

**States:** unchecked = white bg + black border; hover = emerald border; checked/indeterminate = emerald bg + border, white icon; disabled = `opacity-40 pointer-events-none`.

Uses native `<input type="checkbox">` visually hidden (`sr-only`) with a custom visual span (`peer` pattern). `indeterminate` is set imperatively via `useRef`.

---

### RadioButton

Small circular radio input. Two sizes.

```jsx
<RadioButton ariaLabel="Option A" />
<RadioButton checked onChange={handleChange} size="big" />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `checked` | boolean | `false` | Controlled checked state |
| `size` | `"small"` \| `"big"` | `"small"` | `16px` / `20px` |
| `disabled` | boolean | `false` | |
| `onChange` | function | — | `(e) => void` |
| `name` | string | — | Radio group name |
| `value` | string | — | Radio value |
| `label` | string | — | Optional visible label |
| `ariaLabel` | string | — | Required if no `label` (WCAG 4.1.2) |
| `id` | string | — | |
| `className` | string | `""` | |

**States:** unselected = white bg + black border ring; hover = emerald border; selected = emerald border + 75% emerald center dot; disabled = `opacity-40 pointer-events-none`.

---

### CheckItem

Labeled select option row — checkbox or radio paired with styled label text. Two size variants matching Figma "Checklist item".

```jsx
<CheckItem label="Option A" />
<CheckItem label="Option A" checked onChange={handleChange} />
<CheckItem label="Option A" size="big" />
<CheckItem type="radio" label="Option A" name="group" value="a" />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | string | `""` | Visible label text |
| `type` | `"checkbox"` \| `"radio"` | `"checkbox"` | Control type |
| `size` | `"default"` \| `"big"` | `"default"` | `default`: 12px medium label; `big`: 16px medium label |
| `checked` | boolean | `false` | Controlled checked state |
| `indeterminate` | boolean | `false` | Indeterminate state (checkbox only) |
| `disabled` | boolean | `false` | |
| `onChange` | function | — | `(e) => void` |
| `name` | string | — | Radio group name (radio only) |
| `value` | string | — | Radio value (radio only) |
| `ariaLabel` | string | — | Overrides label for aria |
| `id` | string | — | |
| `className` | string | `""` | |

---

### SearchTag

Applied search term pill with a remove button. Uses `FailFilledIcon` for the × action.

```jsx
<SearchTag label="JavaScript" onRemove={() => removeTag()} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | string | `""` | Search term text |
| `onRemove` | function | — | Called when × is clicked |
| `className` | string | `""` | |

**Appearance:** `pear` bg + border, `rounded-[12.5px]`, `text-xs-strong font-demibold`, 16px `FailFilledIcon` remove button.

---

### AlertBadge

Notification count badge. Displays a number up to 9, then shows `9+`.

```jsx
<AlertBadge count={3} />
<AlertBadge count={12} />  {/* shows "9+" */}
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `count` | number | `0` | Notification count |
| `className` | string | `""` | |

**Appearance:** 16px lime circle, black `text-xxs-strong font-demibold` text.

---

### ProgressCircle

SVG-based circular progress indicator.

```jsx
<ProgressCircle progress={0} />    {/* empty lime ring */}
<ProgressCircle progress={50} />   {/* half emerald arc over lime ring */}
<ProgressCircle progress={100} />  {/* full emerald ring */}
<ProgressCircle progress={25} size={32} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `progress` | number | `0` | 0–100 completion percentage |
| `size` | number | `24` | Diameter in px |
| `tone` | `"positive"` \| `"negative"` | `"positive"` | Arc colour — `positive` = emerald (progress / completion), `negative` = stop/red (risk metrics e.g. "risky behaviours") |
| `className` | string | `""` | |

**Appearance:** 1px stroke, white interior fill, `lime` background ring + emerald (or stop, per `tone`) progress arc, `strokeLinecap="round"`, starts from top (`rotate -90deg`).

---

### ItemsPerPage

Items-per-page selector with a dropdown list.

```jsx
const [perPage, setPerPage] = useState(10)
<ItemsPerPage value={perPage} onChange={setPerPage} />
<ItemsPerPage value={perPage} options={[5, 10, 25, 50]} onChange={setPerPage} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `value` | number | `10` | Currently selected value |
| `options` | number[] | `[10,20,30,40,50]` | Available options |
| `onChange` | function | — | `(value: number) => void` |
| `className` | string | `""` | |

**Appearance:** "Items" label + trigger button (white bg, black border, `text-xs font-regular`); open state uses `frost` bg + up arrow. Dropdown: white bg, black border, `rounded-[4px]`, 4px gap from trigger; option rows use `hover:bg-pear`.

---

### Scrollbar

Vertical custom scrollbar. 4px wide with a `black-10` track and `black-50` thumb.

```jsx
<Scrollbar className="h-40" />
<Scrollbar className="h-40" thumbRatio={0.3} scrollProgress={0.5} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `thumbRatio` | number | `0.66` | Thumb height as fraction of track (0–1) |
| `scrollProgress` | number | `0` | Thumb position: 0 = top, 1 = bottom |
| `className` | string | `""` | Use to set the height (e.g. `h-40`) |

**Appearance:** 4px wide (`w-1`), `black-10` background track + `black-50` thumb, both `rounded-[8px]`. Thumb position and size are computed from `scrollProgress` and `thumbRatio` via inline `top`/`height` styles.

---

### Tooltip

Dark tooltip bubble with a downward-pointing caret. Two sizes, three caret alignments.

```jsx
<Tooltip text="Save to favourites" />
<Tooltip text="Save to favourites" size="Small" align="Left" />
<Tooltip text="Save to favourites" size="Big" align="Right" />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `text` | string | `"Tooltip text"` | Tooltip label |
| `size` | `"Big"` \| `"Small"` | `"Big"` | Big: 12px text, 16px/12px padding; Small: 10px text, 12px/8px padding |
| `align` | `"Center"` \| `"Left"` \| `"Right"` | `"Center"` | Caret horizontal position |
| `className` | string | `""` | |

**Appearance:** `ocean` background, white `text-xs` (Big) or `text-xxs` (Small) `font-medium` text, `rounded-[5px]` bubble. Caret: 12px `rotate-45` ocean square, `rounded-[2px]`, positioned at bottom-center/left/right.

**Max-width (Figma spec, node 628-462):** the bubble caps at `max-w-[340px]` for Big and `max-w-[280px]` for Small. Short labels render on a single line; long text wraps inside the bubble at the cap so tooltips never stretch off-screen.

---

### ProgressBadge

Progress ring with an icon + label overlaid in the center. Extends `ProgressCircle`. Uses `ClockIcon` (progress) and `ContentIcon` (challenge) from the icon library.

```jsx
<ProgressBadge type="progress" progress={80} />
<ProgressBadge type="challenge" progress={80} label="4/5" />
<ProgressBadge type="challenge" progress={0} state="closed" label="Closed" />
<ProgressBadge type="challenge" progress={0} state="open" label="Open" />
<ProgressBadge type="score" progress={50} value="3.50" />
<ProgressBadge type="percentage" progress={84} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `type` | `"progress"` \| `"challenge"` \| `"score"` \| `"percentage"` | `"progress"` | Controls icon and label style |
| `progress` | number | `0` | 0–100 for the arc ring |
| `label` | string | — | Override label (e.g. `"4/5"`, `"Passed"`); auto-derived if omitted |
| `value` | string | — | Score string for `type="score"` (e.g. `"3.50"`) |
| `state` | `"default"` \| `"open"` \| `"closed"` | `"default"` | Challenge states: `"open"` → solid emerald fill + white content |
| `size` | number | `68` | Diameter in px |
| `className` | string | `""` | |

**Types:**
- `progress` — `ClockIcon` (16px) + `${progress}%` in `text-xxs font-demibold`
- `challenge` — `ContentIcon` (16px) + `label` in `text-xxs font-demibold`; `state="open"` → solid `bg-emerald` circle, white icon + text
- `score` — centred `value` in `text-accent font-demibold` (16px), no icon
- `percentage` — centred `${progress}%` in `text-accent font-demibold` (16px), no icon

**Ring:** reuses `ProgressCircle` (1px stroke, white fill, `lime` background ring + `emerald` arc).

---

### ContentFilter

Labelled row of pill filter buttons — one active (filled black) at a time.

```jsx
<ContentFilter value="Learning paths" onChange={setFilter} />
<ContentFilter
  label="Type of content"
  options={['Learning paths', 'Missions', 'Courses']}
  value={filter}
  onChange={setFilter}
/>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | string | `"Type of content"` | Text shown before the buttons |
| `options` | string[] | `['Learning paths','Missions','Courses']` | Button labels |
| `value` | string | — | Currently active option |
| `onChange` | function | — | `(value: string) => void` |
| `className` | string | `""` | |

**Appearance:** Active pill — `bg-black border-black text-white font-demibold`. Inactive pill — transparent bg, `border-black text-black font-regular`, hover → `bg-pistache border-pistache`. All pills: `rounded-[12.5px] px-4 py-1 text-sm`. Label: `text-sm font-demibold text-black`.

---

### IconActionButton

Small transparent icon button that switches to `bg-lime` on hover and shows an ocean tooltip above. Reuses the existing `Tooltip` component internally. Lives in the **Buttons** tab.

```jsx
{/* Normal (default) */}
<IconActionButton icon={<ArrowDownIcon size={20} />} label="Move down" onClick={() => {}} />
<IconActionButton icon={<EditPencilIcon size={20} />} label="Edit" onClick={() => {}} />

{/* Small */}
<IconActionButton size="small" icon={<ArrowDownIcon size={12} />} label="Move down" onClick={() => {}} />
<IconActionButton size="small" icon={<RemoveIcon size={12} />} label="Delete" onClick={() => {}} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `icon` | JSX | — | Icon sized to match `size` prop — 20px for normal, 12px for small |
| `label` | string | `""` | Tooltip text and `aria-label` |
| `size` | `"normal"` \| `"small"` | `"normal"` | Controls icon slot size, tooltip size, and tooltip gap |
| `onClick` | function | — | |
| `className` | string | `""` | |

**Sizes:**

| | Outer wrapper | Icon slot | Tooltip size | Tooltip gap |
|---|---|---|---|---|
| `normal` | `size-[28px]` | `size-[20px]` | `Big` (12px text) | 8px caret-to-button |
| `small` | `size-[20px]` | `size-[12px]` | `Small` (10px text) | 4px caret-to-button |

**Appearance:** Transparent bg → `bg-lime` on hover, `p-[4px] rounded-[4px]`. Outer wrapper is explicitly sized (`size-[28px]` / `size-[20px]`). Tooltip (reuses `Tooltip` component, `align="Center"`) appears above the button, fades in via `opacity-0 → opacity-100` using the Tailwind `group`/`group-hover:` pattern. Tooltip has `pointer-events-none` and `whitespace-nowrap` to prevent layout shifts.

**Tooltip positioning note:** The tooltip is rendered through a React portal into `document.body` with `position: fixed`, positioned from the button's `getBoundingClientRect()` and re-computed on scroll (capture phase, so nested scroll containers count) and resize. This is important because the button is commonly used inside `overflow-y: auto` scroll panes (e.g. `HiringBlock.List` in the Catch up card) — a purely absolute-positioned tooltip would be clipped by the scroll viewport. Fixed-positioned portal escapes every ancestor overflow context. Visibility is JS-driven via `useState` + `onMouseEnter/Leave` + `onFocus/Blur` (so keyboard focus shows the tip) + Escape dismisses it. The same 8px / 4px caret-to-button gap is preserved by offsetting `top` by `+2` (normal) / `+6` (small), mirroring the original `calc(100% − 2px)` / `calc(100% − 6px)` maths.

---

### CarouselDots

Slide / carousel position indicator dots. Renders a horizontal row of 8px circles — the active dot is `bg-black`, inactive are `bg-black-25`. Pass `onChange` to make dots clickable for direct slide navigation.

```jsx
{/* Display only */}
<CarouselDots count={5} active={2} />

{/* Interactive */}
const [slide, setSlide] = useState(0)
<CarouselDots count={5} active={slide} onChange={setSlide} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `count` | number | `3` | Total number of dots |
| `active` | number | `0` | 0-based index of the active dot |
| `onChange` | function | — | `(index: number) => void` — makes dots clickable; omit for display-only |
| `className` | string | `""` | |

**Appearance:** `size-2` (8px) circles, `gap-[6px]`, `rounded-full`, `border border-black-25` on all dots. Active: `bg-black-25` (solid filled). Inactive: `bg-transparent` (hollow ring). Both states use `black-25` (`#c1c1c1`) — the fill is the only differentiator. `role="tablist"` / `role="tab"` + `aria-selected` for accessibility. `transition-colors` on each dot.

---

### LoadSpinner

Animated circular loading indicator. Two variants:

- `variant="default"` — the Figma 4-frame rotation, in code a single custom CSS animation that handles **both rotation and colour** simultaneously, cycling `emerald → ocean → emerald → ocean` at each quarter turn.
- `variant="leaf"` — a Lottie animation (`src/assets/Logo_loop.json`, native 160×160, rendered via `lottie-react`). Designer-prepared continuous 120-frame loop at 60fps (2s) with no still tail, so the logo never holds still mid-loop.

```jsx
<LoadSpinner />                          // 40px default spinner
<LoadSpinner size={24} />                // small
<LoadSpinner size={64} />                // large
<LoadSpinner variant="leaf" size={48} /> // leaf Lottie animation
<LoadSpinner variant="leaf" size={24} playing={false} /> // paused, frame 0
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `variant` | `"default"` \| `"leaf"` | `"default"` | `leaf` renders the Lottie animation |
| `size` | number | `40` | Diameter in px |
| `playing` | boolean | `true` | Leaf only. `false` calls `goToAndStop(0, true)` so the paused state always shows frame 0 (loop start), then `play()` on resume |
| `className` | string | `""` | Positioning/layout helpers (colour is baked into the animation) |

**Default animation:** A custom `spin-color` keyframe is defined in `tailwind.config.js` under `extend.keyframes`. It animates both `transform: rotate()` and `color` together:
- 0° → `emerald` (#147D5C)
- 90° → `ocean` (#02271F)
- 180° → `emerald`
- 270° → `ocean`

`[&_path]:fill-current` on the SVG element ensures all paths follow `currentColor`, so the animated `color` property drives the fill. Applied via `animate-spin-color` Tailwind class (defined in `extend.animation`).

**Leaf animation:** Wraps `lottie-react`'s `<Lottie>` component with `loop` + a fixed `width`/`height` matching `size`. JSON lives at `src/assets/Logo_loop.json` — the animation is authored at 160×160 / 60fps as a continuous 120-frame loop (no still tail) and is colour-baked (emerald), so `size` is the only visual knob. A `lottieRef` is captured so the consumer-controlled `playing` prop can call `play()` / `goToAndStop(0, true)` — used by `AiWorkingIndicator` to halt the logo at frame 0 while the label is hidden between phrases.

Imports `Loadspin.svg` directly via `?react` (bypasses `wrap()`) so `width`/`height` can be set on the SVG element. Has `role="status"` + `aria-label="Loading"` for accessibility.

---

### SurveyOption

Likert-scale / agree-disagree selection card for surveys and feedback forms. Controlled toggle — one card is pressed at a time by managing `selected` across the set. Lives in the **Buttons** tab.

```jsx
const [answer, setAnswer] = useState(null)

{['Strongly disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly agree'].map(opt => (
  <SurveyOption
    key={opt}
    label={opt}
    size="small"
    selected={answer === opt}
    onChange={() => setAnswer(opt)}
  />
))}
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | string | `"Option"` | Answer text shown below the icon |
| `selected` | boolean | `false` | Controlled selected state |
| `size` | `"big"` \| `"small"` | `"big"` | |
| `onChange` | function | — | `() => void` — called on click |
| `className` | string | `""` | |

**Sizes:**

| | Width | Height | Icon | Text |
|---|---|---|---|---|
| `big` | 196px | 108px | 32px | `text-accent` (16px/20px), `w-[156px]` |
| `small` | 128px | 94px | 24px | `text-xxs-strong` (10px/14px), `w-[88px]` |

**States:**
- **Default** — white bg, empty circle ring (`border border-black rounded-full`)
- **Hover** — `bg-pear` (`#E2FFDC`), empty circle ring (CSS only, no JS needed)
- **Selected** — `bg-frost` (`#EBF5EB`), `ChecklistCircle.svg` with `[&_circle]:fill-emerald` to recolour the circle to emerald while keeping the white checkmark

Uses `aria-pressed` for WCAG compliance. `font-demibold text-black text-center` label. `transition-colors` for smooth hover/selected changes.

---

### BrowserDownloadButton

Icon row button with optional leading + trailing icon slots (Figma node 7233-8732). Four slot permutations (logo × download icon, each optional) with fixed Figma widths applied automatically based on slot presence.

**When to use:**
- Browser-compatibility prompts ("Download Firefox", "Download Chrome", …)
- File download buttons (CSVs, reports, user exports)
- Third-party identity sign-in ("Sign in with Google", "Continue with Microsoft", SSO flows)

**When NOT to use:**
- **Never as a normal CTA.** Use `Button` for Save / Apply / Submit / Delete, etc.
- Not for navigation ("View details", "Open page") — use `Button` or a styled `<a>`.

The visual identity (outlined row + leading logo + trailing supporting icon) signals a specific contract: "triggers a download or connects an external account". Using it for regular CTAs dilutes that signal.

```jsx
// Browser download (logo + download icon, auto w-[258px])
<BrowserDownloadButton label="Download Firefox" icon={<FirefoxLogo size={24} />} />

// Download icon only (auto w-[214px])
<BrowserDownloadButton label="Download Firefox" />

// Logo only (content-width, no trailing icon)
<BrowserDownloadButton label="Download Firefox" icon={<FirefoxLogo size={24} />} rightIcon={null} />

// Label only (content-width)
<BrowserDownloadButton label="Download Firefox" rightIcon={null} />

// Login / SSO — swap trailing icon for an arrow
<BrowserDownloadButton label="Sign in with Google" icon={<GoogleLogo size={24} />} rightIcon={<ArrowRightIcon size={24} />} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | string | `"Download"` | Button text |
| `icon` | JSX | — | Leading 24px logo/icon. Omit for the no-logo variants |
| `rightIcon` | JSX | `<DownloadIcon size={24} />` | Trailing 24px icon. Pass `null` to hide |
| `onClick` | function | — | |
| `className` | string | `""` | Overrides the auto-applied Figma width |

**Width rules (auto-applied from slot presence):**
- logo + rightIcon → `w-[258px]` + `justify-between`
- rightIcon only → `w-[214px]` + `justify-between`
- logo only / no icons → content-width (no `justify-between`; label hugs left)

A `className` with a `w-*` class wins over the defaults.

**Appearance:** `border border-black rounded-[5px]`, `px-[20px] py-[16px]`, white bg → `hover:bg-frost`. 20px gap between leading logo and label.

---

### InfoBar

Content badge indicating a piece of content is new, has added AI, or has been refreshed.

```jsx
<InfoBar type="new" />
<InfoBar type="addedAI" size="small" />
<InfoBar type="refreshed" size="normal" />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `type` | `"new"` \| `"addedAI"` \| `"refreshed"` | `"new"` | Controls label, background, and icon |
| `size` | `"normal"` \| `"small"` | `"normal"` | |
| `className` | string | `""` | |

**Types:**
- `new` — `bg-forest` (dark green), white text + `StarFilledIcon`, label "New"
- `addedAI` — `bg-pistache` (light green), black text + `AiPoweredIcon`, label "Added"
- `refreshed` — `bg-pear` (pale green), black text + `ResetIcon`, label "Refreshed"

**Sizes:**
- `normal` — `px-[12px] py-[8px]`, `gap-[8px]`, `text-xs-strong font-demibold`, icon 16px
- `small` — `px-[8px] py-[6px]`, `gap-[6px]`, `text-xxs-strong font-demibold`, icon 12px

All variants: `inline-flex items-center rounded-[4px]`. Icon inherits `currentColor` from the parent text colour.

---

### ProgressBar

Horizontal progress bar with a `pastel` track and `emerald` fill.

```jsx
<ProgressBar progress={0} />       {/* empty track */}
<ProgressBar progress={50} />      {/* half-filled */}
<ProgressBar progress={100} />     {/* fully complete */}
<ProgressBar progress={75} className="w-[120px]" />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `progress` | number | `0` | 0–100 completion percentage |
| `className` | string | `"w-full"` | Use to set width (e.g. `w-[80px]`, `w-48`) |

**Appearance:** `h-[10px]` with `rounded-[5px]` track in `bg-pastel`; `bg-emerald` fill positioned absolutely from the left, width driven by `progress` %. `overflow-hidden` on the track clips the fill. `transition-all duration-300` for smooth animated fills.

---

### Pagination

Page navigation component with prev/next arrows and numbered page buttons.

```jsx
<Pagination currentPage={1} totalPages={23} onChange={setPage} />
<Pagination currentPage={12} totalPages={23} onChange={setPage} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `currentPage` | number | `1` | Currently active page (1-based) |
| `totalPages` | number | `1` | Total number of pages |
| `onChange` | function | — | `(page: number) => void` |
| `className` | string | `""` | |

**Page range logic:**
- ≤ 6 pages: all pages shown
- currentPage ≤ 3: `1 2 3 ... N`
- currentPage ≥ N-2: `1 ... N-2 N-1 N`
- otherwise: `1 ... p-1 p p+1 ... N`

**Appearance:** `flex items-center gap-[17px]` row — `DropdownArrowLeftIcon` / `DropdownArrowRightIcon` at 14px; current page in `text-sm font-demibold`; other pages `text-sm font-regular`; prev/next disabled at `opacity-30` when at the boundary.

---

### Toggle

On/Off or Yes/No toggle switch. Controlled component.

```jsx
const [enabled, setEnabled] = useState(false)
<Toggle checked={enabled} onChange={setEnabled} />
<Toggle checked={enabled} variant="yesno" onChange={setEnabled} />
<Toggle checked={true} disabled onChange={() => {}} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `checked` | boolean | `false` | Controlled on/off state |
| `variant` | `"onoff"` \| `"yesno"` | `"onoff"` | Label text: On/Off or Yes/No |
| `disabled` | boolean | `false` | Applies `opacity-40 pointer-events-none` |
| `onChange` | function | — | `(checked: boolean) => void` |
| `className` | string | `""` | |

**Appearance:** 33×16px `rounded-full` track — `emerald` when on, `pastel` when off. 12px circular thumb — `white` on the right when on, `stop` (red) on the left when off. Label: `text-xs-strong font-demibold text-black`, 22px fixed width, right-aligned. `transition-colors` and `transition-all` for smooth animation.

---

### AccessIndicator

Inline Yes/No access state indicator — 56×20px row with label and coloured icon.

```jsx
<AccessIndicator access={true} />   {/* "Yes" + emerald checkmark */}
<AccessIndicator access={false} />  {/* "No"  + red ✕            */}
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `access` | boolean | `true` | `true` = Yes + emerald checkmark, `false` = No + red ✕ |
| `className` | string | `""` | |

**Appearance:** `w-[56px]`, `inline-flex items-center justify-between`. Label: `text-xs-strong font-demibold text-black` ("Yes" or "No"). Icon: 20px `ChecklistCircleIcon` with `[&_circle]:fill-emerald` (access) or `FailFilledIcon` with `[&_circle]:fill-stop` (no access). Both icons use `wrapFixed` — colour override is applied via Tailwind arbitrary variant on the `<circle>` element.

---

### PerformanceCard

Stat card — covers both Figma `PerformanceType` variants (node 15183-10742):

- `variant="percent"` (default) — pear card with a 68px progress ring + caption. Used for percentage KPIs. Two widths:
  - `size="default"` → 240px wide, 14px caption (18px line-height)
  - `size="small"` → 180px wide, 12px caption (14px line-height)
- `variant="count"` — 180×116 lime card with a big DemiBold number in forest + small caption. Used for the homepage "Roles info block".

```jsx
{/* Percent */}
<PerformanceCard progress={84} label="Of all interviewers assessed the full hiring criteria." />
<PerformanceCard progress={42} label="Of candidates passed the technical screening round." tooltip="Updated weekly" />

{/* Count */}
<PerformanceCard variant="count" count={24} label="Roles owned by you." />
<PerformanceCard variant="count" count={12} label="Candidates in review." tooltip="Awaiting your feedback" />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `variant` | `"percent"` \| `"count"` | `"percent"` | Figma `property1` |
| `size` | `"default"` \| `"small"` | `"default"` | Percent variant only. `small` → 180px wide + 12px caption; `default` → 240px wide + 14px caption |
| `tone` | `"positive"` \| `"negative"` | `"positive"` | Percent variant only. `negative` renders the progress arc in stop/red — use for risk metrics (e.g. "risky behaviours") |
| `progress` | number | `0` | 0–100 percentage (percent variant only) |
| `count` | number \| string | `0` | Big value shown (count variant only) |
| `label` | string | `""` | Caption below the value |
| `tooltip` | string | `""` | Info-icon tooltip text; omit to hide |
| `className` | string | `""` | |

**Appearance (percent):** `w-[240px] bg-pear border border-pistache rounded-[10px] p-[12px] flex flex-col gap-[16px]`. Top row: `ProgressBadge type="percentage" size={68}` on the left, `InfoIcon` at 20px on the right. Caption: `text-sm font-regular text-black leading-[18px]`.

**Appearance (count):** `w-[180px] h-[116px] bg-lime rounded-[10px] p-[12px] flex flex-col gap-[16px]` (no border). Top row: `text-h2 font-demibold text-forest leading-[48px]` number + 20px `InfoIcon`. Caption: `text-xs font-regular text-black leading-[14px]`.

**Tooltip:** `InfoIcon` is wrapped in `relative group`. The `Tooltip` component (`size="Big"`, `align="Center"`) fades in on hover using `opacity-0 group-hover:opacity-100`. Gap: 4px caret-to-icon → `bottom-[calc(100%-6px)]` (same `pb-[10px]` offset math as `IconActionButton`).

---

### PresentedByBadge

Light grey pill badge showing "Presented by:" above a partner company logo SVG.

```jsx
<PresentedByBadge logo="ericsson" />
<PresentedByBadge logo="accenture" />
<PresentedByBadge logo="avanade" />
<PresentedByBadge logo="cloudnova" />
<PresentedByBadge logo="equinix" />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `logo` | `"ericsson"` \| `"accenture"` \| `"avanade"` \| `"cloudnova"` \| `"equinix"` | `"ericsson"` | Partner logo to display |
| `className` | string | `""` | |

**Appearance:** `inline-flex flex-col items-start bg-black-5 rounded-[5px] px-[12px] py-[6px]`. Label: `text-xxs-strong font-demibold text-black whitespace-nowrap`. Logo SVG rendered at `height={24} width="auto"` (proportionally scaled from native 40px tall viewBox).

**SVG logos** live in `src/Icons/svg/other-company-logos/` — imported via `?react`. All logos are natively 40px tall; rendering at height 24 scales them proportionally.

---

### OnboardingChoice

Selectable choice card for onboarding and survey flows. Controlled component — manage `checked` and `selectedOption` in parent state.

```jsx
{/* Basic unchecked / checked */}
const [c1, setC1] = useState(false)
<OnboardingChoice label="My choice" checked={c1} onChange={() => setC1(true)} />

{/* With description */}
<OnboardingChoice label="My choice" description="More detail here." checked={c1} onChange={() => setC1(true)} />

{/* With sub-options (expand when checked) */}
const [c2, setC2] = useState(false)
const [opt, setOpt] = useState(null)
<OnboardingChoice
  label="My choice"
  checked={c2}
  onChange={() => setC2(true)}
  options={[
    { label: 'Sub-option A' },
    { label: 'Sub-option B', description: 'Extra detail' },
  ]}
  optionsLabel="Please select your choice"
  selectedOption={opt}
  onOptionChange={setOpt}
/>

{/* Small variant */}
<OnboardingChoice size="small" label="Compact choice" checked={c1} onChange={() => setC1(true)} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | string | `""` | Main choice label |
| `description` | string | `""` | Optional description below the label |
| `checked` | boolean | `false` | Controlled selected state |
| `onChange` | function | — | Called when card or radio is clicked |
| `size` | `"normal"` \| `"small"` | `"normal"` | See sizes below |
| `options` | `{ label, description? }[]` | `[]` | Sub-option items — only shown when checked |
| `optionsLabel` | string | `"Please select your choice"` | Heading above sub-options |
| `selectedOption` | number \| null | `null` | Index of selected sub-option |
| `onOptionChange` | function(index) | — | Called when a sub-option is clicked |
| `className` | string | `""` | |

**Sizes:**

| | Vertical padding | Label weight | Row gap |
|---|---|---|---|
| `normal` | `py-[24px]` | `font-demibold` | `gap-[10px]` |
| `small` | `py-[16px]` | `font-medium` | `gap-[8px]` |

**Border logic:**
- `checked` → `border-emerald`
- Unchecked + description → `border-black`
- Unchecked, no description → `border-black-75`

**Hover:** `hover:bg-pear` via CSS, only when unchecked. No JS prop needed.

**Sub-options:** rendered as a `RadioButton` + label row, with optional description below (flush with the radio button's left edge, not indented to label). Click propagation is stopped so clicking a sub-option doesn't re-fire `onChange` on the card.

---

### ContentMetaRow

Horizontal metadata row for content type cards. Displays content type icon + label, duration, sub-content count, points, and an optional BETA or AI badge in a single row with pipe separators.

```jsx
{/* Default — no badge */}
<ContentMetaRow type="learning-path" duration="6 hr 35 mins" count={7} />
<ContentMetaRow type="mission" duration="1 hr 45 mins" count={5} points={660} />
<ContentMetaRow type="course" duration="30 mins" points={90} />

{/* BETA badge */}
<ContentMetaRow type="learning-path" duration="6 hr 35 mins" count={7} badge="beta" />

{/* AI badge */}
<ContentMetaRow type="mission" duration="1 hr 45 mins" count={5} points={660} badge="ai" activities={4} />

{/* Compact — home-page practice block (Figma node 15729-2184) */}
<ContentMetaRow size="compact" type="learning-path" duration="1 hr 35 mins" badge="ai" activities="Activities" />
<ContentMetaRow size="compact" type="practice" duration="10 mins" />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `type` | `"learning-path"` \| `"mission"` \| `"course"` \| `"practice"` | `"learning-path"` | Determines icon, label, and sub-count label. `practice` renders just clock + duration (no type label) |
| `size` | `"normal"` \| `"compact"` | `"normal"` | `compact` shrinks the type icon to 12px, the type label to 12px Medium black-75, and tightens row gap to 8px — used on home-page block widgets |
| `duration` | string | `""` | e.g. `'6 hr 35 mins'` or `'30 mins'` |
| `count` | number | — | Mission count (learning-path) or course count (mission); omit for course |
| `points` | number | — | XP points shown for mission and course types |
| `badge` | `"none"` \| `"beta"` \| `"ai"` | `"none"` | Trailing indicator |
| `activities` | number \| string | — | Number → `"N Activities"`; string → literal label (e.g. `"Activities"`); omit → AI icon only |
| `className` | string | `""` | |

**Layout per type:**
- `learning-path`: `[LP icon] Learning path | [clock] duration | [mission icon] N missions | [badge?]`
- `mission`: `[mission icon] Mission | [clock] duration | [course icon] N courses | N points | [badge?]`
- `course`: `[course icon] Course | [clock] duration | N points | [badge?]`
- `practice`: `[clock] duration`

**Appearance (normal):** `flex items-center gap-[9px]`. Pipes are `w-px h-[15px] bg-black`. Type label: `text-sm font-demibold text-black-75 leading-[18px]`. Metadata: `text-xs font-medium text-black leading-[16px]`. Icons: type icon at 16px, sub-count icon and clock at 12px. BETA uses `BetaIcon`. AI uses `AiPoweredIcon` at 12px + activities text.

**Appearance (compact):** `gap-[8px]` and `gap-[8px]` between icon+label pairs; type icon at 12px; type label at `text-xs font-medium text-black-75 leading-[14px]`; metadata at `text-xs font-medium text-black leading-[14px]`.

---

### PresenterImageCircle

Circular presenter/speaker photo that zooms into the face from a wide 16:9 landscape source image, matching the Figma crop behaviour.

```jsx
<PresenterImageCircle size="big" src={presenterImg} alt="Debbie Danon" />
<PresenterImageCircle size="small" src={presenterImg} alt="Debbie Danon" />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `size` | `"big"` \| `"small"` | `"small"` | Big: 60px, no border. Small: 32px with white ring + shadow |
| `src` | string | — | Image URL (typically a wide landscape video frame) |
| `alt` | string | `""` | Alt text for accessibility |
| `className` | string | `""` | |

**Sizes:**
- `big` — 60px circle, no border
- `small` — 32px circle with `ring-2 ring-white` border + `shadow-[0_0_4px_rgba(0,0,0,0.15)]`

**Image cropping:** The source image is rendered ~3× wider than the circle with `max-w-none` (overrides Tailwind's `img { max-width: 100% }` reset) and positioned absolutely so the presenter's face is centred inside the clipped area. The image uses `translate(-50%, -62%)` from centre to aim at the upper-third face region typical of landscape video frames.

---

### FilterApply

Apply / Clear filter action flow. Represents the lifecycle of a filter action: apply → loading → clear, or apply-and-clear for combined actions. Reuses `Button` and `LoadSpinner` components internally.

```jsx
<FilterApply state="apply" onApply={handleApply} />
<FilterApply state="loading" />
<FilterApply state="clear" onClear={handleClear} />
<FilterApply state="apply-and-clear" onApply={handleApply} onClear={handleClear} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `state` | `"apply"` \| `"loading"` \| `"clear"` \| `"apply-and-clear"` | `"apply"` | Current filter lifecycle state |
| `onApply` | function | — | Called when Apply button is clicked |
| `onClear` | function | — | Called when Clear button is clicked |
| `className` | string | `""` | |

**States:**
- `apply` — single emerald primary "Apply" button (`Button variant="primary"`)
- `loading` — 14px `LoadSpinner` centred in a 42×83px container (matches Figma's 42px spinner frame with 33.33% inset)
- `clear` — single ocean-bordered "Clear" button (`Button variant="secondary" alt`)
- `apply-and-clear` — "Apply" + "Clear" buttons side by side with `gap-[24px]`

---

### Dropdown

Filter dropdown trigger (the pill button that opens a filter list). Four visual states driven by `open` and `count`. Reuses `AlertBadge` for the count pill and `DropdownArrowDownIcon`/`DropdownArrowUpIcon` for the chevron.

```jsx
<Dropdown label="Skills" open={false} onClick={toggle} />
<Dropdown label="Skills" open={true}  count={4} onClick={toggle} />  {/* emerald bg */}
<Dropdown label="Skills" open={false} count={4} onClick={toggle} />  {/* lime badge */}
<Dropdown label="Skills" open={true}  onClick={toggle} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | string | `"Skills"` | Trigger label |
| `open` | boolean | `false` | Controlled open state |
| `count` | number | `0` | Number of filters applied — `>0` triggers the selected visuals |
| `onClick` | function | — | Toggle handler |
| `className` | string | `""` | |

**States:**
- `open=false` + `count=0` — white bg + black border, chevron down
- `open=false` + `count>0` — white bg + black border, lime count badge (`AlertBadge`), chevron down
- `open=true`  + `count=0` — white bg + black border, chevron up
- `open=true`  + `count>0` — `bg-emerald` + white text, chevron up (no badge — emerald bg itself communicates selection)

Fixed 131px width, `rounded-[4px]`, `px-4 py-3`, `text-sm-strong font-demibold`. 18px chevron icon.

---

### DropdownList

Dropdown panel containing titled columns of checklist items. Typically rendered below a `Dropdown` trigger. Works as checkbox (multi-select) or radio (single-select) variant. Reuses `CheckItem` for each row.

```jsx
{/* Checkbox — multi-select */}
const [values, setValues] = useState([])
<DropdownList
  columns={[{ title: 'Skills', options: ['Coaching', 'Collaboration', 'Communication'] }]}
  value={values}
  onChange={setValues}
/>

{/* Radio — single-select */}
const [value, setValue] = useState('Coaching')
<DropdownList type="radio" columns={[{ title: 'Skills', options: [...] }]} value={value} onChange={setValue} />

{/* Multi-column */}
<DropdownList
  columns={[
    { title: 'Skills',  options: [...] },
    { title: 'Roles',   options: [...] },
    { title: 'Regions', options: [...] },
  ]}
  value={values}
  onChange={setValues}
/>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `columns` | `{ title: string, options: string[] }[]` | `[]` | Columns to render — 1 to 4 |
| `type` | `"checkbox"` \| `"radio"` | `"checkbox"` | Control type |
| `value` | `string[]` \| `string` | — | Checkbox: array of selected options; radio: single selected option |
| `onChange` | function | — | Checkbox: `(next: string[]) => void`; radio: `(next: string) => void` |
| `className` | string | `""` | |

**Appearance:** white bg, `border border-black rounded-[4px]`, `p-6` (24px), soft drop shadow `shadow-[0_0_10px_0_rgba(29,29,27,0.13)]`. Each column is a `flex-col gap-4` with a 14px DemiBold "Title" header above fixed 254px-wide checklist item rows. Columns are separated by `gap-6` (24px).

**Width hugs content** (`flex w-fit`) so the panel matches its column count exactly — 302px for 1 col, 580px for 2 cols, 858px for 3 cols, 1136px for 4 cols — rather than stretching to fill a parent flex container.

**Layout rules:**
- Max height: 386px
- Content extends from 1 column up to 4 columns max
- Scroll only applies after 4 columns are reached and content still overflows
- Scrollbar (using `Scrollbar` component) appears absolutely positioned on the right, 4px from the border stroke

**Option identity:** the `value` / `onChange` API uses the option string itself as the identifier. If the same option label appears in multiple columns (e.g. duplicated placeholder data in a showcase), selecting it in one column will visually select it in every column. In production, keep option labels unique across columns.

### UserRow

User list item row with avatar + name + email. Optional certified badge renders `CertifiedIcon` after the name. Hover state switches background to frost. Reuses `Avatar` and `CertifiedIcon`.

```jsx
<UserRow name="Stella Davids" email="stella.davids@socialtalent.com" />
<UserRow name="Stella Davids" email="stella.davids@socialtalent.com" certified />
<UserRow name="Stella Davids" email="stella.davids@socialtalent.com" onClick={() => {}} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `name` | string | `""` | Full name |
| `email` | string | `""` | Email address |
| `initials` | string | derived from name | 1–2 character fallback initials |
| `src` | string | — | Optional photo URL (renders photo avatar instead of initials) |
| `certified` | boolean | `false` | Shows emerald certified badge after the name |
| `onClick` | function | — | Row becomes a `<button>` when set |
| `className` | string | `""` | |

**Appearance:** `flex items-center gap-5 px-4 py-2 rounded-[4px]`, white bg, `hover:bg-frost`. When `onClick` is set, renders as a full-width button with `cursor-pointer`. Certified icon uses `[&_path:first-child]:fill-emerald` to override the hardcoded SVG fill.

### DropdownMenuItem

Single dropdown menu option item with three visual states: default (frost bg, black text), hover (emerald bg, white text via CSS hover), selected (ocean bg, white text).

```jsx
<DropdownMenuItem label="Option text" />
<DropdownMenuItem label="Option text" selected />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | string | `""` | Item text |
| `selected` | boolean | `false` | Selected state (ocean bg, white text) |
| `onClick` | function | — | Click handler |
| `className` | string | `""` | |

**Appearance:** `px-[9px] py-[13px] rounded-[2px]`, 12px DemiBold font, 14px line-height. Default: `bg-frost text-black`, hover: `bg-emerald text-white`, selected: `bg-ocean text-white`.

### DropdownMenu

Dropdown options panel wrapping `DropdownMenuItem` components in a bordered container. Width determined by longest item text unless overridden via className. Max height 386px with Scrollbar on overflow, 4px from border stroke.

```jsx
<DropdownMenu
  options={['Edit', 'Duplicate', 'Delete']}
  selected="Edit"
  onSelect={setSelected}
/>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `options` | `string[]` | `[]` | List of option labels |
| `selected` | string | — | Currently selected option (ocean bg highlight) |
| `onSelect` | function | — | Called with option label on click |
| `className` | string | `""` | |

**Appearance:** `bg-white border border-black rounded-[4px]`, 2px padding, 2px gap between items. Items stretch to full container width. Scrollbar appears when content exceeds 386px.

---

### SearchInput

Search text input with icon prefix and clear button. Width stays fixed whether or not the X button is visible.

```jsx
const [query, setQuery] = useState('')
<SearchInput value={query} onChange={setQuery} />
<SearchInput value={query} onChange={setQuery} placeholder="Search users" onClear={() => {}} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `value` | string | `""` | Controlled input value |
| `onChange` | function | — | `(nextValue: string) => void` |
| `onClear` | function | — | Called when clear button is clicked |
| `placeholder` | string | `"Search"` | Placeholder text |
| `className` | string | `""` | |

**Appearance:** `h-[42px] border border-black rounded-[5px]`, `pl-4 pr-[42px] py-2`, `SearchIcon` 16px prefix, `XIcon` 16px clear button (absolutely positioned, appears when value is non-empty). Placeholder: `text-black-75 font-demibold`. Input text: `text-sm-strong font-demibold text-black`. Right padding is always `pr-[42px]` to reserve space for the X and prevent width shift. Fixed 42px height matches `TextInput` single-line fields so search and text inputs align on the same baseline.

---

### TextInput

Text input field with optional label and hint text. Supports single-line input, multi-line textarea, and password modes.

```jsx
<TextInput value={text} onChange={setText} label="Label" hint="Hint text" />
<TextInput type="textarea" value={text} onChange={setText} maxHeight={300} />
<TextInput type="password" value={pw} onChange={setPw} label="Password" />
<TextInput value="" onChange={() => {}} disabled />
<TextInput value="" onChange={() => {}} error hint="This field is required" />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `type` | `'text'` \| `'textarea'` \| `'password'` | `'text'` | Input variant |
| `value` | string | `""` | Controlled value |
| `onChange` | function | — | `(nextValue: string) => void` |
| `placeholder` | string | `"Enter Text Here"` | Placeholder text |
| `label` | string | `""` | Label above field (16px medium) |
| `hint` | string | `""` | Hint text below field (12px regular); turns red when `error` is true |
| `error` | boolean | `false` | Error state — hint text turns `text-stop` (red) for validation errors |
| `disabled` | boolean | `false` | Grey bg (`black-5`) + muted border (`black-75`) |
| `minHeight` | number | `120` | Textarea minimum height in px |
| `maxHeight` | number | — | Textarea max height — enables scroll with `Scrollbar` component |
| `className` | string | `""` | |

**Appearance:** `w-[628px]`, `border border-black`, subtle shadow `shadow-[0_1px_2px_0_rgba(16,24,40,0.05)]`. Single-line: `h-[42px] rounded-[4px]`. Textarea: `min-h-[120px] rounded-[8px]`.

**Font weights (per Figma node 4799-1300):**

| Field type | Value text | Placeholder |
|---|---|---|
| Single-line (`text` / `password`) | `font-demibold` 14/18 | `font-demibold` 14/18 |
| Multi-line (`textarea`) | `font-regular` 14/18 | `font-regular` 14/18 |

Both variants use `text-black` for entered value, `text-black-50` for placeholder, and `text-black-75` when `disabled`.

**Password:** When hidden, renders custom `●` characters (10px, 4px letter-spacing, `text-black-75`) instead of browser default dots, matching Figma spec. `HideIcon`/`ShowIcon` toggle at 16px.

**Textarea with scroll:** When `maxHeight` is set and content overflows, the `Scrollbar` component appears on the right side inside the border.

---

### DateInput

Date input field with calendar icon for DD.MM.YYYY format dates.

```jsx
<DateInput value="" onChange={setDate} />
<DateInput value="12.12.2022" onChange={setDate} />
<DateInput value="" onChange={setDate} disabled />
<DateInput value="" onChange={setDate} error hint="Please enter a date" />
<DateInput value="" onChange={setDate} label="Label" hint="Hint text" />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `value` | string | `""` | Controlled date string |
| `onChange` | function | — | `(nextValue: string) => void` |
| `placeholder` | string | `"__.__.____"` | Placeholder text |
| `label` | string | `""` | Label above field |
| `hint` | string | `""` | Hint text below; turns red when `error` is true |
| `error` | boolean | `false` | Red border + red hint text |
| `disabled` | boolean | `false` | Grey bg, no calendar icon |
| `onCalendarClick` | function | — | Called when calendar icon is clicked |
| `className` | string | `""` | |

**Appearance:** `w-[320px] h-[40px]`, `border border-black rounded-[4px]`, subtle shadow. `CalenderIcon` 20px on right side. Disabled: `bg-black-5 border-black-5`, no icon. Error: `border-stop` (red), hint turns red.

---

### CalendarDate

Single calendar date cell with multiple visual states. 54×44px outer cell with 50×44px inner content area.

```jsx
<CalendarDate day={15} />
<CalendarDate day={15} today />
<CalendarDate day={7} selected />
<CalendarDate day={29} outside />
<CalendarDate day={3} disabled />
<CalendarDate day={1} onClick={() => {}} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `day` | number | `1` | Day number to display |
| `selected` | boolean | `false` | Emerald bg, white text |
| `today` | boolean | `false` | White bg with 2px emerald border, black text |
| `disabled` | boolean | `false` | No bg, muted text, 20px horizontal strikethrough |
| `outside` | boolean | `false` | Black-2.5 bg, black-75 text (previous/next month days) |
| `inRange` | boolean | `false` | Date sits between the start/end of a selected range — pastel bg, black-75 text (used by `DateRangePopup`). Ignored when `selected` |
| `onClick` | function | — | Makes cell interactive (renders as `<button>`) |
| `className` | string | `""` | |

**States** (Figma 5813:7555): regular = `bg-white text-black`; today = `bg-white border-2 border-emerald text-black`; selected = `bg-emerald text-white`; outside = `bg-black-2-5 text-black-75`; disabled = `bg-transparent text-black-75` + 20×3px `bg-black-75 rounded-full` horizontal strikethrough. Interactive basic cells get `hover:bg-pastel hover:text-black-75`; interactive today cells get `hover:bg-pastel hover:border-emerald hover:text-black` (keeps the emerald border + black text on hover).

---

### CalendarDayOfWeek

Day-of-week header row for the calendar grid. Displays 7 day abbreviations matching `CalendarDate` cell dimensions.

```jsx
<CalendarDayOfWeek />
<CalendarDayOfWeek weekStartsOn="sunday" />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `weekStartsOn` | `"monday"` \| `"sunday"` | `"monday"` | First day of week |
| `className` | string | `""` | |

**Appearance:** `flex` row of 7 cells, each `w-[54px] h-[44px]`, `text-h4 font-demibold text-emerald text-center`.

---

### CalendarMonthButton

Month selector trigger for the calendar header. Displays month name (abbreviated per Figma spec) with a small lime filled triangle indicator.

```jsx
<CalendarMonthButton month="January" />         {/* renders "Jan" */}
<CalendarMonthButton month="April" active />    {/* renders "April" */}
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `month` | string | `"January"` | Full month name — rendered as abbreviation (see below) |
| `active` | boolean | `false` | Open state — lime border + up triangle |
| `onClick` | function | — | |
| `className` | string | `""` | |

**Label abbreviations:** `January → Jan`, `February → Feb`, `March → Mar`, `April → April`, `May → May`, `June → Jun`, `July → Jul`, `August → Aug`, `September → Sep`, `October → Oct`, `November → Nov`, `December → Dec`. Unknown strings pass through unchanged.

**Appearance:** `bg-white px-[12px] py-[10px] rounded-[4px]`, `text-h3 font-demibold text-black`. Always renders a 2px border (`border-transparent` when closed, `border-lime` when active) so dimensions stay identical between states and no layout shift occurs on open. Triangle indicator: 8×8px SVG with a rounded filled triangle (`#97F881`) — down at baseline (normal) or up at top (active). Active state also adds a soft shadow.

---

### CalendarYearButton

Year selector trigger for the calendar header. Same visual pattern as CalendarMonthButton but displays a year.

```jsx
<CalendarYearButton year="2024" />
<CalendarYearButton year="2024" active />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `year` | string \| number | `"2024"` | Year value |
| `active` | boolean | `false` | Open state — lime border + up triangle |
| `onClick` | function | — | |
| `className` | string | `""` | |

**Appearance:** Identical to CalendarMonthButton — same sizing, typography, triangle indicator, and active border. Also uses a permanent 2px border (transparent → lime on active) to prevent layout shift when opened.

---

### CalendarDropdownItem

Selectable month or year option row in a calendar dropdown. 112×32px with left-aligned DemiBold text.

```jsx
<CalendarDropdownItem label="January" />
<CalendarDropdownItem label="April" selected />
<CalendarDropdownItem label="2024" selected />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | string | `"January"` | Display text (month name or year) |
| `selected` | boolean | `false` | Emerald text |
| `onClick` | function | — | |
| `className` | string | `""` | |

**States:** default = `text-black-75`, `hover:bg-frost`; selected = `text-emerald`, no hover bg. `text-accent font-demibold`, `pl-[4px]`, `rounded-[4px]`.

---

### CalendarDropdown

Scrollable month or year picker dropdown panel. 140×200px with a vertical scrollbar. Wraps CalendarDropdownItem rows.

```jsx
<CalendarDropdown
  items={['January', 'February', ..., 'December']}
  selected="April"
  onSelect={setMonth}
/>
<CalendarDropdown
  items={['2011', '2012', ..., '2024']}
  selected="2024"
  onSelect={setYear}
/>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `items` | string[] | `[]` | List of labels (months or years) |
| `selected` | string | `""` | Currently selected label (emerald text) |
| `onSelect` | function | — | Called with selected label |
| `className` | string | `""` | |

**Appearance:** `w-[140px] h-[200px] bg-white rounded-[6px]`, drop shadow `shadow-[0_0_10px_0_rgba(29,29,27,0.13)]`. Content area: `pl-[14px] pt-[7px]`, scrollable. Scrollbar: 4px wide, 186px tall, positioned 4px from right edge. Reuses `Scrollbar` component with dynamic `thumbRatio` and `scrollProgress`.

---

### CalendarHeader

Calendar top bar: prev arrow + Month/Year triggers + next arrow. Assembles `CalendarMonthButton` + `CalendarYearButton` between two 44px `RoundFilledButton` (moveLeft/moveRight). Three states mirror the Figma variants.

```jsx
<CalendarHeader month="January" year="2024" onPrev={...} onNext={...} />
<CalendarHeader month="January" year="2024" state="beginning" />  {/* left arrow hidden */}
<CalendarHeader month="January" year="2024" state="end" />        {/* right arrow hidden */}
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `month` | string | `"January"` | Full month name — rendered abbreviated via `CalendarMonthButton` |
| `year` | string \| number | `"2024"` | Year value |
| `monthActive` | boolean | `false` | Lime border on month trigger (picker open) |
| `yearActive` | boolean | `false` | Lime border on year trigger (picker open) |
| `onMonthClick` | function | — | Month trigger click |
| `onYearClick` | function | — | Year trigger click |
| `onPrev` | function | — | Previous arrow click |
| `onNext` | function | — | Next arrow click |
| `state` | `"default"` \| `"beginning"` \| `"end"` | `"default"` | `beginning` hides left arrow; `end` hides right arrow (both kept in layout via `opacity-0 pointer-events-none` so width stays stable) |
| `children` | ReactNode | — | Optional slot rendered inside the `relative` Month/Year wrapper — use to anchor absolute-positioned dropdown panels |
| `className` | string | `""` | |

**Appearance:** `flex items-center justify-between w-[378px]` — arrows anchored to the edges, Month/Year group centred. Width matches the 378px dates grid below for visual alignment.

---

### Calendar

Fully functional month/year date picker that assembles all calendar sub-components. Controlled or uncontrolled.

```jsx
const [date, setDate] = useState(null)
<Calendar value={date} onChange={setDate} />
<Calendar defaultValue={new Date()} onChange={handleChange} weekStartsOn="sunday" />
<Calendar minYear={2000} maxYear={2030} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `value` | Date \| null | — | Controlled selected date |
| `defaultValue` | Date \| null | `null` | Initial date when uncontrolled |
| `onChange` | function | — | `(date: Date) => void` |
| `weekStartsOn` | `"monday"` \| `"sunday"` | `"monday"` | First day of week |
| `minYear` | number | `currentYear - 10` | Lower bound for year dropdown |
| `maxYear` | number | `currentYear + 10` | Upper bound for year dropdown |
| `className` | string | `""` | |

**Features:**
- Prev/Next arrow navigation (wraps across year boundaries)
- Month dropdown (opens `CalendarDropdown` anchored under the month button)
- Year dropdown (opens `CalendarDropdown` anchored under the year button, spanning `minYear..maxYear`)
- Click-outside closes any open dropdown
- 6-row (42-cell) grid — leading days from prev month + trailing days from next month rendered as `outside`
- "Today" highlighted with emerald border (current month only)
- Selected date filled emerald + white text

**Appearance:** `bg-white rounded-[20px] p-[24px]`, Figma "Drop 1" shadow `shadow-[0_0_10px_0_rgba(29,29,27,0.13)]`. Content: `flex flex-col gap-[12px]` with `CalendarHeader`, `CalendarDayOfWeek`, and a 378px (7×54px) flex-wrap dates grid with `gap-y-[4px]`.

---

### DatePicker

`DateInput` + `Calendar` popover combo. Clicking the field opens a Calendar popup positioned exactly 24px to the right of the field row, with its bottom edge aligned to the field's bottom edge. Selecting a date closes the popup and populates the field with `DD.MM.YYYY`.

```jsx
const [value, setValue] = useState('')
<DatePicker value={value} onChange={setValue} label="Start date" />
<DatePicker defaultValue="12.12.2022" onChange={(str, date) => ...} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `value` | string | — | Controlled `DD.MM.YYYY` string |
| `defaultValue` | string | `""` | Initial value when uncontrolled |
| `onChange` | function | — | `(nextValue: string, date: Date \| null) => void` — `date` is the parsed Date when valid, else `null` |
| `label` | string | `""` | Forwarded to `DateInput` |
| `hint` | string | `""` | Forwarded to `DateInput` |
| `error` | boolean | `false` | Forwarded to `DateInput` |
| `disabled` | boolean | `false` | Forwarded to `DateInput` and disables popup |
| `placeholder` | string | `"__.__.____"` | Forwarded to `DateInput` |
| `className` | string | `""` | Applied to the outer wrapper |

**Behaviour:**
- Click the field (or its calendar icon) → popup opens
- Click a date → popup closes, field populates with `DD.MM.YYYY`
- Click outside or press Escape → popup closes without change
- Manual typing still works; if the typed string parses as a valid `DD.MM.YYYY` date, the Calendar pre-highlights it on next open

**Positioning:** Uses `useLayoutEffect` to measure the field row (the `<input>`'s parent `<div>`, not the outer wrapper which includes label/hint) via `getBoundingClientRect` — then positions the Calendar with inline `left` and `top` styles so the popup sits exactly 24px to the right of the field's right edge and its bottom aligns with the field's bottom edge regardless of label/hint presence.

**Date parsing:** Strict `DD.MM.YYYY` regex with validity check (rejects e.g. `31.02.2024`). Uncontrolled state is maintained internally when `value` is not supplied.

---

### LoginInput

Floating-label input used on login and sign-up pages. 350×40px bordered box (47px tall including the floating-label overhang). The `label` prop doubles as the placeholder: it sits inside the field at 16px Medium (`black-75`) when empty/unfocused, and animates up to sit on the top border at 10px Medium (`black`) with a white background "cutting" the border line when focused or filled.

```jsx
{/* Text field (First/Last name) */}
<LoginInput label="First Name" value={first} onChange={setFirst} />

{/* Email */}
<LoginInput label="Email" type="email" value={email} onChange={setEmail} />

{/* Password with hide/show eye toggle */}
<LoginInput label="Password" type="password" value={pw} onChange={setPw} />

{/* Error state — hint renders below in red */}
<LoginInput label="First Name" value="Deanna" onChange={...} error hint="Incorrect First Name" />

{/* Rich hint (e.g. account-exists flow) — hint accepts ReactNode */}
<LoginInput
  label="Email" type="email" value={email} onChange={setEmail} error
  hint={<><span className="text-stop">This email is already linked to an account. </span><span>Click </span><a href="#" className="text-link underline">here</a><span> to log in.</span></>}
/>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | string | — | **Required.** Floats when focused/filled, else shown as placeholder |
| `type` | `"text"` \| `"email"` \| `"password"` | `"text"` | `password` adds a hide/show eye toggle and native masking |
| `value` | string | — | Controlled value |
| `defaultValue` | string | `""` | Initial value when uncontrolled |
| `onChange` | function | — | `(nextValue: string) => void` |
| `error` | boolean | `false` | Renders `hint` in red (`text-stop`) |
| `hint` | ReactNode | `""` | Message below the field — string or JSX for inline links |
| `name` | string | — | HTML input name |
| `autoComplete` | string | — | Forwarded to input |
| `id` | string | auto | Auto-generated when omitted; ties `<label htmlFor>` and `aria-describedby` to the input |
| `className` | string | `""` | |

**Appearance:**
- Field box: `w-[350px] h-[40px]` at `top-[7px]`, `border border-black rounded-[4px] bg-white`, 18px horizontal inset for text and floating label anchor
- Placeholder label: `top-[17px] left-[18px] text-[16px] leading-[20px] font-medium text-black-75`
- Floating label: `top-0 left-[18px] px-[4px] bg-white text-[10px] leading-[14px] font-medium text-black` — the `px-[4px]` + white bg creates the border-notch effect
- Value text: `text-[16px] leading-[20px] font-medium text-black`
- Password type pads right by `pr-[28px]` to clear the 16px eye toggle (positioned `right-[20px]` centred vertically)
- Hint: `mt-[2px] ml-[18px] text-[10px] leading-[14px] font-medium`, black or `text-stop` when `error`

**Password toggle:** Uses `HideIcon` (when visible state = masked) and `ShowIcon` (when revealed). `tabIndex={-1}` keeps Tab focus on the input. Internally toggles the input's `type` between `password` and `text`.

**No disabled state** — login/sign-up flows don't use disabled inputs.

**Controlled or uncontrolled** — pass `value`/`onChange` for controlled mode, or let it manage state via `defaultValue`. Uses `useState` internally when uncontrolled.

**Accessibility:** auto-generated `id`, `aria-invalid` on error, `aria-describedby` ties hint to input, native `<label htmlFor>` for click-to-focus.

---

### Popup

Modal confirmation / informational popup window. 732px wide white card with optional icon, CTA row, and "don't show again" checkbox. Lives in the **Pop-ups** tab.

```jsx
{/* Minimal */}
<Popup title="Are you sure?" onClose={close}>Body text</Popup>

{/* Full — icon + Cancel/CTA + don't-show checkbox */}
<Popup
  title="Delete this item?"
  icon={<LearningPathIcon size={56} />}
  showCancel
  cancelLabel="Cancel"
  ctaLabel="Delete"
  onCancel={close}
  onConfirm={handleDelete}
  showDontShowAgain
  dontShowChecked={dontShow}
  onDontShowChange={setDontShow}
  onClose={close}
>
  Lorem ipsum dolor sit amet…
</Popup>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` | string | `"Title goes here"` | DemiBold 18px, centred, 519px wide |
| `children` | ReactNode | — | Body copy under the title (Regular 14px, left-aligned, 519px wide, `whitespace-pre-wrap`) |
| `icon` | ReactNode | — | Optional 56px icon — pass any icon element (e.g. `<LearningPathIcon size={56} />`) |
| `showCancel` | boolean | `false` | Render Cancel + primary CTA row |
| `cancelLabel` | string | `"Cancel"` | Cancel button label |
| `ctaLabel` | string | `"CTA goes here"` | Primary CTA label (auto-paired with `ArrowRightIcon`) |
| `onCancel` | function | — | Cancel button handler |
| `onConfirm` | function | — | Primary CTA handler |
| `showDontShowAgain` | boolean | `false` | Render the "Don't display this message again" checkbox |
| `dontShowChecked` | boolean | — | Controlled checkbox state (omit for uncontrolled) |
| `onDontShowChange` | function | — | `(checked: boolean) => void` |
| `dontShowLabel` | string | `"Don't display this message again"` | Override checkbox label |
| `onClose` | function | — | × button handler |
| `className` | string | `""` | |

**Appearance:** `w-[732px] bg-white rounded-[10px]`, soft 20px diffuse shadow `shadow-[0px_0px_20px_0px_rgba(0,0,0,0.24)]`, asymmetric padding `pt-[33px] pl-[108px] pr-[29px] pb-[56px]` per Figma. Top-right `XIcon` (24px) is always rendered. Cancel button: `bg-white border border-ocean text-ocean → hover:bg-pear`. CTA button: `bg-emerald text-white → hover:bg-leaf` with built-in `ArrowRightIcon` (16px). Reuses `Checkbox`, `XIcon`, `ArrowRightIcon`.

**Spacing rules:** Gap between text block and CTAs row: 16px when icon present, 60px otherwise. Gap above the don't-show checkbox: 16px when icon present, 40px otherwise.

**Accessibility:** `role="dialog"` + `aria-modal="true"` + `aria-label={title}` on the card; `aria-label="Close"` on the X button.

---

### Message

Toast-style status / notification banner card. Four colour types × three trailing-action variants. Lives in the **Pop-ups** tab.

```jsx
{/* Default — no trailing action */}
<Message type="success" onClose={dismiss}>Your changes have been saved.</Message>
<Message type="info"    onClose={dismiss}>New release notes are available.</Message>
<Message type="warning" onClose={dismiss}>Your session expires in 5 minutes.</Message>
<Message type="error"   onClose={dismiss}>Something went wrong.</Message>

{/* With "More info" link */}
<Message type="error" action="moreInfo" href="/help" onClose={dismiss}>
  Upload failed.
</Message>

{/* With undo / retry CTA */}
<Message type="success" action="undo" actionLabel="Undo changes" onAction={undo} onClose={dismiss}>
  Item deleted.
</Message>
<Message type="error" action="undo" actionLabel="Retry again" onAction={retry} onClose={dismiss}>
  Network error.
</Message>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `type` | `"success"` \| `"info"` \| `"warning"` \| `"error"` | `"success"` | Drives border colour + icon shape/colour |
| `title` | string | derived from `type` | Defaults: "Success!" / "Information!" / "Information!" / "Notification!" |
| `children` | ReactNode | — | Body message text (16px Medium) |
| `action` | `"none"` \| `"moreInfo"` \| `"undo"` | `"none"` | Trailing action variant |
| `href` | string | `"#"` | Destination for `"moreInfo"` link (opens in new tab when external) |
| `actionLabel` | string | `"Undo changes"` | Label for the `"undo"` CTA button (e.g. "Undo changes", "Retry again") |
| `onAction` | function | — | Click handler for the `"undo"` CTA |
| `onClose` | function | — | × button handler |
| `className` | string | `""` | |

**Appearance:** Fixed `w-[748px]`, `flex items-center justify-between gap-[40px]`, `bg-white rounded-[10px]` with a 1px coloured border, "Drop 1" shadow `shadow-[0px_0px_10px_0px_rgba(29,29,27,0.13)]`, padding `px-[60px] py-[32px]`. Inner row has `gap-[32px]` between icon, text block, and trailing action. Title `text-h3` DemiBold (24/29.3), body `text-accent` Medium (16/20). Text block fixed at 388px (321px when `action="undo"`).

**Border + icon mapping:**

| `type` | Border | Icon |
|---|---|---|
| `success` | `border-emerald` | `ChecklistCircleIcon` + `[&_circle]:fill-emerald` |
| `info` | `border-link` | `InfoFilledIcon` + `[&_circle]:fill-link` |
| `warning` | `border-warning` | `WarningIcon` + `[&_path:first-child]:fill-warning` |
| `error` | `border-stop` | `WarningIcon` + `[&_path:first-child]:fill-stop` |

Reuses `ChecklistCircleIcon`, `InfoFilledIcon`, `WarningIcon`, `XIcon`, `ResetIcon` (mirrored via `-scale-x-100` for the undo button) — no parallel icon assets ship with this component.

**Trailing actions:**
- `moreInfo` — underlined `text-accent font-demibold` link "More info" (16/20)
- `undo` — outlined CTA: `bg-white border border-ocean rounded-[4px] px-[16px] py-[8px] text-xs-strong font-demibold text-ocean hover:bg-pear` + 12px mirrored `ResetIcon`

**Accessibility:** `role="alert"` for `warning`/`error`, `role="status"` for `success`/`info`. `aria-label="Close"` on the X button.

---

### DateRangePopup

Custom date range picker popup used for report / analytics date filtering. 954×709 white card with a read-only **From / To** display on the left and a range-aware month calendar on the right, plus Cancel + "Apply date range" CTAs.

```jsx
const [range, setRange] = useState({ start: null, end: null })

<DateRangePopup
  value={range}
  onChange={setRange}
  onApply={(r) => applyFilter(r)}
  onCancel={() => setRange({ start: null, end: null })}
  onClose={closeModal}
/>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `value` | `{ start: Date \| null, end: Date \| null }` | — | Controlled range |
| `defaultValue` | `{ start, end }` | `{ start: null, end: null }` | Initial range when uncontrolled |
| `onChange` | function | — | `(range) => void` — fires on every calendar click |
| `onApply` | function | — | `(range) => void` — fires when "Apply date range" is clicked |
| `onCancel` | function | — | Cancel button handler |
| `onClose` | function | — | × button handler |
| `minYear` | number | `currentYear - 10` | Year dropdown lower bound |
| `maxYear` | number | `currentYear + 10` | Year dropdown upper bound |
| `weekStartsOn` | `"monday"` \| `"sunday"` | `"monday"` | First day of week |
| `className` | string | `""` | |

**Selection flow:** first click sets `start` (clears `end`); second click sets `end` if it falls after `start`, otherwise it becomes the new `start`; clicking after both are set begins a fresh range.

**Calendar range rendering:** uses the existing `CalendarHeader` / `CalendarDayOfWeek` / `CalendarDate` primitives. Start + end cells use `selected` (emerald bg, white text); dates between them use the new `inRange` prop on `CalendarDate` (pastel bg, black-75 text). Outside-month days remain non-interactive.

**From / To display fields** are read-only 160×42px bordered boxes rendering the picked range in `DD/MM/YYYY` format (matching the Figma spec).

**Accessibility:** `role="dialog"` + `aria-modal="true"` + `aria-label="Custom date range"` on the card; `aria-label="Close"` on the × button.

---

### Launch-interview content blocks

Four content-stage components that compose into the forthcoming Launch-interview popup. Each is a self-contained 390px-wide block that the parent popup swaps between as the user progresses through the flow (pick a method → pick a round → pick or add a candidate). Designed to be used individually or inside a single popup shell.

**Shared conventions:**
- All blocks are `w-[390px]` with vertical flex layouts.
- The small back button (used in Round + Add-candidate) is a 30×30 white/ocean-border square with a 12px `ArrowLeftIcon`.
- The emerald row CTA (used for Rounds + picked candidates) is a full-width pill with left-aligned `text-xs-strong font-demibold text-white` label + trailing `ArrowRightIcon` (16px).
- The outlined "Add candidate" CTA (list / search / selected / empty variants) pairs with a filled variant in the Add-candidate form.

---

#### InterviewMethodBlock

"Where to do interview" stage. Instruction line + 3 bordered method rows.

```jsx
<InterviewMethodBlock onSelect={(id) => navigate(id)} />

{/* Custom methods list */}
<InterviewMethodBlock
  prompt="Choose a platform"
  methods={[
    { id: 'teams', label: 'Microsoft teams', icon: <MicrosoftTeamsLogo size={24} />, trailing: 'external' },
    { id: 'zoom',  label: 'Zoom',            icon: <ZoomLogo size={24} />,           trailing: 'external' },
    { id: 'in-person', label: 'In person interview', icon: <StIcon size={24} className="text-emerald" />, trailing: 'arrow' },
  ]}
  onSelect={setMethod}
/>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `prompt` | string | Figma instruction | Centred 14px Regular intro line |
| `methods` | `Method[]` | Default Teams / Zoom / In-person | Each: `{ id, label, icon, trailing, onClick? }`; `trailing` is `'external'` (default) or `'arrow'` |
| `onSelect` | function | — | `(id) => void` |
| `className` | string | `""` | |

**Appearance:** each row is `border border-black rounded-[5px] bg-white px-[20px] py-[16px] hover:bg-frost`; 20px gap between icon and label; trailing icon is `OpenInNewWindowIcon` (external links) or `ArrowRightIcon` (in-person / internal flow).

---

#### InterviewRoundBlock

"Round" stage. Back button + stack of emerald round CTAs.

```jsx
<InterviewRoundBlock onBack={goBack} onSelect={(id) => setRound(id)} />

{/* Custom list */}
<InterviewRoundBlock
  rounds={[
    { id: 'r1', label: 'Round 1 — Intro' },
    { id: 'r2', label: 'Round 2 — Technical' },
  ]}
  onBack={goBack}
  onSelect={setRound}
/>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `rounds` | `{ id, label, onClick? }[]` | 3 default rounds | Renders one emerald pill per item |
| `onBack` | function | — | Back-button click |
| `onSelect` | function | — | `(id) => void` |
| `className` | string | `""` | |

---

#### InterviewCandidateBlock

"Candidate" stage — a single component that covers all four states of candidate selection via the `variant` prop.

```jsx
{/* List — just a few picks */}
<InterviewCandidateBlock
  variant="list"
  candidates={[{ id: '1', label: 'Ethan Sunburst' }, { id: '2', label: 'Maya Moonbeam' }]}
  onSelect={pickCandidate}
  onAdd={openAddForm}
/>

{/* Search — long list + search bar + custom Scrollbar */}
<InterviewCandidateBlock
  variant="search"
  candidates={allCandidates}
  searchValue={query}
  onSearchChange={setQuery}
  onSearchClear={() => setQuery('')}
  onSearchSubmit={runSearch}
  onSelect={pickCandidate}
  onAdd={openAddForm}
/>

{/* Selected — single result from a prior search */}
<InterviewCandidateBlock
  variant="selected"
  candidates={[{ id: 'e', label: 'Ethan Moonshine' }]}
  searchValue="Ethan Moonshine"
  onSearchChange={setQuery}
  onSearchClear={clearSelection}
  onSelect={pickCandidate}
  onAdd={openAddForm}
/>

{/* Empty — no candidates yet */}
<InterviewCandidateBlock variant="empty" onAdd={openAddForm} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `variant` | `"list"` \| `"search"` \| `"selected"` \| `"empty"` | `"list"` | Drives which sub-layout renders |
| `candidates` | `{ id, label, onClick? }[]` | `[]` | For `selected` only the first item is rendered as the result row |
| `onSelect` | function | — | `(id) => void` |
| `onAdd` | function | — | Outlined "Add candidate" CTA click |
| `searchValue` | string | `""` | `search` / `selected` variants |
| `onSearchChange` | function | — | `(next: string) => void` |
| `onSearchSubmit` | function | — | Side "Search" button click |
| `onSearchClear` | function | — | X button inside `SearchInput` |
| `searchPlaceholder` | string | `"Search for a candidate"` | |
| `title` | string | `"Please select candidate"` | `selected` variant only |
| `emptyMessage` | string | `"Please add a candidate to continue"` | `empty` variant only |
| `className` | string | `""` | |

**Notes:**
- Reuses `SearchInput` for the search field (forced to `w-[279px]`).
- The `search` variant wraps the list in a 208px viewport and renders the platform `Scrollbar` overlay on the right when content overflows — mirroring the `TextInput` textarea scroll pattern.

---

#### InterviewAddCandidateBlock

"Add candidate" form stage. Back button + name + profile-link inputs + filled emerald CTA.

```jsx
{/* Uncontrolled — internal state */}
<InterviewAddCandidateBlock onBack={goBack} onAdd={({ name, link }) => save(name, link)} />

{/* Controlled */}
<InterviewAddCandidateBlock
  name={name} onNameChange={setName}
  link={link} onLinkChange={setLink}
  onBack={goBack}
  onAdd={submit}
/>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `name` | string | uncontrolled | Controlled value of the Candidate field |
| `onNameChange` | function | — | `(next: string) => void` |
| `link` | string | uncontrolled | Controlled value of the profile-link field |
| `onLinkChange` | function | — | `(next: string) => void` |
| `namePlaceholder` | string | `"Ex (Anna Brightlight)"` | |
| `linkPlaceholder` | string | Figma LinkedIn example | |
| `nameLabel` | string | `"Candidate"` | |
| `linkLabel` | string | `"Link to ATS profile, CV, Linkedin profile (Optional)"` | |
| `onBack` | function | — | Back-button click |
| `onAdd` | function | — | `({ name, link }) => void` on CTA click |
| `className` | string | `""` | |

**Note:** the inputs here are inlined (12px Medium label + 42px bordered 14px DemiBold field) rather than reusing `TextInput`, whose 16px label would unbalance the compact 390px-wide block.

---

### LaunchInterviewPopup

Modal shell for the launch-interview flow. 732px white card with a 56px icon + centred title header + top-right close button. The body slot is a swap-point — pass whichever `Interview*Block` matches the current stage.

```jsx
const [stage, setStage] = useState('method')

{stage === 'method' && (
  <LaunchInterviewPopup title="Launch interview" onClose={close}>
    <InterviewMethodBlock onSelect={(id) => setStage('candidate')} />
  </LaunchInterviewPopup>
)}

{stage === 'candidate' && (
  <LaunchInterviewPopup title="Select candidate" onClose={close}>
    <InterviewCandidateBlock
      variant="list"
      candidates={candidates}
      onSelect={(id) => setStage('round')}
      onAdd={() => setStage('add')}
    />
  </LaunchInterviewPopup>
)}

{stage === 'round' && (
  <LaunchInterviewPopup title="Select round" onClose={close}>
    <InterviewRoundBlock onBack={() => setStage('candidate')} onSelect={launch} />
  </LaunchInterviewPopup>
)}

{/* Custom icon override */}
<LaunchInterviewPopup title="Add candidate" icon={<UserIcon size={56} />} onClose={close}>
  <InterviewAddCandidateBlock onBack={back} onAdd={save} />
</LaunchInterviewPopup>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` | string | — | **Required.** Centred 18px DemiBold heading inside a 519px text block |
| `icon` | ReactNode | `<InterviewingIcon size={56} />` | 56px icon rendered above the title |
| `children` | ReactNode | — | The current stage body (pass an `Interview*Block` or custom JSX) |
| `onClose` | function | — | × button handler |
| `className` | string | `""` | |

**Appearance:** `w-[732px] bg-white rounded-[10px]`, `shadow-[0px_0px_20px_0px_rgba(0,0,0,0.24)]`, symmetric padding `pt-[33px] px-[56px] pb-[56px]` (X is absolutely positioned at `top-[33px] right-[29px]`, matching the existing `Popup` convention). Inner layout is `flex flex-col items-center gap-[40px]` → header column (icon + title with `gap-[16px]`) followed by the body.

**New icon:** adds `InterviewingIcon` to the icon library — the speech bubble with 3 inline dots rendered at the top of the popup.

**Accessibility:** `role="dialog"` + `aria-modal="true"` + `aria-label={title}` on the card; `aria-label="Close"` on the × button.

---

### SidebarOption

Menu row used inside the app sidebar. Two shape variants covering the full Figma matrix (node 4799-3366) across three states (default / hover / selected).

```jsx
{/* Menu — icon + label, optional dropdown chevron */}
<SidebarOption label="Organisation" dropdown />
<SidebarOption label="Organisation" dropdown selected />
<SidebarOption label="Organisation" icon={<TeamIcon size={16} />} />

{/* AI chat — compact row with trailing delete/add */}
<SidebarOption variant="aiChat" label="Organisation" action="delete" />
<SidebarOption variant="aiChat" label="New chat"     action="add" selected />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | string | `"Organisation"` | Row label |
| `icon` | ReactNode | `<OrganisationIcon size={16} />` | Leading icon — only rendered when `variant="menu"` |
| `variant` | `"menu"` \| `"aiChat"` | `"menu"` | See sizing table below |
| `dropdown` | boolean | `false` | `"menu"` only — shows a 13px chevron on the right |
| `open` | boolean | `false` | When `dropdown` is true, flips the chevron up (expanded) vs. down (collapsed). Used inside `SidebarSection` |
| `action` | `"none"` \| `"delete"` \| `"add"` | `"none"` | `"aiChat"` only — trailing 16px action icon (`EraseIcon` / `AddIcon`). Hidden at rest, fades in on hover via `group-hover:opacity-100`, stays visible when `selected` |
| `onAction` | function | — | Optional separate click handler for the trailing action icon. When supplied, the icon is promoted to its own focusable target (span with `role="button"`, `tabIndex={0}`, Enter/Space keyboard, `stopPropagation`) so the action fires independently of row selection. Leave undefined to let icon clicks bubble to the row's `onClick` |
| `selected` | boolean | `false` | Pastel background for the current row |
| `noHover` | boolean | `false` | Suppress the default frost hover colour. Used by `SidebarSection` so the header doesn't flash frost over the pastel group background |
| `onClick` | function | — | |
| `ariaLabel` | string | `label` | |
| `className` | string | `""` | |

**Sizing:**

| Variant | Width | Padding | Label type |
|---|---|---|---|
| `menu` | `w-[276px]` | `p-[16px]` | `text-sm-strong font-demibold` (14/18) |
| `aiChat` | `w-[240px]` | `px-[16px] py-[12px]` | `text-xs font-regular` (12/14, truncated at 174px) |

**State colouring** (both variants):
- default → transparent
- hover → `bg-frost` (#EBF5EB) via CSS `hover:`
- selected → `bg-pastel` (#C2F4C4) — applied when `selected={true}`

**New icon:** adds `OrganisationIcon` to the icon library (the org-chart-style glyph used as the default leading icon for menu variant).

**Accessibility:** renders as a `<button>` with `aria-pressed={selected}`; `aria-label` defaults to the label text.

---

### SidebarSubOption

Child row rendered inside an open `SidebarSection`. Full-width, 16px leading icon + 12px Regular label.

```jsx
<SidebarSubOption label="Custom Branding" icon={<EditPencilIcon size={16} />} selected />
<SidebarSubOption label="AI Assistant"    icon={<AiPoweredIcon size={16} />} onClick={pick} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | string | — | Row label |
| `icon` | ReactNode | — | 16px leading icon (inherits `currentColor` so it flips white when selected) |
| `selected` | boolean | `false` | Ocean bg + white label/icon |
| `onClick` | function | — | |
| `className` | string | `""` | |

**States:**
- default → transparent bg, black text
- hover → `bg-frost` (CSS-only)
- selected → `bg-ocean text-white`

**Appearance:** `rounded-[4px] px-[20px] py-[12px] gap-[16px] w-full`, `text-xs font-regular leading-[14px]`.

---

### SidebarSection

Expandable sidebar group (the open-state of a dropdown `SidebarOption`). 276px-wide pastel container wrapping a header row + list of sub-rows. Parent controls the `open` state.

```jsx
const [open, setOpen] = useState(true)
const [sel,  setSel]  = useState('brand')

<SidebarSection
  label="Platform customization"
  icon={<FilterIcon size={16} />}
  open={open}
  onToggle={() => setOpen(o => !o)}
  items={[
    { id: 'brand',   label: 'Custom Branding',         icon: <EditPencilIcon size={16} /> },
    { id: 'email',   label: 'Customise welcome email', icon: <EmailIcon size={16} /> },
    { id: 'ai',      label: 'AI Assistant',            icon: <AiPoweredIcon size={16} /> },
  ]}
  selectedId={sel}
  onSelect={setSel}
/>

{/* Full custom rows via children */}
<SidebarSection label="Reports" icon={<ReportsIcon size={16} />} open onToggle={...}>
  <SidebarSubOption label="Activity" icon={<ClockIcon size={16} />} />
  <a href="/reports/export" className="..."><SidebarSubOption .../></a>
</SidebarSection>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | string | — | Header row label (forwarded to `SidebarOption`) |
| `icon` | ReactNode | — | Header leading icon |
| `open` | boolean | `false` | Controlled open state — collapsed renders just the bare `SidebarOption` |
| `onToggle` | function | — | Header click; parent toggles `open` |
| `items` | `{ id, label, icon, onClick? }[]` | `[]` | Data-driven sub-rows |
| `selectedId` | string | — | Matches an `item.id` (or label fallback) for the selected row |
| `onSelect` | function | — | `(id) => void` |
| `children` | ReactNode | — | Rendered instead of `items` when supplied |
| `className` | string | `""` | |

**Appearance (open):** `w-[276px] bg-pastel rounded-[4px] pb-[16px]`. Header uses `SidebarOption` with `dropdown open noHover` (chevron up, no frost flash over pastel). Sub-row list is `flex flex-col gap-[8px] px-[16px]` — rows are full-width of the inner 244px area.

**Appearance (closed):** passes straight through to `SidebarOption` with `dropdown open={false}` — no pastel container, so collapsing/expanding doesn't change the surrounding width or chrome of the sidebar.

---

### Sidebar

Titled 302px navigation column — generic shell for assembled sidebars. Compose the body by passing `SidebarOption` and/or `SidebarSection` children; the parent owns selection + open state.

```jsx
const [section, setSection] = useState('account')
const [notifyOpen, setNotifyOpen] = useState(false)
const [notifyChoice, setNotifyChoice] = useState('email')

<Sidebar title="My Settings" className="h-screen">
  <SidebarOption label="Account"             icon={<UserIcon size={16} />}        selected={section === 'account'}  onClick={() => setSection('account')} />
  <SidebarOption label="Learning experience" icon={<AchievementIcon size={16} />} selected={section === 'learning'} onClick={() => setSection('learning')} />
  <SidebarOption label="Password"            icon={<LockIcon size={16} />}        selected={section === 'password'} onClick={() => setSection('password')} />
  <SidebarOption label="Geography"           icon={<GlobeIcon size={16} />}       selected={section === 'geography'} onClick={() => setSection('geography')} />
  <SidebarSection
    label="Notifications"
    icon={<NotificationsIcon size={16} />}
    open={notifyOpen}
    onToggle={() => setNotifyOpen(o => !o)}
    items={[
      { id: 'email',    label: 'Email notifications',    icon: <EmailIcon size={16} /> },
      { id: 'platform', label: 'Platform notifications', icon: <PlatformIcon size={16} /> },
    ]}
    selectedId={notifyChoice}
    onSelect={setNotifyChoice}
  />
</Sidebar>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` | string | — | 24px DemiBold heading (`text-h3`). Ignored when `header` is supplied |
| `header` | ReactNode | — | Custom top-of-column element — replaces `title`. Used by the bulk-actions sidebar (Figma 8977-2286) to put a back button at the top instead of a heading |
| `gap` | number | `24` | Vertical gap in px between the header slot and the nav list. My Settings uses `24`; the bulk-actions sidebar uses `40` |
| `children` | ReactNode | — | Option rows — `SidebarOption` / `SidebarSection` instances |
| `className` | string | `""` | Forwarded to the outer `<aside>` — typically used to set height (`h-screen`, `h-[900px]`, etc.) |

**Appearance:** `w-[302px] shrink-0 border-r border-black-10 pt-[40px] px-[13px] pb-[40px]`. Inner column is `flex flex-col` with inline `gap` driven by the `gap` prop (default 24px) — header slot on top, 276px-wide nav list below (`gap-[16px]`). 13px horizontal padding centres the 276px rows inside the 302px shell; the 1px right `border-black-10` provides the divider against adjacent page content.

**Organisation admin sidebar (Figma 9354-12799):** titled "Organisation", `gap={40}`, composed of six `SidebarSection` accordion groups (Company settings / Platform customisation / Team management / Email notifications / Content access / Integration) interleaved with two plain `SidebarOption` links (File export, Swift signup). The demo in `App.jsx` (`OrganisationSidebarDemo`) enforces a single-open-at-a-time pattern: clicking one section's header collapses the others, and the last-selected sub-row is preserved per section so toggling between groups doesn't lose state.

```jsx
const [open, setOpen] = useState('content')
const [sub, setSub]   = useState({ content: 'learning-path', ... })

<Sidebar title="Organisation" gap={40} className="h-[900px]">
  <SidebarSection
    label="Content access"
    icon={<AccessKeyIcon size={16} />}
    open={open === 'content'}
    onToggle={() => setOpen(o => o === 'content' ? null : 'content')}
    items={[
      { id: 'learning-path', label: 'Learning path',    icon: <LearningPathIcon size={16} /> },
      { id: 'all',           label: 'All content',      icon: <ContentIcon size={16} /> },
      { id: 'new',           label: 'New content',      icon: <StarIcon size={16} /> },
      { id: 'settings',      label: 'Content settings', icon: <MySettingsIcon size={16} /> },
    ]}
    selectedId={open === 'content' ? sub.content : undefined}
    onSelect={(id) => { setOpen('content'); setSub(s => ({ ...s, content: id })) }}
  />
  <SidebarOption label="File export"  icon={<DocumentIcon size={16} />} />
  <SidebarOption label="Swift signup" icon={<AddIcon size={16} />} />
  {/* …Integration section last… */}
</Sidebar>
```

**Bulk-actions variant usage:**

```jsx
<Sidebar
  header={<BackButton />}   // 30×30 ocean-border square (see InterviewRoundBlock)
  gap={40}
  className="h-[900px]"
>
  <SidebarOption label="Add users"        icon={<AddIcon size={16} />}   selected />
  <SidebarOption label="Update users"     icon={<ResetIcon size={16} />} />
  <SidebarOption label="Deactivate users" icon={<XIcon size={16} />}     />
  <SidebarOption label="Reactivate users" icon={<CheckIcon size={16} />} />
  <SidebarOption label="Delete users"     icon={<EraseIcon size={16} />} />
</Sidebar>
```

**Accessibility:** renders as `<aside>` with the title in `<h2>`, and the nav list inside `<nav aria-label={title}>`.

---

### AiChatSidebar

AI interaction history sidebar (Figma node 11155-2244). 273px-wide column with a right divider that lists the user's saved AI chats. A top **"New chat"** row is always rendered; saved conversations below are split into dated groups (Previous 7 Days / Previous 30 Days / January / 2024 etc.) with a 10px DemiBold header above each group. When the history overflows the sidebar's height, the platform `Scrollbar` fades in on the right (same overlay pattern as `TextInput` textarea).

```jsx
const [selected, setSelected] = useState(null)

<AiChatSidebar
  className="h-[829px]"
  onNewChat={startNewChat}
  groups={[
    { label: 'Previous 7 Days',  items: [
      { id: 'ifs',  label: 'Interview Feedback Summary' },
      { id: 'core', label: 'Current Open Roles Overview' },
    ]},
    { label: 'Previous 30 Days', items: [...] },
    { label: 'January',          items: [...] },
    { label: '2024',             items: [...] },
  ]}
  selectedId={selected}
  onSelect={setSelected}
/>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `newChatLabel` | string | `"New chat"` | Label of the top always-present row |
| `onNewChat` | function | — | Click handler on the "New chat" row |
| `groups` | `Group[]` | `[]` | Dated groupings: `{ label, items: [{ id, label, onClick? }] }`. Pass `[]` for the "Start" variant |
| `selectedId` | string | — | Highlights the matching chat row (pastel selected state) |
| `onSelect` | function | — | `(id) => void` — fires when a chat row is clicked |
| `onDelete` | function | — | `(id) => void` — fires when a chat row's hover-reveal trash icon is clicked. Omit to leave the trash decorative (clicks fall through to `onSelect`) |
| `className` | string | `""` | Forwarded to the outer `<aside>`. Use to set height (`h-screen`, `h-[829px]`, etc.) |

**Appearance:** `w-[273px] shrink-0 border-r border-black-10 relative`. Scrollable inner column is absolutely positioned (`inset-0 overflow-y-auto scrollbar-hide`) with `pt-[20px] pb-[8px] pl-[17px]` padding; right padding tightens from `pr-[16px]` to `pr-[8px]` when the Scrollbar appears so the 4px bar + 4px gap sit flush against the content column. Content column is `w-[240px]` with `flex-col gap-[24px]` between groups. Inside each group: `flex-col gap-[8px]` between the 10px DemiBold header and the rows; rows themselves stack without additional gap (`py-[12px]` inside each `SidebarOption` provides the rhythm).

**Row rendering:** reuses `SidebarOption variant="aiChat"` (240px wide, `px-[16px] py-[12px]`, 12px Regular label truncated at 174px, `hover:bg-frost`, `selected → bg-pastel`). No leading icon — aiChat rows are text-only. The "New chat" row uses `action="add"` (+ icon revealed on hover) and each saved chat row uses `action="delete"` (trash icon revealed on hover, stays visible when selected). When the component's `onDelete` prop is wired, it's passed through as the row's `onAction` so trash clicks fire independently of row selection.

**Scrollbar overlay:** mirrors the `InterviewCandidateBlock` / `TextInput` textarea pattern. Detected via a `useRef` on the scroll div + `useCallback` `updateScroll` that compares `scrollHeight` vs `clientHeight`. Overlay is wrapped in an absolutely-positioned div (`right-[4px] top-[20px] bottom-[8px]`) so the inner `Scrollbar`'s baked-in `relative w-1` doesn't collapse the positioning. `pointer-events-none` on the wrapper lets row clicks pass through.

**Variants covered (Figma 11155-2244):**
- `Start` → `groups = []`
- `First chat saved` → `groups = [{ label: "Previous 7 Days", items: [...] }]`
- `Long list history with scroll` → multiple groups, overflow, Scrollbar visible

**Accessibility:** `<aside aria-label="Chat history">` on the outer wrapper; rows render as `<button>` elements via `SidebarOption`.

---

### NavbarItem

Top-navigation item (Figma node 16008-10504). Compact 8px-padded, 6px-rounded row used inside the platform's top nav bar. Optional 16px leading icon + 14px DemiBold label + optional trailing dropdown chevron.

```jsx
<NavbarItem label="Home" />
<NavbarItem label="Home" current />
<NavbarItem label="Me" dropdown />
<NavbarItem label="Me" dropdown current />
<NavbarItem label="Learn" showIcon={false} />
<NavbarItem label="Me" icon={<UserIcon size={16} />} dropdown />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | string | `"Home"` | Row label |
| `icon` | ReactNode | `<HomeIcon size={16} />` | 16px leading icon |
| `showIcon` | boolean | `true` | Suppress the leading icon slot (matches Figma `icon1={false}` variants) |
| `dropdown` | boolean | `false` | Render a trailing 16px chevron |
| `current` | boolean | `false` | Apply the "current page" visuals (pear bg + ocean text) |
| `onClick` | function | — | |
| `ariaLabel` | string | `label` | |
| `className` | string | `""` | |

**States:**
- default → transparent bg, black label
- hover → `bg-frost` (#EBF5EB), black label (CSS `hover:`)
- current → `bg-pear` (#E2FFDC), `text-ocean` (#02271F)

**Chevron (when `dropdown` is true):** down by default, flips up on hover (via `group-hover:` opacity swap of two stacked chevron icons) and up when `current`. Two stacked icons + opacity transition keeps the animation crisp without a rotation calculation.

**Appearance:** `inline-flex items-center gap-[12px] p-[8px] rounded-[6px] transition-colors`. Icon wrapper pins `text-black` (or `text-ocean` when current) so the icon's `fill-current` resolves correctly.

**Accessibility:** renders as a `<button>` with `aria-current="page"` when `current` is true. `aria-label` defaults to `label`.

---

### NavBlock

Horizontal row of `NavbarItem` entries (Figma node 16008-11774). Composes the four Figma variants (Primary, Secondary, learning only, learning only + hire enabled) through a single data-driven component.

```jsx
{/* Primary — icons, one "current", 40px gap */}
<NavBlock items={[
  { id: 'home',     label: 'Home',     icon: <HomeIcon size={16} />,        current: true },
  { id: 'hire',     label: 'Hire',     icon: <UserIcon size={16} /> },
  { id: 'practice', label: 'Practice', icon: <AiPoweredIcon size={16} /> },
  { id: 'learn',    label: 'Learn',    icon: <AchievementIcon size={16} /> },
]} />

{/* Secondary — dropdowns, no icons, 12px gap */}
<NavBlock variant="secondary" ariaLabel="Secondary" items={[
  { id: 'admin', label: 'Admin', showIcon: false, dropdown: true },
  { id: 'me',    label: 'Me',    showIcon: false, dropdown: true },
  { id: 'help',  label: 'Help',  showIcon: false, dropdown: true },
]} />

{/* Learning only — 3 items, icons */}
<NavBlock items={[
  { id: 'home',     label: 'Home',     icon: <HomeIcon size={16} />, current: true },
  { id: 'explore',  label: 'Explore',  icon: <ExploreIcon size={16} /> },
  { id: 'practice', label: 'Practice', icon: <AiPoweredIcon size={16} /> },
]} />

{/* Custom children — full layout control */}
<NavBlock ariaLabel="Utility">
  <NavbarItem label="Home" current />
  <NavbarItem label="Me" dropdown />
</NavBlock>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `variant` | `"primary"` \| `"secondary"` | `"primary"` | Drives the default gap (40px vs 12px) |
| `items` | `NavItem[]` | `[]` | Data-driven rows — each entry accepts the same props as `NavbarItem`, plus an optional `id` used as the React key |
| `gap` | number | variant-derived | Override the variant's default gap in px |
| `children` | ReactNode | — | Rendered instead of `items` when supplied — use for custom layouts |
| `ariaLabel` | string | `"Primary"` | Forwarded to the outer `<nav>` (`aria-label`) |
| `className` | string | `""` | |

**Appearance:** `inline-flex items-center` with the gap driven by inline `style={{ gap }}` (40px for primary / 12px for secondary by default). Rendered as `<nav aria-label={ariaLabel}>` so each block is independently landmarkable — pair the primary strip (`aria-label="Primary"`) with a secondary row (`aria-label="Secondary"`) in the same header.

---

### AskCara

"Ask Cara" AI assistant pill (Figma node 16090-5476). 40px Cara photo + "Ask Cara" label on a soft pastel→frost gradient. Used in the middle of the top navigation strip when the AI assistant is enabled.

```jsx
import caraImg from './assets/cara.png'
<AskCara src={caraImg} onClick={() => openChat()} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | string | `"Ask Cara"` | Pill label |
| `src` | string | — | Avatar photo URL |
| `alt` | string | `"Cara"` | Avatar alt text |
| `onClick` | function | — | |
| `className` | string | `""` | |

**States:** default → `bg-gradient-8` (pastel → frost, 135°); hover → `bg-gradient-6` (frost → lime, 135°) via `transition-[background-image]`. Reuses `Avatar variant="photo-chat"` for the 40px photo.

---

### MenuRow

Top navigation strip (Figma node 17287-90446). 1280px shell that assembles brand + primary `NavBlock` + optional centred `AskCara` pill + secondary `NavBlock`. Three Figma variants — **Default**, **Ask Cara**, **Cobranding** — all produced via slot composition rather than a `variant` prop.

```jsx
// Default
<MenuRow
  primary={<NavBlock items={primaryItems} />}
  secondary={<NavBlock variant="secondary" ariaLabel="Secondary" items={secondaryItems} />}
/>

// Ask Cara
<MenuRow
  primary={<NavBlock items={primaryItems} />}
  center={<AskCara src={caraImg} />}
  secondary={<NavBlock variant="secondary" ariaLabel="Secondary" items={secondaryItems} />}
/>

// Cobranding
<MenuRow
  brand={
    <div className="flex flex-col">
      <EricssonLogo className="h-[40px] w-auto" />
      <span className="text-xxs font-medium">On the SocialTalent platform</span>
    </div>
  }
  primary={<NavBlock items={primaryItems} />}
  secondary={<NavBlock variant="secondary" ariaLabel="Secondary" items={secondaryItems} />}
/>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `brand` | ReactNode | `<StIcon size={32} />` in a leaf-coloured 32×32 div | Left branding element |
| `primary` | ReactNode | — | Primary `NavBlock` (40px gap, icon rows) |
| `secondary` | ReactNode | — | Secondary `NavBlock` (12px gap, dropdown rows) |
| `center` | ReactNode | — | Optional middle slot (typically `<AskCara />`) |
| `width` | number \| string | `1280` | Shell width in px or CSS string |
| `className` | string | `""` | |
| `ariaLabel` | string | `"Main navigation"` | Forwarded to the outer `<header>` |

**Appearance:** `flex items-end justify-between` so the 32px ST icon baselines with the 34px NavBlock items (matches Figma's `items-end`). Brand colour for the default StIcon is propagated through a parent `<div className="text-leaf flex size-[32px]">` because `wrap()`'s inline `color: currentColor` overrides direct `text-*` classes on the icon.

---

### NavbarDropdownItem

Row inside a top-nav dropdown panel (Figma node 7577-21441). Optional 20px leading icon + 14px DemiBold label + optional trailing lime notification badge. Two states: default (white) and hover (frost).

```jsx
<NavbarDropdownItem icon={<ReportsIcon size={20} />} label="Reports" />
<NavbarDropdownItem label="Billing" />
<NavbarDropdownItem icon={<NotificationsIcon size={20} />} label="Notifications" notifications={1} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | string | `"Text goes here"` | Row label |
| `icon` | ReactNode | — | Optional 20px leading icon |
| `notifications` | number | `0` | Trailing `AlertBadge` count — omit / 0 hides the badge; > 9 renders as "9+" via `AlertBadge` |
| `onClick` | function | — | |
| `ariaLabel` | string | `label` | |
| `className` | string | `""` | |

**Appearance:** `flex items-center gap-[16px] px-[20px] py-[12px] rounded-[10px] bg-white hover:bg-frost transition-colors`. Label width is driven by Figma's spec: `whitespace-nowrap` when a notification is present, otherwise fixed column (`w-[224px]` with icon / `w-[260px]` without) so rows line up vertically inside the same panel. Reuses `AlertBadge` for the lime count pill.

---

### NavbarDropdown

Dropdown panel opened from the top nav (Figma node 11230-4898). White card with optional user/title header + optional trailing CTA + body slot composed from `NavbarDropdownItem` rows grouped by `NavbarDropdown.Section`. Four Figma variants — **Default**, **Switch account**, **Admin dropdown**, **Help** — all produced via slot composition.

```jsx
// Default / Switch account — user header + 2-column body
<NavbarDropdown
  user={{ initials: 'SD', name: 'Shannon Davids', subtitle: 'SocialTalent - Product' }}
  cta={{ label: 'Switch account', icon: <AdminIcon size={12} /> }}  // omit for Default
>
  <div className="flex gap-[24px] items-start">
    <NavbarDropdown.Section label="Learning" className="w-[302px]">
      <NavbarDropdownItem icon={<LearningPathIcon size={20} />} label="My assigned learning" />
      {/* … */}
    </NavbarDropdown.Section>
    <div className="flex flex-col gap-[40px]">
      <NavbarDropdown.Section label="What’s new">
        <NavbarDropdownItem icon={<NotificationsIcon size={20} />} label="Notifications" notifications={1} />
        <NavbarDropdownItem icon={<FlagIcon size={20} />} label="Announcements" />
      </NavbarDropdown.Section>
      <NavbarDropdown.Section label="Settings">
        <NavbarDropdownItem icon={<MySettingsIcon size={20} />} label="My settings" />
        <NavbarDropdownItem icon={<LogOutIcon size={20} />} label="Log out" />
      </NavbarDropdown.Section>
    </div>
  </div>
</NavbarDropdown>

// Admin / Help — title header + stacked body
<NavbarDropdown title="Admin settings" headerGap={12}>
  <div className="flex flex-col w-[300px]">
    <NavbarDropdownItem icon={<InsightsIcon size={20} />} label="Insights" />
    {/* … */}
  </div>
</NavbarDropdown>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `user` | `{ initials?, name, subtitle, src?, alt? }` | — | User header (40px avatar + DemiBold name + Regular subtitle). Pass `src` to render a photo; otherwise falls back to initials |
| `title` | string | — | 12px Medium `text-black-75` header label. Ignored when `user` is set |
| `cta` | `{ label, icon?, onClick? }` \| ReactNode | — | Optional trailing action next to the user header |
| `headerGap` | number | `37` | Gap in px between header row and body. Figma uses 37 for Default/Switch account; pass `12` for Admin/Help |
| `children` | ReactNode | — | Body content. Use `NavbarDropdown.Section` for labelled groups |
| `className` | string | `""` | |

**Sub-component:** `NavbarDropdown.Section` — `{ label, children, className }` — renders a 12px Medium label above a stack of `NavbarDropdownItem` children.

**Appearance:** `bg-white rounded-[10px] shadow-[0_0_10px_0_rgba(29,29,27,0.13)] px-[32px] py-[24px] inline-flex flex-col items-start` with header-to-body gap driven by inline `style={{ gap: headerGap }}`.

---

### Navbar

Full top-navigation bar (Figma node 16008-10676). Composes the 70px top strip (brand + primary `NavBlock` + secondary dropdown triggers) with `NavbarDropdown` overlays for Admin / Me / Help. Fluid-width by default (`w-full`) with an inner 1280px content column capped via `max-width` — gives the Figma 80px gutters on a 1440px viewport and centres the bar on wider screens.

```jsx
const [open, setOpen] = useState(null)

<Navbar
  primary={<NavBlock items={primaryNavItems} />}
  secondary={[
    { id: 'admin', label: 'Admin' },
    { id: 'me',    label: 'Me', notification: true },
    { id: 'help',  label: 'Help' },
  ]}
  dropdowns={{
    admin: <NavbarDropdown title="Admin settings" headerGap={12}>…</NavbarDropdown>,
    me:    <NavbarDropdown user={user}>…</NavbarDropdown>,
    help:  <NavbarDropdown title="How can we help?" headerGap={12}>…</NavbarDropdown>,
  }}
  dropdownClassName={{
    admin: 'right-0 top-[78px]',
    me:    'right-0 top-[78px]',
    help:  'right-0 top-[78px]',
  }}
  open={open}
  onOpenChange={setOpen}
/>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `brand` | ReactNode | `<StIcon size={32} />` in a leaf-coloured 32×32 div | Left branding element |
| `primary` | ReactNode | — | Primary `NavBlock` on the left |
| `secondary` | `{ id, label, notification? }[]` | `[]` | Right-hand dropdown triggers. Rendered as `NavbarItem dropdown` rows; `current` is driven by open state |
| `dropdowns` | `{ [id]: ReactNode }` | `{}` | Dropdown panels keyed by secondary item id (typically `<NavbarDropdown />` instances) |
| `dropdownClassName` | `{ [id]: string }` | `{}` | Tailwind positioning classes per panel, relative to the 1280px content column. Default `right-0 top-[78px]` works for Admin/Me/Help |
| `open` | id \| null | — | Controlled open state |
| `defaultOpen` | id \| null | `null` | Uncontrolled initial state |
| `onOpenChange` | function | — | `(nextId | null) => void` |
| `contentWidth` | number \| string | `1280` | Inner content column max-width. Pass `'100%'` for a fully fluid nav |
| `className` | string | `""` | |
| `ariaLabel` | string | `"Main navigation"` | Forwarded to the outer `<header>` |

**Appearance:** `relative w-full bg-white` with `shadow-[0_0_10px_0_rgba(29,29,27,0.13)]` — shadow drops while any dropdown is open so the panel's own shadow takes over. 70px bar height (`h-[70px] flex items-center`). Inner content column: `max-w-[1280px] w-full mx-auto flex items-end justify-between` — `items-end` so the 32px ST icon baselines with the 34px NavBlock items (matches Figma spec). Dropdown layer is absolutely-positioned inside the content column so panel positions scale with the content rail at any viewport width.

**Notification indicator:** `notification: true` on a secondary item adds a 6px lime dot at `top-[4px] left-[4px]` inside the pill — matches the Figma indicator (frame-absolute [1226, 23] on 1440-wide Default).

**Controlled / uncontrolled:** pass `open` + `onOpenChange` for parent-managed state; otherwise the component tracks state internally via `defaultOpen`. Clicking a secondary item toggles its dropdown; clicking the same item again closes it.

---

### ViewByToggle

Two-option "View by" segmented toggle (Figma node 16632-17501). 14px DemiBold "View by" label + frost-filled pill track containing two equally-sized CTAs — active option uses `bg-lime`.

```jsx
const [view, setView] = useState('Roles')
<ViewByToggle options={['Roles', 'Frequency']} value={view} onChange={setView} />
<ViewByToggle options={['Learn', 'Hire']} value={view} onChange={setView} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | string | `"View by"` | Prefix label (14px DemiBold) |
| `options` | `[string, string]` | `['Roles', 'Frequency']` | The two option labels |
| `value` | string | `options[0]` | Currently selected option |
| `onChange` | function | — | `(next: string) => void` |
| `className` | string | `""` | |

**Appearance:** Track `bg-frost p-[2px] rounded-[4px]`. Each button `w-[92px] px-[16px] py-[8px] rounded-[4px] text-xs-strong font-demibold`. Active: `bg-lime`. Inactive: transparent → `hover:bg-pastel`. A single component covers all four Figma variants by varying the `options` tuple and which side is selected.

---

### WeeklyGoalBlock

411×65 frost pill (Figma node 1724-2915) showing weekly learning-goal progress. Label + 218px progress bar (pastel track, emerald fill) with scale labels below + 24px trailing `GoalIcon`.

```jsx
<WeeklyGoalBlock current={0} target={30} />   {/* Start */}
<WeeklyGoalBlock current={15} target={30} />  {/* Ongoing */}
<WeeklyGoalBlock current={30} target={30} />  {/* Complete */}
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | string | `"Weekly Goal"` | Block label |
| `current` | number | `0` | Completed progress (same unit as `target`) |
| `target` | number | `30` | Target goal |
| `unit` | string | `"min"` | Unit shown after scale numbers |
| `icon` | ReactNode | `<GoalIcon size={24} />` | Trailing icon |
| `className` | string | `""` | |

**Appearance:** `w-[411px] h-[65px] bg-frost rounded-[5px] pl-[24px] pr-[23px]`, 20px gap between label / progress / icon. Inline progress bar: `h-[16px] bg-pastel rounded-[16px]` with emerald fill animated via `transition-[width]`. `role="progressbar"` + `aria-valuemin/max/now`; outer `role="group"` with descriptive aria-label.

---

### WeeklyGoalCard

Composite block (Figma node 1752-4608) stacking `WeeklyGoalBlock` with a two-up streak row (Current streak / Best streak). Both streak pills share the 411px column width with 8px gap.

```jsx
<WeeklyGoalCard current={15} target={30} currentStreak={2} bestStreak={5} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` / `current` / `target` / `unit` / `icon` | | | Forwarded to `WeeklyGoalBlock` |
| `currentStreak` | number | `0` | Current-streak count |
| `bestStreak` | number | `0` | Best-streak count |
| `currentStreakLabel` | string | `"Current streak"` | |
| `bestStreakLabel` | string | `"Best streak"` | |
| `className` | string | `""` | |

**Appearance:** 411px column with 8px stack gap. Streak pills: `bg-frost rounded-[5px] h-[40px] px-[40px] py-[8px]`, 18px DemiBold count (`text-h4`) + 12px Medium caption with 6px gap, each pill `flex-1` so they split the row evenly.

---

### SearchLearningBlock

Search header with autocomplete suggestions (Figma node 16043-25955). 410px `SearchInput` + outlined ocean "Search" CTA button, with an optional autocomplete dropdown below. Covers all four Figma variants — Default (empty), start typing (focused empty), Typing (partial query + suggestions), Applied (selected term with clear button).

```jsx
const [q, setQ] = useState('')
const [committed, setCommitted] = useState(false)
const suggestions = q && !committed
  ? pool.filter(s => s.toLowerCase().includes(q.toLowerCase()))
  : []

<SearchLearningBlock
  value={q}
  onChange={(v) => { setQ(v); setCommitted(false) }}
  onClear={() => { setQ(''); setCommitted(false) }}
  onSearch={() => runSearch(q)}
  suggestions={suggestions}
  onSuggestionClick={(s) => { setQ(s); setCommitted(true) }}
/>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `value` | string | `""` | Controlled input value |
| `onChange` | function | — | `(next: string) => void` |
| `onSearch` | function | — | `(value: string) => void` — fires on CTA click or Enter keypress |
| `onClear` | function | — | Fires when SearchInput's X is clicked |
| `placeholder` | string | `"Search"` | |
| `suggestions` | `string[]` | `[]` | Autocomplete suggestions. Empty/omit to hide the panel |
| `onSuggestionClick` | function | — | `(suggestion: string) => void` |
| `ctaLabel` | string | `"Search"` | |
| `width` | number \| string | `410` | Search-field width |
| `className` | string | `""` | |

**Appearance:** Reuses `SearchInput` (forced to the `width` via inline style) + `Button variant="secondary" alt` (outlined ocean "Search") with 24px gap. Dropdown panel: `bg-white rounded-[5px] shadow-[0_0_10px_0_rgba(29,29,27,0.13)] p-[24px]`, each suggestion is a `hover:bg-frost` row with 14px DemiBold label. Enter key on the field fires `onSearch` the same as clicking the CTA.

---

### FilterDropdown

200px header filter select (Figma node 15531-23102). Two modes — single-select list and multi-select checklist with overlay scrollbar.

```jsx
{/* Single-select (Range / Licence / Content / Achievements variants) */}
<FilterDropdown
  options={[
    { value: 'last-7',  label: 'Last 7 days' },
    { value: 'last-30', label: 'Last 30 days' },
    { value: 'last-90', label: 'Last 90 days' },
    { value: 'custom',  label: 'Custom range' },
  ]}
  value={range}
  onChange={setRange}
/>

{/* Multi-select (Core team / Region variants) */}
<FilterDropdown
  type="multi"
  label="Team"
  options={['Legal Eagles', 'HR Heroes', 'Finance Wizards']}
  value={teams}
  onChange={setTeams}
/>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `type` | `"single"` \| `"multi"` | `"single"` | Select mode |
| `label` | string | `"Select"` | Trigger label (multi always / single when no selection) |
| `options` | `(string \| { value, label })[]` | `[]` | Available options |
| `value` | `string \| string[]` | — | Current selection. Single: one option value. Multi: array of option values |
| `onChange` | function | — | single: `(value) => void`; multi: `(values) => void` |
| `open` | boolean | — | Controlled open state |
| `defaultOpen` | boolean | `false` | Uncontrolled initial state |
| `onOpenChange` | function | — | `(open: boolean) => void` |
| `width` | number \| string | `200` | Trigger width |
| `maxHeight` | number | `432` | Multi-select panel max height |
| `panelMaxHeight` | number | — | Single-select panel max height. When set, the single-select list becomes scrollable with an overlay `Scrollbar` (matches the language-selector pattern). Omit for an unconstrained list |
| `className` | string | `""` | |

**Trigger states** (reuses the `Dropdown` component's conventions):
- Closed, no selection → white bg, black border, chevron down
- Closed, multi-select WITH selection → white bg + black border + **lime `AlertBadge` count**, chevron down
- Open, single-select → `bg-emerald text-white`, chevron up
- Open, multi-select with NO selection → white bg, black border, blinking caret (`animate-pulse` border), chevron up
- Open, multi-select WITH selection → `bg-emerald text-white`, chevron up, no badge

**Panel:** absolutely-positioned overlay (`absolute left-0 right-0 top-full mt-[4px] z-20`) so it floats above surrounding content instead of growing the parent's height. Click-outside closes the panel.

**Single-select panel:** `bg-white border border-black rounded-[4px] p-[2px] gap-[2px]`. Each row: `px-[9px] py-[13px] rounded-[2px] text-xs font-medium`, frost default / emerald-hover (white text) / **ocean selected** (white text).

**Multi-select panel:** `bg-white border border-black rounded-[4px]` with fixed `maxHeight`. Uses `Checkbox` for each option (16px checkbox + label, 16px vertical gap). Overlay `Scrollbar` appears when content exceeds the viewport.

---

### FilterBar

Row of filter dropdowns with an Apply/Clear action flow (Figma node 16833-28563). Wraps `FilterDropdown` instances and trails with a `FilterApply` action block on the right.

```jsx
const [state, setState] = useState('none')

<FilterBar state={state} onApply={applyFilters} onClear={clearFilters}>
  <FilterDropdown options={ranges}   value={range}   onChange={setRange} />
  <FilterDropdown options={licences} value={licence} onChange={setLicence} />
  <FilterDropdown type="multi" label="Region" options={regions} value={r} onChange={setR} />
  <FilterDropdown type="multi" label="Team"   options={teams}   value={t} onChange={setT} />
</FilterBar>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `children` | ReactNode | — | Filter row content (typically `<FilterDropdown />` instances) |
| `state` | `"none"` \| `"apply"` \| `"loading"` \| `"clear"` \| `"apply-and-clear"` | `"none"` | Action-flow state. `"none"` omits the action block entirely |
| `onApply` | function | — | Apply click handler |
| `onClear` | function | — | Clear click handler |
| `width` | number \| string | `1216` | Bar width; pass `'100%'` for fluid |
| `className` | string | `""` | |

**Appearance:** `flex items-start justify-between pl-[56px]` — `items-start` keeps triggers pinned to the top even when a multi-select panel opens (panels are absolutely positioned, but `items-start` also protects against any future in-flow panel). Filter row: `flex flex-wrap items-start gap-[8px]`. Action block: reuses the `FilterApply` organism for the full Apply/Loading/Clear/Apply-and-Clear lifecycle — no inline CTA reimplementation.

**Typical lifecycle (parent-driven):** `"none"` at defaults → `"apply"` after any change → `"loading"` on click → `"clear"` once committed → `"apply-and-clear"` if further changes happen.

---

### PageHeader

Top-of-page header card (Figma node 15183-10920 "Header filter"). 1280px white rounded card that crowns every main page. Composes a leading block (icon + title OR avatar + title + subtitle + CTA) with an optional right-side control slot and an optional full-width bottom row.

**Placement:** PageHeader cards live on pages whose background is `bg-frost` (#EBF5EB) — the white card sits on the frost panel, and option-blocks that follow further down the page share the same frost ground.

Instead of hard-coding the 11 Figma variants (Insights / Interview user / Hire / Practice / Learn / Learn no search / Insights learning / My progress / My progress streaks / My content / My acheivments), the component exposes four slot groups so any combination is reachable via composition.

```jsx
// Insights — icon + filter bar bottom
<PageHeader
  icon={<InsightsIcon size={32} />}
  title="Welcome back Anna, here's your company insights"
  description="From 01 Aug 2025 to 01 Nov 2025"
  right={<ViewByToggle options={['Learn', 'Hire']} value={view} onChange={setView} />}
  bottom={<FilterBar state={state} onApply={apply} onClear={clear}>{filters}</FilterBar>}
/>

// Hire — single CTA on the right
<PageHeader
  icon={<AiPoweredIcon size={32} />}
  title="Hire"
  description="Get ready to run better interviews…"
  right={<Button iconRight={<AddIcon size={16} />}>New role</Button>}
/>

// My progress — avatar layout with stat pills
<PageHeader
  avatar={<Avatar variant="my-progress" initials="SD" />}
  title="Shannon Davids"
  subtitle="Employees"
  cta={<Button size="small" variant="secondary" alt iconRight={<ArrowRightIcon size={12} />}>My settings</Button>}
  right={<WeeklyGoalCard current={0} target={30} currentStreak={2} bestStreak={5} />}
/>

// My content — single-select filter + content-filter bottom
<PageHeader
  icon={<UserIcon size={32} />}
  title="My content"
  description="Your recently watched, saved, and recommended content."
  right={<FilterDropdown options={contentRange} value={c} onChange={setC} />}
  bottom={<ContentFilter value={t} onChange={setT} />}
/>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `icon` | ReactNode | — | 32px glyph next to the title |
| `avatar` | ReactNode | — | 90px avatar (my-progress variants) — replaces the icon + title row |
| `title` | string | — | 24px DemiBold heading |
| `subtitle` | string | — | 14px Regular caption under the title (avatar variants only) |
| `description` | string \| ReactNode | — | 14px/16px Regular body text. Rendered with `pl-[56px]` inset so it aligns past the icon column |
| `cta` | ReactNode | — | Small action button under the title (avatar variants only) |
| `right` | ReactNode | — | Right-side slot (ViewByToggle / FilterDropdown / SearchLearningBlock / Button / WeeklyGoalCard / stat-pill row) |
| `bottom` | ReactNode | — | Full-width bottom row. Supplying this flips the card into column layout with 24px gap |
| `titleSize` | `"h3"` \| `"h4"` | `"h3"` | Drop to h4 (18/21.9) for denser layouts |
| `className` | string | `""` | |

**Appearance:** `w-full max-w-[1280px] bg-white rounded-[20px] p-[24px]`. When `bottom` is supplied, outer is `flex flex-col gap-[24px]` with the top row using `flex items-center justify-between gap-[24px]`. Otherwise the card itself uses that row layout directly.

---

### OnboardingBackground

Animated gradient backdrop for login / onboarding pages (Figma node 1435-21389). Full-bleed `gradient-8` (pastel ↔ frost) panel whose pastel hot-spot drifts slowly across the viewport so the four Figma frames (Rectangle 1557–1560) blend into a single continuous "breathing" motion.

```jsx
<OnboardingBackground className="min-h-screen">
  <LoginCard />
</OnboardingBackground>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `children` | ReactNode | — | Content rendered above the gradient layer via `z-10` stacking |
| `duration` | number | `30` | Animation duration in seconds. Overrides the Tailwind keyframe via inline `animationDuration` so pages can tune pace without touching the config |
| `className` | string | `""` | Applied to the outer wrapper — use for sizing (`w-screen h-screen`, `min-h-screen`, fixed dimensions, etc.) |

**Appearance:** `relative overflow-hidden bg-frost`. A single oversized layer fills `absolute inset-0` with a `linear-gradient(140deg, pastel 0%, frost 50%, pastel 100%)` at `background-size: 400% 400%`, animated via the new `animate-onboarding-bg` Tailwind keyframe (`background-position` cycles `0% 50% → 100% 50% → 0% 50%`). No rotation, no edge seams. `will-change: background-position` nudges the browser to the GPU path.

---

### LoginFooter

Copyright footer for login / onboarding pages (Figma node 4953-8620). 160px `LogoHorizontal` stacked above a 12px Medium copyright line; the current year is auto-injected.

```jsx
<LoginFooter />
<LoginFooter year={2024} brand="socialtalent.com, inc." />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `year` | number | `new Date().getFullYear()` | Year in the copyright line |
| `brand` | string | `"socialtalent.com, inc."` | Brand name (white-label override) |
| `className` | string | `""` | Forwarded to the outer `<footer>` |

**Appearance:** `inline-flex flex-col gap-[12px] items-start`. Reuses the existing `LogoHorizontal` icon.

---

### LanguageSelector

Language picker for login / onboarding pages (Figma node 5755-26562). 32px `LanguagesIcon` paired with a 298px single-select `FilterDropdown`; open state shows a 274px scrollable list with overlay scrollbar.

```jsx
const [lang, setLang] = useState('en-us')
<LanguageSelector value={lang} onChange={setLang} />

<LanguageSelector
  options={[{ value: 'fr', label: 'Français' }, …]}
  value={lang}
  onChange={setLang}
/>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `options` | `{ value, label }[]` | 9-language default set | Default: English (US), Deutsch, Español (LATAM), 日本語, Português do Brasil, 中文 (Zh-Cn), Pусский, 한국어, 中國人 (Zh-Hk) |
| `value` | string | `"en-us"` | Currently selected option |
| `onChange` | function | — | `(value: string) => void` |
| `width` | number | `298` | Dropdown field width |
| `panelMaxHeight` | number | `274` | Scrollable panel height |
| `className` | string | `""` | |

**Atomic composition:** reuses `LanguagesIcon` + `FilterDropdown` (with the new `panelMaxHeight` prop). No duplicated dropdown logic.

---

### LoginSignupPanel

Marketing panel for the login / sign-up split layout (Figma node 5755-26317). 817×900 slot-based shell that sits on the right side of login / sign-up pages, composing `OnboardingBackground` + heading (or co-brand logo + subtitle + description) + `LanguageSelector` + optional App Store / Google Play download row.

```jsx
// Normal — heading variant
<LoginSignupPanel
  heading="Enabling hiring excellence!"
  language={<LanguageSelector value={lang} onChange={setLang} />}
/>

// Co-brand (e.g. Accenture)
<LoginSignupPanel
  brand={<AccentureSvg width={302} />}
  brandSubtitle="On the SocialTalent platform"
  description="Welcome to our interview training program…"
  language={<LanguageSelector value={lang} onChange={setLang} />}
/>

// Without app badges
<LoginSignupPanel
  heading="Enabling hiring excellence!"
  language={<LanguageSelector value={lang} onChange={setLang} />}
  showAppBadges={false}
/>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `heading` | string | — | Main heading (Normal variant) |
| `brand` | ReactNode | — | Co-brand logo (replaces heading) |
| `brandSubtitle` | string | — | Small line under the brand logo (e.g. "On the SocialTalent platform") |
| `description` | string | — | Body paragraph (co-brand variant) |
| `language` | ReactNode | — | Typically `<LanguageSelector />` |
| `showAppBadges` | boolean | `true` | Render the mobile-app row |
| `appHeading` | string | `"SocialTalent on the go!"` | |
| `appDescription` | string | default copy | |
| `onAppStoreClick` / `onGooglePlayClick` | function | — | |
| `animated` | boolean | `true` | Use `OnboardingBackground` vs static `bg-gradient-8` (reduced-motion / print fallback) |
| `width` / `height` | number | `817` / `900` | Panel dimensions in px |
| `className` | string | `""` | |

**Atomic composition:** reuses `OnboardingBackground`, `AppStoreLogo`, `GooglePlayLogo`. Language selection is composed via the `language` slot so the parent controls state.

---

### FreeTrialBlock

Selectable learning-path card for the free-trial signup flow (Figma node 1678-9776). 628px white card: full-bleed header image + `ContentMetaRow` meta strip + title + description + presenter row + big `RadioButton` selector.

```jsx
const [pick, setPick] = useState('inclusive')

<FreeTrialBlock
  image={presenterImg}
  imageAlt="Debbie Danon"
  title="Licensed Inclusive Leader"
  duration="28 mins"
  count={1}
  description="Teams will perform at their best when …"
  presenter={{ name: 'Cobih Obih', photo: presenterPhoto }}
  selected={pick === 'inclusive'}
  onSelect={() => setPick('inclusive')}
/>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `image` | string | — | 16:9 header image URL |
| `imageAlt` | string | `""` | |
| `type` | `"learning-path"` \| `"mission"` \| `"course"` | `"learning-path"` | Drives `ContentMetaRow` icon + label |
| `duration` | string | — | e.g. `"28 mins"` |
| `count` | number | — | Sub-content count (forwarded to `ContentMetaRow`) |
| `points` | number | — | Optional XP points |
| `title` | string | — | 18px DemiBold card title |
| `description` | string | — | 14px Regular body |
| `presenter` | `{ name, photo? }` | — | Presenter info shown below description |
| `selected` | boolean | `false` | Highlights emerald border + fills radio |
| `onSelect` | function | — | Fired on card / radio click |
| `selectLabel` | string | `"Select this learning path"` | |
| `className` | string | `""` | |

**Image crop:** the 16:9 source is rendered at `w-full h-auto` inside a 200px `overflow-hidden` wrapper with a `-mt-[12px]` offset — matches Figma's `mask-size 628×200` + `mask-position 0 12` so the presenter's face sits at the same vertical position as the design.

**Atomic composition:** reuses `ContentMetaRow` (meta strip), `PresenterImageCircle size="small"` (32px photo with white ring), and `RadioButton size="big"` (20px filled selector). Entire card is a `<button aria-pressed>`.

**Selected-state border trick:** the resting state renders a transparent 1px border (`border border-transparent`) so the card doesn't shift by 1px when the emerald selection border appears.

---

### HomeGreeting

Home-page greeting header (Figma node 15699-3762 "HeaderHome"). Two stacked lines: a 12px Medium date caption above a 40px DemiBold `Good {morning|afternoon|night}, {name}` greeting with a trailing 40px smile icon.

```jsx
{/* Auto — derives greeting from current hour, date from today */}
<HomeGreeting name="Marissa" />

{/* Forced time band */}
<HomeGreeting name="Marissa" timeOfDay="afternoon" />

{/* Explicit date + greeting override */}
<HomeGreeting
  name="Marissa"
  date={new Date(2025, 2, 15)}           // 15 March 2025
  greeting="Welcome back, Marissa"
  icon={<SparkleIcon size={40} />}
/>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `name` | string | `""` | Name shown in the greeting |
| `timeOfDay` | `"auto"` \| `"morning"` \| `"afternoon"` \| `"night"` | `"auto"` | Auto bands: Morning 05:01–12:00 · Afternoon 12:01–21:00 · Night 21:01–05:00 |
| `date` | Date \| string | `new Date()` | Date instance is auto-formatted as "Weekday DD Month" via `locale`; pass a pre-formatted string to bypass formatting |
| `locale` | string | `"en-GB"` | BCP-47 tag for date formatting |
| `greeting` | string | — | Overrides the computed greeting line |
| `icon` | ReactNode | `<FaceHappyIcon size={40} />` | Trailing 40px icon |
| `className` | string | `""` | |

**Appearance:** `inline-flex flex-col gap-[2px]`. Date line: `text-xs-semi font-medium leading-[14px] text-black`. Greeting row: `flex items-center gap-[20px]`, heading `text-h2 font-demibold leading-[48px] text-black`, icon wrapper `inline-flex size-[40px]`.

**Atomic composition:** reuses `FaceHappyIcon` from the icon library so the ring/eyes/smile shape matches the NPS happy face and there's no duplicated SVG asset. Pass your own `icon` slot to swap in a different glyph.

---

### HomeBlock

564px home-page content widget (Figma node 15698-24647 "RolesBlock") — a dashboard card with four body types × two colour schemes, revealing a View/Prepare CTA + Remove button on hover.

```jsx
{/* Notification — checkmark + title + description */}
<HomeBlock
  type="notification"
  colour="green"
  title="Feedback"
  description="Cara have some important feedback for you"
  ctaLabel="View"
  onCta={openFeedback}
  onRemove={dismiss}
/>

{/* Interview — name | role + meta row (round / date / time) */}
<HomeBlock
  type="interview"
  colour="green"
  name="Amanda Collins"
  role="Product owner"
  meta={['Round 2', '23 Feb 2026', '10.15 am']}
  ctaLabel="Prepare"
  onCta={openInterview}
  onRemove={dismiss}
/>

{/* Media — thumbnail + title + ContentMetaRow (compact) */}
<HomeBlock
  type="media"
  colour="green"
  thumbnail={presenterImg}
  thumbnailAlt="Ed Nathanson"
  title="How to Hire for Senior Leadership Positions as a Hiring Manager"
  meta={<ContentMetaRow size="compact" type="learning-path" duration="1 hr 35 mins" badge="ai" activities="Activities" />}
  ctaLabel="View"
  onCta={play}
  onRemove={dismiss}
/>

{/* Empty state */}
<HomeBlock type="empty" colour="green" emptyLabel="Text goes here" />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `type` | `"notification"` \| `"interview"` \| `"media"` \| `"empty"` | `"notification"` | Body layout |
| `colour` | `"green"` \| `"grey"` | `"green"` | Green: `bg-frost` → `bg-pear` on hover. Grey: `bg-black-5` → `bg-black-10` on hover |
| `ctaLabel` | string | — | Emerald outlined CTA label ("View" / "Prepare" / …). Hidden when omitted |
| `onCta` | function | — | CTA click handler |
| `onRemove` | function | — | When supplied on `type="notification"`, a small `IconActionButton` with an X icon and "Remove" tooltip appears next to the CTA on hover. Ignored on interview / media / empty variants (those don't expose a remove affordance per Figma) |
| `icon` | ReactNode | `<CheckIcon size={20} />` | Notification leading glyph |
| `title` | string | — | Notification / media title (14px DemiBold) |
| `description` | string | — | Notification body (12px Regular) |
| `name` | string | — | Interview person name |
| `role` | string | — | Interview role |
| `meta` | `string[]` \| ReactNode | — | Interview: array rendered with pipe separators. Media: JSX (typically `<ContentMetaRow size="compact" … />`) |
| `thumbnail` | string | — | Media image URL (rendered inside a 100×72 rounded frame) |
| `thumbnailAlt` | string | `""` | |
| `thumbnailPosition` | string | `"center"` | CSS `object-position` — tune for face-aware crop |
| `emptyIcon` | ReactNode | `<CheckIcon size={20} />` | Empty-state glyph |
| `emptyLabel` | string | `"Text goes here"` | |
| `className` | string | `""` | |

**Appearance:** `w-[564px] rounded-[10px] p-[20px] transition-colors`. The outer card:
- Changes its own bg via plain `hover:bg-pear` / `hover:bg-black-10` (a group can't group-hover itself — this is direct hover on the card)
- Carries Tailwind's named group `group/block` so descendants can hook `group-hover/block:*`
- Hover-actions container: `opacity-0 group-hover/block:opacity-100 transition-opacity` (layout stable, no reflow)

The nested `IconActionButton` keeps its own unnamed `group` internally, so hovering the icon (not the whole card) triggers its lime bg + "Remove" tooltip — the card-level hover only reveals the CTA + Remove in their **default** states.

**Remove on notification only:** per the Figma variant matrix, the `X`/Remove icon only appears on the notification variant. Interview / media hover reveals just the View / Prepare CTA — `onRemove` is ignored on those types.

**Atomic composition:**
- `IconActionButton size="small"` + `XIcon` + `label="Remove"` — identical to the isolated Figma node 15952-27423 "Remove" component, reused instead of reimplemented
- `ContentMetaRow size="compact"` slotted into the `meta` prop on media variants — matches Figma node 15729-2184 "ContentPracticeBlockInfo"
- `CheckIcon` / `InterviewingIcon` from the icon library
- The emerald outlined CTA is an inline `<button>` (Figma design uses emerald — the existing alt secondary `Button` is ocean; the local inline style stays faithful to spec without introducing a new `Button` variant)

---

### InterviewMetricsBlock

Horizontal three-up metrics row (Figma node 15744-3032 "InterviewMetricsBloksIndividualUser"). Composes exactly three `PerformanceCard` instances — no new card layout, no new tooltip logic.

```jsx
{/* Small — 564px, 180px percent cards */}
<InterviewMetricsBlock
  size="small"
  items={[
    { progress: 84, label: 'Your average hiring plan coverage rate.', tooltip: '% of interviews where you followed the plan' },
    { progress: 0.2, label: 'Your interviews with risky behaviours.', tooltip: '% of interviews where you displayed risky behaviours' },
    { progress: 52, label: 'Your average candidate talk ratio.', tooltip: '% of time the candidate was speaking' },
  ]}
/>

{/* Long — 768px, 240px percent cards */}
<InterviewMetricsBlock size="long" items={[…]} />

{/* Small roles — 564px, 180px count cards */}
<InterviewMetricsBlock
  size="roles"
  items={[
    { count: 24, label: 'Roles owned by you.', tooltip: '…' },
    { count: 24, label: 'Roles with interviews assigned to you.', tooltip: '…' },
    { count: '21/36', label: 'Roles that have undergone one or more interviews', tooltip: '…' },
  ]}
/>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `size` | `"small"` \| `"long"` \| `"roles"` | `"small"` | Drives card variant + width + gap |
| `items` | `Card[]` | `[]` | Exactly 3. Percent shape: `{ progress, label, tooltip?, tone? }` (pass `tone: 'negative'` for risk metrics → red arc). Count (`roles`) shape: `{ count, label, tooltip? }` |
| `className` | string | `""` | |

**Sizing matrix:**

| size | Row width | Gap | Card |
|---|---|---|---|
| `small` | 564px | 12px | `<PerformanceCard variant="percent" size="small" />` |
| `long` | 768px | 24px | `<PerformanceCard variant="percent" size="default" />` |
| `roles` | 564px | 12px | `<PerformanceCard variant="count" />` |

**Hover states:** the Figma "Hover 1/2/3" variants are just the native `InfoIcon` tooltip on each card — no extra state or wiring needed. `PerformanceCard` already handles it via `group-hover`.

---

### HiringBlock

628px home-page section shell (Figma node 15698-24682 "Hiring blocs") — a titled white card that holds any combination of home-page content via slots. Figma's Type × Status × Scroll variant matrix is produced entirely by composition — no monolithic variant enum.

```jsx
{/* Latest notifications — Start (empty) */}
<HiringBlock
  icon={<NotificationsIcon size={24} />}
  title="Your interview performance"
  onViewAll={() => openAll()}
>
  <InterviewMetricsBlock size="small" items={metrics} />
  <HiringBlock.SubSection title="Interview performance feedback">
    <HomeBlock type="empty" emptyIcon={<InterviewingIcon size={20} />} emptyLabel="No interview feedback." />
  </HiringBlock.SubSection>
</HiringBlock>

{/* Latest notifications — Active */}
<HiringBlock icon={<NotificationsIcon size={24} />} title="Your interview performance" onViewAll={…}>
  <InterviewMetricsBlock size="small" items={metrics} />
  <HiringBlock.SubSection title="Interview performance feedback">
    <HomeBlock type="notification" colour="green" title="…" description="…" ctaLabel="View" onCta={…} onRemove={…} />
    <HomeBlock type="notification" colour="grey"  title="…" description="…" ctaLabel="View" onCta={…} onRemove={…} />
  </HiringBlock.SubSection>
</HiringBlock>

{/* Upcoming interviews — Active with scroll (list scrolls) */}
<HiringBlock icon={<CalenderIcon size={24} />} title="Upcoming interviews" onViewAll={…}>
  <HiringBlock.List maxHeight={330}>
    {interviews.map(iv => (
      <HomeBlock key={iv.id} type="interview" name={iv.name} role={iv.role} meta={iv.meta} ctaLabel="Prepare" onCta={…} />
    ))}
  </HiringBlock.List>
</HiringBlock>

{/* Catch up — metrics pinned at top, only the list below scrolls */}
<HiringBlock icon={<StarIcon size={24} />} title="Your open roles" onViewAll={…}>
  <InterviewMetricsBlock size="roles" items={rolesMetrics} />
  <HiringBlock.SubSection title="Catch up">
    <HiringBlock.List maxHeight={250}>
      {notifications.map(n => <HomeBlock key={n.id} type="notification" {…n} />)}
    </HiringBlock.List>
  </HiringBlock.SubSection>
</HiringBlock>

{/* Newest released content */}
<HiringBlock icon={<StarIcon size={24} />} title="Newest released content" onViewAll={…}>
  <HomeBlock type="media" colour="green" thumbnail={…} title="…" meta={<ContentMetaRow size="compact" …/>} ctaLabel="View" onCta={…} />
  <HomeBlock type="media" colour="grey"  thumbnail={…} title="…" meta={<ContentMetaRow size="compact" …/>} ctaLabel="View" onCta={…} />
</HiringBlock>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `icon` | ReactNode | — | 24px leading glyph in the header |
| `title` | string | `""` | 18px DemiBold H4 title |
| `viewAllLabel` | string | `"View all"` | CTA label |
| `onViewAll` | function | — | When present, renders the "View all" ghost button on the right. Omit to hide the CTA |
| `children` | ReactNode | — | Body content (typically `InterviewMetricsBlock`, `HomeBlock` stacks, `HiringBlock.SubSection` wrappers, etc.) |
| `className` | string | `""` | |

**Sub-components:**

- `HiringBlock.SubSection` — `{ title, children, className }`. Renders a 14px DemiBold label above its children with a 12px gap. Used for labelled groups like "Interview performance feedback" or "Catch up" within a larger block.
- `HiringBlock.List` — `{ children, maxHeight?, className }`. Tight-stack wrapper with an 8px gap between rows. Matches Figma's Upcoming interviews / Newest content / Activities / Catch up body spacing (vs the 24px block-level gap between major sections). When `maxHeight` is set, the list becomes a scroll pane with the overlay platform `Scrollbar` on the right and the native browser scrollbar hidden via `.scrollbar-hide` (see below).

**Scroll scope:** `maxHeight` lives on `HiringBlock.List` (NOT on the outer `HiringBlock`) so a card with mixed fixed content and a scrollable list — e.g. Catch up where a metrics row sits above the list — keeps the metrics pinned and only the list scrolls. Upcoming interviews (whose body is just a list) simply wraps its rows in a `<HiringBlock.List maxHeight={…}>`.

**Scrollbar geometry (Figma spec, node 15953-27587):** the body is 564px wide (628 card − 2 × 32 padding). Inside the scroll wrapper we reserve `pr-[8px]` — 4px gap + 4px bar — and position the `Scrollbar` at `right-0 w-1`. `HomeBlock` is `w-full max-w-[564px]` so it honours the parent's reserved space instead of overflowing past the bar.

**Appearance:** `w-[628px] bg-white rounded-[20px] px-[32px] py-[24px] flex flex-col gap-[24px]`. Header row uses `justify-between` for the title group (icon + title) and the "View all" ghost button.

**Atomic composition:** the shell is ~140 lines; every body primitive (`InterviewMetricsBlock`, `HomeBlock`, `ContentMetaRow`) already existed. Adding a new home-page section type never requires touching this file — just compose different children.

**Ghost CTA hover:** the "View all" / "More info" ghost button uses `hover:bg-pear`, matching the canonical `Button intent="ghost"` convention. `NavbarDropdown`'s trailing CTA follows the same rule — ghost/transparent CTAs across the system always use `bg-pear` on hover, never `bg-frost`.

---

### ResumeLearning

564×317 home-page learning card (Figma node 15718-2127 "ResumeLearning"). Two shape families cover all six Figma variants:

- **Hero family** (`variant="start" | "continue"`) — full-bleed background image + 119° dark→transparent overlay gradient + text block (eyebrow + title, top-left) + emerald "Start learning" / "Continue learning" CTA with trailing `PlayCtaIcon` (white circle + emerald triangle, turns leaf on hover to match the pill).
- **Gradient family** (`variant="quiz" | "challenge" | "activity" | "locked"`) — 150.15° `frost → lime` panel (or `emerald → ocean` for Activity with white text) + 60px centred glyph + text block + emerald Arrow-right CTA. `locked` swaps the CTA for an "Available on …" date line.

```jsx
<ResumeLearning variant="start" image={johnnyImg} onCta={openLp} />
<ResumeLearning variant="continue" image={johnnyImg} onCta={resumeLp} />
<ResumeLearning variant="quiz" onCta={startQuiz} />
<ResumeLearning variant="challenge" onCta={startChallenge} />
<ResumeLearning variant="locked" availabilityLabel="Available on 27th of May 2024" />
<ResumeLearning
  variant="activity"
  description={<p>Make the most of what you've learned …</p>}
  centerSlot={<div className="size-[60px] rounded-full overflow-hidden ring-2 ring-white"><img src={caraImg} /></div>}
  onCta={startActivity}
/>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `variant` | `"start"` \| `"continue"` \| `"quiz"` \| `"challenge"` \| `"activity"` \| `"locked"` | `"start"` | |
| `image` / `imageAlt` | string | — | Hero variants only |
| `eyebrow` / `title` | string | Figma defaults per variant | Override the top copy |
| `description` | ReactNode | — | Activity variant body |
| `ctaLabel` | string | Figma defaults per variant | |
| `onCta` | function | — | |
| `ctaIcon` | ReactNode | Play (hero) / Arrow (panel) | |
| `availabilityLabel` | string | `"Available on 27th of May 2024"` | `locked` only |
| `centerSlot` | ReactNode | Default glyph per variant (QuizIcon / AchievementIcon / LockIcon / FaceHappyIcon) | Drop a presenter photo or custom node |
| `className` | string | `""` | |

**Atomic composition:** reuses `PlayFilledSvg` (raw — bypasses `wrap()` for two-tone theming, same pattern as `RoundFilledButton`), `ArrowRightIcon`, `QuizIcon`, `AchievementIcon`, `LockIcon`, `FaceHappyIcon`. No new SVG assets.

---

### AssignedLearningBlock

628px home-page card for the learner's currently assigned learning path (Figma node 15718-2141 "LearningBlocks"). Wraps existing primitives into the "Your currently assigned learning path" layout: `HiringBlock` header (icon + title + "More info" ghost CTA) → `ResumeLearning` hero → footer title + two `ProgressBar` rows (time left + missions completed).

```jsx
<AssignedLearningBlock variant="start"    image={johnnyImg} onCta={startLp}    onMoreInfo={…} />
<AssignedLearningBlock variant="progress" image={johnnyImg} onCta={continueLp} onMoreInfo={…} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `variant` | `"start"` \| `"progress"` | `"start"` | Drives hero variant + progress values |
| `headerIcon` / `headerTitle` / `moreInfoLabel` / `onMoreInfo` | | | Forwarded to `HiringBlock` |
| `image` / `imageAlt` / `eyebrow` / `title` / `ctaLabel` / `onCta` | | | Forwarded to `ResumeLearning` |
| `contentTitle` | string | `"The 5 stories every Hiring Manager must tell"` | 16px DemiBold line under the hero |
| `timeProgress` / `timeLabel` | number / string | `50`/`"50 mins left"` (progress) · `0`/`"1 hr 30 mins left"` (start) | |
| `missionsProgress` / `missionsLabel` | number / string | `50`/`"1/2 Missions completed"` (progress) · `0`/`"0/2 Missions completed"` (start) | |
| `className` | string | `""` | |

**Atomic composition:** `HiringBlock` + `ResumeLearning` + `ProgressBar` + `LearningPathIcon` / `ClockIcon` / `MissionBadgeIcon`. No new primitives.

---

### SortButton

Inline table-header sort control (Figma node 7847-12357 "Secont filter custom"). 12px DemiBold label paired with a stacked up/down arrow column.

```jsx
<SortButton label="Mission" state="none" onClick={cycle} />  {/* unsorted — black-75, both arrows */}
<SortButton label="Mission" state="desc" onClick={cycle} />  {/* link-blue, only down arrow visible */}
<SortButton label="Mission" state="asc"  onClick={cycle} />  {/* link-blue, only up arrow visible   */}
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | string | — | Required column label |
| `state` | `"none"` \| `"asc"` \| `"desc"` | `"none"` | Parent owns transitions (typical cycle: none → desc → asc → none) |
| `onClick` | function | — | |
| `className` | string | `""` | |

**Stable width:** the "hidden" arrow in `asc` / `desc` is rendered at `opacity-0` rather than removed, so column width stays identical across states and surrounding rows don't reflow. Reuses `DropdownArrowUpIcon` + `DropdownArrowDownIcon` at 12px.

---

### InsightsRow

1216px insights-table row (Figma node 15831-3518 "UserBlocksInsights"). Two shape variants stacked with a flex column to build the full table:

- `variant="header"` — pear bg (60px tall), each cell is a `SortButton` with per-column sort state.
- `variant="row"` — data row. Two colour schemes (`colour="green"` frost → pear / `colour="grey"` black-5 → black-10) with native CSS hover, ending in an emerald View CTA + trailing `ShowIcon`.

```jsx
<div className="flex flex-col w-[1216px]">
  <InsightsRow variant="header" cells={['Feedback type', 'Severity Guidance:', 'Date']} sortState={['asc','none','none']} onSort={setSort} />
  <InsightsRow colour="green" cells={['Confidential or sensitive information', 'Critical', '23 Feb 2026']} onCta={openFeedback} />
  <InsightsRow colour="grey"  cells={['Non job related questions',             'Critical', '23 Feb 2026']} onCta={openFeedback} />
  …
</div>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `variant` | `"header"` \| `"row"` | `"row"` | |
| `colour` | `"green"` \| `"grey"` | `"green"` | Data rows only |
| `cells` | string[] | `[]` | 3 text cells |
| `columnWidths` | number[] | `[400, 140, 140]` | |
| `actionWidth` | number | `200` | Right-aligned action column |
| `ctaLabel` / `ctaIcon` / `onCta` | | `"View"` / `<ShowIcon size={12} />` | Data row CTA |
| `sortable` | bool \| bool[] | `true` | Header only |
| `sortState` | `"none"\|"asc"\|"desc"` or array | — | Header only; single state applies to all, array per-column |
| `onSort` | function | — | `(index: number) => void` |
| `className` | string | `""` | |

Uses `w-full` + `justify-between` so rows always stretch to fill the parent column (1216px inside `InterviewFeedbackBlock`). Composes `SortButton` (header cells) + `ShowIcon` (View CTA) — no inline sort-arrow SVG.

---

### InterviewFeedbackBlock

1280px "Your interview feedback" insights table card (Figma node 15831-3546 "InterviewerMetric"). Three variants driven entirely by data (no variant enum):

- **Empty** — `rows={[]}`. Column header still renders above a full-width frost empty-state pill with `InterviewingIcon` + "No interview feedback.".
- **List** — `rows={[…]}`. Header + alternating green/grey data rows (zebra striped via `i % 2`).
- **Paginated** — add the `pagination` prop. Appends a right-aligned `ItemsPerPage` inside the card and a centred `Pagination` bar in the footer.

```jsx
<InterviewFeedbackBlock
  rows={[
    { cells: ['Confidential or sensitive information', 'Critical', '23 Feb 2026'], onView: () => {} },
    { cells: ['Non job related questions',             'Critical', '23 Feb 2026'], onView: () => {} },
    …
  ]}
  sortState={['asc', 'none', 'none']}
  onSort={setSort}
  pagination={{
    currentPage: 1, totalPages: 3, onPageChange: setPage,
    itemsPerPage: 10, onItemsPerPageChange: setPerPage,
  }}
/>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` / `description` / `icon` | string / ReactNode | Figma defaults + `<FeedbackIcon size={32} />` | Header row |
| `columns` | string[] | `['Feedback type', 'Severity Guidance:', 'Date']` | |
| `columnWidths` / `actionWidth` | number[] / number | `[400, 140, 140]` / `200` | |
| `sortable` / `sortState` / `onSort` | | | Forwarded to header `InsightsRow` |
| `rows` | `{ cells: string[], onView?: () => void }[]` | `[]` | Empty → empty-state variant |
| `emptyIcon` / `emptyLabel` | ReactNode / string | `<InterviewingIcon size={20} />` / `"No interview feedback."` | |
| `pagination` | `{ currentPage, totalPages, onPageChange, itemsPerPage?, itemsPerPageOptions?, onItemsPerPageChange? }` | — | Enables the paginated footer |
| `className` | string | `""` | |

**Atomic composition:** `InsightsRow` (header via `SortButton` + data zebra rows) + `ItemsPerPage` + `Pagination` + `FeedbackIcon` + `InterviewingIcon`. The empty state is inlined instead of `HomeBlock type="empty"` because `HomeBlock` caps at 564px (a home-page widget) while the empty row here spans the full 1216px column.

**Centering within 1440px:** the card is exactly 1280px, matching the main column inner width (`1440 − 2 × 80px padding`). When wrapped in a `bg-frost` backdrop, use `py-[40px] items-center -mx-[20px]` on the wrapper so the frost bleeds 20px into the column padding without pushing the 1280px card into overflow.

---

### InterviewPerformanceBlock

1280px "Your interview performance" KPI card (Figma node 15901-30112 "InterviewPerformance"). Same shell as `InterviewFeedbackBlock` (icon + H3 title + 14px description indented 56px) with an `InterviewMetricsBlock size="long"` body — the 3-up 240px percent cards for hiring plan coverage / risky behaviours / talk ratio.

```jsx
<InterviewPerformanceBlock />                              {/* Figma defaults: 84 / 0.2 neg / 52 */}
<InterviewPerformanceBlock metrics={customMetrics} />      {/* Override the three cards      */}
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` / `description` / `icon` | | `"Your interview performance"` / Figma copy / `<InterviewingIcon size={32} />` | |
| `metrics` | `{ progress, label, tooltip?, tone? }[]` | 3 Figma defaults (hiring plan coverage / risky behaviours negative / talk ratio) | Passed to `InterviewMetricsBlock` |
| `size` | `"small"` \| `"long"` \| `"roles"` | `"long"` | |
| `className` | string | `""` | |

**Atomic composition:** `InterviewMetricsBlock` + `InterviewingIcon` only. The shell (icon + title + description) is inlined rather than extracted into a shared primitive because only two cards use it so far; pull it into a shared `InsightsSection` if a third consumer appears.

---

### RoleHeader

1280×60 pear pill (Figma node 12364-13244) that crowns the Hire-page roles table. Single left-aligned label in 12px DemiBold.

```jsx
<RoleHeader />                                  {/* default — "Your roles" */}
<RoleHeader label="Role templates" width={1216} />  {/* inside RolesPanel */}
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `label` | string | `"Your roles"` | |
| `width` | number | `1280` | Pass `1216` when nesting inside a 1280px card with 32px padding |
| `className` | string | `""` | |

**Appearance:** `h-[60px] bg-pear rounded-[5px] px-[40px] py-[16px] flex items-center`. Label: `text-xs-strong font-demibold leading-[14px] text-black w-[260px]`. Kept as its own primitive (rather than reusing `InsightsRow variant="header"`) because the Hire table has no sort controls and no right-hand action column.

---

### RolesBlock

1280px Hire-page row (Figma node 12364-13249) sitting below `RoleHeader`. Covers the full 16-variant matrix with a single component:

- `type="role"` — Interview plan / Candidates / Practice outlined emerald pills + filled "Launch interview" CTA with trailing `ArrowRightIcon`.
- `type="template"` — 24px `InfoIcon` + filled "Use this template" CTA.
- `colour="green"` — `bg-frost` → `bg-pear` on hover. `colour="grey"` — `bg-black-5` → `bg-black-10` on hover. Hover is CSS-only, matching the `HomeBlock` pattern.
- `edit={true}` — trailing 32px `DotsMenu` (per-type owner options). `edit={false}` — viewer mode (no menu).

Meta line follows the Figma matrix:
- `role + edit` → single-line "Status: New".
- `role + !edit` → "Status: New | Assigned interview(s): round 2".
- `template + edit` → "You created this template | Date: 23 Feb 2026".
- `template + !edit` → "Created by: Andrew adams | Date: 23 Feb 2026".

Default owner-menu options (override via `roleMenuOptions` / `templateMenuOptions`):

| Type | Default menu |
|---|---|
| `role` | Delete this role · Edit role manager(s) · Edit role title · Save interview plan as template |
| `template` | Delete this template |

```jsx
<RolesBlock type="role" colour="green" edit width={1216} onLaunchInterview={launch} />
<RolesBlock type="template" colour="grey" edit={false} width={1216} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `type` | `"role"` \| `"template"` | `"template"` | |
| `colour` | `"green"` \| `"grey"` | `"green"` | |
| `edit` | boolean | `true` | Owner (3-dot `DotsMenu`) vs viewer mode |
| `title` | string | `"Product marketing manager"` | |
| `status` / `assignedLabel` / `createdByLabel` / `ownerLabel` / `dateLabel` | string | Figma defaults | Meta-line overrides |
| `onInterviewPlan` / `onCandidates` / `onPractice` / `onLaunchInterview` | function | — | Role CTAs |
| `onInfo` / `onUseTemplate` | function | — | Template CTAs |
| `roleMenuOptions` / `templateMenuOptions` | string[] | see matrix above | Override owner-menu options |
| `onMenuSelect` | function(option) | — | Fires when a menu option is clicked |
| `width` | number | `1280` | Pass `1216` inside `RolesPanel` |
| `className` | string | `""` | |

**Atomic composition:** `InterviewingIcon` / `UserIcon` / `AiPoweredIcon` / `ArrowRightIcon` / `InfoIcon` from the icon library + `DotsMenu`. The outlined / filled CTA styles are kept as small inline helpers (`OutlineCta`, `FilledCta`) because the canonical `Button variant="secondary"` fills on hover — here we want a plain outlined pill so the row-level bg-hover stays the only animation.

**Viewer-mode right alignment** (Figma spec): when `edit={false}` the right CTA container drops the `DotsMenu` but keeps the same visual end-of-row position as the edit-mode variant. Two extra rules handle this:
- **Role + viewer** → `pr-[56px]` on the right container (32px `DotsMenu` + 24px preceding gap).
- **Template + viewer** → right container fixed at `w-[258px]` so `InfoIcon` + "Use this template" pair lands in the same horizontal slot as the edit-mode layout (info + CTA + dots).

---

### DotsMenu

Vertical 3-dots trigger + right-aligned `DropdownMenu` panel. Atomic composition of `DotsVerticalIcon` + the existing `DropdownMenu`. Used as the contextual action menu on table rows / cards.

```jsx
<DotsMenu
  options={['Edit', 'Duplicate', 'Delete this role']}
  onSelect={(option) => handle(option)}
  size={32}
  align="right"
/>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `options` | string[] | `[]` | Menu option labels |
| `onSelect` | function(option) | — | Called when an option is clicked (menu closes automatically) |
| `size` | number | `32` | Trigger icon size in px |
| `align` | `"right"` \| `"left"` | `"right"` | Horizontal anchor of the panel |
| `ariaLabel` | string | `"More options"` | |
| `className` | string | `""` | |
| `menuClassName` | string | `""` | Forwarded to the inner `DropdownMenu` |

**Behaviour:** hover-open / leave-close. Keyboard focus on the trigger also opens; blur closes. Escape closes. The absolutely positioned panel is a DOM descendant, so its hover bubbles up and keeps the menu open while the mouse is over it. The 4px visual gap between trigger and panel is `pt-[4px]` on the panel wrapper (not `mt-[4px]`) so the gap itself stays inside the hover hit area.

---

### RolesPanel

1280px white card wrapping the Hire-page roles / interviews / templates overview (Figma frame 15878-26598 "Roles block content", 12 variants = 4 types × 3 states). Composes, top to bottom: tab row → `SearchLearningBlock` → `RoleHeader` → row slot / empty-state pill → optional `Pagination` footer.

```jsx
const [tab, setTab] = useState('Your roles')
const [query, setQuery] = useState('')
const TAB_CONFIG = {
  'Your roles': {
    searchPlaceholder: 'Search for roles', headerLabel: 'Your roles',
    emptyLabel: "So far there's no roles created by you",
    rows: roles.map(r => <RolesBlock key={r.id} {...r} width={1216} />),
    totalPages: 3,
  },
  'Assigned interviews': { /* … */ },
  'Role templates':     { /* … */ },
}
const active = TAB_CONFIG[tab]

<RolesPanel
  tabs={Object.keys(TAB_CONFIG)}
  activeTab={tab}
  onTabChange={setTab}
  searchValue={query}
  onSearchChange={setQuery}
  onSearch={() => runSearch(query)}
  onSearchClear={() => setQuery('')}
  searchPlaceholder={active.searchPlaceholder}
  headerLabel={active.headerLabel}
  emptyLabel={active.emptyLabel}
  pagination={active.totalPages > 1 ? {
    currentPage: page, totalPages: active.totalPages, onPageChange: setPage,
  } : undefined}
>
  {active.rows}
</RolesPanel>
```

**Three states — data-driven, no `variant` enum:**
- **Empty** — pass no children. The empty-state pill (frost bg, centred 20px `UserIcon` + 14px DemiBold label) auto-renders.
- **Some** — pass a handful of rows.
- **Full** — pass rows + a `pagination` prop. Matches Figma's 868px "Full" card which uses pagination rather than an internal scrollbar.

**Tab row:** 2 or 3 fixed 194×50 pills (`rounded-tl-[5px] rounded-tr-[5px] py-[16px]`, `whitespace-nowrap` centred label). Active = `bg-forest text-white`, inactive = `bg-frost text-black-75 hover:bg-pistache hover:text-black`. 1px black underline spans the full 1216px inner content width below the tab row.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `tabs` | string[] | `['Your roles', 'Assigned interviews']` | Tab labels |
| `activeTab` / `defaultActiveTab` / `onTabChange` | | | Controlled / uncontrolled tab state |
| `searchValue` / `onSearchChange` / `onSearch` / `onSearchClear` | | | Forwarded to `SearchLearningBlock` |
| `searchPlaceholder` | string | `"Search for roles"` | |
| `searchWidth` | number | `410` | |
| `header` | ReactNode | `<RoleHeader label={headerLabel} width={1216} />` | Override the column header |
| `headerLabel` | string | `"Your roles"` | |
| `children` | ReactNode | — | Row content. When empty, empty-state pill renders |
| `emptyIcon` | ReactNode | `<UserIcon size={20} />` | |
| `emptyLabel` | string | `"So far there's no roles created by you"` | |
| `pagination` | `{ currentPage, totalPages, onPageChange, itemsPerPage?, itemsPerPageOptions?, onItemsPerPageChange? }` | — | When `onItemsPerPageChange` is supplied, an `ItemsPerPage` selector renders right-aligned 16px below the last row |
| `className` | string | `""` | |

**Atomic composition:** `SearchLearningBlock` + `RoleHeader` + `Pagination` + `ItemsPerPage` + `UserIcon`. The tab pill is inlined as a local `PanelTab` helper — the canonical `TabButton` is text-hugging (pistache hover) whereas this panel needs fixed 194×50 pills with frost/forest colouring specific to the Hire panel.

**Footer layout** (Figma "Full" state): the card uses symmetric `p-[32px]` with `gap-[48px]` between the major sections (tabs / search / content / pagination). `ItemsPerPage` lives **inside** the content section — the content column is `flex flex-col gap-[16px] items-end`, with the header + rows stack stretched full-width at the top and the right-aligned `ItemsPerPage` selector 16px below the last row. `Pagination` is its own major section 48px below, centred inside the 1216px column via `flex justify-center`. Mirrors the `InterviewFeedbackBlock` footer pattern so both insights cards share the same shape.

**Search row → Standard search variant.** `RolesPanel` renders `SearchLearningBlock` without the `suggestions` / `onSuggestionClick` props, so the autocomplete dropdown never appears — this is the "Standard search" variant shown in the Input-Fields tab. Hire-tab placeholders (`"Search for roles"` / `"Search for interviews"` / `"Search for templates"`) are forwarded via `searchPlaceholder` and stay intact.

---

### ScoringBadge

NPS sentiment smiley + optional count label (Figma node 12767-1491 "ScoringComponent"). First component in the Interview-intelligence family.

```jsx
<ScoringBadge />                                  {/* Default — nonExisting, outlined */}
<ScoringBadge state="happy" selected />           {/* Filled, any state */}
<ScoringBadge state="sad" count={2} />            {/* Panel — smiley + count label */}
<ScoringBadge state="neutral" selected count={5} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `state` | `"nonExisting"` \| `"sad"` \| `"somewhatSad"` \| `"neutral"` \| `"somewhatHappy"` \| `"happy"` | `"nonExisting"` | Forwarded to `NpsSmileyButton.state` |
| `selected` | boolean | `false` | Outlined (false) vs filled (true) |
| `size` | `"small"` \| `"big"` | `"small"` | Forwarded to `NpsSmileyButton.size` |
| `count` | number \| string \| null | — | Panel variant trigger. **Minimum displayable count is 2** — anything below silently falls back to the smiley-only default (a single rater is conceptually a Default badge with `users`, not a panel). When valid, renders the panel: smiley + 4px gap + 14px DemiBold label. Panel is always shown filled — outlined panel does not exist |
| `users` | string[] | — | Optional rater names. When present, the badge surfaces a small ocean `Tooltip` (size `"Small"`) above on hover/keyboard focus listing the names joined by ", ". Works on **both** Default and Panel variants — passing `users` to a Default badge surfaces the single rater on hover even when the count would be too low to show as a panel |
| `onClick` | function | — | |
| `ariaLabel` | string | — | |
| `className` | string | `""` | |

**Atomic composition:** reuses `NpsSmileyButton` (size `"small"` = 32px) and `Tooltip` size `"Small"` for the rater-name reveal. Default state is `nonExisting` — blue outlined ring with diagonal bar — the "no rating" placeholder used in empty insights cells.

**Tooltip position (Figma node 15135-29106 "PanelScoresColsedBlock"):** centred over the 32px smiley regardless of variant — the trailing count label, when present, doesn't pull the tooltip off-axis. Caret-to-badge gap is **4px** via `bottom-[calc(100%-6px)]` (the `Tooltip` primitive bakes in its own `pb-[10px]` above the caret tip; we overlap the badge top by 6px to land at 4px). The 6px overlap also bridges the cursor gap so moving from badge → tooltip stays inside the hover hit area.

---

### InterviewPlanTabs

Tab row for picking between interview rounds (Figma node 12719-1344 "InterviewPlanTabs", variants 2 / 3 / 4 rounds). Each pill is fixed 193×50 with rounded top corners, 24px gap, 14px DemiBold label, and a 1px black underline stretching the full parent width.

```jsx
<InterviewPlanTabs count={3} />                              {/* 3 default-labelled rounds */}
<InterviewPlanTabs count={4} activeIndex={idx} onChange={setIdx} />
<InterviewPlanTabs rounds={['Phone screen', 'Technical', 'Final']} defaultActiveIndex={1} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `rounds` | string[] | — | Custom labels. Overrides `count` |
| `count` | 2 \| 3 \| 4 | `2` | Auto-generates `['Interview round 1', …]` |
| `activeIndex` / `defaultActiveIndex` / `onChange` | | | Controlled / uncontrolled selection |
| `className` | string | `""` | |

**Appearance:** Active = `bg-forest text-white`. Inactive = `bg-frost text-black-75 hover:bg-pistache hover:text-black`. `whitespace-nowrap` + `overflow-hidden` keep labels on a single centred line.

**Why not reuse `RolesPanel`'s `PanelTab`?** The geometry is near-identical (194 vs 193 px — a Figma rounding quirk, same forest/frost colouring, same 24px gap, same 1px underline). Kept separate because the APIs diverge: `RolesPanel` mixes named tabs from a fixed enum, whereas this row is always a numbered list of rounds where the parent typically just supplies `count`.

---

### InterviewPlanTopbar

1062px sticky top bar for the Interview-plan page (Figma node 14416-12564 "InterviewPlanStickyTopbar"). Heading block on the left, CTA row on the right, `InterviewPlanTabs` across the bottom. Three variants via a single `variant` prop, each picking its own default title / description / CTA set.

```jsx
<InterviewPlanTopbar variant="default"     onAddRound={add} onApprove={approve} />
<InterviewPlanTopbar variant="role-owner"  onViewCandidates={view} onAddRound={add} />
<InterviewPlanTopbar variant="interviewer" onViewCandidates={view} />

{/* Forwarded tab state */}
<InterviewPlanTopbar
  variant="default"
  count={4}
  activeRoundIndex={round}
  onRoundChange={setRound}
/>
```

| `variant` | Default title | CTAs |
|---|---|---|
| `default` | "Review and approve your interview plan" | `Add round` (secondary + `AddIcon`) + `Approve Interview Plan` (primary + `CheckIcon`) |
| `role-owner` | "Interview plan for [Role name]" | `View candidates` (secondary + `ShowIcon`) + `Add round` (secondary + `AddIcon`) |
| `interviewer` | "Interview plan for [Role name]" | `View candidates` only |

| Prop | Type | Default | Notes |
|---|---|---|---|
| `variant` | `"default"` \| `"role-owner"` \| `"interviewer"` | `"default"` | |
| `title` / `description` | string | Figma defaults | Override the variant default copy |
| `onAddRound` / `onApprove` / `onViewCandidates` | function | — | CTA handlers (only rendered where the variant includes each) |
| `rounds` / `count` / `activeRoundIndex` / `defaultActiveRound` / `onRoundChange` | | | Forwarded to `InterviewPlanTabs` |
| `width` | number \| string | `1062` | Outer bar width |
| `className` | string | `""` | |

**Atomic composition:** every CTA is a plain `Button`. The default emerald colour scheme + `size="normal"` padding (`px-5 py-3 = 20/12`) + `gap-4` (16px) already match the Figma CTA spec exactly, so no inline button styling was needed. `InterviewPlanTabs` handles the round pills + underline below the header.

---

### ScoringRubric

998px rubric row (Figma node 12610-3052 "ScoringRubricInterviewPlan"). Title + horizontal row of scoring criteria separated by 1px vertical hairlines. Each cell stacks a 32px `ScoringBadge` above a 136px 12px-regular description.

```jsx
<ScoringRubric />                                  {/* Figma 6-state default */}
<ScoringRubric title="Scoring Rubric" items={items} />  {/* custom items */}
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` | string | `"Scoring Rubric"` | 14px DemiBold, above the row |
| `items` | `{ state, description }[]` | Figma 6-state rubric (nonExisting → happy) | |
| `width` | number \| string | `998` | |
| `className` | string | `""` | |

**Atomic composition:** reuses `ScoringBadge` (which in turn wraps `NpsSmileyButton`). The leading 1px divider is folded into each `RubricItem` rather than rendered as separate siblings so Tailwind's `justify-between` spacing stays consistent regardless of item count.

---

### InterviewContentBlock

Content pill for the interview-plan page (Figma node 12574-11296 "ContentBlocksHiringHelper", 15 variants). Four semantic types share the rounded 5px pill shell.

| `type` | Background | Lead icon | Body |
|---|---|---|---|
| `question` | `bg-pear` | `ReflectionIcon` | Numbered list item (question text) |
| `followUp` | `bg-frost` | `ReflectionIcon` | Bulleted list of follow-up items |
| `aiSummary` | `bg-frost` | `AiPoweredIcon` | Summary paragraph(s) |
| `myNotes` | `bg-black-5` | `EditPencilIcon` | `TextInput type="textarea"` |

```jsx
{/* Small pill — question / followUp only (295px compact row) */}
<InterviewContentBlock type="question" size="small" number={1} question="…" />
<InterviewContentBlock type="followUp" size="small" items={[…]} />

{/* Big card (487px) with header + body. Edit / undo toggles header actions */}
<InterviewContentBlock type="question" size="big" number={1} question="…" edit onEdit={fn} />
<InterviewContentBlock type="question" size="big" edit undo onEdit={fn} onUndo={fn} />

{/* State flags */}
<InterviewContentBlock type="question" size="big" loading />
<InterviewContentBlock type="aiSummary" summary={<>…</>} />
<InterviewContentBlock type="aiSummary" empty />              {/* "No transcript." */}
<InterviewContentBlock type="aiSummary" scroll maxHeight={300} summary={<>…</>} />
<InterviewContentBlock type="myNotes" notes="…" onNotesChange={fn} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `type` | `"question"` \| `"followUp"` \| `"aiSummary"` \| `"myNotes"` | `"question"` | |
| `size` | `"small"` \| `"big"` | `"big"` | Size axis applies to question / followUp only |
| `number` | number | `1` | Ordered-list number (question) |
| `question` | string | — | Body text (question) |
| `items` | string[] | `[]` | Bulleted follow-up lines |
| `summary` | ReactNode | — | AI-summary body |
| `empty` | boolean | `false` | AI-summary "no transcript" state |
| `scroll` | boolean | `false` | AI-summary scroll viewport + overlay `Scrollbar` |
| `maxHeight` | number | `300` | Scroll viewport height |
| `notes` / `onNotesChange` | | | myNotes textarea |
| `edit` | boolean | `false` | Big card — render `Modify` IconActionButton (AiEditIcon) in the header |
| `undo` | boolean | `false` | Big card — also render `Undo changes` (ResetIcon) before `Modify` |
| `onEdit` / `onUndo` | function | — | Header action handlers |
| `loading` | boolean | `false` | Replace body with `LoadSpinner size={40}` |
| `className` | string | `""` | |

**Atomic composition:** reuses `IconActionButton` (Modify/Undo header buttons — hover lime bg + ocean tooltip), `LoadSpinner size={40}` (loading state — Figma's 80×80 "Load spinner" frame is a bounding box; the inner glyph is ~27px, so 40px matches the visual weight), `TextInput type="textarea"` (myNotes body with the new `width="100%"` prop), and `Scrollbar` (AI-summary scroll overlay). Icons: `ReflectionIcon` / `AiPoweredIcon` / `EditPencilIcon` / `AiEditIcon` / `ResetIcon`.

---

### InterviewPlanBlock

1062px collapsible section card for the Interview-plan page (Figma frame 14376-10010, 28-variant matrix). Slot-based body — compose `InterviewContentBlock` rows and `ScoringRubric` strips inside to cover every type.

**Four orthogonal prop axes:**

- **`type`** — `closed` / `introduction` / `screening` / `screeningWithRubric` / `hiringCriteria` / `closeOut`. Semantic marker; all types share the same shell, the body is slot-based.
- **`attribute`** — `default` (full edit row + chevron), `noEdit` (interviewer view: hides edit icons + chevron), `assignQuestion` (Edit time only + "Questions asked by:" radio-button selector row), `questionAssigned` (no action icons + "Questions asked by: {name}" inline label).
- **`collapsed`** — hides the body, leaving the 96px header-only "Closed" view. Controlled (`collapsed` + `onToggle`) or uncontrolled (`defaultCollapsed`).
- **`isFirst` / `isLast`** — sequence rules. `isFirst` removes the `Move up` action from the DOM; `isLast` removes `Move down`. Hidden actions are dropped (not `opacity-0`) so the flex `gap-[24px]` collapses naturally — no phantom spacing.

**Header actions** — all wrapped in `IconActionButton` (hover lime bg + tooltip):

| Icon | Tooltip |
|---|---|
| `ClockIcon` | `Edit time` |
| `ArrowDownIcon` | `Move down` |
| `ArrowUpIcon` | `Move up` |
| `EraseIcon` | `Delete criteria` |

**Chevron** — 40px toggle button, `DropdownArrowDownIcon` / `DropdownArrowUpIcon` sized at **32px** (not the library-default 24px) to match Figma's `inset-[28.33%_13.33%_30%_13.33%]` visible glyph of ~29px inside the 40×40 tap target.

**Border** — 1px black by default. Ocean auto-applies for `attribute="assignQuestion"` / `"questionAssigned"` (Figma highlights those). The `highlighted` prop forces ocean on any attribute.

**Assign-question row** — 14px DemiBold `"Questions asked by:"` label + list of `RadioButton` + name checklist items (24px gap between items, 8px gap between each radio and label). Parent owns selection via `assigneeOptions: string[]` + `selectedAssignee: string | null` + `onAssigneeChange(name)`.

**Question-assigned row** — 14px DemiBold `"Questions asked by:"` + 14px Regular `{name}`, both inline (no avatar, no "Assigned to X" copy). Use `assigneeName: string`.

**Hiring-criteria rule** — one `ScoringRubric` per block, regardless of how many question rows the block contains. Stack the rows via `InterviewPlanBlock.Row`, then end with a single `<ScoringRubric items={rubric} />`.

```jsx
<InterviewPlanBlock
  type="hiringCriteria"
  title="Hiring criteria"
  duration="30 mins"
  goal="…"
>
  {rows.map((r, i) => (
    <InterviewPlanBlock.Row key={i}>
      <InterviewContentBlock type="question"  size="big" number={i+1} question={r.q} edit />
      <InterviewContentBlock type="followUp" size="big" items={r.follow} edit />
    </InterviewPlanBlock.Row>
  ))}
  <ScoringRubric items={HIRING_CRITERIA_RUBRIC} />
</InterviewPlanBlock>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` / `duration` / `goal` | string | | Header content |
| `type` | see list above | `"introduction"` | |
| `attribute` | `"default"` \| `"noEdit"` \| `"assignQuestion"` \| `"questionAssigned"` | `"default"` | |
| `collapsed` / `defaultCollapsed` / `onToggle` | | | Controlled / uncontrolled expand |
| `isFirst` / `isLast` | boolean | `false` | Hide Move up / Move down in a sequence |
| `highlighted` | boolean | `false` | Force ocean border |
| `assigneeOptions` / `selectedAssignee` / `onAssigneeChange` | | | assignQuestion row |
| `assigneeName` | string | — | questionAssigned row |
| `onEditTime` / `onMoveUp` / `onMoveDown` / `onDelete` | function | — | Header action handlers |
| `children` | ReactNode | — | Body content (slot) |
| `className` | string | `""` | |

**Sub-component:** `InterviewPlanBlock.Row` — flex row with 24px gap + 998px inner width for paired Question + Follow-up (2 × 487 + 24 = 998).

**Atomic composition:** `IconActionButton` (header actions), `RadioButton` (assign-question selector), `DropdownArrowDownIcon` / `DropdownArrowUpIcon` (chevron), icons `ClockIcon` / `ArrowUpIcon` / `ArrowDownIcon` / `EraseIcon`. Body content is composed by the parent from `InterviewContentBlock` + `ScoringRubric`.

---

### CandidateHeader

40px initials avatar + name block (Figma node 12727-1136). Two variants:

```jsx
<CandidateHeader name="Ethan Sunburst" role="Product marketing manager" />
<CandidateHeader variant="link" name="Ethan Sunburst" linkHref="https://www.linkedin.com/Ethan_Sunburst/" />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `variant` | `"default"` \| `"link"` | `"default"` | `default` → 18px DemiBold name + 14px Regular `Role: …` line. `link` → 18px name + 12px row "Link to ATS profile, CV, Linkedin profile:" + blue underlined URL |
| `name` | string | `"Ethan Sunburst"` | |
| `initials` | string | derived from name | |
| `role` | string | `"Product marketing manager"` | Default variant |
| `linkLabel` / `linkHref` / `linkText` | string | Figma defaults | Link variant |
| `className` | string | `""` | |

**Atomic composition:** reuses `Avatar variant="big"` (40px black-75 disc, 16px Medium initials). The link target opens in a new tab with `rel="noopener noreferrer"`.

---

### CandidateBlock

1062px Hire-page candidate row (Figma node 12827-2587). Composes `CandidateHeader` (link variant) on the left + primary "Review interviews" `Button` on the right. Owner mode (`edit`) trails a 32px `DotsMenu` (hover-open) with default options "Edit candidate" / "Delete this candidate".

```jsx
<CandidateBlock onReview={open} onMenuSelect={(opt) => …} />
<CandidateBlock edit={false} onReview={open} />  {/* viewer */}
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `name` / `initials` / `linkLabel` / `linkHref` / `linkText` | | Figma defaults | Forwarded to `CandidateHeader` |
| `ctaLabel` | string | `"Review interviews"` | Primary CTA |
| `onReview` | function | — | |
| `edit` | boolean | `true` | Owner (with DotsMenu) vs viewer |
| `menuOptions` | string[] | `['Edit candidate', 'Delete this candidate']` | |
| `onMenuSelect` | function | — | |
| `width` | number | `1062` | |
| `className` | string | `""` | |

**Atomic composition:** `CandidateHeader` + `Button` (default emerald primary, `ArrowRightIcon`) + `DotsMenu`.

---

### CoPilotHeader

375px white header card crowning the in-call AI assistant side panel (Figma node 12591-9767). Brand row (`AiPoweredIcon` + "Hire with SocialTalent") + candidate name + "Role | Round" meta line, with a 20px close button right-aligned via `justify-between`. The card lives inside a Microsoft Teams / Zoom marketplace app — its background sits on whatever chrome the host conferencing tool provides, so showcase examples render on a neutral grey panel rather than `bg-frost`.

```jsx
<CoPilotHeader
  name="Ethan Sunburst"
  role="Product marketing manager"
  round="Round 1"
  onClose={close}
/>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `brandLabel` | string | `"Hire with SocialTalent"` | 14px DemiBold beside the AI glyph |
| `name` | string | `"Ethan Sunburst"` | 16px DemiBold candidate name |
| `role` / `round` | string | Figma defaults | 10px Regular meta row, separated by a 1px hairline. Pass `round` falsy to drop the divider + round label |
| `onClose` | function | — | |
| `closeAriaLabel` | string | `"Close"` | |
| `width` | number | `375` | |
| `className` | string | `""` | |

**Atomic composition:** `AiPoweredIcon` + `XIcon`. The close button is inlined (not `IconActionButton`) because Figma doesn't show a lime hover bg or tooltip here.

---

### ConsentBlock

295px frost recording-consent card (Figma node 15323-20788, 4 variants). Asks — and confirms — whether the candidate consents to recording.

```jsx
<ConsentBlock state="ask" onYes={allow} onNo={deny} />
<ConsentBlock state="confirmOff" onCancel={cancel} onConfirm={turnOff} />
<ConsentBlock state="allowed" />
<ConsentBlock state="denied" />
```

| `state` | Layout | Body | Action |
|---|---|---|---|
| `ask` | column | "Does the candidate give consent to be recorded?" | No (red outline) / Yes (emerald outline) |
| `confirmOff` | column | "Are you sure? This will turn off recording." | Cancel (text) / Yes (emerald primary) |
| `allowed` | row, justify-center | "Candidate approved recording." | 20px emerald `ChecklistCircleIcon` |
| `denied` | row, justify-center | "Recording has been turned off." | 20px red `FailFilledIcon` |

| Prop | Type | Default | Notes |
|---|---|---|---|
| `state` | see above | `"ask"` | |
| `question` / `confirmLabel` / `allowedLabel` / `deniedLabel` | string | Figma defaults | Per-state copy override |
| `onYes` / `onNo` / `onCancel` / `onConfirm` | function | — | |
| `width` | number | `295` | |
| `className` | string | `""` | |

**Atomic composition:** reuses `ChecklistCircleIcon` and `FailFilledIcon` with `[&_circle]:fill-emerald` / `[&_circle]:fill-stop` recolouring (same pattern `AccessIndicator` and `Message` use). The Yes/No/Cancel CTAs are inlined as compact 12px DemiBold pills (16/8 padding) — narrower than the canonical `Button size="small"`.

---

### CoPilotContentBlock

295px content pill used inside `CoPilotSection` (Figma node 12586-8121 family). Two visual tones:

```jsx
<CoPilotContentBlock tone="pear" icon={<ReflectionIcon size={20} />} items={[question]} />
<CoPilotContentBlock tone="frost" icon={<MoreQuestionsIcon size={20} />} items={followUps} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `tone` | `"pear"` \| `"frost"` | `"pear"` | `pear` (#E2FFDC) → primary content (instruction / main question / hire prompt / next-step). 12px DemiBold ordered list, `px-[12px] py-[16px]`. `frost` (#EBF5EB) → follow-up bullets, 12px Regular bulleted list, `p-[12px]` |
| `icon` | ReactNode | — | 20px leading icon — typically `ReflectionIcon` (questions) / `MoreQuestionsIcon` (follow-ups) / `FaceHappyIcon` (intro instruction) |
| `items` | string[] | `[]` | List items |
| `start` | number | `1` | Pear ordered-list start number — pass `2`, `3` … to keep numbering continuous across multiple blocks (Criteria 2 stacks two question blocks numbered 1 and 2) |
| `width` | number | `295` | |
| `className` | string | `""` | |

**Atomic composition:** pure layout primitive. Consumer supplies the icon and items. `MoreQuestionsIcon` is a new icon (speech bubble + plus) added to the icon library specifically for the follow-up frost variant — `reflection.svg` had the question-mark glyph, this one swaps the dot+stem for a `+`.

---

### CoPilotScoringPanel

295px row of six small (32px) outlined `NpsSmileyButton` instances (Figma node 12688-10332 / 12688-10347). Single-select via `value` / `onChange`. Each smiley reveals a small ocean tooltip on hover or keyboard focus.

```jsx
const [score, setScore] = useState(null)
<CoPilotScoringPanel value={score} onChange={setScore} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `value` | `"nonExisting"` \| `"sad"` \| `"somewhatSad"` \| `"neutral"` \| `"somewhatHappy"` \| `"happy"` \| undefined | — | Currently selected smiley (filled appearance) |
| `onChange` | function | — | `(state) => void` |
| `width` | number | `295` | |
| `className` | string | `""` | |

**Hover tooltip mapping:** nonExisting → "None existing" (align Left), sad → "Poor", somewhatSad → "Fair", neutral → "Good", somewhatHappy → "Great", happy → "Excellent" (align Right). Edge tooltips anchor to the smiley's outer edge so the bubble doesn't clip the row — only the caret position shifts via `Tooltip align`.

**Atomic composition:** reuses `NpsSmileyButton` size `"small"` and `Tooltip` size `"Small"`. Differs from `ScoringRubric` in two ways: no description text, and a fixed 295px row (not the 998px rubric strip).

---

### CoPilotSection

327px section card shell for the in-call AI assistant (Figma frame 12586-8121, 7 types × 4 states × Panel No/Yes). White card with a 1px black border, 16px padding. Two visual modes — collapsed (52px header-only) and expanded (header + slot body).

Body is fully slot-based. Compose the four primitives that ship alongside this shell — `CoPilotContentBlock`, `CoPilotScoringPanel`, `ConsentBlock`, and a notes textarea — to produce every Figma section type:

```jsx
<CoPilotSection title="Go-to-Market Strategy Development" subtitle="Paula Hatch (me)" duration="10 min">
  <div className="flex flex-col gap-[8px] items-start w-full">
    <CoPilotContentBlock tone="pear" icon={<ReflectionIcon size={20} />} items={[question]} />
    <CoPilotContentBlock tone="frost" icon={<MoreQuestionsIcon size={20} />} items={followUps} />
  </div>
  <CoPilotScoringPanel value={score} onChange={setScore} />
  {/* notes textarea — small inline helper or `TextInput type="textarea"` */}
</CoPilotSection>

<CoPilotSection title="Introduction" duration="5 min" defaultCollapsed completed />
<CoPilotSection title="Overall feedback" titleWidth={148} duration="After interview" />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` | string | `"Section title"` | 14px DemiBold, 200px column |
| `subtitle` | string | — | 12px Regular line under the title — used for Panel = Yes (assignee name e.g. "Paula Hatch (me)") |
| `duration` | string | `"5 min"` | Right-cluster timestamp ("5 min" / "10 min" / "After interview"). Pass `null` to hide |
| `titleWidth` | number | `200` | Override the title column width — Figma's "Closet overall" Overall-feedback closed pill uses 148px |
| `collapsed` | boolean | — | Controlled collapse state |
| `defaultCollapsed` | boolean | `false` | Uncontrolled initial state |
| `onToggle` | function | — | `(nextCollapsed: boolean) => void` |
| `completed` | boolean | `false` | When `collapsed && completed`, a 20px emerald `ChecklistCircleIcon` renders before the chevron |
| `width` | number | `327` | |
| `children` | ReactNode | — | Body slot — only rendered when expanded |
| `className` | string | `""` | |

**Header anatomy:** title block on the left (column with optional subtitle, fixed `titleWidth`), `gap-[24px]` right cluster on the right holding (a) optional 20px green `ChecklistCircleIcon` for the completed-collapsed state, (b) duration text, (c) chevron toggle. Chevron uses `DropdownArrowDownIcon` / `DropdownArrowUpIcon` at 20px (matches Figma's `inset-[28.33%_13.33%]` visible glyph).

**Card spacing:** collapsed → `gap-0` (single header row in a 52px frame). Expanded → `gap-[16px]` between header and body, with the body itself a `flex-col gap-[20px] items-end w-full` so multi-part bodies (instruction + consent + notes) breathe at the Figma cadence.

**Notes textarea:** the showcase uses a small inline `CoPilotNotes` helper because Figma shows two heights — 60px when empty (placeholder only) and 120px once the user has focused / typed. `TextInput type="textarea"` works too if you pass `width="100%"` and `minHeight={60}`.

---

### InterviewCompleteButton

Footer CTA / state for the in-call assistant (Figma node 15318-20783). Sits at the very bottom of the assistant side panel.

```jsx
<InterviewCompleteButton state="pending" onClick={complete} />
<InterviewCompleteButton state="completed" />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `state` | `"pending"` \| `"completed"` | `"pending"` | `pending` → outlined emerald `Button variant="secondary"` "Mark interview as completed" + 16px filled checklist circle. `completed` → read-only label + 24px filled checklist circle (rendered as `role="status"`, not a button) |
| `pendingLabel` / `completedLabel` | string | Figma defaults | |
| `onClick` | function | — | Pending only |
| `className` | string | `""` | |

**Atomic composition:** the pending state is the canonical `Button` `variant="secondary"` (outlined emerald) with a trailing `ChecklistCircleIcon`. Icon recolours via `[&_circle]:fill-emerald [&_path:last-child]:fill-white` — same recolour pattern `AccessIndicator`, `ConsentBlock`, and `Message` use to override hardcoded SVG fills.

**`darkMode` prop (Figma 16974-37525):** dark variant — pending flips to `Button variant="primary"` (filled emerald + white text) so the CTA reads on the black panel; completed label flips black → white. Status check disc stays emerald.

---

### TalkingIndicator

Voice-activity glyph for the in-person interview flow (Figma node 16333-57926 "Talking small no button"). Row of 4 24px-wide `bg-ocean` pills (`rounded-[12px]`) inside a 40px-tall container, all pills vertically centred. The 5 Figma frames vary per-pill **height** (24 / 32 / 40) to suggest a wave of speech moving across the row — every pill paints in the single `ocean` token (#02271F), so colour no longer cycles. Frame 0 (**Start**) is the resting state — all pills at 24px. The animation loop cycles **only through Talking 1 → Talking 4** — each of those frames has one 40px pill, and pills snap discretely between frames (no CSS height transition), so the cluster's envelope stays a constant 40px throughout the loop with no breathing. Pass `animated={false}` and a `frame` index for a static frame in showcases.

```jsx
<TalkingIndicator />                                {/* auto-animates, ~200ms per frame */}
<TalkingIndicator animated={false} frame={0} />     {/* Start (resting) */}
<TalkingIndicator animated={false} frame={2} />     {/* Talking 2 */}
<TalkingIndicator intervalMs={120} />               {/* faster cycle */}
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `animated` | boolean | `true` | When false, renders the single frame indexed by `frame` |
| `frame` | 0 \| 1 \| 2 \| 3 \| 4 | `0` | Static frame index. Clamped to the valid range |
| `intervalMs` | number | `200` | Animation cadence in ms |
| `ariaLabel` | string | `"Speaking"` | `role="img"` label |
| `className` | string | `""` | |

**Frame data (per Figma — all pills `bg-ocean`, vertically centred):**

| Frame | Pill heights | Peak pair | In animation loop? |
|---|---|---|---|
| 0 Start | 24 · 24 · 24 · 24 | — | No (resting state) |
| 1 Talking 1 | 40 · 40 · 24 · 24 | pills 1–2 | Yes |
| 2 Talking 2 | 24 · 40 · 40 · 24 | pills 2–3 | Yes |
| 3 Talking 3 | 24 · 24 · 40 · 40 | pills 3–4 | Yes |
| 4 Talking 4 | 40 · 24 · 24 · 40 | pills 4–1 | Yes |

Each Talking frame has an **adjacent pair** of pills at 40px, and the pair shifts one position per frame. The shared pill between consecutive frames (e.g. pill 2 is at 40 in both Talking 1 and Talking 2) stays at 40 throughout the smooth transition — so the cluster's max pill height never dips below 40 during the wave. No breathing, no bouncing.

**Atomic composition:** pure layout primitive — no other components reused, no SVG assets. Pills are `<div>` elements with the single `bg-ocean` Tailwind token; only inline `height` changes between frames. The container is locked to 40px (`h-[40px] min-h-[40px] max-h-[40px]`); wrappers don't override the height.

---

### RecordingComponent

Recording control for the in-person interview flow (Figma node 16333-58033). Label + `TalkingIndicator` stacked vertically on the left, 48px `RoundFilledButton` on the right. Tapping the button toggles between **Paused** ("Recording paused" caption + indicator at rest + green Rec disc) and **Recording** ("Recording" caption + indicator animating + lime Pause disc).

```jsx
{/* Uncontrolled */}
<RecordingComponent />
<RecordingComponent defaultRecording />

{/* Controlled */}
const [rec, setRec] = useState(false)
<RecordingComponent recording={rec} onChange={setRec} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `recording` | boolean | — | Controlled state |
| `defaultRecording` | boolean | `false` | Uncontrolled initial state |
| `onChange` | function | — | `(nextRecording: boolean) => void` |
| `recordingLabel` | string | `"Recording"` | Caption while recording |
| `pausedLabel` | string | `"Recording paused"` | Caption while paused |
| `className` | string | `""` | |

**Atomic composition:** pure assembly — `TalkingIndicator` (animated when recording, static `frame={0}` when paused) + `RoundFilledButton size={48}` (`type="rec"` while paused, `type="pause"` while recording). Same `size` prop pattern that `CalendarHeader` uses to render 44px arrow buttons. No new SVG assets, no inline styling primitives.

**Layout:** `inline-flex items-end gap-[42px]`. Left column: `flex flex-col items-center gap-[8px] w-[108px]` — 12px Medium ocean caption above the centred indicator. Right side: 48px round button.

**Accessibility:** `aria-label` on the button auto-flips between "Pause recording" and "Resume recording" so the toggle is announced correctly to screen readers.

---

### InPersonInterviewHeader

1062px page header for the in-person interview desktop view (Figma node 16333-58065). Sister of `CoPilotHeader` — same brand row + role + round meta line, but rendered on the page itself rather than the conferencing-app side panel: bigger H3 candidate name, `RecordingComponent` on the right (no close button), no fixed background card chrome (just `bg-white` surface + `py-[24px]` rhythm).

```jsx
{/* Uncontrolled — header manages its own recording state */}
<InPersonInterviewHeader />

{/* Controlled */}
const [rec, setRec] = useState(true)
<InPersonInterviewHeader recording={rec} onRecordingChange={setRec} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `brandLabel` | string | `"Hire with SocialTalent"` | 14px DemiBold beside the AI glyph |
| `role` | string | `"Product marketing manager"` | Pass falsy to drop the `Role: …` cell + divider |
| `round` | string | `"Round 1"` | Pass falsy to drop the round cell + divider |
| `name` | string | `"Ethan Sunburst"` | 24px DemiBold H3 candidate name |
| `recording` | boolean | — | Forwarded to `RecordingComponent` (controlled) |
| `defaultRecording` | boolean | `true` | Forwarded to `RecordingComponent` (uncontrolled) |
| `onRecordingChange` | function | — | `(nextRecording: boolean) => void` |
| `width` | number | `1062` | Outer shell width |
| `className` | string | `""` | |

**Atomic composition:** `AiPoweredIcon` + `RecordingComponent`. The vertical 14px hairline dividers between the meta cells follow the `CoPilotHeader` `w-px h-[14px] bg-black` pattern — kept inline because there are only two of them and they're load-bearing for the header layout. No new icons, no new SVG assets.

**Layout:** outer `flex items-center justify-between py-[24px]`. Left column (628px) stacks `gap-[16px]` between the meta row and the candidate name; meta row uses `gap-[8px]` between the brand pair, the dividers, and each text cell. Right cluster is the `RecordingComponent`, which already handles its own internal layout (`gap-[42px]` between the labelled indicator column and the 48px round button).

---

### InPersonHintBlock

487px hint pill used inside `InPersonInterviewBlock` body content (Figma nodes 16341-58391 / 16341-58415 / 16341-58491 etc.). Leading 20px icon + a DemiBold title row + body of either a single description paragraph OR a bulleted list. Two tones map to the two surfaces in the in-person interview body:

- `tone="pear"` — primary content (Welcome candidate, Question)
- `tone="frost"` — supporting content (Follow up questions, Next steps)

```jsx
{/* Pear — Welcome candidate (Introduction) */}
<InPersonHintBlock
  tone="pear"
  icon={<FaceHappyIcon size={20} />}
  number={1}
  title="Welcome candidate"
  description="Briefly share who you are, your role, and what to expect from the interview…"
/>

{/* Pear — numbered question (Hiring criteria / Close out) */}
<InPersonHintBlock
  tone="pear"
  icon={<ReflectionIcon size={20} />}
  number={1}
  title="Question"
  description="Tell me about a time when you developed or led a go-to-market strategy…"
  fluid                                                {/* shares a 998px row */}
/>

{/* Frost — bulleted Follow-up questions */}
<InPersonHintBlock
  tone="frost"
  icon={<MoreQuestionsIcon size={20} />}
  title="Follow up questions"
  bullets={[
    'What were your key goals and how did you define them?',
    'How did you determine target audiences and channels?',
  ]}
  fluid
/>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `tone` | `"pear"` \| `"frost"` | `"pear"` | Pill background |
| `icon` | ReactNode | — | 20px leading glyph |
| `number` | number | — | Optional numeric prefix on the title row — renders as `"{N}. {title}"`. Omit for follow-up / next-steps style pills |
| `title` | string | `""` | 14px DemiBold title (category label or noun-phrase heading) |
| `description` | string | `""` | 12px Regular paragraph body. Used when `bullets` is empty |
| `bullets` | string[] | — | 12px Regular bulleted list body (alternative to `description` — used by Follow-up questions / Next steps frost pills) |
| `width` | number | `487` | Fixed width when `fluid` is false |
| `fluid` | boolean | `false` | Stretch to `flex-1` inside a parent row instead of using `width`. Used inside Hiring-criteria / Close-out 998px 2-column rows so the pair splits the row evenly |
| `className` | string | `""` | |

**Different from `CoPilotContentBlock`** (295px, 12px DemiBold list, no description) and **`InterviewContentBlock`** (487px but the body is the question text itself + supports edit / undo header actions). This shape is unique to the live in-person interview view — composed pairs of pear question + frost follow-up share a row, and the title can be either a numbered category label ("1. Question") or a heading ("Follow up questions" / "Next steps").

---

### InPersonNotes

Bordered white textarea (Figma node 16341-61476, repeated across every in-person body type). 60px minimum height, `text-sm font-regular`, `placeholder:text-black-50`, focus border emerald. Width is the caller's responsibility — Overall feedback / Introduction stretch the notes to the full inner column (`width="100%"` default), Screening / Hiring criteria render them at 487px alongside the hint pills.

```jsx
<InPersonNotes />                                 {/* full-width, uncontrolled */}
<InPersonNotes width={487} />                     {/* paired with a hint */}
<InPersonNotes value={notes} onChange={setNotes} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `value` | string | — | Controlled value |
| `defaultValue` | string | `""` | Uncontrolled initial value |
| `onChange` | function | — | `(nextValue: string) => void` |
| `placeholder` | string | `"Notes can be entered now or after the interview."` | |
| `width` | number \| string | `"100%"` | |
| `minHeight` | number | `60` | |
| `className` | string | `""` | |

**Inlined here (not `TextInput type="textarea"`)** because `TextInput` is fixed at `w-[628px]` and pairs the textarea with a 16px Medium label/hint slot the in-person spec doesn't use.

---

### InPersonInterviewBlock

1062px in-person interview section card (Figma frame 16341-58080, **16 variants = 8 types × 2 attributes**). Sister of `InterviewPlanBlock` for the live interview view: no edit / move / delete header icons, slot-based body composed from `InPersonHintBlock` + `InPersonNotes` + `ScoringRubric`.

**Two header attributes:**
- `noEdit` — plain header (title + duration | goal + chevron). Black border.
- `questionAssigned` — adds a "Questions asked by: {name}" row above the body. Ocean border so assigned blocks visually stand out.

**Eight body types** are reachable via composition (no `type` enum on the component) — recipes documented as the showcase helpers in `App.jsx`:

- `closed` — collapsed (header only, chevron down)
- `introduction` — single pear hint pill (`FaceHappyIcon` + "1. Welcome candidate" + description) + full-width `InPersonNotes`
- `screening` — N (pear Question pill + per-question 487px `InPersonNotes`) cells in a 998px 2-up flow. Each screening answer is short, captured per-question. Question icon is an outlined `ChecklistCircleIcon` (fill stripped to ring + check)
- `screeningWithRubric` — same as Screening + `ScoringRubric` strip below
- `hiringCriteria1/2/3` — 1 / 2 / 3 (Question pear + Follow-up frost) **pairs** in 998px rows + a single `ScoringRubric` strip + a single full-width `InPersonNotes` at the bottom. Question icon is `ReflectionIcon`, follow-up icon is `MoreQuestionsIcon`
- `closeOut` — single (Question pear + Next-steps frost) pair in a 998px row + a single full-width `InPersonNotes`. Question icon is `ReflectionIcon`, next-steps icon is a circled `ArrowRightIcon` (composed inline — no dedicated SVG yet)
- `overallFeedback` — full-width `InPersonNotes` only

```jsx
{/* Closed */}
<InPersonInterviewBlock title="Introduction" duration="5 mins" goal="…" defaultCollapsed />

{/* Introduction (No edit) */}
<InPersonInterviewBlock title="Introduction" duration="5 mins" goal="Establish a good first impression">
  <div className="flex flex-col gap-[24px] w-full">
    <InPersonHintBlock icon={<FaceHappyIcon size={20} />} number={1} title="Welcome candidate" description="…" />
    <InPersonNotes />
  </div>
</InPersonInterviewBlock>

{/* Screening (Question assigned) */}
<InPersonInterviewBlock
  title="Screening questions"
  duration="10 mins"
  goal="Validate core HR and People Partnering experience…"
  attribute="questionAssigned"
  assigneeName="Paula Hatch"
>
  <div className="flex flex-wrap gap-[24px] w-[998px]">
    {questions.map((q, i) => (
      <div key={i} className="flex flex-col gap-[8px] w-[487px]">
        <InPersonHintBlock icon={<HintIcon />} number={i + 1} title="Question" description={q} />
        <InPersonNotes width={487} />
      </div>
    ))}
  </div>
</InPersonInterviewBlock>

{/* Hiring criteria — Question assigned + rubric */}
<InPersonInterviewBlock
  title="Hiring criteria"
  duration="15 mins"
  goal="Assess the criteria that this role is hired against"
  attribute="questionAssigned"
  assigneeName="Paula Hatch"
>
  <div className="flex flex-col gap-[24px] w-[998px]">
    {/* hint+notes pairs */}
    <ScoringRubric items={HIRING_RUBRIC} />
  </div>
</InPersonInterviewBlock>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` | string | `"Section title"` | 18px DemiBold H4 |
| `duration` | string | `"5 mins"` | Left half of the meta row |
| `goal` | string | `""` | Right half — prefixed with "Goal: " automatically. Pass empty for sections without a goal |
| `attribute` | `"noEdit"` \| `"questionAssigned"` | `"noEdit"` | Drives border colour + assignee row |
| `assigneeName` | string | `"[User name]"` | Used only when `attribute="questionAssigned"` |
| `collapsed` / `defaultCollapsed` / `onToggle` | | | Controlled / uncontrolled collapse |
| `width` | number | `1062` | |
| `children` | ReactNode | — | Body slot — composed from `InPersonHintBlock` + `InPersonNotes` + `ScoringRubric` |
| `className` | string | `""` | |

**Atomic composition:** chevron uses `DropdownArrowDownIcon` / `DropdownArrowUpIcon` (32px glyph inside a 40px tap target — matching the existing `InterviewPlanBlock` chevron geometry). Border colour flips ocean for `questionAssigned` per Figma spec. No header action icons (no `IconActionButton`s) — that's the whole point of the "No edit" attribute name in Figma. Body is fully slot-based, so Overall-feedback (just notes) and Hiring-criteria-3 (3 question pairs + rubric) reuse the same shell.

**Closed-state header layout:** when `isCollapsed` is true the outer flex switches to `gap-0` so the card collapses to its 96px header-only height per Figma — the header itself stays the same; the only change is the chevron flips from up to down and the body is removed.

---

### CandidateNavRow

Compact candidate selector pill (Figma node 13608-9176, 3 states: default / hover / Selected). 16px round avatar/disc + 14px DemiBold name in a 10px-rounded pill, used in the post-interview review flow to navigate between candidates being reviewed.

```jsx
<CandidateNavRow name="Ethan Sunburst" />
<CandidateNavRow name="Ethan Sunburst" selected />
<CandidateNavRow name="Ethan Sunburst" onClick={() => pick('ethan')} />

{/* Custom-coloured disc (e.g. SpiderChartBlock legend) */}
<CandidateNavRow
  name="Ethan Sunburst"
  avatar={<span className="size-[16px] rounded-full" style={{ backgroundColor: '#02271F' }} />}
/>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `name` | string | `"Ethan Sunburst"` | Label |
| `avatar` | ReactNode | — | Override slot for the 16px leading element. When omitted, defaults to a `bg-forest` 16px disc. Pass any 16px node (initials, photo, coloured dot for chart legends) |
| `selected` | boolean | `false` | Frost-bg "current row" state |
| `onClick` | function | — | When set, renders as `<button>` with `aria-pressed`; CSS hover (pear bg) becomes interactive |
| `className` | string | `""` | |

**States:** `default` → `bg-white`. `hover` → `bg-pear` (#E2FFDC, CSS hover only when interactive and not selected). `selected` → `bg-frost` (#EBF5EB, the lighter "current" tone).

**Atomic composition:** pure layout primitive. The `avatar` slot is fully replaceable — when supplied it renders as-is (no nested wrapper), so `SpiderChartBlock`'s legend can drop in a per-series coloured 16px disc without fighting a hardcoded `bg-forest`.

---

### SpiderChartBlock

1061px hiring-criteria radar chart card (Figma frame 13346-7761, 8 variants: round 0 / Round 01 / Round 02 / Round 03 / Compare completed candidates [+ 1 / 2 / 3 selection states]). Two-column body: left 478px column with the A–J criteria list (each row reserves a 16px slot for the emerald checklist circle so labels stay aligned whether the criterion is checked or not) + right 360×360 inline SVG radar.

The radar has 5 concentric grey rings, 10 spokes, scale numbers 1–5 along the A axis, axis letters A–J around the perimeter (with 20px viewBox padding so the labels never clip), and one or more candidate polygons.

```jsx
{/* Empty round (round 0) — no criteria checked, no series */}
<SpiderChartBlock criteria={[…uncheckedAtoJ…]} series={[]} />

{/* Single candidate (Round 01/02/03) — partial filled emerald polygon */}
<SpiderChartBlock
  criteria={onlyAChecked}
  series={[{ name: 'Ethan Sunburst', color: '#147D5C', scores: [4,0,0,0,0,0,0,0,0,0], filled: true }]}
/>

{/* Compare — multi-candidate stroked-only overlays + legend + summary */}
<SpiderChartBlock
  title="Candidate performance overview"
  criteria={allChecked}
  series={[
    { name: 'Ethan Sunburst', color: '#02271F', scores: [5,4,4,3,4,3,4,5,4,3] },
    { name: 'Maya Moonbeam',  color: '#97F881', scores: [4,3,3,4,5,5,3,4,3,4] },
    { name: 'Liam Starshine', color: '#147D5C', scores: [4,5,5,4,4,4,3,3,3,3] },
  ]}
  summaryTitle="Interview summary: All candidates"
  summary={<>…paragraphs…</>}
/>

{/* Compare with one candidate selected (Compare 1/2/3) */}
<SpiderChartBlock
  title="Candidate performance overview"
  criteria={allChecked}
  series={…}
  selectedSeries="Ethan Sunburst"      // filled polygon + frost legend chip
  onSeriesSelect={setPicked}            // makes legend chips clickable
  summaryTitle="Interview summary: Ethan Sunburst"
  summary={<>…</>}
/>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `title` | string | — | Optional H4 title above the criteria list (compare mode) |
| `criteriaTitle` | string | `"Hiring criteria"` | 16px DemiBold subhead |
| `criteria` | `{ letter, label, checked? }[]` | A–J defaults | Each row reserves a 16px slot for the emerald `ChecklistCircleIcon` when `checked` is true |
| `series` | `Series[]` | `[]` | `{ name, color, scores: number[10], filled? }` — `scores` 0–5 in axis order (A=0..J=9). Missing/zero values collapse to the centre |
| `legend` | boolean | `false` | Force-render the legend even with one series. `series.length > 1` auto-shows it |
| `selectedSeries` | string | — | Series name. When set: that series flips to filled, the rest stroke-only, and the matching legend chip renders in `selected` (frost) state |
| `onSeriesSelect` | function | — | `(name) => void`. When supplied, legend chips become clickable. Pair with parent toggle logic (`prev === name ? null : name`) for click-to-deselect |
| `summaryTitle` / `summary` | string / ReactNode | — | Optional summary block under the chart (compare mode). Wrapped in a 600px column |
| `width` | number | `1061` | |
| `className` | string | `""` | |

**Atomic composition:** pure inline SVG (no charting library) for the radar — geometry is fully data-driven. Reuses `ChecklistCircleIcon` (criteria checks) + `CandidateNavRow` (legend chips, with the per-series colour passed via the `avatar` slot).

**SVG layout:** center (200, 200) inside a viewBox of `-20 -20 440 440`. Max chart radius 180 (5 rings × 36). Axis 0 (A) at the top; indices increase clockwise (B upper-right, C right, D lower-right, E lower, F bottom, G lower-left, H left, I upper-left, J upper-left). Letter labels sit at radius 198, scale numbers (1–5) sit on the A axis at radii 36–180 with an 8px right offset. The 20px viewBox padding ensures the top "A" letter doesn't clip against the SVG edge.

---

### PostReviewBlock

1062px post-interview review section card (Figma frame 15130-15968 "Post review blocks", 12 variants = 6 types × 2 panel attributes). Read-only counterpart to `InPersonInterviewBlock` and `InterviewPlanBlock` — used during the review flow to display every section captured during the live interview.

**Two header variants:**
- `default` — H4 title + duration | Goal: … row, 40px chevron toggle on the right
- `overallFeedback` — H3 round-name + a single-line meta row of `description | duration | Interviewer: {name}` (no chevron — the Overall feedback block is always shown)

**Six body types** (reachable via `children` slot composition):
- `closed` — header only
- `intro/closeout` — `InterviewContentBlock type="aiSummary"` + `type="myNotes"` (487px × 2)
- `screening` — AI Summary + 3-up CSS-grid of `ReviewQACard`s (314px columns; rows auto-equalise heights)
- `criteria` — AI Summary + My notes + interactive `ScoringRubric`
- `overallFeedback` — full-width "Overall feedback" notes block (uses the Overall feedback header variant)
- `score` / `no score yet` — header-only with a `closedSummary` slot before the chevron (smiley score / panel score row / "Criteria has not been scored yet" caption)

**Two panel attributes** (per body type):
- `panel="no"` — single interviewer
- `panel="yes"` — multi-interviewer panel: closed-state score variant surfaces N `ScoringBadge`s with counts (one per panelist) — each badge takes the existing `users` prop so hover/keyboard focus reveals the rater names; open-state body adds a row of pear "General feedback from {name}" cards (one per panelist) below the main body content. The pear cards reuse `InPersonHintBlock tone="pear"` with `fluid` so they split the 998px row evenly.

**Border colour:** ocean when expanded + non-`overallFeedback`; black for closed and Overall feedback (always — Overall feedback has its own permanent shape and never flips ocean).

```jsx
{/* Closed — header only */}
<PostReviewBlock title="Introduction" duration="5 mins" goal="…" defaultCollapsed />

{/* Closed score (Panel No) — single rater */}
<PostReviewBlock
  title="Introduction" duration="5 mins" goal="…" defaultCollapsed
  closedSummary={<ScoringBadge state="somewhatHappy" selected users={['Maria Smith']} />}
/>

{/* Closed score (Panel Yes) — 3 panelists with counts and rater tooltips */}
<PostReviewBlock
  title="Introduction" duration="5 mins" goal="…" defaultCollapsed
  closedSummary={
    <div className="flex gap-[40px] items-center">
      <ScoringBadge state="neutral"       selected count={2} users={['Maria Smith', 'Jordan Lee']} />
      <ScoringBadge state="somewhatHappy" selected count={2} users={['Priya Patel', 'Tom Reyes']} />
      <ScoringBadge state="happy"         selected count={2} users={['Anika Rao', 'Chris Mendez']} />
    </div>
  }
/>

{/* Open Criteria — AI Summary + My notes + interactive ScoringRubric */}
<PostReviewBlock title="Introduction" duration="5 mins" goal="…">
  <div className="flex gap-[24px] items-stretch">
    <InterviewContentBlock type="aiSummary" summary={summary} />
    <InterviewContentBlock type="myNotes" notes={notes} />
  </div>
  <ScoringRubric items={hiringRubric} />
</PostReviewBlock>

{/* Open Overall feedback (Panel Yes) — round header + full-width notes + 2 pear panelist cards */}
<PostReviewBlock
  variant="overallFeedback"
  title="Screening Interview"
  description="Confirm basic qualifications, align on initial skills, and understand motivation."
  duration="30 mins"
  interviewer="Maria Smith"
>
  <FullWidthOverallNotes>{overallText}</FullWidthOverallNotes>
  <PanelFeedbackRow panelists={[…]} />
</PostReviewBlock>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `variant` | `"default"` \| `"overallFeedback"` | `"default"` | Drives the header shape (and disables the chevron for Overall feedback) |
| `title` / `duration` / `goal` | string | Figma defaults | Default header content |
| `description` / `interviewer` | string | — | Overall feedback header — show description + Interviewer: {name} alongside duration |
| `closedSummary` | ReactNode | — | Right-cluster slot rendered before the chevron when collapsed (score smiley, "Criteria has not been scored yet" caption, panel-score row). Visible whether collapsed or expanded |
| `collapsed` / `defaultCollapsed` / `onToggle` | | | Controlled / uncontrolled collapse |
| `highlighted` | boolean | `false` | Force ocean border |
| `width` | number | `1062` | |
| `children` | ReactNode | — | Body slot — rendered only when expanded |
| `className` | string | `""` | |

**Atomic composition:** chevron uses `DropdownArrowDownIcon` / `DropdownArrowUpIcon` at 32px in a 40px tap target — same geometry as `InPersonInterviewBlock` and `InterviewPlanBlock`. Body is fully slot-based — no embedded variant logic or `type` enum on the shell. Body contents reuse `InterviewContentBlock` (aiSummary + myNotes), `ScoringRubric` (criteria scoring, now interactive), `ReviewQACard` (screening Q/A grid), and `InPersonHintBlock tone="pear"` (panelist feedback cards).

---

### ReviewQACard

314px black-5 read-only screening Q/A card (Figma node 15257-26617). Used inside `PostReviewBlock`'s Screening body in a 3-column CSS Grid.

```jsx
<ReviewQACard question="What are your salary expectations?" answer="…" />

{/* Inside a 3-up CSS grid — fluid + h-full make rows equalise heights to the tallest card */}
<div className="grid grid-cols-[repeat(3,314px)] gap-[24px]">
  {questions.map((q) => (
    <ReviewQACard key={q} question={q} answer={notes} fluid className="h-full" />
  ))}
</div>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `question` | string | `"Question"` | DemiBold title row alongside `EditPencilIcon` |
| `answer` | string | `""` | Body shown inside the bordered white answer frame |
| `width` | number | `314` | Used when `fluid={false}` |
| `fluid` | boolean | `false` | When true: `flex-1 min-w-0` instead of fixed width — for grid/flex-row use |
| `className` | string | `""` | |

**Equal-height rows:** the bordered answer frame uses `min-h-[120px] flex-1`, so when the parent grid stretches a card (via `h-full`) to match the row's tallest neighbour, the answer box flex-grows to fill the extra height. This matches Figma's "all cards in a row have equal height" pattern without baking per-card pixel heights.

---

### Scoring rubric — interactive selection (added)

`ScoringRubric` now supports clickable smileys for the post-review Criteria flow (Figma post-review-block Criteria variant). The rubric still works as a pure legend on the prep-stage `InterviewPlanBlock` — pass `interactive={false}` to keep that behaviour.

```jsx
{/* Uncontrolled — internal state */}
<ScoringRubric items={hiringRubric} />

{/* Controlled */}
const [score, setScore] = useState(null)
<ScoringRubric items={hiringRubric} value={score} onChange={setScore} />

{/* Display-only (legend mode) */}
<ScoringRubric items={hiringRubric} interactive={false} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `value` | string | — | Controlled selected `state` (e.g. `"happy"`) |
| `defaultValue` | string \| null | `null` | Uncontrolled initial selection |
| `onChange` | function | — | `(state \| null) => void` — fires with `null` when the currently-selected smiley is clicked again (toggle off) |
| `interactive` | boolean | `true` | Pass `false` for legend mode (no click handlers, no selection visuals) |

Selection forwards `selected` + `onClick` to each underlying `ScoringBadge`, so the matching badge fills with its per-state colour and the rest stay outlined. Clicking the same badge again toggles selection off; clicking another swaps it.

---

### Interview-assistant dark mode — palette swap convention

The in-call AI assistant lives inside the host conferencing tool's side panel — Microsoft Teams or Zoom. When the host runs in dark mode, the components flip their palette to read on a near-black surface. **Dark mode is implemented as a `darkMode` prop on every existing component, never as a duplicate "Dark" component.** Same shape, same layout, same composition — only the colours change.

The Figma frame for the dark family is **16974-36980 "Co pilot sections Darkmode"** plus the sibling nodes for header / consent / SSO / smiley / tooltip / completion CTA.

**Components that take a `darkMode` prop:**

| Component | Light → Dark colour swap |
|---|---|
| `NpsSmileyButton` | nonExisting blue → black-25 (light grey); neutral forest → white; somewhatHappy emerald → lime; happy / sad / somewhatSad keep their stop / warning / leaf colours. Filled face glyph picks per-state colour so light discs (white neutral, lime somewhatHappy) don't lose their face SVG to a white glyph |
| `Tooltip` | bubble + caret `bg-ocean` + white text → `bg-lime` + black text |
| `BrowserDownloadButton` | `bg-white` + `border-black` + black text + frost hover → `bg-transparent` + `border-black-25` + white text + ocean hover |
| `CoPilotHeader` | `bg-white` + black text → `bg-black` + white text + white hairline divider |
| `ConsentBlock` | `bg-frost` + black body → `bg-ocean` + white body. Yes / No outlined CTAs keep their white bg + red / emerald text (still readable on ocean). Filled emerald Yes is already correct. Status icons keep their emerald / stop disc. Cancel ghost button still uses the platform-wide ghost convention (`hover:bg-pear` + black text on hover) — in dark mode the resting label is white but flips to black on hover so the pear pill reads with dark text |
| `CoPilotSection` | card surface `bg-white` + `border-black` → `bg-transparent` + `border-black-25`; title / duration / chevron text → white. Body slot contents handle their own dark variants |
| `CoPilotContentBlock` | pear pill `bg-pear` → `bg-forest`; frost pill `bg-frost` → `bg-ocean`; icon + body text → white |
| `CoPilotScoringPanel` | forwards `darkMode` to each `NpsSmileyButton` and the per-smiley hover `Tooltip` so the lime bubble + black text matches the dark theme |
| `InterviewCompleteButton` | pending `Button variant="secondary"` (outlined) → `variant="primary"` (filled emerald + white text); completed label flips black → white. Status check disc stays emerald |

**Notes textarea (`CoPilotNotes` helper in `App.jsx`):** the notes field is inlined in the showcase rather than reusing `TextInput`, so the dark swap is local to that helper — `bg-white` + `border-black` → `bg-black` + `border-black-25`; placeholder `text-black-50` → `text-black-25`; filled note + caret colour follows the surface.

**Showcase backdrop:** dark Co-pilot sections render on `bg-black` panels (not `bg-ocean`). The frost follow-up pill flips to `bg-ocean` in dark mode, so the surrounding chrome must be a different shade — `bg-black` (#1D1D1B) — for the ocean follow-up to read against the panel. The `Interview assistant darkmode` tab sits at the end of the sidebar nav.

---

### Cara chat surface — components added

Components for Cara, the AI assistant chat surface (Figma family 2027 / 2042 / 2023 / 6092). Lifecycle order in the showcase: **Thinking** → **Loading** (loading variant) → **Animation** (typewriter streaming) → **Responded** (static reply) → **Error** → remaining variants → input → AI-powered activity badge → TalkingBlock → VoiceBackgroundAnimation.

#### ThinkingIndicator

5 × 24px circles with an 8px gap; complementary-palette colours rotate right one position per frame (pear → pistache → moss → forest → ocean), producing a soft wave. Auto-animates at 200ms/frame; pass `animated={false}` + `frame` (0–4) for static showcases. Sister of `TalkingIndicator` (in-person voice glyph) and `LoadSpinner` (generic spinner).

```jsx
<ThinkingIndicator />
<ThinkingIndicator animated={false} frame={2} />
```

#### CaraChatMessage

Cara chat thread row (Figma node 2042-1515, 6 variants):
- `response` — 40px Cara avatar + name + sound toggle + multi-paragraph body (children slot)
- `user` — pear pill on the right with the user's question
- `loading` — Cara avatar + name + sound + 5-dot `ThinkingIndicator` underneath
- `error` — Cara avatar + name + error caption + emerald "Try again" CTA centred at 628px
- `template` — 568px frost pill: bold title + InfoIcon + small "Review template" emerald CTA
- `criteria` — 568px frost pill: numbered list item + × remove icon

Sound toggle is controlled (`muted` + `onSoundToggle`) or uncontrolled (`defaultMuted`); reuses `IconActionButton` for the platform lime-hover + ocean tooltip behaviour. Cara's avatar is `Avatar variant="photo-chat"` (40px chat-row photo).

**Streaming reply (added):** the `response` variant now also accepts `paragraphs: string[]` + `typing: boolean` (+ `cps`, `onTypingDone`). When `typing` is set, the children are replaced with a `CaraTypewriter` so the reply types out with a soft gradient fade-in.

```jsx
<CaraChatMessage variant="response" src={caraImg}>
  <p>Multi-paragraph static reply…</p>
  <p>Second paragraph.</p>
</CaraChatMessage>

{/* Streaming */}
<CaraChatMessage
  variant="response"
  src={caraImg}
  typing
  paragraphs={['First line…', 'Second line…']}
  onTypingDone={() => setReady(true)}
/>
```

#### CaraTypewriter

Streaming-text animation primitive. Reveals an array of paragraph strings character-by-character at `cps` characters/second (default 79). Every character mounts inside a `<span>` running the `animate-cara-fade-in` Tailwind keyframe — `black-25 → black-50 → black` with a 2px upward drift and a tiny `blur(2px) → 0` fade. With ~12.7 ms per character and a 330 ms per-char animation, the trailing ~26 characters are mid-fade at any moment, so a soft grey→black gradient slides along the leading edge of the text as it streams.

Once a paragraph finishes, all its characters' animations have already settled to `text-black` so older paragraphs render as plain static text — no permanent fade tints, no permanent compositing cost (`both` fill mode holds the resting state).

```jsx
<CaraTypewriter
  paragraphs={['Great, your task is to…', 'Communication: …']}
  cps={79}
  onDone={() => setLoading(false)}
/>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `paragraphs` | string[] | `[]` | Paragraphs to type out, in order |
| `cps` | number | `79` | Characters per second |
| `onDone` | function | — | Fires once when streaming completes |
| `className` | string | `""` | |

#### CaraChatInput

628px Cara chat input pill (Figma node 2027-934, 5 variants reachable via composition — no `variant` enum):
- **Start** — `mic={true}` + empty value → outlined mic + placeholder + grey disabled Send
- **Writing** — `mic={true}` + non-empty value → mic + text + emerald active Send
- **speaking** — `speaking={true}` → ocean × cancel + `TalkingIndicator` (centred) + active Send
- **Start no mic** — `mic={false}` + empty → placeholder + grey Send
- **Writing no mic** — `mic={false}` + text → text + emerald Send

Auto-grows the textarea up to 120 px (so the 20 px top + 20 px bottom outer padding keeps the pill under Figma's 160 px cap). Enter sends, Shift+Enter inserts a newline.

```jsx
<CaraChatInput
  value={text}
  onChange={setText}
  speaking={speaking}
  onMicClick={() => setSpeaking(true)}
  onCancelSpeaking={() => setSpeaking(false)}
  onSend={(value) => submit(value)}
/>

{/* No-mic flavour */}
<CaraChatInput mic={false} value={text} onChange={setText} onSend={submit} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `value` / `defaultValue` / `onChange` | string / string / function | — / `""` / — | Controlled or uncontrolled |
| `placeholder` | string | `"Answer coach ST"` | |
| `mic` | boolean | `true` | Render the leading mic toggle |
| `onMicClick` | function | — | Mic clicked — caller flips `speaking` to true |
| `speaking` | boolean | `false` | Replaces the field with `TalkingIndicator` + an ocean × cancel button |
| `onCancelSpeaking` | function | — | × clicked while speaking |
| `onSend` | function | — | `(value \| null) => void` — fires with `null` when sending while speaking |
| `disabled` | boolean | `false` | |
| `className` | string | `""` | |

**Atomic composition:** reuses `TalkingIndicator` (speaking glyph) + `PodcastIcon` / `XIcon` / `ArrowUpIcon`. The mic, X, and Send pills are inlined 13/13-padded squares per Figma — `IconActionButton` would add lime-hover + tooltip chrome the spec doesn't use here.

#### AiPoweredActivity

"Ai powered activity" badge (Figma node 4794-8028, 2 variants — Default / beta). 32 px `AiPoweredIcon` + a stacked 12 px DemiBold "Ai powered / activity" label, with an optional `BetaIcon` chip on the right.

```jsx
<AiPoweredActivity />        {/* default */}
<AiPoweredActivity beta />   {/* with BETA chip */}
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `beta` | boolean | `false` | Renders the trailing `BetaIcon` |
| `label` | string | `"Ai powered\nactivity"` | Use `\n` to split into two stacked lines |
| `iconSize` | number | `32` | |
| `className` | string | `""` | |

#### TalkingBlock

Coach ST hero voice / thinking block (Figma node 6092-107 "Talking blk", 18 variants). Big sister of `TalkingIndicator`. Same building blocks (rounded emerald pills) but at hero scale, with extra states for the AI assistant's conversational lifecycle:

- `start` — single 80 × 80 emerald disc (4 stacked 80 × 80 pills collapse into one visible circle in Figma; we render one disc)
- `ready` — 4 × 80 × 120 emerald capsules in a 368 px row with 16 px gaps
- `talking` — animated. Auto-cycles 4 wave frames at 280 ms each (one pill peaks at 200 px, trailing 160 px, travelling left → right). `transition-[height]` smooths the height transitions.
- `thinking` — animated. Pulses between a vertical 80 × 100 capsule and a horizontal 100 × 80 capsule at 520 ms (Figma's 12 thinking frames are alternating pairs of these two shapes; the visible motion is identical). The wrapper is locked to a fixed `100 × 100` bounding box (`size-[100px]`) so the surrounding layout never reflows as the inner capsule morphs.

Static frames for showcases via `animated={false}` + `frame` (talking 0–3, thinking 0–1) — same convention as `TalkingIndicator` / `ThinkingIndicator`.

```jsx
<TalkingBlock state="start" />
<TalkingBlock state="ready" />
<TalkingBlock state="talking" />
<TalkingBlock state="thinking" />
<TalkingBlock state="talking" animated={false} frame={2} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `state` | `"start"` \| `"ready"` \| `"talking"` \| `"thinking"` | `"ready"` | |
| `animated` | boolean | `true` | |
| `frame` | number | `0` | Static-frame index when `animated={false}` |
| `intervalMs` | number | — | Override the per-state cadence (defaults: 280 ms talking, 520 ms thinking) |
| `ariaLabel` | string | — | |
| `className` | string | `""` | |

**Atomic composition:** pure layout primitive — coloured `<div>` pills using `bg-emerald`. No SVG assets.

#### VoiceBackgroundAnimation

400×400 ambient backdrop for the voice experience (Figma node 6092-133, 4 variants — Start / 90 / 180 / 270). A single soft, blurred pastel-green bloom orbits the square's centre clockwise: top → right → bottom → left. Designed to sit behind the `TalkingBlock` thinking state.

In code we collapse the four Figma frames into one continuous rotation: `animated={true}` (default) keeps the bloom layer rotating at 16 s/turn; pass `animated={false}` and an `angle` (0 / 90 / 180 / 270) for any static frame.

**No-cutoff geometry (key implementation note):**
1. The bloom layer is rendered at **1.5× the container size** (`-inset-[size/4]`), centred. That oversize is enough that the layer's inscribed area always covers the full visible square at every rotation — no corner gaps when the layer rotates between cardinal angles.
2. The layer carries a **pixel-pinned radial mask** anchored exactly at the visible square's edge: `radial-gradient(circle ${size/2}px at 50% 50%, black 60%, transparent 100%)`. The inner 60 % stays fully opaque; the outer 40 % feathers smoothly to fully transparent right at the container edge. Combined with `overflow-hidden` on the white square, the bloom always fades cleanly to `alpha 0` at the visible edge regardless of where the hot-spot has rotated to.
3. The bloom itself is a soft `radial-gradient(circle 360px at 50% calc(50% - 80px), …)` with stops feathering out to fully transparent at 95 %, plus `filter: blur(48px)` so the hot-spot reads as a Gaussian-blurred circle (matching the Figma asset, which is a blurred shape rather than a hard-stop gradient).

```jsx
<div className="relative size-[400px]">
  <VoiceBackgroundAnimation className="absolute inset-0" />
  <div className="absolute inset-0 flex items-center justify-center">
    <TalkingBlock state="thinking" />
  </div>
</div>

{/* Static showcase frames */}
<VoiceBackgroundAnimation animated={false} angle={90} size={180} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `size` | number | `400` | Outer square diameter in px |
| `animated` | boolean | `true` | |
| `angle` | 0 \| 90 \| 180 \| 270 | `0` | Static-frame angle when `animated={false}` |
| `className` | string | `""` | |

**Atomic composition:** pure layout primitive. The `voice-bg` keyframe lives in `tailwind.config.js` (`animate-voice-bg`) so the motion can be reused on any voice-experience surface without re-declaring it.

#### TalkingToCara

Cara chat voice-input control (Figma node 17331-40618). Sister of `RecordingComponent` for the in-person flow. Two states:

- `recording={false}` (Paused) — `TalkingIndicator` resting (Start frame, all 24px pills) + 48 px `RoundFilledButton type="speaking"` (mic). Tap mic to start.
- `recording={true}` (Recording) — `TalkingIndicator` animating through Talking 1 → 4 (pills snap discretely, cluster envelope a constant 40px) + 48 px `RoundFilledButton type="send"` (up arrow). Tap to fire `onSend` and drop back to paused.

```jsx
{/* Uncontrolled — internal state */}
<TalkingToCara onSend={() => submit()} />

{/* Controlled */}
<TalkingToCara recording={rec} onChange={setRec} onSend={() => submit()} />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `recording` / `defaultRecording` | boolean | — / `false` | Controlled or uncontrolled |
| `onChange` | function | — | Fires when the recording state flips |
| `onSend` | function | — | Fires when Send is tapped while recording |
| `pausedAriaLabel` | string | `"Start recording"` | |
| `recordingAriaLabel` | string | `"Send recording"` | |
| `className` | string | `""` | |

Pure assembly of existing primitives — no new SVG assets, no inline styling. Lives in the **Small components** tab next to `TalkingIndicator`.

Row layout uses `inline-flex items-center gap-[42px]` — the canonical 40px `TalkingIndicator` sits next to the 48px `RoundFilledButton`, both vertically centred. The indicator is used **without modification** (no className override, no transform). `animated={isRecording}` is passed so the indicator cycles its canonical Talking 1 → 4 animation while recording (each frame has one 40px pill, pills snap discretely so the cluster envelope stays a constant 40px), and rests at the Start frame while paused.

#### ContentMetaTitle

Stacked 2-line content type-title + meta block (Figma node 7684-9844, 9 variants — 3 types × 3 trailing variants). Used on content cards (e.g. the home-page "Newest released content" widget):

- Row 1: 16 px content-type icon + 14 px DemiBold black-75 type label ("Learning path" / "Mission" / "Course")
- Row 2: indented 24 px (so it lines up under the start of the type label, not the leading icon). Holds duration with a 10 px clock, a 1 px hairline, then one of three trailing variants:
  - **Default** — sub-content count or points (per type: `{count} missions` / `{count} Courses` / `{points} Points`)
  - **`badge="beta"`** — `BetaIcon` chip
  - **`badge="ai"`** — 12 px `AiPoweredIcon` + "Activities" text

```jsx
<ContentMetaTitle type="learning-path" duration="1 hr 35 mins" count={2} />
<ContentMetaTitle type="course" duration="15 mins" badge="beta" />
<ContentMetaTitle type="mission" duration="45 mins" badge="ai" />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `type` | `"learning-path"` \| `"mission"` \| `"course"` | `"learning-path"` | |
| `duration` | string | `""` | |
| `count` | number | — | Sub-content count (LP shows missions, Mission shows courses) |
| `points` | number | — | Course-only — replaces sub-icon with "{points} Points" |
| `badge` | `"none"` \| `"beta"` \| `"ai"` | `"none"` | Beta / AI variants replace the trailing element |
| `activitiesLabel` | string | `"Activities"` | Override the AI-variant label |
| `width` | number | `261` | |
| `className` | string | `""` | |

**Atomic composition:** reuses the same icon mapping as `ContentMetaRow` (`LearningPathIcon` / `MissionBadgeIcon` / `CourseIcon` / `ClockIcon` / `AiPoweredIcon` / `BetaIcon`) so the inline (one-line) and stacked (two-line) presentations stay visually in sync whenever a card swaps between them.

#### NewContentBlock

302 px vertical "Newest content" card (Figma node 10298-5232, 3 variants — Default / New tag / Co branding). White card, 20 px corner radius, 10 px ambient shadow. Layout: `ContentMetaTitle` → 302×173 hero image → 18 px DemiBold title → emerald primary "Learn more" `Button` with `ArrowRightIcon`. The image is full-bleed with `overflow-hidden` on the card so the rounded corners follow the silhouette.

Two flag props compose the 3 Figma variants (no `variant` enum):

- `newBadge={true}` — `InfoBar type="new"` overlays 10 px from the image's top-left
- `brand="ericsson"` — any `PresentedByBadge` logo value overlays 5 px from the image's bottom-left

Both can be combined freely (Figma doesn't ship that combo but the API supports it).

```jsx
<NewContentBlock image={presenterImg} title="Optimizing Sourcing Strategies" />
<NewContentBlock image={img} newBadge />
<NewContentBlock image={img} brand="accenture" />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `type` / `duration` / `count` / `points` / `badge` | | Forwarded to `ContentMetaTitle` (default `type="learning-path"`, `duration="1 hr 35 mins"`, `badge="ai"`) |
| `image` / `imageAlt` / `imagePosition` | string / string / string | — / `""` / `"center"` | Hero image; `imagePosition` maps to `object-position` |
| `newBadge` | boolean | `false` | Overlay forest "New" `InfoBar` |
| `brand` | `"ericsson"` \| `"accenture"` \| `"avanade"` \| `"cloudnova"` \| `"equinix"` | `null` | Overlay `PresentedByBadge` |
| `title` | string | `"Optimizing Sourcing Strategies"` | |
| `ctaLabel` / `onCta` | string / function | `"Learn more"` / — | |
| `width` | number | `302` | |
| `className` | string | `""` | |

**Atomic composition:** every visible part is an existing primitive — `ContentMetaTitle` / `InfoBar` / `PresentedByBadge` / `Button` / `ArrowRightIcon`. No new SVG assets.

#### FadeBackground

1440×831 immersive emerald hero backdrop (Figma node 14003-19229, 4 variants: Rectangle 1567 / 1568 / 1569 / 1570). A 150° emerald → ocean linear gradient on a square layer that rotates around the container's centre so the bright emerald hot-spot orbits the 4 corners (TL → TR → BR → BL) over a 16 s loop. Sister motion of `VoiceBackgroundAnimation` (the light pastel bloom backdrop) — same 16 s cadence so the two animations feel related when stacked.

The 4 Figma variants collapse into 4 static rotation snapshots, accessible via `animated={false}` + `frame`:
- `frame=0` (Rectangle 1567 "TL") → 0°
- `frame=1` (Rectangle 1568 "TR") → 60°
- `frame=2` (Rectangle 1570 "BR") → 180°
- `frame=3` (Rectangle 1569 "BL") → 240°

```jsx
<FadeBackground />                                  {/* default 1440×831, animated */}
<FadeBackground width={1280} height={720} />
<FadeBackground animated={false} frame={2} />       {/* static BR */}
```

**No-cutoff geometry:** the inner gradient layer is sized to the container's diagonal (`√(width² + height²)`) so any rotation fully inscribes the rectangular outer container — no empty corners exposed at any angle. `overflow-hidden` clips the layer's spillover.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `width` / `height` | number | `1440` / `831` | |
| `animated` | boolean | `true` | |
| `frame` | 0–3 | `0` | Static-frame index when `animated={false}` |
| `className` | string | `""` | Forwarded to the outer wrapper — use to set `rounded-*` etc. |

**Atomic composition:** pure layout primitive — no other components reused. The `fade-bg` keyframe lives in `tailwind.config.js` (`animate-fade-bg`) so the motion can be reused on any hero surface without re-declaring it.

---

### Tailwind keyframes / animation tokens

Beyond the original `spin-color` (LoadSpinner) and `onboarding-bg` (OnboardingBackground), three more keyframes were added in this Cara family:

| Token | Where | What |
|---|---|---|
| `animate-cara-fade-in` | `CaraTypewriter` | 0.33 s `cubic-bezier(0.22, 1, 0.36, 1)` per-character fade — opacity 0 + black-25 + `blur(2px)` + 2 px drift → opacity 1 + black-50 + no blur → resting `text-black`. `both` fill mode so finished spans hold the resting state. |
| `animate-voice-bg` | `VoiceBackgroundAnimation` | 16 s linear infinite rotation, `0deg → 360deg`. Same direction-of-spin convention as `spin-color`. |
| `animate-fade-bg` | `FadeBackground` | 16 s linear infinite rotation around the container centre — keeps the `translate(-50%, -50%)` centring intact while it rotates so the layer never drifts off-axis. Paired cadence with `voice-bg`. |
| `animate-block-reveal` | **Standard page-block reveal** — Practice hub, list views, tabbed content, anything that renders a stack of cards / rows | 0.55 s `cubic-bezier(0.34, 1.56, 0.64, 1)` (soft back-out bounce). Each block fades up from `opacity 0 + translateY(12px)`, overshoots its resting position by ~4 px, then settles. `both` fill mode so pre-delay items stay invisible until their turn. Pair with an inline `style={{ animationDelay: ${i * 120}ms }}` per index for the staggered "blank → one-by-one" cascade — combined with a `key={tab}` (or any other identity) on the wrapping container to force remount on tab/data switches. |

When adding new streaming / ambient motion, prefer extending these keyframes (or composing existing ones) over defining brand-new ones — the repeating "soft drift / soft fade-in" feel of the AI surfaces is part of the design language. **For new page sections that present a list of cards / rows, always reuse `animate-block-reveal` with the 120 ms stagger** so the entry motion is consistent across the platform — don't reimplement per-page entry animations.

---

### Talking indicator — fixed-height bounding box (refresh)

`TalkingIndicator` (in-person voice glyph) was tightened so its row height never fluctuates as the per-pill heights animate between 24 / 32 / 40 px. Outer row uses `flex h-[40px] min-h-[40px] max-h-[40px] shrink-0 items-center leading-none`; inner pill row also locks to `h-[40px]`. Per-pill `transition-[height]` (not `transition-all`) restricts the animation to height only, so the row's bounding box stays a stable 40 px regardless of which frame is active. The same pattern applies in the Recording component / In-person interview header.

The component now lives in the **Small components** tab (with the other status indicators — Load spinner, Carousel dots) rather than under In-person interview, so visual indicators stay in one place.

---

## Player page family

The player-page surface composes a left sidebar (mission stack with course
breakdown) beside the media-player canvas. Components are layered bottom-up
so each level only knows about its direct children.

### Icons added for the family

- `CheckedFilledIcon` (24px) — emerald-filled disc with white check. Used as
  the "complete" state in `CourseBlockNumberCircle` and as the leading
  affordance in completed `CourseBlock` discs. **Distinct from**
  `ChecklistCircleIcon` (black-filled disc + white check).
- `ChallengeIcon` — graduation-cap glyph used as the leading icon in the
  `available` `ChallengeBlock`. Path uses `currentColor` so colour is driven
  by parent `text-*` (because the `wrap()` icon utility sets inline
  `style="color: currentcolor"` which overrides any class on the SVG itself
  — apply colour on a wrapping `<span>`).

### CourseBlockNumberCircle

24px course-step disc (Figma 867-4754). Pastel ring around a black step
number with an emerald arc that fills clockwise as `progress` advances
(0 = start, 1–99 = in-progress). For the completed state, render
`<CheckedFilledIcon size={24} />` directly — the disc itself is not part of
this component.

```jsx
<CourseBlockNumberCircle progress={0}  number={1} />   // start
<CourseBlockNumberCircle progress={45} number={1} />   // in-progress arc
<CheckedFilledIcon size={24} />                        // completed
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `progress` | number | `0` | 0–100, drives the emerald arc length |
| `number` | number | `1` | Centre digit |
| `className` | string | `""` | |

**Implementation:** SVG ring with `pastel` background circle + emerald arc
(`-rotate-90` so the arc starts at the top). 2px stroke, `text-sm-strong
font-demibold` digit absolutely centred.

### CourseBlock

316px collapsible course row inside a mission's body slot (Figma 878-3525).

| State combo | Header bg |
|---|---|
| closed + idle | white |
| closed + hover | frost `#EBF5EB` |
| open + idle | frost `#EBF5EB` |
| open + hover | **pear `#E2FFDC`** |
| body (open) | white (LearningItem rows manage their own hover to frost) |

Three `type` values drive the leading 24px disc:
- `start` → `CourseBlockNumberCircle progress={0}`
- `current` → `CourseBlockNumberCircle progress={N}` (defaults to 50 if
  `progress` not provided)
- `completed` → `CheckedFilledIcon`

```jsx
<CourseBlock type="start"     number={1} timeLabel="22 mins" />
<CourseBlock type="current"   progress={45} timeLabel="12 mins left" />
<CourseBlock type="completed" timeLabel="0 mins left" />
<CourseBlock type="start" isNew open onToggle={...}>
  <LearningItem state="completed" title="The impact of racial discrimination" />
  ...
</CourseBlock>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `type` | `'start' \| 'current' \| 'completed'` | `'start'` | Drives the disc |
| `number` | number | `1` | Step digit (start / current) |
| `progress` | number | `0` | Arc value for `current` |
| `open` | boolean | `false` | |
| `hovered` | boolean | `false` | Force the closed-hover frame |
| `isNew` | boolean | `false` | Adds the "New ⭐" eyebrow above the title (10px DemiBold + 12px filled star) |
| `title` | string | `'Perspective One: Socio-Economic Status'` | |
| `timeLabel` | string | — | "22 mins" / "12 mins left" / "0 mins left" |
| `onToggle` | function | — | |
| `children` | node | — | Body rows (typically `<LearningItem>` instances) |

### MissionBlockArrows

74×134 collapse/expand tile (Figma 5909-21402) used inside `MissionBlock`.
Pastel by default, pistache on hover; 32px chevron `text-black-75` —
right-pointing when closed, up-pointing when open.

| State | Bg |
|---|---|
| idle | `pastel #C2F4C4` |
| hover | `pistache #CBE8C5` |

| Prop | Type | Default | Notes |
|---|---|---|---|
| `open` | boolean | `false` | Toggles chevron direction |
| `hovered` | boolean | `false` | Force the pistache frame |
| `fillHeight` | boolean | `false` | Drop the explicit `h-[134px]` so the tile picks up the parent flex row's stretched height (used inside `MissionBlock` so the arrow spans the full mission card height) |
| `onClick` | function | — | |

**Important:** when embedded inside a flex row that uses `items-stretch`,
pass `fillHeight` — applying `h-full` here doesn't work because the parent
row has no explicit height, so the child can't resolve `100%`. Dropping the
explicit height lets `items-stretch` size it to the row's tallest child.

### ChallengeBlock

316×72 footer that closes an open `MissionBlock` (Figma 867-4737). Three
states × idle/hover frames:

| State | Idle bg | Hover bg | Icon | Idle text | Hover text |
|---|---|---|---|---|---|
| `locked` | `black-5 #EDEDED` | `black-75 #545452` | `LockIcon` (black → white) | "Challenge locked" | "Watch all of the content in this mission to unlock the challenge" |
| `available` | `emerald` | `leaf #00A75D` | `ChallengeIcon` (white) | "Take the challenge" | same |
| `completed` | `emerald` | `leaf` | white disc + emerald `CheckIcon` (NOT `CheckedFilledIcon` — colours are inverted vs the course disc) | "Challenge completed" | same |

Only `available` renders as a `<button>` (the only interactive state).
`locked` swaps its message to the long instruction copy on hover via
opacity-cross-fade so both labels share the slot.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `state` | `'locked' \| 'available' \| 'completed'` | `'locked'` | |
| `hovered` | boolean | `false` | Force the hover frame |
| `onClick` | function | — | Only fires for `available` |

### MissionBlock

316px collapsible mission card (Figma 881-4934). Composes the eyebrow
(`MissionBadgeIcon` + "Mission N/T"), title, course count + time meta on the
left and a fill-height `MissionBlockArrows` on the right.

| State combo | Layout |
|---|---|
| closed + no badge | 154px tall, white bg |
| closed + isNew / isRefreshed | 186px tall, `InfoBar` between eyebrow and title |
| open | frost header (always) + 1px black-10 dividers + body slot + optional `challenge` slot |

The `type` value drives the lower meta row icon:

- `start` → `ClockIcon` + "22 mins" (default)
- `current` → `ClockIcon` + "12 mins left" (default)
- `completed` → `CheckedFilledIcon` + "0 mins left" (default)

Children are flattened recursively (so `<>...</>` wrappers work) and each
row is rendered with a divider after it. Pass `challenge={<ChallengeBlock />}`
for the footer slot.

```jsx
<MissionBlock type="current" missionNumber={1} title="Being an Ally"
              open isNew
              challenge={<ChallengeBlock state="available" />}>
  <CourseBlock type="completed" timeLabel="0 mins left" />
  <CourseBlock type="current" progress={45} timeLabel="12 mins left" />
</MissionBlock>
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `type` | `'start' \| 'current' \| 'completed'` | `'start'` | Lower-meta icon + default `timeLabel` |
| `missionNumber` | number | `1` | |
| `totalMissions` | number | `4` | |
| `title` | string | `'A guide to inclusive language'` | |
| `courseCount` | number | `4` | |
| `timeLabel` | string | per-type default | |
| `open` | boolean | `false` | |
| `isNew` | boolean | `false` | Adds `<InfoBar type="new" size="small" />` |
| `isRefreshed` | boolean | `false` | Adds `<InfoBar type="refreshed" size="small" />` |
| `arrowHovered` | boolean | `false` | Force the arrow tile's pistache frame |
| `onToggle` | function | — | |
| `children` | node | — | Course rows (Fragments are flattened) |
| `challenge` | node | — | Footer slot (typically `<ChallengeBlock />`) |

### PlayerSidebar

The sidebar shell (Figma 2-3946 / 3-1100). Two states with intentionally
different heights — the player canvas extends sideways when the sidebar
collapses:

| State | Width | Height | Bg |
|---|---|---|---|
| `open = true` | 326px | **537px** | white |
| `open = false` | 85px | **673px** | `pistache` |

Open layout:
- 40px pistache top bar with `<CloseOpenArrows direction="left" />` flush to
  the right (15px from the edge), absolutely positioned.
- 316px mission stack below (pt-[40px] to clear the bar, pb-[80px]),
  rendered inside a `scrollbar-hide` scroll viewport.
- 4px overlay `Scrollbar` at canonical `right-[4px] top-[46px] bottom-[8px]`,
  rendered only when content overflows. Driven by the same `useRef` +
  `updateScroll` pattern as `AiChatSidebar` / `TextInput` textarea.

Closed layout:
- Single `<CloseOpenArrows direction="right" />` at `top-[20px]` with
  `left-[calc(50%+3px)] -translate-x-1/2` (per Figma — the +3px compensates
  for the asymmetric `>>` glyph spacing).

**Position-class gotcha:** `CloseOpenArrows` sets `relative` on its outer
div. Tailwind orders `relative` after `absolute` in CSS, so passing
`absolute` via className loses. Wrap the icon in an absolutely-positioned
`<span>` instead.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `open` | boolean | `false` | |
| `onToggle` | function | — | Fired by both the close bar (open) and the expand rail (closed) |
| `children` | node | — | Mission rows (Fragments are flattened, 2px black-10 dividers are auto-injected between rows) |

### Volume

Player action-bar volume control (Figma 899-11062). 32px speaker icon
that, on hover, expands a 66px horizontal slider (white filled portion
over `bg-black-50` track + 8px white thumb) and surfaces a "Volume {N}%"
PlayerChoice-small tooltip floating 38px above. The icon swaps between
`SoundOnIcon` and `SoundOffIcon` based on `muted`.

```jsx
<Volume value={75} onChange={setVolume} onToggleMute={toggleMute} />
<Volume value={0} muted hovered />
```

| Prop | Type | Default | Notes |
|---|---|---|---|
| `value` | number | `100` | 0–100 |
| `muted` | boolean | `false` | Swaps icon to `SoundOffIcon` and forces displayed % to 0 |
| `hovered` | boolean | `false` | Force the slider+tooltip frame open (showcase) |
| `onChange` | `(v:number) => void` | — | Drag/click on slider track |
| `onToggleMute` | function | — | Icon click |
| `className` | string | `""` | |

**Reveal logic:** `hovered` forces it open; otherwise CSS `:hover` via the
wrapping `group` flips opacity + pointer-events. Slider supports pointer
drag (captures pointermove on `window` until pointerup). Designed for a
dark surface — track contrast disappears on `bg-black-25`; use a real
video or `bg-ocean` showcase backdrop.

### Speed

Player action-bar playback-speed control (Figma 1540-11596). 20×20
trigger showing `x{value}` (16px Regular white, "x" prefix per Figma).
On hover a 43px popup of 6 PlayerChoice-small pills floats 2px above
(`bottom-full mb-[2px]`, `left-[calc(50%+0.5px)] -translate-x-1/2`):
`2x → 1.75x → 1.50x → 1.25x → 1x → 0.75x` (top→bottom, fastest first).
The pill matching `value` flips to bg-white + black text; first pill
gets `rounded-t-[4px]`, last pill `rounded-b-[4px]`. Pill labels
preserve Figma's exact strings — `1.50x` keeps the trailing zero.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `value` | `0.75 \| 1 \| 1.25 \| 1.5 \| 1.75 \| 2` | `1` | |
| `hovered` | boolean | `false` | Force the menu open (showcase) |
| `onChange` | `(next:number) => void` | — | Pill click |

### CcLanguageChoice

Player action-bar captions + language picker (Figma 1540-10477). 24×24
trigger swaps between `CcOnIcon` (a language is selected) and
`CcOffIcon` (`value === null` → captions off). Hover or controlled
`open` reveals a 280px popup floating above; the popup wrapper uses
`pb-[7px]` (not `mb-[7px]`) so its hit area bridges the 7px gap to the
trigger — the cursor can travel into the menu without dropping the
group's `:hover` scope.

Popup geometry:
- Outer fixed `h-[321px] rounded-[5px]` with the scroll viewport as a
  positioned sibling of the overlay `Scrollbar` (NOT inside the scroller
  — otherwise the bar scrolls with content). Canonical
  `right-[4px] top-[4px] bottom-[4px]` geometry, 60% opacity per Figma.
- Inner stack on `bg-pastel #C2F4C4` so the 1px `gap-px` between
  "Captions off" and the first language reads as a subtle pastel
  divider; remaining languages run flush.
- Each row uses the canonical PlayerChoice-big frame
  (`px-[9px] py-[13px]`, 12px Medium, `items-start`, **no
  border-radius**).

Default `languages` array mirrors Figma exactly (auto-translated suffix
plus the "Português do Brasil (Pt-Br)Auto translated" no-space quirk
and the `中國人（Zh-Hk)` full-width-paren).

| Prop | Type | Default | Notes |
|---|---|---|---|
| `value` | `string \| null` | `null` | `null` = captions off |
| `open` | boolean | `false` | Controlled open state |
| `hovered` | boolean | `false` | Force open (showcase) |
| `languages` | `Array<{code,label}>` | `DEFAULT_LANGUAGES` | |
| `onChange` | `(code\|null) => void` | — | Row click |
| `onToggle` | function | — | Trigger click |

**Reveal:** `open` or `hovered` keeps it visible; otherwise `:hover` on
the `group` wrapper flips opacity. Selecting a row should also flip
`open` to false in the parent (typically `setOpen(false)` after
`onChange`). The trigger uses an ARIA-correct `aria-expanded`.

### Fullscreen

Player action-bar fullscreen toggle (Figma 1529-10372). 20×20 trigger
swaps between `ExpandIcon` (`fullscreen=false`) and `MinimizeIcon`
(`fullscreen=true`). Hover reveals a "Fullscreen" / "Exit fullscreen"
PlayerChoice-small tooltip floating 8px above, **right-aligned with the
icon's right edge** per Figma. Uses the same `pb-[8px]`-bridges-the-gap
pattern as the other player controls.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `fullscreen` | boolean | `false` | Drives icon + tooltip copy |
| `hovered` | boolean | `false` | Force tooltip open (showcase) |
| `onClick` | function | — | |

### PlayerHoverControlBar

Player canvas hover control bar (Figma 17355-28160). Composes the
above four controls into a single bar that sits over the video.

Layout (top → bottom):
1. **3px progress track** — `bg-frost #EBF5EB` background with a
   `bg-leaf #00A75D` filled overlay sized by `progress` (0–100).
2. **64px action row** on `bg-black/35` — `flex justify-between
   px-[40px] py-[12px]` between two clusters with `gap-[40px]` inside
   each:

   Left cluster:
   - 40px `RoundFilledButton` Play/Pause
   - Time label: `"{currentTime} / "` DemiBold + `"{duration}"`
     Regular, 16/20 white
   - `Volume`

   Right cluster:
   - `Speed`
   - `CcLanguageChoice`
   - `Fullscreen`

Outer container is `w-full` (not `w-[1195px]`) — the parent constrains
the width so the bar can be embedded in either the Large or Normal
player canvas.

The composition is purely presentational; every state lives in the
caller (or the wrapping `Player`). Defaults render a static frame.

### Player

Full video player surface (Figma 909-2390). 12 frames = 2 sizes × 6
states. Sizes:

| Size | Canvas | Big play button | Button offset (left, bottom) |
|---|---|---|---|
| `large` | 1195×673 | 100px | (95, 77) |
| `normal` | 954×537 | 80px | (76, 66) |

States are derived from internal video state + hover:

| State | Frame |
|---|---|
| Start | poster / first frame, idle |
| Start hover | poster + big lime `RoundFilledButton type="play"` at the bottom-left offset |
| Playing | video playing, no overlay |
| Playing hover | video playing + `PlayerHoverControlBar` at the bottom |
| Paused | video paused, no overlay |
| Paused hover | same control bar — RoundFilled flips to play |

The component composes a native `<video>` (object-cover, full canvas) +
`RoundFilledButton type="play"` overlay (Start hover) +
`PlayerHoverControlBar` overlay (Playing/Paused hover). It owns the
playback state (started, playing, currentTime, duration, volume,
muted, speed, captionLanguage, captionsOpen, fullscreen) and keeps the
`<video>` element in sync via a `videoRef`. Volume / speed / mute
propagate through to the element; captions are surfaced for UI only
(the Figma list is illustrative — no `<track>` elements wired).

**Important behaviour rules learned from feedback:**
- Wrapper does NOT carry the Tailwind `group` class. Adding it would
  make every player-canvas hover trigger descendant `group-hover:`
  rules — most importantly, the captions menu would auto-open whenever
  the cursor entered the video.
- There is NO canvas-wide click-to-start overlay. Clicking the video
  before playback has started must NOT play it; the user reaches for
  the explicit Start-hover play button. Once started, clicking the
  video toggles play/pause.
- `<video preload="metadata">` so duration / dimensions load without
  streaming the full file before the user starts.

Inline `width` / `height` carry a `transition-[width,height]` over
400ms `cubic-bezier(0.4,0,0.2,1)` so the canvas glides smoothly when
`size` flips (used by `PlayerWithSidebar`). The Start-hover play
button's `left` / `bottom` offsets transition in lockstep.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `src` | string | — | Required (Vite-imported asset is fine) |
| `poster` | string | — | Optional poster frame for Start state |
| `size` | `'large' \| 'normal'` | `'large'` | |
| `className` | string | `""` | |

### PlayerWithSidebar

Combined player + mission sidebar in a single composer (matches the
Figma "Player - My learning" prototype). 0px gap between columns, 10px
rounded-corner silhouette via `rounded-[10px] overflow-hidden` on the
outer wrapper.

| Sidebar state | Combined dims |
|---|---|
| Open | sidebar 326×537 + player Normal 954×537 = **1280×537** |
| Closed | sidebar 85×673 + player Large 1195×673 = **1280×673** |

Both columns share a 400ms `cubic-bezier(0.4,0,0.2,1)` transition so
the canvas resize lines up with the sidebar's. `PlayerSidebar` was
refactored specifically for this composer — it now renders a single
`<div>` outer wrapper (always) with animated `width`/`height`/`opacity`
and two layered content panels (closed-rail button + open-panel
content) that cross-fade via `opacity` + `pointer-events`. Both toggle
buttons keep the `group` class so the inner `CloseOpenArrows` glyph
hover animation still works.

Children populate the open sidebar's mission list (Fragments are
flattened by `PlayerSidebar`).

| Prop | Type | Default | Notes |
|---|---|---|---|
| `src` | string | — | Required, video URL |
| `poster` | string | — | Optional poster |
| `defaultOpen` | boolean | `true` | Initial sidebar state |
| `children` | node | — | `<MissionBlock>` rows for the open sidebar |
| `className` | string | `""` | |

### PlayerChoice

Pill option used inside the player overlay menus (Figma 899-11081). Two
sizes × three states.

| Size | Dimensions | Padding | Radius | Align | Font |
|---|---|---|---|---|---|
| `small` | 71×30 | `p-[8px]` | `rounded-[4px]` | `items-center justify-center` | 10px Medium / 14 line |
| `big` | 98×40 | `px-[9px] py-[13px]` | **none (sharp)** | `items-start` | 12px Medium / 14 line |

| State | Bg | Text |
|---|---|---|
| default | `black #1D1D1B` | white |
| hover | `black-75 #545452` | white |
| selected | white | black (sticks regardless of hover) |

**Figma quirks preserved:** big variant has zero border-radius (sharp
rectangle, NOT rounded), and uses `items-start` (top-aligned text) — both
deliberate per Figma source.

| Prop | Type | Default | Notes |
|---|---|---|---|
| `size` | `'small' \| 'big'` | `'small'` | |
| `label` | string | `'Captions off'` (small) / `'Text goes here'` (big) | |
| `selected` | boolean | `false` | Locks the white/black frame |
| `hovered` | boolean | `false` | Force the hover frame (showcase) |
| `onClick` | function | — | |

---

## Fonts

Custom font: **TT Hoves Pro** — loaded via `@font-face` in `src/index.css` from `src/Fonts/`.

- Do not use system fonts or Google Fonts in this project.
- All font files are WOFF2 with `font-display: swap`.
- Reference weights with Tailwind tokens (`font-regular`, `font-medium`, `font-demibold`, `font-bold`).

---

## Code Conventions

- **JSX files** use `.jsx` extension (not `.tsx` — no TypeScript)
- **ES Modules** throughout (`import`/`export`, no CommonJS)
- **Tailwind classes only** for styling — no inline styles except for dynamic `color` in Icon wrappers
- **No hardcoded colors or sizes** — always use Tailwind design tokens
- ESLint rule: `no-unused-vars` ignores variables starting with uppercase or containing underscores
- **`.scrollbar-hide` utility** — defined in `src/index.css`. Apply it to any element that uses `overflow-y-auto`/`overflow-x-auto` alongside the platform `Scrollbar` overlay (HiringBlock.List, AiChatSidebar, InterviewCandidateBlock, TextInput textarea, DropdownList/Menu, FilterDropdown). Without it the native browser scrollbar shows through and collides with the overlay — the "two scrollbars" bug.

### Atomic design — always compose, never duplicate

This design system follows an **atomic design mindset**. Every new component is built by composing the primitives that already exist (atoms → molecules → organisms → templates) rather than reimplementing layouts or visuals inline. Before writing any JSX for a new component, check `src/components/index.js` and the Components section above for an existing primitive that already handles the pattern — if one exists, import it and compose, don't duplicate.

Concretely:

- **Atoms** — `Button`, `Checkbox`, `RadioButton`, `SearchTag`, `AlertBadge`, `Avatar`, `Tooltip`, `LoadSpinner`, `Scrollbar`, icons, etc. Single-purpose UI tokens.
- **Molecules** — `SearchInput`, `TextInput`, `DateInput`, `CheckItem`, `UserRow`, `DropdownMenuItem`, `NavbarItem`, `SidebarOption`, `FilterDropdown`, `ViewByToggle`, `WeeklyGoalBlock`, `NavbarDropdownItem`, etc. Small compositions of atoms.
- **Organisms** — `NavBlock`, `MenuRow`, `Navbar`, `NavbarDropdown`, `FilterBar`, `SearchLearningBlock`, `WeeklyGoalCard`, `AiChatSidebar`, `Sidebar`, `DatePicker`, `LaunchInterviewPopup`, `DateRangePopup`, etc. Larger, feature-complete assemblies that reuse molecules.
- **Templates** — `PageHeader` and its 11 variants. Full page-level layouts that compose organisms via slots.

Examples of the pattern in practice:

- `WeeklyGoalCard` stacks `WeeklyGoalBlock` + two custom streak pills — no inline reimplementation of the goal block's progress bar.
- `Navbar` composes `NavbarItem` dropdowns in its secondary slot and absolute-positions `NavbarDropdown` instances below them — it doesn't reimplement a dropdown trigger or panel.
- `FilterBar` wraps the existing `FilterApply` action flow instead of building its own Apply/Clear/Loading buttons.
- `NavbarDropdown` uses `Avatar` for its user header and nests `NavbarDropdown.Section` + `NavbarDropdownItem` for every body row.
- `PageHeader`'s 11 Figma variants are produced by slotting `ViewByToggle`, `FilterDropdown`, `FilterBar`, `SearchLearningBlock`, `WeeklyGoalCard`, `ContentFilter`, and `Button` into its `right` / `bottom` / `cta` slots — the header itself is just a shell.

**When building something new:**

1. Identify the atoms / molecules it needs. If one is missing from the library, build the atom first (so it's reusable elsewhere), then assemble the organism from it.
2. Prefer slot-based props (`children`, `left`, `right`, `bottom`, `cta`) over `variant` enums when a component has many shape permutations — Figma's variant list is usually expressible via composition.
3. Surface filter / dropdown / action-flow state via controlled props (`value` / `onChange`, `open` / `onOpenChange`, `state` / `onApply` / `onClear`) so parents can wire multiple instances together or coordinate with other state.
4. Reuse the established state conventions — e.g. the `Dropdown` component's *closed + filter applied* state uses a lime `AlertBadge` count, and `FilterDropdown` follows the same pattern rather than inventing a new "checked" visual.

---

## Git

- **Main branch:** `main`
- **Remote name:** `Socialtalent-platform-design-system`
- **Remote URL:** `https://github.com/jensselin-ctrl/socialtalent-platform-design-system.git`
- Claude worktrees are created under `.claude/worktrees/`

---

## Key Files

| File | Purpose |
|---|---|
| `tailwind.config.js` | All design tokens (colors, type, gradients) |
| `src/Icons/index.jsx` | Icon library — single source of truth |
| `src/Icons/svg/` | Raw SVG assets — import via `?react`, never directly |
| `src/components/index.js` | Components barrel export |
| `src/components/Button.jsx` | General-purpose CTA button. **Stroke convention:** visible 1px strokes (secondary default/alt, danger) use `ring-1 ring-inset` instead of `border` so the stroke is drawn **inside** the box without adding to layout height — primary, secondary, danger and ghost all render at the same 42px height (normal). Same convention applied across `FilterButton`, `BrowserDownloadButton`, `SurveyOption`, `Transcript`, etc. — when adding outlined surfaces, prefer `ring-1 ring-inset ring-{color}` over `border border-{color}`. |
| `src/components/RoundFilledButton.jsx` | Round media-control button |
| `src/components/NpsSmileyButton.jsx` | NPS survey smiley face button |
| `src/components/MoveButton.jsx` | Scroll-to-top / scroll-to-bottom button |
| `src/components/TabButton.jsx` | Navigation tab button |
| `src/components/FilterButton.jsx` | Pill-shaped filter/chip button |
| `src/components/Checkbox.jsx` | Small form control |
| `src/components/RadioButton.jsx` | Radio button (small/big) |
| `src/components/CheckItem.jsx` | Labeled checkbox/radio row |
| `src/components/SearchTag.jsx` | Applied search term pill |
| `src/components/AlertBadge.jsx` | Notification count badge |
| `src/components/ProgressCircle.jsx` | Circular progress indicator |
| `src/components/ItemsPerPage.jsx` | Items-per-page selector |
| `src/components/Scrollbar.jsx` | Vertical custom scrollbar |
| `src/components/Tooltip.jsx` | Dark tooltip bubble with downward caret |
| `src/components/Toggle.jsx` | On/Off and Yes/No toggle switch |
| `src/components/ContentFilter.jsx` | Labelled row of pill filter buttons |
| `src/components/ProgressBadge.jsx` | Progress ring with icon + label overlay |
| `src/components/Pagination.jsx` | Page navigation with prev/next arrows and page numbers |
| `src/components/ProgressBar.jsx` | Horizontal progress bar (pastel track, emerald fill) |
| `src/components/InfoBar.jsx` | Content badge: New / Added AI / Refreshed |
| `src/components/BrowserDownloadButton.jsx` | Browser download row button |
| `src/components/SurveyOption.jsx` | Survey / Likert-scale selection card |
| `src/components/LoadSpinner.jsx` | Animated circular loading indicator. Two variants — `default` (CSS `spin-color` keyframe) and `leaf` (Lottie `Logo_loop.json`, 120-frame continuous loop). Leaf accepts a `playing` prop; `false` calls `goToAndStop(0, true)` so the paused state always shows frame 0 |
| `src/components/AiWorkingIndicator.jsx` | "AI is working in the background" molecule for chat — composes 24×24 leaf `LoadSpinner` + a streaming label that cycles forever through `phrases` (default: `Thinking... → Fetching data... → Building dashboard...`). Each phrase types in char-by-char with the canonical `animate-cara-fade-in` gradient (same as `CaraTypewriter`), holds for `holdMs` (4000), fades to opacity 0 over `fadeOutMs` (380), then sits blank for `blankMs` (380) before the next phrase begins. Logo plays while the label is on screen and pauses (snapped to frame 0) for the combined fade-out + blank gap, so the leaf's motion mirrors the lifecycle of each phrase. Atomic composition — reuses `LoadSpinner` + the existing `cara-fade-in` keyframe; no new visual primitives |
| `src/components/CarouselDots.jsx` | Slide/carousel position indicator dots |
| `src/components/IconActionButton.jsx` | Small icon button with lime hover + tooltip |
| `src/components/AccessIndicator.jsx` | Yes/No access state indicator with coloured icon |
| `src/components/PerformanceCard.jsx` | Stat card with percentage progress ring + description |
| `src/components/PresentedByBadge.jsx` | "Presented by:" badge with partner company logo |
| `src/components/OnboardingChoice.jsx` | Selectable choice card for onboarding/survey flows |
| `src/components/ContentMetaRow.jsx` | Horizontal metadata row for content type cards (LP/mission/course) |
| `src/components/Avatar.jsx` | Circular avatar: initials or photo, 7 size/type variants |
| `src/components/StepIndicator.jsx` | Step/choice dot: 5 variants for multi-step flows and Likert surveys |
| `src/components/PresenterImageCircle.jsx` | Circular presenter photo with face zoom (big 60px / small 32px) |
| `src/components/FilterApply.jsx` | Apply/Clear filter action flow (4 lifecycle states) |
| `src/components/Dropdown.jsx` | Filter dropdown trigger (4 states — open/closed × empty/with-count) |
| `src/components/DropdownList.jsx` | Dropdown panel with titled columns of checklist items (1–4 cols, checkbox or radio) |
| `src/components/DropdownMenuItem.jsx` | Single dropdown menu option (default/hover/selected states) |
| `src/components/DropdownMenu.jsx` | Dropdown options panel wrapping DropdownMenuItems |
| `src/components/UserRow.jsx` | User list item row (avatar + name + email + optional certified badge) |
| `src/components/SearchInput.jsx` | Search text input with icon and clear button |
| `src/components/TextInput.jsx` | Text input field / textarea / password with label and hint |
| `src/components/DateInput.jsx` | Date input field with calendar icon |
| `src/components/CalendarDate.jsx` | Single calendar date cell (regular/today/selected/disabled/outside) |
| `src/components/CalendarDayOfWeek.jsx` | Day-of-week header row (Mo Tu We...) |
| `src/components/CalendarMonthButton.jsx` | Month selector trigger with lime triangle |
| `src/components/CalendarYearButton.jsx` | Year selector trigger with lime triangle |
| `src/components/CalendarDropdownItem.jsx` | Selectable month/year option row |
| `src/components/CalendarDropdown.jsx` | Scrollable month/year picker panel (140×200px) |
| `src/components/CalendarHeader.jsx` | Calendar header: prev/next arrows + month/year triggers (default/beginning/end states) |
| `src/components/Calendar.jsx` | Fully functional month/year date picker (controlled or uncontrolled) |
| `src/components/DatePicker.jsx` | DateInput + Calendar popup combo — popup anchors 24px right of field row, bottom-aligned |
| `src/components/LoginInput.jsx` | Floating-label input for login / sign-up (text/email/password + error with link support) |
| `src/components/Popup.jsx` | Modal confirmation / informational popup window (icon + CTAs + don't-show variants) |
| `src/components/Message.jsx` | Status / notification banner card (success/info/warning/error × none/moreInfo/undo) |
| `src/components/DateRangePopup.jsx` | Custom date range picker popup (954×709 card, From/To display + range-aware calendar) |
| `src/components/InterviewMethodBlock.jsx` | Launch-interview content stage — pick Teams / Zoom / in-person |
| `src/components/InterviewRoundBlock.jsx` | Launch-interview content stage — pick round (back + list of emerald CTAs) |
| `src/components/InterviewCandidateBlock.jsx` | Launch-interview content stage — candidate picker (list / search / selected / empty variants) |
| `src/components/InterviewAddCandidateBlock.jsx` | Launch-interview content stage — add-candidate form (name + profile link + filled CTA) |
| `src/components/LaunchInterviewPopup.jsx` | Modal shell for the launch-interview flow (icon + title + swappable stage body) |
| `src/components/SidebarOption.jsx` | Sidebar menu row — menu (276px, icon + label, optional dropdown) / aiChat (240px, compact label, optional delete/add action) |
| `src/components/SidebarSubOption.jsx` | Child row inside an open `SidebarSection` (16px icon + 12px Regular label; ocean selected) |
| `src/components/SidebarSection.jsx` | Expandable sidebar group — pastel-filled 276px container wrapping a dropdown header + children |
| `src/components/Sidebar.jsx` | Titled 302px navigation column — generic shell for assembled sidebars (e.g. "My Settings") |
| `src/components/AiChatSidebar.jsx` | 273px AI chat history sidebar — "New chat" row + dated groups (Previous 7 Days / 30 Days / month / year) + overlay Scrollbar |
| `src/components/NavbarItem.jsx` | Top-navigation item — 16px icon + 14px DemiBold label + optional dropdown chevron; default/hover/current states |
| `src/components/NavBlock.jsx` | Horizontal row of `NavbarItem` entries — primary (40px gap) / secondary (12px gap) variants, data-driven or children slot |
| `src/components/AskCara.jsx` | "Ask Cara" AI assistant pill — 40px Cara photo + label on gradient-8 bg, gradient-6 on hover |
| `src/components/MenuRow.jsx` | 1280px menu row shell — brand + primary NavBlock + optional centred AskCara + secondary NavBlock, `items-end` baseline alignment |
| `src/components/NavbarDropdownItem.jsx` | Row inside a top-nav dropdown panel — 20px icon + 14px label + optional trailing lime notification badge |
| `src/components/NavbarDropdown.jsx` | Dropdown panel shell (4 Figma variants) — user/title header + optional CTA + `NavbarDropdown.Section` children |
| `src/components/Navbar.jsx` | Full top-nav bar — fluid `w-full`, 1280px content column, 70px bar, managed dropdown overlays (Admin/Me/Help) |
| `src/components/ViewByToggle.jsx` | Two-option "View by" segmented toggle — frost track + lime active pill |
| `src/components/WeeklyGoalBlock.jsx` | 411×65 frost pill showing weekly learning-goal progress — pastel track + emerald fill + GoalIcon |
| `src/components/WeeklyGoalCard.jsx` | WeeklyGoalBlock + two-up streak row (Current / Best streak) |
| `src/components/SearchLearningBlock.jsx` | 410px `SearchInput` + outlined ocean CTA + optional autocomplete panel |
| `src/components/FilterDropdown.jsx` | 200px header filter select — single-select list / multi-select checklist, overlay-positioned panel |
| `src/components/FilterBar.jsx` | Row of `FilterDropdown`s + `FilterApply` action flow (Apply/Loading/Clear/Apply-and-Clear) |
| `src/components/PageHeader.jsx` | 1280px page-header card — slot-based shell covering all 11 Figma variants, designed to sit on `bg-frost` |
| `src/components/OnboardingBackground.jsx` | Animated gradient-8 backdrop for login / onboarding (shifting background-position, `animate-onboarding-bg`) |
| `src/components/LoginFooter.jsx` | Copyright footer — `LogoHorizontal` + auto-injected current year |
| `src/components/LanguageSelector.jsx` | LanguagesIcon + 298px single-select `FilterDropdown` (274px scrollable panel) |
| `src/components/LoginSignupPanel.jsx` | 817×900 marketing panel for login split layout (heading / co-brand + language + app badges, composes `OnboardingBackground`) |
| `src/components/FreeTrialBlock.jsx` | Selectable learning-path card — 628px white card with image + `ContentMetaRow` + title + description + `PresenterImageCircle` + `RadioButton` |
| `src/components/HomeGreeting.jsx` | Home-page greeting header — auto time-of-day greeting (morning/afternoon/night) + 40px smile icon, 12px date caption on top |
| `src/components/HomeBlock.jsx` | 564px home-page content widget — notification / interview / media / empty × green / grey; composes `IconActionButton` (Remove) + `ContentMetaRow` (media meta) |
| `src/components/InterviewMetricsBlock.jsx` | Horizontal three-up metrics row — small / long / roles, composes three `PerformanceCard` instances |
| `src/components/HiringBlock.jsx` | 628px home-page section shell — header (icon + title + "View all") + slot body + optional overlay `Scrollbar`; `HiringBlock.SubSection` for labelled groups |
| `src/components/ResumeLearning.jsx` | Learning card — `size="home"` (564×317) / `size="learn"` (596×335). 7 variants: Start / Continue (hero image + Play CTA) / Quiz / Challenge / Activity / Next LP locked / completed (gradient panel + centred glyph + Arrow CTA, completed reuses `CertificateIcon` + emerald "Explore more content") |
| `src/components/AssignedLearningBlock.jsx` | 628px home-page "currently assigned learning path" card — composes `HiringBlock` + `ResumeLearning size="home"` + two `ProgressBar` rows (time left + missions completed) |
| `src/components/LearnAssignedBlock.jsx` | 1280px Learn/Explore "currently assigned learning path" card — horizontal two-column: 596×335 `ResumeLearning size="learn"` hero on the left, H3 title + description + due date + two-up progress row on the right; ghost "More info" CTA in the header |
| `src/components/ResumeContentBlock.jsx` | 302px in-progress course card (Figma 1727-1139, 3 variants Default / Co branding / New) — image with top-only rounded corners + 7.675px primary-green progress bar flush under the image + eyebrow + 12px DemiBold course title + 14px description + clock + "X:XX / X:XX" time row. Reuses overlay flags (`newBadge` / `brand` / `playOverlay`) |
| `src/components/NewestContentCarousel.jsx` | 1280px content-suggestion carousel section (Figma 7723-6704 / 7723-7336 / 7723-8078) — H3 title + horizontal scroll row + outboard 32px `RoundFilledButton type="moveLeft"`/`"moveRight"` arrows. Slot-based body (any cards). Responsive: arrows render outboard 24px from row edges when section width ≥ 1392, drop below the row aligned left/right with 24px gap when narrower. 4-card scroll step (1304px) per click |
| `src/components/SortButton.jsx` | Inline table-header sort control — 3 states (`none` grey + both arrows, `asc` / `desc` link-blue + single arrow, `opacity-0` to keep width stable) |
| `src/components/InsightsRow.jsx` | 1216px insights table row — `header` (pear bg + `SortButton` per cell, per-cell `sortable` boolean[] toggles individual indicators) / `row` (green / grey zebra, native CSS hover). Default trailer = 200px emerald View CTA + `ShowIcon` (feedback table). Pass `trailer` + `trailerWidth` to swap in any element — used at 32px to embed a `DotsMenu` for the user-blocks-insights / interviewer-performance variant (Figma 15552-10091) |
| `src/components/LearningGraphs.jsx` | 1216px Insights chart (Figma 15932-42176, 7 `type` variants). Hover tooltip floats above the **tallest** bar in the group (BarGroup container is `absolute bottom-0` with auto-height so it hugs the tallest bar; tooltip uses `bottom-[calc(100%-6px)]` so the caret tip sits 6px below the tallest bar's top edge — same convention as `BarGraph` / `Histogram`, matching the Figma 15932-42007 hover state). Single component, shared y-axis + dashed horizontal/vertical gridline + x-axis label scaffold; bars / line, scale and legend differ per type. **assigned** — 3 grouped bars per category (moss `#6B9F83` / lime `#97F881` / forest `#124035`), 0–100% scale, 8 LPs, 3-up colour-dot legend ("Not started yet / In progress / Completed"). **nonAssigned** — 2 grouped bars (lime / forest), 0–100%, 8 LPs, 2-up legend. **skills** — single moss→lime gradient bar (Gradient 5), 0–10000, 6 skills, no legend. **recruiting** / **hiring** — single emerald→ocean gradient bar (Gradient 1), 0–4000, 7 stages. **lpMostCompleted** — single pastel→moss gradient bar (Gradient 4), 0–200, 8 LPs. **weeklyEngagement** — leaf `#00A75D` line (2.5 px round-joined polyline) + leaf→pastel area fill (vertical `<linearGradient>`, 60% → 0% opacity), 0–30 scale, 12 weekly date labels. Every data point hover-reveals the canonical `Tooltip` with the Figma sample tooltip copy as the default; override per datum via `data[i].tooltip`. **Coordinate system** is identical across every variant: 100 % gridline at y=13, 0 % gridline at y=200, plot height (gridline-to-gridline) = **187 px**; bar heights are computed `(value/yMax) × 187`. The y-axis label container is 201 px tall (5 labels distributed `justify-between` so first centre lands on the 100 % line and last centre on the 0 % line). Bars sit with `bottom-0` of the 187 px strip = the 0 % line. X-axis labels sit at y=208 (= 0 % line + 8 px gap), independent of `chartHeight`. **L-shaped solid ocean axis** (left vertical at x=40, bottom horizontal at y=200, full chart width) is drawn as an overlay AFTER the bars so it paints over the data — the 0-baseline dashed gridline is suppressed (the L-axis carries it). Default seed data is the Figma sample for every type — override via `categories` + `data` arrays |
| `src/components/BarGraph.jsx` | 1216×222 Insights bar chart used by `InterviewQualityBlock` (Figma node 15183-10494, 3 `type` gradients: `hiringCriteria` emerald→ocean / `riskyInterviews` forest→lime / `candidateTalk` moss→lime). Up to 12 bars (`MAX_BARS=12`) of 56 px width on a 0–100 % scale; cells distributed via `flex justify-between` in `left-[6.74%] right-[2.88%]`. Y-axis: 4 dashed moss horizontal gridlines (100/75/50/25, 0 row's gridline suppressed) + 32 px right-aligned label column. Plot column 187 px tall (top of cell at y=13 = 100 % line, bottom at y=200 = 0 % line). Per-cell vertical dashed gridline through the bar centre. **L-shaped solid ocean axis** drawn AFTER the cells so it paints over the bars (left vertical at x=40, bottom horizontal at y=200, extending to chart right edge). Each bar has `hover:z-20` to lift the entire cell so the tooltip floats above sibling bars; hover-reveals the canonical `Tooltip` |
| `src/components/SentimentCell.jsx` | 122×46 sentiment-distribution tile for the Insights surface (Figma node 15937-3776 "Sentiment component", 4 variants for a 4-point Likert scale): `stronglyAgree` (emerald `#147D5C`, white text), `agree` (pistache `#CBE8C5`, black text), `disagree` (forest `#124035`, white text), `stronglyDisagree` (stop `#D91919`, white text). `flex items-center justify-end px-[2px] py-[16px]` — right-aligned 12 px DemiBold percentage label. `value` prop accepts a number (renders as `${value}%`) or a string (rendered as-is). `width` prop: `undefined` → default 122 px, `number` → fixed pixel width via inline style (so it always wins over the default Tailwind class), `"fill"` → `flex-[1_0_0] min-w-px` so the cell absorbs remaining space inside `SentimentRow` |
| `src/components/SentimentRow.jsx` | Horizontal stacked-bar sentiment-distribution row (Figma node 15938-3806, 12 variants = 2 types × 6 sample numbers). Composes the canonical `SentimentCell` at varying widths to form a full 100 % bar with `rounded-[10px] overflow-clip` ends. **`type="lp"`** — 597 px wide, 4 cells in order `stronglyAgree` (emerald, fixed) → `agree` (pistache, flex-fill) → `disagree` (forest, fixed) → `stronglyDisagree` (stop, fixed). **`type="course"`** — 568 px wide, 3 cells, no `agree`; `stronglyAgree` flex-fills the lead. Two data modes: `number="01"…"06"` (uses Figma seed pixel widths + percentages verbatim — faithful even where Figma exaggerates the visual proportions vs the raw values) or `values={{stronglyAgree, agree?, disagree, stronglyDisagree}}` (computes proportional widths from the percentages; the flex-fill cell absorbs any rounding remainder). Override the type-default total via `width` (number) or pass `width="full"` to inherit the parent's content width (used by `LpFeedbackBlock` to fit the bar inside its 504 px content column) |
| `src/components/SurveyResults.jsx` | Insights survey-results panel (Figma node 15939-4067, 2 variants). **`variant="questions"`** — 597 px-wide column (`shrink-0` so paragraphs wrap at the same width as the bars below them) containing H4 "User feedback scores" + 6 question rows stacked with 20 px gaps (each row: 14 px Regular question wording above a full-width `SentimentRow type="lp"` 597 px stacked bar) + a 4-dot "Survey options" legend (emerald `#147D5C` / pistache `#CBE8C5` / warning `#E1931D` / stop `#D91919` — Figma's legend opts for warning on "Disagree" rather than the SentimentRow's forest bar colour, kept as-is for fidelity). **`variant="openFeedback"`** — 597 × 720 px column with 36 px left inset, H4 "Open feedback" + a scrollable list of 11 dated free-text feedback entries (DemiBold date + Regular paragraph). Right-edge overlay `Scrollbar` (wrapped in `absolute right-0 top-0 bottom-0 flex items-stretch pointer-events-none` so the bar's own `relative` doesn't fight the absolute placement) is driven by a real `useRef` + scroll listener + `ResizeObserver` (computes `thumbRatio` + `scrollProgress` on scroll / resize). Inner column is `w-[553px]` so paragraphs wrap inside the 4 px scrollbar gutter. Pass `height={null}` to defer sizing to the parent (used by `TeamLearningFeedback` where the panel is `self-stretch`); default 720. Defaults seed Figma's sample copy verbatim — override via `questions` / `entries` |
| `src/components/LearningInsightBlocks.jsx` | 1280 px Insights summary card (Figma frame 16639-6092 "Learning insight blocks", 4 `variant` flavours). Optional `nudge` prop (`true` or `NudgeBlocksProps[]`) inserts a 1216 px `justify-between` row of 3 `NudgeBlocks` (390 px each, 23 px effective gap) after the first body section per Figma 16639-6171 — `true` seeds Warning/Calender/Content icons + Figma sample copy. White rounded-20 card with 32 px padding, 60 px outer gap, 1216 px inner column. Header pairs a 32 px icon + H3 24 px DemiBold title with a 14 px Regular caption indented `pl-[56px]` to align under the title. Optional top-right CTA via `headerAction`. Body composes existing primitives per variant: **`learningDetails`** (`LearningPathIcon` + "Company learning details" + 3 chart sections — `LearningGraphs` of types `assigned`, `lpMostCompleted`, `weeklyEngagement`), **`practiceHub`** (`AiPoweredIcon` + "Company practice hub details" + 2 chart sections — `recruiting` + `hiring`), **`skillsDevelopment`** (`AchievementIcon` + "Company skills development" + 1 chart section — `skills`), **`userSentiment`** (`FaceHappyIcon` `text-emerald` + "Company user sentiment" + top-right "View all" canonical `Button intent="ghost"` + 2-up `gap-24` flex row of `LpFeedbackBlock` cards). Each chart section is `gap-24 flex-col` with H4 title + 14 px caption + the chart. Per-variant defaults seed the Figma sample copy + chart types — override via `icon` / `title` / `caption` / `sections` (chart variants) or `sentimentBlocks` (userSentiment) |
| `src/components/TeamLearningFeedback.jsx` | 1280 px Insights team-learning feedback page card (Figma node 15941-4442). White rounded-20 card with 32 px padding + 1218 px inner column at `gap-40`. Header (`justify-between` w-full): left = `IconBlockHeader`-style cluster (32 px `LearningPathIcon` + H3 24 px DemiBold title) + 56 px-indented 14 px Regular caption ("Completed by N users"); right = 24 px `XIcon` close button (`aria-label="Close"`, `onClose` handler). Body row (`gap-24 items-start`): `SurveyResults variant="questions"` (597 px, drives intrinsic height via the 6 question rows + legend) + `SurveyResults variant="openFeedback"` (597 px wide, `className="self-stretch"` + `height={null}` so the scroll viewport fills the column to match the questions panel exactly). Pure composition over `LearningPathIcon`, `XIcon` and `SurveyResults` — no new primitives |
| `src/components/LpFeedbackBlock.jsx` | 568 px Insights LP / course feedback card (Figma node 15986-39003, "LpFeedbackBlock"). White card with 1 px `pistache` border, 10 px corners, 32 px padding, 24 px gap, `flex-col items-end` (so the top-right CTA hugs the right edge while the rest of the content stays left-aligned via `w-full` children). Pure composition: 24 px `LearningPathIcon` (overridable via `icon` prop) top-left + flat "View detailed feedback" 12 px DemiBold black inline CTA top-right + H4 title (18 px DemiBold) + 14 px Regular caption (e.g. "Completed by N users.") + 3-up sentiment legend row (24 px `FaceHappyIcon` `text-emerald` / `FaceNeutralIcon` `text-forest` / `FaceSadIcon` `text-stop` + 14 px DemiBold black labels "Happy / Neutral / Unhappy", 32 px gap between items) + `SentimentRow type="course" width="full"` (the 3-cell stacked bar visually echoes the legend) + 14 px DemiBold "Open feedback" heading + 14 px Regular paragraph quoting the learner's free-text feedback. Drive the sentiment data via `sentimentNumber` ("01"–"06" — Figma seed) or `sentimentValues` for custom proportional widths |
| `src/components/Histogram.jsx` | 1186×222 Insights distribution chart (Figma node 15591-5006, same 3 gradients as `BarGraph`). Configurable `yMax`, `yLabels`, `binLabel` per bar, `yAxisTitle` (rotated 90° CCW, 12 px Regular black, on the left of the chart in a 14×113 box) + `xAxisTitle` (12 px Regular black, centred below). Cell + bar widths default per bin count: 5-bin charts use 200 px cells × 160 px bars (close-set chunky bars); 6-bin charts use 120 px cells × 120 px bars (full-cell-width bars with wider gaps). Override either via `cellWidth` / `barWidth` props. Same L-axis treatment as `BarGraph` — 4 dashed horizontal gridlines (top), no 0-baseline gridline, solid ocean L-axis (left vertical + bottom horizontal) drawn over the bars. Hover-reveals canonical `Tooltip` per bar |
| `src/components/PerformanceMetricsBlock.jsx` | 1280px Insights performance card (Figma 15553-10354 "InterviewerMetric", 2 variants: `interviewer` / `team`). Pure composition — `IconBlockHeader` (`InterviewingIcon` / `TeamIcon` + H3 title) + 14px Regular caption indented 56px to align under the title + 131px "Export" `FilterDropdown` (single-select) on the top-right + 7-col `InsightsRow` table (header row + zebra `frost` / `black-5` data rows + per-row 32px `DotsMenu` trailer). Interviewer variant ships a footer (`ItemsPerPage` right-aligned + centred `Pagination`, controlled-or-uncontrolled); team variant strips both. Columns and widths `[140, 90, 140, 140, 140, 140, 140]` + 32px trailer match Figma 1:1; "Candidate talk ratio %" is non-sortable in both. Defaults seed the Figma sample data (10 interviewer rows / 5 team rows) — override via `headers` / `rows` / `dotsMenuOptions` / `exportOptions` |
| `src/components/InterviewFeedbackBlock.jsx` | 1280px "Your interview feedback" insights table card — empty / list / paginated variants (driven by `rows` + optional `pagination` prop) |
| `src/components/InterviewPerformanceBlock.jsx` | 1280px "Your interview performance" KPI card — icon + H3 title + description header with `InterviewMetricsBlock size="long"` body |
| `src/components/RoleHeader.jsx` | Hire-page 1280×60 pear pill — single "Your roles" label, 12px DemiBold, no sort controls |
| `src/components/RolesBlock.jsx` | Hire-page 1280px row — role / template × green / grey × edit (owner) / viewer, embeds `DotsMenu` in owner mode with per-type default actions |
| `src/components/DotsMenu.jsx` | `DotsVerticalIcon` trigger + right-aligned `DropdownMenu` panel — hover-open / leave-close, Escape also closes |
| `src/components/RolesPanel.jsx` | Hire-page 1280px card — tab row (2 or 3 tabs) + `SearchLearningBlock` + `RoleHeader` + row slot / empty-state pill + optional `Pagination` footer; covers all 12 Figma variants via data-driven props |
| `src/components/ScoringBadge.jsx` | Interview-intelligence — `NpsSmileyButton` (small, 32px) + optional 14px DemiBold count label for the panel variant |
| `src/components/InterviewPlanTabs.jsx` | Interview-plan round tabs — 193×50 forest/frost pills (2 / 3 / 4 rounds), 1px full-width black underline, controlled or uncontrolled |
| `src/components/InterviewPlanTopbar.jsx` | Interview-plan 1062px sticky top bar — heading + description + CTA row + `InterviewPlanTabs`; default / role-owner / interviewer variants reuse the `Button` component |
| `src/components/ScoringRubric.jsx` | 998px rubric row — 14px DemiBold title + horizontal row of `ScoringBadge` cells separated by 1px hairlines, data-driven `items` |
| `src/components/InterviewContentBlock.jsx` | Interview-plan content pill — `question` / `followUp` / `aiSummary` / `myNotes` types + `small` / `big` size + `loading` / `empty` / `scroll` / `edit` / `undo` state flags (15 Figma variants) |
| `src/components/InterviewPlanBlock.jsx` | Interview-plan 1062px collapsible section card — 7 types × 4 attributes via `type` + `attribute` props; slot-based body with `InterviewPlanBlock.Row` helper for Question + Follow-up pairs; `isFirst` / `isLast` sequence rules |
| `src/components/CandidateHeader.jsx` | Hire-page 40px initials avatar + name block — default ("Role: …") / link ("Link to ATS profile, CV, Linkedin profile: …") variants |
| `src/components/CandidateBlock.jsx` | Hire-page 1062px candidate row — `CandidateHeader` (link) + Review-interviews CTA + optional `DotsMenu` (Edit candidate / Delete this candidate) |
| `src/components/CoPilotHeader.jsx` | 375px white header for the AI assistant side panel inside MS Teams / Zoom marketplace apps — brand row + candidate name + Role \| Round meta + 20px close |
| `src/components/ConsentBlock.jsx` | 295px frost recording-consent card — ask / confirmOff / allowed / denied; reuses `ChecklistCircleIcon` and `FailFilledIcon` with `[&_circle]:fill-*` recolouring |
| `src/components/CoPilotContentBlock.jsx` | 295px pear/frost content pill — leading 20px icon + ordered (pear) or bulleted (frost) list, configurable `start` for continuous numbering |
| `src/components/CoPilotScoringPanel.jsx` | 295px row of 6 small `NpsSmileyButton` — single-select via `value` / `onChange`, hover tooltips Non existing / Poor / Fair / Good / Great / Excellent |
| `src/components/CoPilotSection.jsx` | 327px section card shell for the in-call AI assistant — header (title + optional assignee subtitle + duration + chevron + completed check) + slot body, all 7 Figma types × 4 states reachable via composition |
| `src/components/InterviewCompleteButton.jsx` | Footer CTA — pending (outlined emerald `Button` "Mark interview as completed") / completed (read-only "Interview completed" label + 24px check) |
| `src/components/TalkingIndicator.jsx` | In-person interview voice-activity indicator — 4 pills × 5 frames (Start + Talking 1–4), auto-animates with configurable `intervalMs`; static rendering via `animated={false}` + `frame` |
| `src/components/RecordingComponent.jsx` | In-person interview recording control — label + `TalkingIndicator` + 48px `RoundFilledButton`, toggles between Paused (Rec disc + resting indicator) and Recording (Pause disc + animating indicator) |
| `src/components/InPersonInterviewHeader.jsx` | In-person interview 1062px page header — `AiPoweredIcon` + brand row + role + round + 24px H3 candidate name + `RecordingComponent` on the right |
| `src/components/InPersonHintBlock.jsx` | 487px pear hint pill — 20px icon + numbered DemiBold title + Regular description paragraph; used inside `InPersonInterviewBlock` body content |
| `src/components/InPersonNotes.jsx` | Bordered white textarea (60px min-height) for in-person interview note-taking — controlled or uncontrolled, full-width by default |
| `src/components/InPersonInterviewBlock.jsx` | 1062px in-person interview section card — 8 types × 2 attributes (No edit / Question assigned), slot-based body, ocean border for assigned variants |
| `src/components/CandidateNavRow.jsx` | Compact candidate selector pill — 16px round avatar/disc slot + 14px DemiBold name in a 10px-rounded pill; 3 states (default white / hover pear / Selected frost). Avatar slot is fully replaceable for chart-legend dot recolouring |
| `src/components/SpiderChartBlock.jsx` | 1061px hiring-criteria radar chart card — 10-axis A–J spider with 5-ring scale; 1+ candidate polygons (filled or stroked), optional legend (`CandidateNavRow` chips with per-series coloured discs) + summary; supports `selectedSeries` + `onSeriesSelect` for compare-mode highlight + interactive selection |
| `src/components/PostReviewBlock.jsx` | 1062px post-interview review section card — 6 types × 2 panel attributes (12 Figma variants); slot-based body + `closedSummary` slot for score smileys / panel scores / "no score yet" caption; `overallFeedback` variant uses an H3 round-name header with description \| duration \| Interviewer meta row |
| `src/components/ReviewQACard.jsx` | 314px black-5 read-only screening Q/A card — `EditPencilIcon` + question + bordered white answer frame; the answer frame `flex-1` so 3-up CSS-grid rows equalise card heights to the tallest neighbour without baked-in pixel heights |
| `src/components/ThinkingIndicator.jsx` | Cara reply-pending loader — 5 × 24px circles with rotating complementary palette; auto-animates, `animated={false}` + `frame` for static showcases |
| `src/components/CaraChatMessage.jsx` | Cara chat thread row (Figma 2042-1515) — 6 variants (response / user / loading / error / template / criteria); response variant supports streaming via `paragraphs` + `typing` props (renders `CaraTypewriter`) |
| `src/components/CaraTypewriter.jsx` | Streaming-text animation primitive — characters reveal at `cps` chars/sec inside `animate-cara-fade-in` spans (black-25 → black with blur + drift) so a soft grey→black gradient slides along the leading edge of streaming text; default 79 cps |
| `src/components/CaraChatInput.jsx` | 628px Cara chat input pill (Figma 2027-934) — 5 variants reachable via `mic` / `speaking` / `value` props (Start / Writing / speaking / Start no mic / Writing no mic); composes `TalkingIndicator` for the speaking state |
| `src/components/AiPoweredActivity.jsx` | "Ai powered activity" badge (Figma 4794-8028) — `AiPoweredIcon` + 2-line 12px DemiBold label + optional `BetaIcon` chip |
| `src/components/TalkingBlock.jsx` | Hero voice / thinking block (Figma 6092-107, 18 variants) — 4 states (start / ready / talking / thinking); talking auto-cycles 4 wave frames, thinking pulses vertical↔horizontal capsule inside a fixed-height bounding box |
| `src/components/VoiceBackgroundAnimation.jsx` | 400×400 voice-experience backdrop (Figma 6092-133) — soft blurred pastel-green bloom orbiting clockwise on a 1.5×-oversized rotating layer + pixel-pinned radial mask, so the bloom never has a visible cutoff at any frame |
| `src/components/TalkingToCara.jsx` | Cara chat voice-input control (Figma 17331-40618) — `TalkingIndicator` + 48px `RoundFilledButton` (mic ↔ send), Paused / Recording states, controlled or uncontrolled. Lives in the Small components tab next to `TalkingIndicator` |
| `src/components/ContentMetaTitle.jsx` | Stacked 2-line content type-title + meta block (Figma 7684-9844) — type icon + 14px DemiBold label on top, indented 24px duration / divider / sub-content (count·points·BETA·AI activities) below; reuses the same icon mapping as `ContentMetaRow` |
| `src/components/NewContentBlock.jsx` | 302px vertical "Newest content" card (Figma 10298-5232 home-page / 1728-1947 Learn-Explore, 3 variants Default / New tag / Co branding) — composes `ContentMetaTitle` + image (with optional `InfoBar type="new"`, `PresentedByBadge`, and 40px lime `playOverlay` `RoundFilledButton type="play"` overlays) + 18px DemiBold title + optional 14px Regular `description` paragraph + optional emerald "Learn more" `Button`. Pass `ctaLabel={null}` to hide the CTA (play-card variant). `flex-1` on the bottom block lets cards equalise height when the row is `items-stretch` |
| `src/components/FadeBackground.jsx` | 1440×831 Cara hero backdrop (Figma 14003-19229) — 150° emerald → ocean linear gradient on a diagonal-sized square layer rotating 360°/16s so the bright hot-spot orbits the 4 corners; 4 static frames via `animated={false}` + `frame` (TL / TR / BR / BL) |
| `src/components/ExploreFilterDropdown.jsx` | Generic trigger + popover panel for the Explore filter row (Figma 16054-41296) — sister of `FilterDropdown` with a slot panel body. Closed-with-selection state shows the canonical lime `AlertBadge`. `width ? 'gap-[12px]' : 'gap-[42px]'` keeps the Figma 42px label-to-chevron gap on content-width triggers and lets fixed-width triggers absorb the badge via `justify-between` slack |
| `src/components/ExploreContentBlock.jsx` | 1280 px Explore content card (Figma frame 16479-28855 "Explore blocks 2.0", 14 variants = `contentType` (`lp` / `mission` / `course`) × `open` × `brand` (any `PresentedByBadge` logo, optional). White card with 20 px corners + horizontal layout: 329×189 presenter window (16 px-rounded image) + flex-1 body (meta row + title + description with [More]/[Less] toggle + presenters row) + 60 px gap + right-side `ExploreBlock`. Cobranding swaps the AI activities trail of the meta row for a leading `PresentedByBadge` + 15 px hairline divider — never adds a second row. Right padding shrinks to `pr-[4px]` for Mission/Course (whose right action embeds a `DotsMenu`) so the dots sit close to the card edge per Figma. Description toggle is controlled / uncontrolled (`open` / `defaultOpen` / `onOpenChange`) — closed renders `line-clamp-3` + a "[More]" link below; open renders the full text + inline " [Less]". Presenters row branches on type: LP/Mission stack `PresenterImageCircle size="small"` photos with -6 px overlap and an optional "+ N more" tail (`totalPresenters`), Course renders a single named "Presenter: {name}" + 32 px circle. Atomic composition: `ContentMetaRow` + `PresentedByBadge` + `PresenterImageCircle` + `ExploreBlock`. The right action column is **top-aligned with the image** (not centred on the full card height) so the View CTA + circles stay glued to the image's vertical position regardless of whether the description is collapsed or expanded — centring on the full card height drops the cluster below the image mid-line on tall open cards. No new SVG assets |
| `src/components/PresenterWindow.jsx` | 329×189 presenter thumbnail card for Explore content (Figma 667-5855, 4 variants = state × infoBar). Pure composition: presenter `<img>` cover-cropped inside a 16 px-rounded frame + optional `InfoBar type="new"` overlay top-left + `ExploreHoverBar` revealed at the bottom on card hover via a **named group** (`group/card` + `group-hover/card:opacity-100 transition-opacity`). The named scope is load-bearing: `RoundFilledButton` internally uses unnamed `group-hover:` for its lime ↔ ocean two-tone swap, so an unnamed `group` on the card would also trigger the play disc's colour swap whenever the card body is hovered. Naming the card scope keeps the play disc's hover state isolated to the disc itself. The hover bar inherits `width` from the card so its pre-rounded bottom corners line up flush with the card silhouette. No new SVG assets |
| `src/components/ExploreHoverBar.jsx` | Hover-action overlay strip for Explore content cards (Figma 667-5471, 5 variants: Default / Hover play / Hover save / Hover recommend / Hover copy link). 329×55 overlay-tinted bar (`bg-overlay`, bottom corners rounded 16 px) sitting at the foot of the card. Inside: 36 px lime/ocean Play disc (reuses `RoundFilledButton type="play" size={36}`) + Save / Recommend / Copy-link 20 px icon buttons. Hover behaviour is pure CSS via Tailwind named groups — each action lives in its own `group/<name>` wrapper with a hidden label that flips to `inline` via `group-hover/<name>:inline`, so the labels (`Start` / `Save` / `Recommend` / `Copy link`) reveal inline on hover and the row reflows naturally. Named-group modifiers must appear as literal strings for the JIT compiler, so the four variants are inlined rather than templated |
| `src/components/ExploreBlock.jsx` | Right-side action block for Learn/Explore content cards (Figma 16486-37929) — outlined emerald View CTA + 1–2 progress circles, with a trailing `DotsMenu` (default Mission/Course owner actions) or `IconActionButton` X (My content remove). 6 variants = 3 contentType (`lp` / `mission` / `course`) × 2 variation (`default` / `myContent`). Course shows only the time circle; LP + Mission also show a sub-content count circle (LP → `MissionBadgeIcon` for missions, Mission → `CourseIcon` for courses). LP + Default has no trailing action; Mission + Default and Course + Default render a 40 px `DotsMenu` with default options Mission → "Add this mission to a learning path" / "Create new course"; Course → "Create new course" / "Give feedback" (overridable via `missionMenuOptions` / `courseMenuOptions`). All `myContent` variants render a normal `IconActionButton` with `XIcon` and "Remove" tooltip. View CTA is the canonical `Button variant="secondary"` outlined emerald pill — width is 176 px except `mission/default` and `lp/myContent` which fill (`w-full`) per Figma. The two badge sub-shapes (`TimeBadge` clock + %, `CountBadge` icon + N/M) are private helpers reusing `ProgressCircle` so the count circle can swap its glyph without expanding `ProgressBadge`'s API |
| `src/components/ExploreFilterBar.jsx` | Explore page 1280px filter + search header (Figma 16054-41296, 16 variants) — composes `SearchInput` + 7 fixed-width `ExploreFilterDropdown` triggers (Sort 120 / Skills 132 / Presenters 171 / AI activities 178 / Content type 178 / Levels 138 / Created by 172, identical in default vs selected) + `Checkbox` / `RadioButton` panel items + `IconActionButton` More/Less toggle + `FilterApply`. More-mode places Levels + Created by on a second row. Presenters panel uses an internal `ScrollPanel` (386px max + overlay `Scrollbar` 4px from the panel border). Search field renders the canonical `SearchLearningBlock` "Typing with suggestions" variant via the `searchSuggestions` prop — panel floats as an absolute overlay (`top-full mt-[4px] z-30`) so the card height stays stable, hides once a suggestion is committed. Apply runs a full state machine: sleep → apply → loading (~600ms) → clear / apply-and-clear; search keystrokes count as a pending change; Clear resets every filter + search |
| `src/Icons/svg/Sendfilled.svg` | Up-arrow filled circle SVG used by `RoundFilledButton` `type="send"` (Cara chat / Send pill) |
| `src/Icons/svg/Speakingfilled.svg` | Microphone filled circle SVG used by `RoundFilledButton` `type="speaking"` (Cara chat / Speaking pill) |
| `src/Icons/svg/more-questions.svg` | Speech-bubble + plus glyph used by `CoPilotContentBlock` follow-up frost variant — sibling of `reflection.svg` (which uses a `?` glyph) |
| `src/Icons/svg/checked-filled.svg` | 24px emerald disc + white check, used by `CourseBlockNumberCircle` (completed state) and `CourseBlock` (`type="completed"`). **Distinct from** `checklist-circle.svg` (black disc + white check) — colours are inverted. |
| `src/Icons/svg/challenge.svg` | Graduation-cap glyph used by `ChallengeBlock` `state="available"`. `currentColor` fill so colour follows a parent `text-*` class (apply on a wrapping `<span>` — the icon `wrap()` utility sets inline `color: currentcolor` which beats class on the SVG itself). |
| `src/components/CourseBlockNumberCircle.jsx` | 24px course-step disc (Figma 867-4754) — pastel ring + black step number + emerald progress arc (`-rotate-90`, drives by 0–100 `progress`). For completed render `<CheckedFilledIcon />` directly. |
| `src/components/CourseBlock.jsx` | 316px collapsible course row (Figma 878-3525). 3 types × open/closed × hovered × isNew. Closed white → frost on hover; open header is frost → **pear `#E2FFDC`** on hover. `isNew` adds the "New ⭐" eyebrow. Body slot accepts `<LearningItem>` rows. Disc swaps between `CourseBlockNumberCircle` (start / current) and `CheckedFilledIcon` (completed). |
| `src/components/MissionBlockArrows.jsx` | 74×134 collapse/expand tile (Figma 5909-21402). Pastel → pistache on hover; 32px chevron right (closed) / up (open) tinted `text-black-75`. Pass `fillHeight` when embedded in a flex row that uses `items-stretch` — `h-full` doesn't resolve when the parent row has no explicit height. |
| `src/components/ChallengeBlock.jsx` | 316×72 footer (Figma 867-4737). 3 states × idle/hover frames. Locked default `black-5` / hover `black-75` swaps the message to "Watch all of the content…" via opacity cross-fade; available + completed both deepen `emerald → leaf`. Only `available` is a `<button>`; completed disc uses an inline white circle + emerald `CheckIcon` (NOT `CheckedFilledIcon` — colours are inverted). |
| `src/components/MissionBlock.jsx` | 316px collapsible mission card (Figma 881-4934). Closed 154/186px (white bg, optional `InfoBar` for `isNew` / `isRefreshed`); open splits into a frost header + auto-injected 2px `black-10` dividers between body rows + optional `challenge` slot (typically `<ChallengeBlock />`). Children flatten Fragments recursively so `<>...</>` wrappers don't collapse all rows into one. Lower-meta icon swaps per `type` (`ClockIcon` for start/current, `CheckedFilledIcon` for completed). Embeds a fill-height `MissionBlockArrows` on the right via `fillHeight`. |
| `src/components/PlayerSidebar.jsx` | Player-page mission sidebar shell (Figma 2-3946 / 3-1100). Heights are intentionally different: open 326×**537**, closed 85×**673** (player canvas extends when sidebar collapses). **Refactored for `PlayerWithSidebar`:** outer wrapper is now ALWAYS a single `<div class="bg-pistache">` with animated inline `width`/`height` over 400ms `cubic-bezier(0.4,0,0.2,1)`. Two layered content panels are rendered concurrently and cross-faded via `opacity` + `pointer-events`: a 85px-wide closed-rail `<button>` with a right-pointing `CloseOpenArrows` at `top-[20px] left-[calc(50%+3px)] -translate-x-1/2` (the +3px compensates for the asymmetric `>>` glyph spacing per Figma), and a 326px-wide white open panel with the 40px pistache top bar holding the left-pointing `CloseOpenArrows` + 316px scrollable mission stack (auto 2px `black-10` dividers between rows) + 4px overlay `Scrollbar` at canonical `right-[4px] top-[46px] bottom-[8px]`, rendered only when content overflows (same `useRef` + `updateScroll` pattern as `AiChatSidebar`). Both toggle buttons MUST keep the `group` class so `CloseOpenArrows`'s 5px hover slide via `group-hover:` still triggers. **Position-class gotcha:** `CloseOpenArrows` sets its own `relative` which Tailwind orders after `absolute` — wrap the icon in an absolutely-positioned `<span>` instead of passing `absolute` via className. |
| `src/components/PlayerChoice.jsx` | Player overlay menu pill (Figma 899-11081). 6 variants = 2 sizes × 3 states. Small 71×30 with `rounded-[4px]` + `items-center`; **big 98×40 has zero border-radius (sharp rectangle, NOT rounded) + `items-start`** — both deliberate per Figma. Default black / hover black-75 / selected white (sticks regardless of hover). |
| `src/components/Volume.jsx` | Player action-bar volume control (Figma 899-11062). 32px speaker icon + hover-revealed 66px slider (white fill over `bg-black-50` track + 8px white thumb) + "Volume {N}%" PlayerChoice-small tooltip floating 38px above. Pointer-drag captures `pointermove` on `window` until pointerup so the user can drag past the slider bounds. Designed for a dark surface — track contrast disappears on light backdrops. |
| `src/components/Speed.jsx` | Player action-bar playback-speed control (Figma 1540-11596). 20×20 trigger showing `x{value}` (Figma uses an "x" prefix, not "1x") with a 43px popup of 6 PlayerChoice-small pills above (`2x → 0.75x`). First/last pills get top/bottom 4px radius; middles flush. Pill labels preserve Figma exactly — `1.50x` keeps the trailing zero. The `left-[calc(50%+0.5px)]` Figma half-px nudge is preserved. |
| `src/components/CcLanguageChoice.jsx` | Player action-bar captions + language picker (Figma 1540-10477). 24×24 trigger swaps between `CcOnIcon` / `CcOffIcon` based on `value === null`. Hover/controlled-`open` reveals a 280px popup floating above with `pb-[7px]` (NOT `mb-[7px]`) so the wrapper hit area bridges the gap and the cursor can travel into the menu without dropping `:hover`. Outer fixed `h-[321px] rounded-[5px]` frame holds the scroll viewport AND the overlay `Scrollbar` as **siblings** (the bar must NOT live inside the scroller — otherwise it scrolls with content). Pastel `#C2F4C4` inner layer reads as a 1px divider between "Captions off" header and the first language; the rest run flush. Default languages list mirrors Figma copy verbatim. |
| `src/components/Fullscreen.jsx` | Player action-bar fullscreen toggle (Figma 1529-10372). 20×20 trigger swaps `ExpandIcon` ↔ `MinimizeIcon` per `fullscreen`. Hover reveals a "Fullscreen" / "Exit fullscreen" PlayerChoice-small tooltip floating 8px above, **right-aligned with the icon's right edge** per Figma. `pb-[8px]` bridges the gap between trigger and tooltip. |
| `src/components/PlayerHoverControlBar.jsx` | Player canvas hover control bar (Figma 17355-28160). Composes 3px `bg-frost`/`bg-leaf` progress track + 64px `bg-black/35` action row (`flex justify-between px-[40px] py-[12px]`). Left cluster: 40px Play/Pause + time label (`{currentTime} / ` DemiBold + `{duration}` Regular, 16/20 white) + `Volume`. Right cluster: `Speed` + `CcLanguageChoice` + `Fullscreen` at 40px gap. Outer is `w-full` so the bar adapts to whichever player canvas it sits in. |
| `src/components/Player.jsx` | Full video player surface (Figma 909-2390). 18 frames = 3 sizes (Large 1195×673 / Normal 954×537 / Feedback 845×476 — Figma 14988-28124, Normal aspect scaled to 88.6%) × 6 states. New `size="feedback"` adds optional `title` + `description` props that render an H3 + 16/20 body caption centred over the poster on Start + Start-hover only (gated to `!started`), paired with a near-vertical `linear-gradient(-0.95deg, rgba(29,29,27,0.8) 1.43%, rgba(217,217,217,0) 84.48%)` overlay so frost copy stays legible. Overlay disappears once `started` flips to true. Feedback size applies a 20 px rounded silhouette (`rounded-[20px]` only on `size="feedback"` so Large / Normal stay sharp). Composes `<video>` (object-cover) + `RoundFilledButton type="play"` Start-hover overlay at per-size offsets (Large 95/77 / Normal 76/66) + `PlayerHoverControlBar`. Owns playback state, syncs to the `<video>` ref. **No `group` class on the wrapper** — would unintentionally trigger every descendant `group-hover:` (notably the CC menu auto-opening). **No canvas-wide click-to-start overlay** — Start state requires reaching for the explicit play button per Figma. `<video preload="metadata">` so we get duration without buffering the full file. Inline `width`/`height` and the play button's `left`/`bottom` carry 400ms transitions so the canvas glides smoothly when `size` flips. |
| `src/components/PlayerWithSidebar.jsx` | Combined player + mission sidebar composer (matches the "Player - My learning" Figma prototype). 0px gap between columns; outer wrapper is `rounded-[10px] overflow-hidden` so both the sidebar's left edges and the player's right edges share the rounded silhouette. Open: sidebar 326×537 + player Normal 954×537. Closed: sidebar 85×673 + player Large 1195×673. Both 1280px wide; 400ms `cubic-bezier(0.4,0,0.2,1)` transitions on both columns. Both children get `shrink-0` so the flex row keeps them at intrinsic size in narrow containers. |
| `src/components/QuizChallengeBackground.jsx` | Animated quiz / challenge backdrop (Figma 1011-6341, 16 variants = 2 sizes × 2 colours × 4 directions). `variant="quiz"` uses Gradient 6 (frost → lime), `variant="ai"` uses Gradient 1 (emerald → ocean). Sister motion of `FadeBackground`: a 150° gradient on a square layer (side = container diagonal) rotates clockwise so the bright hot-spot orbits the 4 corners over a 16s loop, sharing the same `fade-bg` keyframe. Pass `animated={false}` + `frame` (0/1/2/3 → TL/TR/BR/BL) for static showcases. Geometry: inner layer is `√(w² + h²)` square, absolutely centred — covers any rotation without revealing empty corners. |
| `src/components/LearningCard.jsx` | Non-video learning surface for the player page (Figma 1021-6902, 16 variants = 8 types × 2 sizes). Used when the active step is something other than a video — `challenge` / `quiz` / `external-link` / `pdf-reader` / `lp-complete` / `lp-complete-locked` / `ai-start` / `ai-completed`. Backdrop reuses `QuizChallengeBackground` (variant `quiz` for frost→lime types, `ai` for the emerald→ocean AI types). Layout: top-left H3/H2 heading + body caption, optional bottom-left secondary label (Challenge / Quiz only — 24/40px DemiBold + Montserrat Medium 16px topic), bottom-right CTA(s), centred 120/135px decorative icon (`ChallengeIcon` / `QuizIcon` / `DocumentIcon` / `CertificateIcon` / `AiPoweredIcon`). PDF reader is special: same animated backdrop + 72px top mask overlay (176° vertical frost→lime) + H4 title at top-left + Mark-as-done at top-right + centred Montserrat Bold 20px "PDF reader in this window" label. AI-completed renders two stacked CTAs: secondary "Review last attempt" + primary "Continue learning". |
| `src/components/Trailer.jsx` | End-of-Learning-Path "Congratulations" video card (Figma 927-4056, 4 variants = 2 sizes × 2 states). Large 1195×673 / Normal 954×537. Composition: poster `<img>` covers the card → 119° dark→transparent overlay (`rgba(29,29,27,0.8)→0` at 85.5%) → top-left "Congratulations!" + LP completion block, bottom-left "Ready to continue learning?" + LP + "with {presenter}", right-side stacked CTAs. CTAs match Figma 1:1: both centre-anchored at `left:calc(50% + 403px)` (Large) / `+274.5px` (Normal) with `translate(-50%,-50%)`; secondary uses `!gap-[45px]` to force width parity with primary. Primary play icon is the raw `play-filled.svg?react` styled `[&_circle]:fill-white [&_path]:fill-emerald` so the white circle + emerald triangle matches Figma's "Play filled + Union" two-tone on the emerald CTA — *not* `PlayFilledIcon` (its lime/ocean default colourway clashes on emerald). Hover state composes 60/40px `RoundFilledButton`s + `SoundOnIcon` for the player overlay (move-left / move-right / pause / sound). |
| `src/components/PlayerActionsMenu.jsx` | Player-page action row (Figma 938-5472, 5 variants). Right-aligned row of four 20px icon triggers — Recommend · Save · Report issue · Copy link — with 16px gaps. Each trigger reuses the same hover/focus state machine as `DotsMenu` ("Combined — dropdown menu with dots icon" pattern): mouseenter opens, mouseleave closes, focus opens, blur closes, Escape closes. Each opens its own absolute-positioned `DropdownMenu` panel below, all **right-anchored** to the trigger icon (panel right edge flush with the icon's right edge). Recommend/Save/Copy link panels list 3 options scoped to learning path / mission / course; Report renders a custom 2-line item ("Report an issue with this / Content to SocialTalent") because the canonical `DropdownMenuItem` is `whitespace-nowrap`. |
| `src/components/PlayerTabs.jsx` | Player-page tab row (Figma 927-4316). 1280px row of 194×50 top-rounded tabs separated by 24px, with a 1px black baseline that spans the full width below them (absolute, aria-hidden). Composes the canonical `TabButton` size="small" so frost default / pistache hover / forest+white active stay in sync with the rest of the design system. Accepts `tabs` as `string[]` or `{label, value}[]`. Default tabs match Figma: Team Comments / Transcript / Resources. |
| `src/components/Transcript.jsx` | Scrollable transcript card (Figma 1005-4350). 845×461 white card, 10px corners, 1px black-50 stroke drawn inside via `ring-1 ring-inset ring-black-50` (matches the button-stroke convention). Padding 70px top/bottom · 85px left/right per Figma inset. Paragraphs accept either plain strings or `{ parts: [{ text, bold }] }` for inline DemiBold spans (e.g. emphasised phrases like "Yasmin Sheikh's story" / "I'm a former lawyer") so emphasis stays inline without `dangerouslySetInnerHTML`. Empty rows render `&#8203;` zero-width spacers to mirror Figma's blank `​` rows. Right edge gets the canonical `Scrollbar` overlay positioned `right-[8px] top-[18px] bottom-[18px]` only when content overflows. |
| `src/components/AddComment.jsx` | Comment input with @-mention dropdown (Figma 960-10239, 4 variants: Default / @ open / @ open typed / Text and tagged). 902px row of 40px pear-bg author avatar + line input (1px black-50 underline) + 32px pear-bg "@" trigger pinned top-right. Dropdown opens automatically while the active token starts with `@` (last regex match `/@([^\s@]*)$/`); panel uses **outer wrapper holds scrollbar overlay + inner scroll container** structure so the right-edge `Scrollbar` stays pinned while rows scroll underneath (sibling, not descendant of the scroll container). Auto-height capped at `max-h-[402px]` so few results render snug with no scrollbar; `overscroll-none` disables rubber-band bounce. Sticky "Colleagues and Teams" header stays pinned on scroll. Filters by name + email; selecting a row replaces the @-token with `[email] ` (canonical tag format). When the input has content but no active mention → right-aligned **Cancel** (secondary alt) + **Comment** (primary). Empty value → grey "Comment" placeholder affordance. Composes `Avatar` (variant="big" for member rows), `Button`, `Scrollbar`, `TeamIcon` for team rows. |
| `src/components/Comment.jsx` | Player-page comment thread row (Figma 990-3628, 3 variants: New comment / Old reply hidden / old reply show). 40px pear-bg avatar + right column with header (DemiBold author + ocean Regular time, gap-8) + body (string OR `{ parts: [{ text, bold }] }` for inline DemiBold @-mentions) + action row (`HeartIcon` ↔ `HeartFilledIcon` toggle + count, `CommentIcon` Reply, optional **View N replies ▼ / Hide N replies ▲** toggle controlled or uncontrolled via `defaultShowReplies`). Nested replies render recursively with `nested` flag — narrower body (850 px), header + body only, no action row, indented in the parent's right column so the thread visually steps inward. Uses the same pear avatar treatment as `AddComment`. |
| `src/components/IntroQuizChallenge.jsx` | Quiz / Challenge intro card (Figma 1932-12967, 2 variants). 519×390 rounded-10 card with a static 143° frost → lime gradient backdrop, a centred 100 px `QuizIcon` (lightbulb) / `ChallengeIcon` (mortarboard), and a Montserrat Bold 18 px caption stacked 40 px below ("Let's take a break to test your knowledge"). Lead-in card before the actual quiz / challenge step; for the moving sister-motion gradient, callers use `QuizChallengeBackground` directly. |
| `src/components/QuizAnswerOption.jsx` | Selectable quiz answer card with radio button (Figma 1904-7276, 2 variants: Unchecked / Checked). 1062 px-wide rounded-5 card; entire card is the click target (`role="radio"` / `aria-checked`). Composes the canonical `RadioButton` (size="big" → 20 px) so radio styling stays in sync. 1 px black stroke drawn inside via `ring-1 ring-inset ring-black` per the project convention. Selected state swaps the white background for a soft 176° pistache → pastel vertical gradient (Gradient 2). |
| `src/components/QuizQuestionResult.jsx` | Quiz review card showing a question + its answer status (Figma 1925-11800, 3 variants: wrong / correct answers / wrong answers). 1062 px-wide rounded-5 card; ring follows status (`ring-emerald` correct / `ring-stop` incorrect). Header pairs a 24 px status icon (`checklist-circle.svg?react` for correct, `fail-filled.svg?react` for incorrect — both rendered raw with `[&_circle]:fill-emerald|fill-stop` + `[&_path]:fill-white` overrides because their canonical icon exports are `wrapFixed` and preserve the baked-in #1D1D1B circle) with **Question N** + **Correct/Incorrect** Montserrat Bold 14 labels. Optional answer breakdown stacks 1016 px answer cards composing `RadioButton` (size="big") with per-option states: `default` (black-75 ring, empty radio), `selected` (emerald ring, checked radio), `correct-answer` (emerald + checked + "(Correct answer)" suffix), `user-wrong` (black-75 ring, FailFilled icon replacing radio + "(Your answer)" suffix). |
| `src/components/QuizMaxedOutMessage.jsx` | "Maxed out attempts" notice for quiz / challenge (Figma 1929-12388). 628×100 white card with a 1 px stop-red stroke drawn inside via `ring-inset`; centred Montserrat Bold 16/20 message inside a 548 px text column matching Figma. Pure presentational — no actions; `role="status"`. `message` prop accepts a string or string[] for multi-line copy. |
| `src/components/FeedbackHeader.jsx` | Interview-feedback page metadata strip (Figma 15057-14174). 20 px-tall horizontal row of four 16 px-icon + 14 px Regular label cells separated by 1 px × 20 px black hairlines: `FeedbackIcon` Interview Feedback / `UserIcon` Candidate / `CalenderIcon` Date / `WarningIcon` Severity Guidance. 12 px gap everywhere (icon ↔ label ↔ pipe). Lives in the new "Feedback" showcase tab between Post-interview review and Practice. Pure composition — reuses the canonical icon set + the same `w-px h-[20px] bg-black` pipe convention used by `ContentMetaRow`. |
| `src/components/FeedbackBlock.jsx` | Cara feedback panel on the interview-feedback page (Figma 15057-14172, 5 variants: default / agreeOrNot / trainingRec / submitted / multipleIssues). 846×476 `bg-frost` rounded-20 card, 80×40 padding. Shared header: 60 px circular `Avatar variant="photo-feedback"` + 24 px DemiBold forest "Cara" name. Body slot swaps per variant — long-form 18 px DemiBold forest paragraph stack (default), `SurveyOption size="small"` × 4 + `TextInput type="textarea"` + ocean `Button alt size="small"` "Submit feedback" (agreeOrNot), heading + two `LearningBlockFeedback` rows (trainingRec), centred 60 px emerald-tinted `checklist-circle.svg` (submitted), 312 px `overflow-y-auto scrollbar-hide` viewport + sibling `Scrollbar` overlay driven by a `ResizeObserver` + scroll listener that recomputes `thumbRatio` / `scrollProgress` (multipleIssues). All controlled props are optional — uncontrolled fall-backs (`useState`) handle the agreeOrNot survey selection + note value out of the box. Same scroll-overlay convention as `AiChatSidebar` / `PlayerSidebar`. |
| `src/components/CoworkersNotificationBlock.jsx` | Single row in the "Colleagues' activity" tab (Figma 643-265, 3 variants: `new` / `seen` / `kudosSent`). Sister component to `MyNotificationsBlock` — same 628 px-wide rounded-20 + 1 px black inset stroke shell, same `bg-pear` + 8 px leaf dot for `new` vs `bg-white` for `seen` / `kudosSent`. Composes 40 px `Avatar variant="big"` (initials on `bg-black-75`) at left and the canonical `Button variant="secondary" size="small"` with `ArrowRightIcon` for the outlined emerald "Send a kudos" CTA — only rendered for `new` / `seen`. `kudosSent` swaps the CTA for an inline meta row: `time` + 4 px `bg-black` rounded dot + "Kudos has been sent to {kudosTarget}" — both spans 12 px DemiBold. Body accepts ReactNode for inline DemiBold spans (e.g. coworker name + course title). Horizontal gap is 22 px in `kudosSent`, 18 px elsewhere — matching Figma's content-stretch quirk. |
| `src/components/MyNotificationsBlock.jsx` | Single notification row in the "My notifications" feed (Figma 643-230, 4 variants = `type` New / Seen × `cta` presence). 628 px-wide rounded-20 row with a 1 px black inset stroke (`ring-1 ring-inset ring-black`); `bg-pear` when New + an absolutely-positioned 8 px `bg-leaf` rounded dot at right-[24px] top-1/2, `bg-white` when Seen (no dot). Default leading icon swaps with `cta`: 36 px `MissionBadgeIcon` for actionable rows, 36 px leaf-coloured `StIcon` (the speech-bubble glyph) for status rows — overridable via `icon` prop. Body accepts any ReactNode so callers pass inline `<span class="font-demibold">…</span>` for emphasis. Optional CTA renders a canonical `Button size="small"` with a `PlayInCircle` helper (raw `play-filled.svg?react` styled `[&_circle]:fill-white [&_path]:fill-emerald` — same two-tone override pattern as `Trailer`'s primary play CTA, since `PlayFilledIcon`'s lime/ocean default clashes on emerald). |
| `src/components/NotificationsTabBar.jsx` | "My pages" notifications page header (Figma 644-2871). 1280×51 row pairing a 24 px DemiBold "Notifications" `text-h3` heading on the left with three 194×50 top-rounded tabs (All / My notifications / Colleagues' activity) absolutely positioned 326 px from the left, plus a 1 px black baseline spanning the full width below — sister to `PlayerTabs` (same tab pattern + baseline) but wraps the row with a left-side heading column. Composes the canonical `TabButton` size="small" so frost default / pistache hover / forest+white active stay in sync. Accepts `tabs` as `string[]` or `{label, value}[]`; controlled or uncontrolled (`activeTab` / `onTabChange`); `heading` prop overrides the default "Notifications" label. |
| `src/components/AchievementBlock.jsx` | "My pages" earned-achievement card (Figma 643-142, 2 variants: `certificate` / `badge`). 302 px-wide white `rounded-[20px] overflow-hidden` card with a 160 px gradient header — `bg-gradient-1` (emerald → ocean) holding a 100 px white `CertificateIcon` for `certificate`, `bg-gradient-3` (forest → lime) holding a 76 px `MissionBadgeIcon` recoloured `[&_path:first-of-type]:fill-white [&_path:last-of-type]:fill-transparent` (white shield + gradient showing through the inner page cutout) for `badge`. Body: 16 px DemiBold `text-accent` title in a 260 px column + 10 px-gap row of 16 px emerald `ChecklistCircleIcon` (`[&_circle]:fill-emerald`) + 12 px Regular "Awarded on …" caption, then a right-aligned (`items-end` on the parent) 8 px-gap row of two `IconActionButton`s — LinkedIn share + Download (canonical 28 px wrappers, 20 px icons, lime hover + tooltip). |
| `src/components/LearningBlockFeedback.jsx` | Suggested follow-up-learning row on the interview-feedback page (Figma 15069-23207, 2 variants: Video / Activity). 686×104 white rounded-10 card on `bg-frost`. Layout: 100×72 rounded-5 thumbnail (`object-cover`) + 320 px text column (24 px content-type icon + 18 px DemiBold black-75 label, 14 px Regular description) + 156 px emerald CTA on the right. Video → `VideoIcon` + "Play video" + raw `play-filled.svg?react` glyph tinted `[&_circle]:fill-white [&_path]:fill-emerald` (same convention as `Trailer.jsx` so the CTA reads white-circle/emerald-triangle on the emerald fill). Activity → `AiPoweredIcon` + "Start activity" + `ArrowRightIcon`. CTA reuses the canonical `Button` (primary, normal) with `className="w-[156px] !justify-between !gap-0"` so the label/icon hug the 156 px ends per Figma — same `!gap` override pattern Trailer uses for its primary CTA. |
| `src/components/NudgeBlocks.jsx` | 390px snow Insights "nudge" card (Figma 17527-48450) — lime icon tile + small `IconActionButton` Remove in the header, 14px DemiBold title + 12px Regular description, ghost `Button size="small"` CTA bottom-right. Pure composition over `Button` + `IconActionButton` + `WarningIcon`/`EmailIcon`/`XIcon` |
| `src/components/Presenter.jsx` | Presenter row for the Content-information pop up (Figma 9423-13322). 60px `PresenterImageCircle size="big"` + 24px gap + stacked name (`text-accent` DemiBold 16/20 black) + role (`text-sm` Regular 14/18 black, wraps inside a 376px column, 8px below the name). Pure composition — no new visual primitives. Lives in the new "Content information pop up" showcase tab |
| `src/components/CsatScore.jsx` | CSAT "loved this content" score for the Content-information pop up (Figma 9440-15233). 60px emerald `HeartFilledIcon` absolutely positioned inside a 60×60 wrapper with the percentage (`text-accent` DemiBold 16/20 white) flex-stacked on top via `px-[12px] pt-[16px]` so it sits within the heart's upper lobes; 12px gap to a right-side `text-h4` DemiBold black caption. `value` accepts a number (auto-suffixed with `%`) or a custom string; `label` overrides the caption. Pure composition — reuses the canonical `HeartFilledIcon` recoloured to emerald via the icon `color` prop |
| `src/components/LevelLabel.jsx` | Difficulty-level chip for the Content-information pop up (Figma 9444-1307). 4 variants via the `level` prop (`fundamentals` / `intermediate` / `advanced` / `expert`) ramping through the black-* scale: fundamentals → `bg-black-5`, intermediate → `bg-black-10`, advanced → `bg-black-25`, expert → `bg-black-75` + `text-white` (icon follows `currentColor` so it inverts to white automatically). 16px `Level*Icon` paired with a `text-body` Regular 16/20 label inside an `inline-flex items-center gap-[10px] px-[20px] py-[12px] rounded-[10px]` pill. `label` prop overrides the default capitalised level name |
| `src/components/SpecialTagRow.jsx` | Special-tag row for the Content-information pop up (Figma 9499-24704, 9 variants = 3 `type` × 3 `contentType`). Leading chip via `type`: `coBranding` → `PresentedByBadge` (logo configurable), `new` → `InfoBar type="new"`, `beta` → `BetaIcon`. 1px black vertical divider (40px tall for co-branding to match the 40px badge height, 24px for new + beta to match the chip height) and outer gap 20px / 16px respectively. Right side renders the canonical `ContentMetaRow` with `badge="ai"` for the LP / Mission / Course meta row; per-`contentType` defaults seed the Figma sample copy (LP → "1 hr 35 mins" / 6, Mission → "55 mins" / 4, Course → "25 mins" / 2). `duration` and `activities` props override the defaults |
| `src/components/CourseDetailsBlock.jsx` | Collapsible course-details accordion row for the Content-information pop up (Figma 9423-13142, 8 variants = 2 `type` × 2 `open` × 2 `newTag`). `type="big"` = 1280px outer / 1216px content column; `type="insideMission"` = 1136px outer / 1072px content column. Two full-width 1px black hairlines flank the row top + bottom. Closed: eyebrow meta + H4 title (596px wide) + 40px chevron-down toggle. Open: same header + 80px-gap body row with the description column on the left (596px → 492px when nested inside a mission) + a "Skills covered" pistache pill cloud (inline `SkillTag` helper: bg-pistache border-pistache rounded-[12.5px] px-[16px] py-[4px] text-sm Regular black) + a "Presenters include" right column composing `Presenter`. Legacy eyebrow (`newTag=false`) renders "Course N \| clock \| points \| AI activities" with Montserrat Medium 12 px values (inline `style` since Montserrat isn't in `@font-face`, same convention as `LearningCard` / `LeaderboardBlock`). newTag eyebrow swaps to a small forest `InfoBar size="small"` + 24px black hairline divider + canonical "Course" meta row in TT Hoves Pro (no points field). Controlled via `open` + `onToggle`, or uncontrolled via `defaultOpen`. `presenter` prop forwards `{ name, role, src, alt }` straight into `<Presenter />` |
| `src/components/MissionDetailsBlock.jsx` | Collapsible mission-details accordion row for the Content-information pop up (Figma 9420-12731, 6 variants = 3 `type` × 2 `open`). 1280px outer / 1216px content column with two full-width 1px black hairlines top + bottom. Closed: eyebrow + H4 title (596px) + 40px chevron-down. Open: header + 80px-gap body row (`w-[1136px]`) with the description column on the left (596px) stacked over a "Skills covered" pistache pill cloud (3 default tags) + a "This mission contains N courses" H4 caption 60px below, and a "Presenters include" right column composing one `Presenter` per entry. Below the body row sits a nested column of `CourseDetailsBlock type="insideMission"` cards (per-row newTag is supported by passing `{ ..., newTag: true }` into the `courses` array). Default eyebrow renders the legacy "Mission N \| clock \| course count \| points \| AI activities" row with Montserrat Medium 12 px values; `new` / `refreshed` swap to a small `InfoBar` (forest / pear) + 24px black hairline divider + canonical "Mission" meta row in TT Hoves Pro (no points). Controlled (`open` + `onToggle`) or uncontrolled (`defaultOpen`); inline `SkillTag` + `LegacyMissionMetaRow` + `SpecialMissionMetaRow` helpers (mission-specific, not exported) |
| `src/components/ContentInfoPopup.jsx` | Content-information pop up shell (Figma 17648-13319, 4 variants: `lp` / `lpAdmin` / `mission` / `course`). 1444 × 886 `bg-white rounded-[20px]` card with asymmetric padding (`pl-[80px] pr-[12px] pt-[12px] pb-[8px]`) and `flex items-end gap-[20px]`. Composes a 1280 × 866 scrollable content column (`overflow-y-auto scrollbar-hide`) hosting `ContentPageTopBlock` + an optional missions section (24px DemiBold H3 "This learning path includes N missions" + stacked closed `MissionDetailsBlock`s, default-seeded for LP variants only) and a 52px right column with a 32px close `XIcon` button at the top and a live overlay `Scrollbar` filling the full 866 px height (same ResizeObserver + scroll-listener pattern as `AiChatSidebar` / `FeedbackBlock` — `thumbRatio` + `scrollProgress` recomputed on every change). All `ContentPageTopBlock` props are forwarded transparently; `missions` overrides the default mission list (`[]` hides the section); Escape key triggers `onClose`. `role="dialog" aria-modal="true"` for screen-reader correctness |
| `src/components/ContentPageTopBlock.jsx` | Top section of the Content-information pop up (Figma 9795-42737, 16 variants = 4 `type` × 2 `newTag` × 2 `coBranding` × 2 `beta`). 1280px two-column layout: 519px left + 133px gap + 628px right. **Left column** (gap 56 between top stack + "What you'll learn") composes the eyebrow meta + H2 title (40/48 DemiBold) + description + Level + 1–2 `ProgressBadge`s (`lp` / `lpAdmin` get the 0% clock + 0/5 challenge pair, `mission` / `course` get the clock only) + Target roles pastel pill cloud (`bg-pastel` `#C2F4C4`) + Skills pistache pill cloud (`bg-pistache` `#CBE8C5`) + "What you'll learn" H4 + bullet list. Per-type defaults: LP/admin → 4 target roles, 6 skills, 4 bullets; Mission → 3 / 3 / 3; Course → 2 / 2 / 2. **Right column** (gap 60): 628×353 rounded-20 hero (photo `<img>` or, when `coBranding` is set without `heroSrc`, a placeholder purple → violet gradient with a lime blurred orb), Play CTA reusing the canonical `Button` with the `PlayInCircle` helper (raw `play-filled.svg?react` `[&_circle]:fill-white [&_path]:fill-emerald`, same convention as `Trailer`), optional outlined "Assign to learners" CTA stacked above the Play CTA when `type="lpAdmin"` AND `onAssignToLearners` is provided, then `CsatScore` (96% default), and a Presenters list rendering `Presenter` × N + `+ {morePresentersCount} more` tail. Per-type CTA labels: `lp`/`lpAdmin` → "Play this learning path", `mission` → "Play this mission", `course` → "Play this course". **Eyebrow** mirrors `SpecialTagRow`: when no tagging axes are set, renders the canonical `ContentMetaRow` with `badge="ai"` (LP includes the `2 missions` sub-count); when any of `coBranding` / `newTag` / `beta` is set, prepends the matching chip(s) (`PresentedByBadge` 40px / `InfoBar type="new" size="small"` 24px / `BetaIcon` 24px) before a vertical 1px black hairline divider and a stripped meta row (no sub-count). Divider height is 40px when `coBranding` is set (matches the tallest chip), 24px otherwise; outer gap 20px / 16px respectively |
| `src/components/LatestAchievementsBlock.jsx` | 1280px white "Latest achievements" gallery card (Figma 1871-28489) — H4 + `InfoIcon` header + 186px `FilterDropdown` + 6-up responsive grid of `AchievementBlock` (each with Drop-1 shadow) + outlined ocean "More Badges, Certificates" CTA bottom-right |
| `src/components/MyLearningProgressBlock.jsx` | 845px white card (Figma 1788-5903) — wraps `AssignedLearningInfoBlock` + a vertical right-column of two CTAs (ghost "More info" pinned top-right; primary emerald "Resume my learning" with white-circle/emerald-triangle play glyph pinned bottom-right). All info-block props forwarded |
| `src/components/AssignedLearningInfoBlock.jsx` | 413px metadata + progress block for the home Assigned-learning surface (Figma 1724-3179, 18 variants). `type` (`learningPath` / `program`) controls eyebrow + units icon; `state` (`start` / `ongoing` / `complete`) drives ProgressBar fills + counters via per-state defaults; modifier props `beta` (BetaIcon + divider) and `brand` (PresentedByBadge co-brand layout) are mutually exclusive per Figma. Composes `ProgressBar`, `ClockIcon`, `MissionBadgeIcon`/`LearningPathIcon`, `BetaIcon`, `PresentedByBadge`. Distinct from the older 628px-with-hero `AssignedLearningBlock` |
| `src/components/MyProgressInfoBlock.jsx` | 845×761 "Skill Points" panel for the My-progress page (Figma 1822-2206) — composes H4 + `InfoIcon` header + left column of 5 `SkillsPointBlock` + right-side stacked bar chart of `SkillsProgressBarBlock` segments separated by explicit 2px white dividers + 6 vertical gridlines with 10px DemiBold axis labels. All 5 skills, segment widths, and gridline positions match Figma 1:1 (absolute positioning) |
| `src/components/SkillsProgressBarBlock.jsx` | 30×212 segment of a skills progress bar (Figma 1811-2643, 4 variants). `hover` → pistache fill; `rounded` → 15px right-end radius. Moss fill is hard-coded `#659A7E` (Figma value differs from the global `moss` token `#6B9F83`) — see component header for the rationale |
| `src/components/SkillsPointBlock.jsx` | Compact skill / point summary stub (Figma 1808-2557) — 16px DemiBold title + 1px-gap 12px DemiBold subtitle + outlined emerald `Button variant="secondary" size="small"` with `ArrowRightIcon`. Pure composition over the canonical Button — no new visual primitives |
| `src/components/LeaderboardSlideIn.jsx` | 515px right-side slide-in fold-out panel (Figma 1759-2758). Production: `position: fixed top-0 right-0 w-[515px] h-screen` so it always fills the viewport height; 300ms `translate-x-full → 0` slide animation; Escape closes; `role="dialog" aria-modal="true"`. `embedded` prop renders the panel inline statically (no fixed positioning, no slide animation, no dialog ARIA) for the design-system showcase only — height is owned by the caller via `className` (showcase uses `h-[840px]`). Composes `LeaderboardHeader` + scrollable `LeaderboardBlock type="fullBoard"` rows (left:24, top:199) + overlay `Scrollbar` at left:439. Default `entries` seeded with the 16-row Figma sample |
| `src/components/NextLevelProgressBlock.jsx` | 411×580 (Default) / 411×616 (`coBranding`) "Next level progress" widget (Figma 1808-2343) — white rounded-20 card with H4 + top progress panel (16px fully-rounded chunky bar + emerald 56×36 level badge with `StIcon` + number) + "To reach Level N you need to:" sub-heading + 3 frost task panels (Badges / Points / Goals) using `MissionBadgeIcon` / `GoalIcon` + bottom-right `text-link` "More info" link. Points task caption uses Montserrat Bold per Figma. Inline `ProgressBar16` since the canonical `ProgressBar` is 10px, not 16px |
| `src/components/LeaderboardCard.jsx` | 411×461 vertical leaderboard widget (Figma 1789-2384) — composes H4 "Leaderboard" + 186px `FilterDropdown` (single-select) period selector + 5 `LeaderboardBlock type="myProgress"` rows + bottom-right "Full leaderboard" `text-link` link. Header positioned at left:22, top:22, right:16; row stack at left:16, right:16, top:87, gap:8; link at right:22, bottom:14. Default seed: 5 entries with the Figma sample names (Annabel/Sandra/George/Lee/Me) and `up`/`neutral`/`up`/`down`/`up` states. Override via `entries` prop |
| `src/components/LeaderboardBlock.jsx` | 60px leaderboard entry row (Figma 1719-2533, 12 variants) — `type` (`home` / `fullBoard` / `myProgress` / `emailReport`) controls left-cluster layout; `state` (`up` / `down` / `neutral`) drives border + rank colour + trend indicator. `up` → emerald border + `ArrowUpIcon`, `down` → stop border + `ArrowDownIcon`, `neutral` → black border + 16px `bg-black-10` filled disc. Rank renders as a 27px stroked circle for the first three types; `emailReport` swaps it for a bold 44px-wide standalone rank in `text-h4` (no circle). Name column widths follow Figma: home 154px (wraps), fullBoard nowrap, myProgress 231px nowrap, emailReport 263px Regular weight. Points are `298 Pts` in Montserrat Medium 12px (inline `style` — no `@font-face`) |
| `src/components/LeaderboardHeader.jsx` | 515×169 leaderboard panel header (Figma 1759-1410, 3 variants) — 28×28 `IconActionButton` with `ArrowRightIcon` at (24,20) wired to `onHide` (lime hover + "Hide leaderboard" tooltip) + H3 "Leaderboard" at (24,68) + 4px-gap row of two 186px `FilterDropdown` (single-select) triggers at (24,108). Reuses `FilterDropdown` so closed white+black-border / open emerald+white-text / frost-row popup all stay aligned with the rest of the dropdown family. Local `openPanel` state (`'metric' \| 'period' \| null`) coordinates the two panels so only one is open at a time. Defaults: `metric='Points'` from `['Points', 'Minutes']`, `period='Year to date'` from `['Week', 'Month', 'Year to date', 'All time']` |
| `src/prototype-videos/` | Sample videos used by `Player` showcase (`Moving Through Stress as a Manager.mp4` is the default). Vite handles `.mp4` natively — `import videoSrc from '../prototype-videos/foo.mp4'`. |
| `src/Icons/svg/other-company-logos/` | Partner logo SVGs (accenture, avanade, cloudnova, equinix, ericsson) |
| `src/prototype-images/` | Presenter headshots and reference photos used in Figma prototypes (not imported by components — for visual reference and ad-hoc use) |
| `src/index.css` | Font loading + Tailwind directives |
| `src/App.jsx` | Root component / component showcase. Shell layout: 273px aiChat-style `SidebarOption` nav on the left (sticky, full-height, no icons, no "New chat" row), and a `max-w-[1440px] px-[80px]` main column on the right that renders an `text-h1` page heading + the active section. **"Logo animation" tab** (between Icons and Buttons) hosts the leaf Lottie sizes (24/32/40/48/64) + the `AiWorkingIndicator` molecule showcase |
| `src/assets/Logo_loop.json` | Designer-prepared continuous leaf-logo Lottie animation (160×160 / 60fps, 120-frame loop, no still tail). Imported by `LoadSpinner variant="leaf"`. Replaces the older `Leaf_LL_160_json.json` (deleted) which had a 55-frame still tail in its 220-frame loop |
| `vite.config.js` | Build configuration (includes vite-plugin-svgr) |
| `eslint.config.js` | Linting rules (flat config) |
