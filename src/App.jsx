import { useState, useRef, useCallback, useEffect } from 'react'
import './index.css'
import caraImg from './assets/cara.png'
import debbieImg from './assets/debbie.png'
import aimeeImg from './prototype-images/AimeeBateman.png'
import edImg from './prototype-images/EdNathanson.png'
import johnnyImg from './prototype-images/JohnnyCampbell.png'
import johnVlastelicaImg from './prototype-images/JohnVlastelica.png'
import glenImg from './prototype-images/GlenCathey 1.png'
import hollyImg from './prototype-images/HollyFawcett.png'
import joannaImg from './prototype-images/JoannaAbeyie.png'
import jasonImg from './prototype-images/JasonLauritsen.png'
import lianneImg from './prototype-images/LianneWeaver.png'
import joanneImg from './prototype-images/JoanneLockwood.png'
import practiceImg from './prototype-images/Extra 1 1.png'
import recruitingImg1 from './prototype-images/Recruiting 1 1.png'
import recruitingImg2 from './prototype-images/Recruiting 2 1.png'
import recruitingImg3 from './prototype-images/Recruiting 3 1.png'
import recruitingImg4 from './prototype-images/Recruiting 4 1.png'
import recruitingImg5 from './prototype-images/Recruiting 5 1.png'
import recruitingImg6 from './prototype-images/Recruiting 6 1.png'
import recruitingImg7 from './prototype-images/Recruiting 7.png'
import hiringImg1 from './prototype-images/Hiring 1.png'
import hiringImg2 from './prototype-images/Hiring 2 1.png'
import hiringImg3 from './prototype-images/Hiring 3 1.png'
import hiringImg4 from './prototype-images/Hiring 4 1.png'
import hiringImg5 from './prototype-images/Hiring 5 1.png'
import hiringImg6 from './prototype-images/Hiring 6 1.png'
import hiringImg7 from './prototype-images/Hiring 7 1.png'
import playerVideoSrc from './prototype-videos/Moving Through Stress as a Manager.mp4'
import EricssonSvg from './Icons/svg/other-company-logos/ericsson.svg?react'
import AccentureSvg from './Icons/svg/other-company-logos/accenture.svg?react'
import {
  Button, RoundFilledButton, NpsSmileyButton, MoveButton, TabButton, FilterButton, Checkbox, RadioButton, CheckItem, SearchTag, AlertBadge, ProgressCircle, ItemsPerPage, Scrollbar, Tooltip, Toggle, ContentFilter, ProgressBadge, Pagination, ProgressBar, InfoBar, BrowserDownloadButton, SurveyOption, LoadSpinner, CarouselDots, IconActionButton, AccessIndicator, PerformanceCard, PresentedByBadge, OnboardingChoice, ContentMetaRow, Avatar, StepIndicator, PresenterImageCircle, FilterApply, Dropdown, DropdownList, UserRow, DropdownMenuItem, DropdownMenu, SearchInput, TextInput, DateInput, CalendarDate, CalendarDayOfWeek, CalendarMonthButton, CalendarYearButton, CalendarDropdownItem, CalendarDropdown, CalendarHeader, Calendar, DatePicker, LoginInput, Popup, Message, DateRangePopup, InterviewMethodBlock, InterviewRoundBlock, InterviewAddCandidateBlock, InterviewCandidateBlock, LaunchInterviewPopup, SidebarOption, SidebarSubOption, SidebarSection, Sidebar, AiChatSidebar, NavbarItem, NavBlock, AskCara, MenuRow, NavbarDropdownItem, NavbarDropdown, Navbar, ViewByToggle, WeeklyGoalBlock, WeeklyGoalCard, SearchLearningBlock, FilterDropdown, FilterBar, PageHeader, OnboardingBackground, LoginFooter, LanguageSelector, LoginSignupPanel, FreeTrialBlock, HomeGreeting, HomeBlock, InterviewMetricsBlock, HiringBlock, ResumeLearning, AssignedLearningBlock, LearnAssignedBlock, ResumeContentBlock, NewestContentCarousel, InsightsRow, SortButton, InterviewFeedbackBlock, InterviewPerformanceBlock, RoleHeader, RolesBlock, DotsMenu, RolesPanel, CandidateHeader, CandidateBlock, CoPilotHeader, ConsentBlock, CoPilotContentBlock, CoPilotScoringPanel, CoPilotSection, InterviewCompleteButton, TalkingIndicator, RecordingComponent, InPersonInterviewHeader, InPersonHintBlock, InPersonNotes, InPersonInterviewBlock, CandidateNavRow, SpiderChartBlock, PostReviewBlock, ReviewQACard, ThinkingIndicator, CaraChatMessage, CaraChatInput, AiPoweredActivity, TalkingBlock, VoiceBackgroundAnimation, TalkingToCara, ContentMetaTitle, NewContentBlock, FadeBackground, QuizChallengeBackground, ExploreFilterBar, ExploreBlock, ExploreHoverBar, PresenterWindow, ExploreContentBlock, PracticeBlock, ActivityBlock, PracticeHubTabBlock, ScoringBadge, InterviewPlanTabs, InterviewPlanTopbar, ScoringRubric, InterviewContentBlock, InterviewPlanBlock, PlayerHeader, CloseOpenArrows, PlayerNavToggle, LearningItem, CourseBlockNumberCircle, CourseBlock, MissionBlockArrows, ChallengeBlock, MissionBlock, PlayerSidebar, PlayerChoice, Volume, Speed, CcLanguageChoice, Fullscreen as FullscreenControl, PlayerHoverControlBar, Player, PlayerWithSidebar, LearningCard, Trailer, PlayerActionsMenu, PlayerTabs, Transcript, AddComment, Comment, IntroQuizChallenge, QuizAnswerOption, QuizQuestionResult, QuizMaxedOutMessage, FeedbackHeader, LearningBlockFeedback, FeedbackBlock, AchievementBlock, NotificationsTabBar, MyNotificationsBlock, CoworkersNotificationBlock, LeaderboardHeader, LeaderboardBlock, LeaderboardCard, NextLevelProgressBlock, LeaderboardSlideIn, SkillsPointBlock, SkillsProgressBarBlock, MyProgressInfoBlock, AssignedLearningInfoBlock, MyLearningProgressBlock, LatestAchievementsBlock, IconBlockHeader, ToolUsageBlock, AdoptionEngagementBlock, BarGraph, Histogram, PrevNextRow, InterviewQualityBlock, PerformanceMetricsBlock, LearningGraphs, SentimentCell, SentimentRow, LpFeedbackBlock, SurveyResults, TeamLearningFeedback, LearningInsightBlocks, AiWorkingIndicator, NudgeBlocks, Presenter, CsatScore, LevelLabel, SpecialTagRow, CourseDetailsBlock, MissionDetailsBlock, ContentPageTopBlock, ContentInfoPopup
} from './components'
import {
  StIcon, LogoHorizontal, LogoTextUnder, BetaIcon,
  MissionBadgeIcon, LearningPathIcon, CourseIcon, CertificateIcon,
  HomeIcon, AdminIcon, ExploreIcon, ReportsIcon, NotificationsIcon,
  MySettingsIcon, LogOutIcon, ProgramIcon, SidebarIcon, MyProgressIcon,
  InsightsIcon, TeamIcon, RecommendIcon, AchievementIcon,
  ArrowRightIcon, ArrowLeftIcon, ArrowUpIcon, ArrowDownIcon,
  DropdownArrowDownIcon, DropdownArrowUpIcon, DropdownArrowLeftIcon, DropdownArrowRightIcon,
  SlideLeftIcon, SlideRightIcon, FoldLeftIcon, FoldRightIcon,
  AddIcon, LessIcon, RemoveIcon, CheckIcon, XIcon, EditPencilIcon, SaveIcon,
  DownloadIcon, CopyLinkIcon, OpenInNewWindowIcon, FilterIcon, DragIcon,
  ReorderIcon, ResetIcon, EraseIcon, DotsHorizontalIcon, DotsVerticalIcon,
  SearchIcon, SubmitIcon,
  ArticleIcon, VideoIcon, ExternalVideoIcon, PodcastIcon, QuizIcon,
  PresentationIcon, DocumentIcon, ImageIcon, ContentIcon, DocumentUploadIcon,
  RecentlyWatchedIcon, TemplateIcon,
  InfoIcon, WarningIcon, HeartIcon, StarIcon, LockIcon, ReportIssueIcon,
  CommentIcon, HideIcon, ShowIcon, FlagIcon, GoalIcon, FeedbackIcon,
  ClockIcon, CalenderIcon, GridIcon, GlobeIcon, EmailIcon, LinkedinIcon,
  LoadSpinIcon, AiPoweredIcon, AiEditIcon, SoundOnIcon, SoundOffIcon,
  ExpandIcon, MinimizeIcon, CcOnIcon, CcOffIcon, UserIcon, AccessKeyIcon,
  LanguagesIcon, IntegrationsIcon, InternetConnectedIcon, InternetNotConnectedIcon,
  VoiceExperienceIcon, ReflectionIcon, MoreQuestionsIcon, CoachStIcon, HelpCentreIcon, PlatformIcon, TagIcon,
  HeartFilledIcon, SaveFilledIcon, InfoFilledIcon, ChecklistCircleIcon, CheckedFilledIcon,
  PlayFilledIcon, FailFilledIcon, StarFilledIcon, RetiringContentIcon, LinkCopiedIcon,
  CertifiedIcon, PauseFilledIcon, RecFilledIcon,
  LevelFundamentalsIcon, LevelIntermediateIcon, LevelAdvancedIcon, LevelExpertIcon,
  GoogleLogo, MicrosoftLogo, MicrosoftTeamsLogo, ZoomLogo, FirefoxLogo, ChromeLogo,
  SafariLogo, EdgeLogo, AppStoreLogo, GooglePlayLogo,
  FaceHappyIcon, FaceNeutralIcon, FaceSadIcon, FaceSomewhatHappyIcon, FaceSomewhatSadIcon,
  InterviewingIcon, Hire1Icon,
} from './Icons'

// ── Layout helpers ─────────────────────────────────────────────────────────────

function Section({ title, children }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-h4 font-demibold text-black">{title}</h2>
      <div className="flex flex-col gap-6">{children}</div>
    </section>
  )
}

function Label({ children }) {
  return (
    <p className="text-xs-strong font-demibold uppercase tracking-wider text-black-50">
      {children}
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

// ── Colour helpers ─────────────────────────────────────────────────────────────

function Swatch({ name, hex, isLight = false }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div
        className={`h-14 rounded-lg border ${isLight ? 'border-black-10' : 'border-transparent'}`}
        style={{ backgroundColor: hex }}
      />
      <p className="text-xs-strong font-demibold text-black">{name}</p>
      <p className="text-xxs font-regular text-black-50">{hex}</p>
    </div>
  )
}

function GradientSwatch({ name, value }) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="h-14 rounded-lg" style={{ backgroundImage: value }} />
      <p className="text-xs-strong font-demibold text-black">{name}</p>
    </div>
  )
}

// ── Icon helpers ───────────────────────────────────────────────────────────────

function IconCard({ Icon, name }) {
  return (
    <div className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-frost transition-colors cursor-default">
      <Icon size={24} />
      <span className="text-xxs font-regular text-black-50 text-center break-words leading-tight w-16">{name}</span>
    </div>
  )
}

function IconGroup({ title, items }) {
  return (
    <div className="flex flex-col gap-3">
      <Label>{title}</Label>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(80px,1fr))] gap-1">
        {items.map(([Icon, name]) => (
          <IconCard key={name} Icon={Icon} name={name} />
        ))}
      </div>
    </div>
  )
}

// ── Type specimen ──────────────────────────────────────────────────────────────

function TypeSpecimen({ label, spec, className, sample = 'The quick brown fox jumps over the lazy dog' }) {
  return (
    <div className="flex items-start gap-6 py-4 border-b border-black-5 last:border-0">
      <div className="w-36 shrink-0 pt-1">
        <p className="text-xs-strong font-demibold text-black">{label}</p>
        {spec && <p className="text-xxs font-regular text-black-25 mt-0.5">{spec}</p>}
      </div>
      <span className={className}>{sample}</span>
    </div>
  )
}

// ── Tab panels ─────────────────────────────────────────────────────────────────

function ColoursTab() {
  return (
    <div className="flex flex-col gap-12">
      <Section title="Primary">
        <div className="grid grid-cols-4 gap-4">
          <Swatch name="emerald" hex="#147D5C" />
          <Swatch name="ocean" hex="#02271F" />
          <Swatch name="black" hex="#1D1D1B" />
          <Swatch name="white" hex="#FFFFFF" isLight />
        </div>
      </Section>

      <Section title="Complementary">
        <div className="grid grid-cols-4 gap-4">
          <Swatch name="forest" hex="#124035" />
          <Swatch name="leaf" hex="#00A75D" />
          <Swatch name="moss" hex="#6B9F83" />
          <Swatch name="lime" hex="#97F881" isLight />
          <Swatch name="pistache" hex="#CBE8C5" isLight />
          <Swatch name="pastel" hex="#C2F4C4" isLight />
          <Swatch name="pear" hex="#E2FFDC" isLight />
          <Swatch name="frost" hex="#EBF5EB" isLight />
          <Swatch name="snow" hex="#F2F6F2" isLight />
        </div>
      </Section>

      <Section title="Gray Scale">
        <div className="grid grid-cols-5 gap-4">
          <Swatch name="black-75" hex="#545452" />
          <Swatch name="black-50" hex="#8A8A89" />
          <Swatch name="black-25" hex="#C1C1C1" isLight />
          <Swatch name="black-10" hex="#E2E2E2" isLight />
          <Swatch name="black-5"  hex="#EDEDED" isLight />
          <Swatch name="black-2-5" hex="#F3F3F2" isLight />
        </div>
      </Section>

      <Section title="Status">
        <div className="grid grid-cols-4 gap-4">
          <Swatch name="warning" hex="#E1931D" />
          <Swatch name="stop" hex="#D91919" />
          <Swatch name="link" hex="#0038FF" />
          <div className="flex flex-col gap-1.5">
            <div className="h-14 rounded-lg border border-black-10 relative overflow-hidden bg-black-5">
              <div className="absolute inset-0 rounded-lg" style={{ backgroundColor: 'rgba(29,29,27,0.35)' }} />
            </div>
            <p className="text-xs-strong font-demibold text-black">overlay</p>
            <p className="text-xxs font-regular text-black-50">rgba(29,29,27,0.35)</p>
          </div>
        </div>
      </Section>

      <Section title="Gradients">
        <div className="grid grid-cols-4 gap-4">
          {[
            ['gradient-1', 'linear-gradient(135deg, #147D5C 0%, #02271F 100%)'],
            ['gradient-2', 'linear-gradient(135deg, #C2F4C4 0%, #E4EFEA 100%)'],
            ['gradient-3', 'linear-gradient(135deg, #124035 0%, #97F881 100%)'],
            ['gradient-4', 'linear-gradient(135deg, #C2F4C4 0%, #6B9F83 100%)'],
            ['gradient-5', 'linear-gradient(135deg, #6B9F83 0%, #97F881 100%)'],
            ['gradient-6', 'linear-gradient(135deg, #EBF5EB 0%, #97F881 100%)'],
            ['gradient-7', 'linear-gradient(135deg, #CEE8D5 0%, #E4EFEA 100%)'],
            ['gradient-8', 'linear-gradient(135deg, #C2F4C4 0%, #EBF5EB 100%)'],
          ].map(([name, value]) => (
            <GradientSwatch key={name} name={name} value={value} />
          ))}
        </div>
        <GradientSwatch
          name="overlay-gradient"
          value="linear-gradient(107.57deg, rgba(29,29,27,0.8) 0%, rgba(217,217,217,0) 85.5%)"
        />
      </Section>
    </div>
  )
}

function FontsTab() {
  return (
    <div className="flex flex-col gap-12">
      <Section title="Headings">
        <div>
          <TypeSpecimen label="h1 · 64px" spec="DemiBold 600" className="text-h1 font-demibold text-black" sample="Heading 1" />
          <TypeSpecimen label="h2 · 40px" spec="DemiBold 600" className="text-h2 font-demibold text-black" sample="Heading 2" />
          <TypeSpecimen label="h3 · 24px" spec="DemiBold 600" className="text-h3 font-demibold text-black" sample="Heading 3" />
          <TypeSpecimen label="h4 · 18px" spec="DemiBold 600" className="text-h4 font-demibold text-black" sample="Heading 4" />
        </div>
      </Section>

      <Section title="Body — 16px">
        <div>
          <TypeSpecimen label="accent" spec="Bold 700"     className="text-accent font-bold text-black" />
          <TypeSpecimen label="semi"   spec="DemiBold 600" className="text-semi font-demibold text-black" />
          <TypeSpecimen label="body"   spec="Regular 400"  className="text-body font-regular text-black" />
        </div>
      </Section>

      <Section title="Small — 14px">
        <div>
          <TypeSpecimen label="sm-strong" spec="Bold 700"    className="text-sm-strong font-bold text-black" />
          <TypeSpecimen label="sm"        spec="Regular 400" className="text-sm font-regular text-black" />
        </div>
      </Section>

      <Section title="Extra Small — 12px">
        <div>
          <TypeSpecimen label="xs-strong" spec="Bold 700"     className="text-xs-strong font-bold text-black" />
          <TypeSpecimen label="xs-semi"   spec="DemiBold 600" className="text-xs-semi font-demibold text-black" />
          <TypeSpecimen label="xs"        spec="Regular 400"  className="text-xs font-regular text-black" />
        </div>
      </Section>

      <Section title="2× Extra Small — 10px">
        <div>
          <TypeSpecimen label="xxs-strong" spec="Bold 700"     className="text-xxs-strong font-bold text-black" />
          <TypeSpecimen label="xxs-semi"   spec="DemiBold 600" className="text-xxs-semi font-demibold text-black" />
          <TypeSpecimen label="xxs"        spec="Regular 400"  className="text-xxs font-regular text-black" />
        </div>
      </Section>

      <Section title="Weights">
        <div>
          <TypeSpecimen label="regular / 400"  spec="" className="text-body font-regular text-black"  sample="The quick brown fox jumps over the lazy dog" />
          <TypeSpecimen label="medium / 500"   spec="" className="text-body font-medium text-black"   sample="The quick brown fox jumps over the lazy dog" />
          <TypeSpecimen label="demibold / 600" spec="" className="text-body font-demibold text-black" sample="The quick brown fox jumps over the lazy dog" />
          <TypeSpecimen label="bold / 700"     spec="" className="text-body font-bold text-black"     sample="The quick brown fox jumps over the lazy dog" />
        </div>
      </Section>
    </div>
  )
}

function IconsTab() {
  return (
    <div className="flex flex-col gap-10">
      <Section title="Brand">
        <div className="flex flex-wrap items-end gap-8">
          <div className="flex flex-col items-center gap-2">
            <StIcon size={48} />
            <span className="text-xxs text-black-50">StIcon</span>
          </div>
          <div className="flex flex-col gap-2">
            <LogoHorizontal width={180} />
            <span className="text-xxs text-black-50">LogoHorizontal</span>
          </div>
          <div className="flex flex-col gap-2">
            <LogoTextUnder width={80} />
            <span className="text-xxs text-black-50">LogoTextUnder</span>
          </div>
          <div className="flex flex-col gap-2">
            <BetaIcon />
            <span className="text-xxs text-black-50">BetaIcon</span>
          </div>
        </div>
      </Section>

      <IconGroup title="Content Types" items={[
        [MissionBadgeIcon, 'MissionBadge'], [LearningPathIcon, 'LearningPath'],
        [CourseIcon, 'Course'], [CertificateIcon, 'Certificate'],
      ]} />

      <IconGroup title="Navigation" items={[
        [HomeIcon, 'Home'], [AdminIcon, 'Admin'], [ExploreIcon, 'Explore'],
        [ReportsIcon, 'Reports'], [NotificationsIcon, 'Notifications'],
        [MySettingsIcon, 'MySettings'], [LogOutIcon, 'LogOut'],
        [ProgramIcon, 'Program'], [SidebarIcon, 'Sidebar'],
        [MyProgressIcon, 'MyProgress'], [InsightsIcon, 'Insights'],
        [TeamIcon, 'Team'], [RecommendIcon, 'Recommend'], [AchievementIcon, 'Achievement'],
      ]} />

      <IconGroup title="Arrows & Direction" items={[
        [ArrowRightIcon, 'ArrowRight'], [ArrowLeftIcon, 'ArrowLeft'],
        [ArrowUpIcon, 'ArrowUp'], [ArrowDownIcon, 'ArrowDown'],
        [DropdownArrowDownIcon, 'DropdownDown'], [DropdownArrowUpIcon, 'DropdownUp'],
        [DropdownArrowLeftIcon, 'DropdownLeft'], [DropdownArrowRightIcon, 'DropdownRight'],
        [FoldLeftIcon, 'FoldLeft'], [FoldRightIcon, 'FoldRight'],
      ]} />

      <IconGroup title="Actions" items={[
        [AddIcon, 'Add'], [LessIcon, 'Less'], [RemoveIcon, 'Remove'],
        [CheckIcon, 'Check'], [XIcon, 'X'], [EditPencilIcon, 'EditPencil'],
        [SaveIcon, 'Save'], [DownloadIcon, 'Download'], [CopyLinkIcon, 'CopyLink'],
        [OpenInNewWindowIcon, 'OpenNew'], [FilterIcon, 'Filter'],
        [DragIcon, 'Drag'], [ReorderIcon, 'Reorder'], [ResetIcon, 'Reset'],
        [EraseIcon, 'Erase'], [DotsHorizontalIcon, 'DotsH'],
        [DotsVerticalIcon, 'DotsV'], [SearchIcon, 'Search'], [SubmitIcon, 'Submit'],
      ]} />

      <IconGroup title="Content & Media" items={[
        [ArticleIcon, 'Article'], [VideoIcon, 'Video'],
        [ExternalVideoIcon, 'ExtVideo'], [PodcastIcon, 'Podcast'],
        [QuizIcon, 'Quiz'], [PresentationIcon, 'Presentation'],
        [DocumentIcon, 'Document'], [ImageIcon, 'Image'],
        [ContentIcon, 'Content'], [DocumentUploadIcon, 'DocUpload'],
        [RecentlyWatchedIcon, 'RecentlyWatched'], [TemplateIcon, 'Template'],
      ]} />

      <IconGroup title="Status & Feedback" items={[
        [InfoIcon, 'Info'], [HeartIcon, 'Heart'],
        [StarIcon, 'Star'], [LockIcon, 'Lock'], [ReportIssueIcon, 'ReportIssue'],
        [CommentIcon, 'Comment'], [HideIcon, 'Hide'], [ShowIcon, 'Show'],
        [GoalIcon, 'Goal'], [FeedbackIcon, 'Feedback'],
        [ClockIcon, 'Clock'], [CalenderIcon, 'Calender'], [GridIcon, 'Grid'],
        [GlobeIcon, 'Globe'], [EmailIcon, 'Email'], [LinkedinIcon, 'LinkedIn'],
        [LoadSpinIcon, 'LoadSpin'], [AiPoweredIcon, 'AiPowered'],
        [AiEditIcon, 'AiEdit'], [SoundOnIcon, 'SoundOn'], [SoundOffIcon, 'SoundOff'],
        [ExpandIcon, 'Expand'], [MinimizeIcon, 'Minimize'],
        [CcOnIcon, 'CCOn'], [CcOffIcon, 'CCOff'], [UserIcon, 'User'], [Hire1Icon, 'Hire1'],
        [AccessKeyIcon, 'AccessKey'], [LanguagesIcon, 'Languages'],
        [IntegrationsIcon, 'Integrations'],
        [InternetConnectedIcon, 'InternetOn'], [InternetNotConnectedIcon, 'InternetOff'],
        [VoiceExperienceIcon, 'Voice'], [ReflectionIcon, 'Reflection'],
        [CoachStIcon, 'CoachST'], [HelpCentreIcon, 'HelpCentre'],
        [PlatformIcon, 'Platform'],
        [FaceSadIcon, 'FaceSad'], [FaceSomewhatSadIcon, 'FaceSomewhatSad'],
        [FaceNeutralIcon, 'FaceNeutral'], [FaceSomewhatHappyIcon, 'FaceSomewhatHappy'],
        [FaceHappyIcon, 'FaceHappy'],
      ]} />

      <IconGroup title="Filled / Solid" items={[
        [HeartFilledIcon, 'HeartFilled'], [SaveFilledIcon, 'SaveFilled'],
        [InfoFilledIcon, 'InfoFilled'], [ChecklistCircleIcon, 'ChecklistFilled'],
        [PlayFilledIcon, 'PlayFilled'], [FailFilledIcon, 'FailFilled'],
        [StarFilledIcon, 'StarFilled'], [RetiringContentIcon, 'RetiringFilled'],
        [LinkCopiedIcon, 'LinkCopiedFilled'], [CertifiedIcon, 'CertifiedFilled'],
        [PauseFilledIcon, 'PauseFilled'], [RecFilledIcon, 'RecFilled'],
        [TagIcon, 'TagFilled'], [WarningIcon, 'WarningFilled'], [FlagIcon, 'FlagFilled'],
        [SlideLeftIcon, 'SlideLeftFilled'], [SlideRightIcon, 'SlideRightFilled'],
      ]} />

      <IconGroup title="Levels" items={[
        [LevelFundamentalsIcon, 'Fundamentals'], [LevelIntermediateIcon, 'Intermediate'],
        [LevelAdvancedIcon, 'Advanced'], [LevelExpertIcon, 'Expert'],
      ]} />

      <IconGroup title="Third-party Logos" items={[
        [GoogleLogo, 'Google'], [MicrosoftLogo, 'Microsoft'],
        [MicrosoftTeamsLogo, 'Teams'], [ZoomLogo, 'Zoom'],
        [FirefoxLogo, 'Firefox'], [ChromeLogo, 'Chrome'],
        [SafariLogo, 'Safari'], [EdgeLogo, 'Edge'],
      ]} />
      <div className="flex flex-row gap-4 mt-2">
        <div className="flex flex-col gap-2">
          <AppStoreLogo width={120} />
          <span className="text-xxs text-black-50">App Store</span>
        </div>
        <div className="flex flex-col gap-2">
          <GooglePlayLogo width={120} />
          <span className="text-xxs text-black-50">Google Play</span>
        </div>
      </div>
    </div>
  )
}

function ButtonsTab() {
  return (
    <div className="flex flex-col gap-10">

      <h2 className="text-h3 font-demibold text-black">Button</h2>

      <Section title="Default">
        <div className="flex flex-col gap-3">
          <Label>Primary</Label>
          <SizeRow size="Normal">
            <Button>Label</Button>
            <Button iconLeft={<ArrowRightIcon />}>Label</Button>
            <Button iconRight={<ArrowRightIcon />}>Label</Button>
            <Button iconOnly={<ArrowRightIcon />} ariaLabel="Arrow right" />
          </SizeRow>
          <SizeRow size="Small">
            <Button size="small">Label</Button>
            <Button size="small" iconLeft={<ArrowRightIcon />}>Label</Button>
            <Button size="small" iconRight={<ArrowRightIcon />}>Label</Button>
            <Button size="small" iconOnly={<ArrowRightIcon />} ariaLabel="Arrow right" />
          </SizeRow>
        </div>
        <div className="flex flex-col gap-3">
          <Label>Secondary</Label>
          <SizeRow size="Normal">
            <Button variant="secondary">Label</Button>
            <Button variant="secondary" iconLeft={<ArrowRightIcon />}>Label</Button>
            <Button variant="secondary" iconRight={<ArrowRightIcon />}>Label</Button>
            <Button variant="secondary" iconOnly={<ArrowRightIcon />} ariaLabel="Arrow right" />
          </SizeRow>
          <SizeRow size="Small">
            <Button variant="secondary" size="small">Label</Button>
            <Button variant="secondary" size="small" iconLeft={<ArrowRightIcon />}>Label</Button>
            <Button variant="secondary" size="small" iconRight={<ArrowRightIcon />}>Label</Button>
            <Button variant="secondary" size="small" iconOnly={<ArrowRightIcon />} ariaLabel="Arrow right" />
          </SizeRow>
        </div>
      </Section>

      <Section title="Disabled">
        <div className="flex flex-col gap-3">
          <SizeRow size="Normal">
            <Button disabled>Label</Button>
            <Button iconLeft={<ArrowRightIcon />} disabled>Label</Button>
            <Button iconRight={<ArrowRightIcon />} disabled>Label</Button>
            <Button iconOnly={<ArrowRightIcon />} disabled ariaLabel="Arrow right" />
          </SizeRow>
          <SizeRow size="Small">
            <Button size="small" disabled>Label</Button>
            <Button size="small" iconLeft={<ArrowRightIcon />} disabled>Label</Button>
            <Button size="small" iconRight={<ArrowRightIcon />} disabled>Label</Button>
            <Button size="small" iconOnly={<ArrowRightIcon />} disabled ariaLabel="Arrow right" />
          </SizeRow>
        </div>
      </Section>

      <Section title="Alt (ocean)">
        <div className="flex flex-col gap-3">
          <Label>Primary alt</Label>
          <SizeRow size="Normal">
            <Button alt>Label</Button>
            <Button alt iconLeft={<ArrowRightIcon />}>Label</Button>
            <Button alt iconRight={<ArrowRightIcon />}>Label</Button>
            <Button alt iconOnly={<ArrowRightIcon />} ariaLabel="Arrow right" />
          </SizeRow>
          <SizeRow size="Small">
            <Button alt size="small">Label</Button>
            <Button alt size="small" iconLeft={<ArrowRightIcon />}>Label</Button>
            <Button alt size="small" iconRight={<ArrowRightIcon />}>Label</Button>
            <Button alt size="small" iconOnly={<ArrowRightIcon />} ariaLabel="Arrow right" />
          </SizeRow>
        </div>
        <div className="flex flex-col gap-3">
          <Label>Secondary alt</Label>
          <SizeRow size="Normal">
            <Button variant="secondary" alt>Label</Button>
            <Button variant="secondary" alt iconLeft={<ArrowRightIcon />}>Label</Button>
            <Button variant="secondary" alt iconRight={<ArrowRightIcon />}>Label</Button>
            <Button variant="secondary" alt iconOnly={<ArrowRightIcon />} ariaLabel="Arrow right" />
          </SizeRow>
          <SizeRow size="Small">
            <Button variant="secondary" alt size="small">Label</Button>
            <Button variant="secondary" alt size="small" iconLeft={<ArrowRightIcon />}>Label</Button>
            <Button variant="secondary" alt size="small" iconRight={<ArrowRightIcon />}>Label</Button>
            <Button variant="secondary" alt size="small" iconOnly={<ArrowRightIcon />} ariaLabel="Arrow right" />
          </SizeRow>
        </div>
      </Section>

      <Section title="Danger">
        <div className="flex flex-col gap-3">
          <SizeRow size="Normal">
            <Button intent="danger">Delete</Button>
            <Button intent="danger" iconLeft={<AddIcon />}>Delete</Button>
            <Button intent="danger" iconRight={<AddIcon />}>Delete</Button>
            <Button intent="danger" iconOnly={<AddIcon />} ariaLabel="Delete" />
          </SizeRow>
          <SizeRow size="Small">
            <Button intent="danger" size="small">Delete</Button>
            <Button intent="danger" size="small" iconLeft={<AddIcon />}>Delete</Button>
            <Button intent="danger" size="small" iconRight={<AddIcon />}>Delete</Button>
            <Button intent="danger" size="small" iconOnly={<AddIcon />} ariaLabel="Delete" />
          </SizeRow>
        </div>
      </Section>

      <Section title="Ghost / Transparent">
        <div className="flex flex-col gap-3">
          <SizeRow size="Normal">
            <Button intent="ghost">Cancel</Button>
            <Button intent="ghost" iconLeft={<ArrowRightIcon />}>Cancel</Button>
            <Button intent="ghost" iconRight={<ArrowRightIcon />}>Cancel</Button>
            <Button intent="ghost" iconOnly={<ArrowRightIcon />} ariaLabel="Cancel" />
          </SizeRow>
          <SizeRow size="Small">
            <Button intent="ghost" size="small">Cancel</Button>
            <Button intent="ghost" size="small" iconLeft={<ArrowRightIcon />}>Cancel</Button>
            <Button intent="ghost" size="small" iconRight={<ArrowRightIcon />}>Cancel</Button>
            <Button intent="ghost" size="small" iconOnly={<ArrowRightIcon />} ariaLabel="Cancel" />
          </SizeRow>
        </div>
      </Section>

      <h2 className="text-h3 font-demibold text-black pt-4">NPS Smiley</h2>

      <Section title="Outlined (default)">
        <div className="flex flex-col gap-3">
          <Label>Big</Label>
          <div className="flex flex-wrap items-center gap-4">
            <NpsSmileyButton state="nonExisting" size="big" />
            <NpsSmileyButton state="sad" size="big" />
            <NpsSmileyButton state="somewhatSad" size="big" />
            <NpsSmileyButton state="neutral" size="big" />
            <NpsSmileyButton state="somewhatHappy" size="big" />
            <NpsSmileyButton state="happy" size="big" />
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <Label>Small</Label>
          <div className="flex flex-wrap items-center gap-4">
            <NpsSmileyButton state="nonExisting" size="small" />
            <NpsSmileyButton state="sad" size="small" />
            <NpsSmileyButton state="somewhatSad" size="small" />
            <NpsSmileyButton state="neutral" size="small" />
            <NpsSmileyButton state="somewhatHappy" size="small" />
            <NpsSmileyButton state="happy" size="small" />
          </div>
        </div>
      </Section>

      <Section title="Filled (selected)">
        <div className="flex flex-col gap-3">
          <Label>Big</Label>
          <div className="flex flex-wrap items-center gap-4">
            <NpsSmileyButton state="nonExisting" size="big" selected />
            <NpsSmileyButton state="sad" size="big" selected />
            <NpsSmileyButton state="somewhatSad" size="big" selected />
            <NpsSmileyButton state="neutral" size="big" selected />
            <NpsSmileyButton state="somewhatHappy" size="big" selected />
            <NpsSmileyButton state="happy" size="big" selected />
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <Label>Small</Label>
          <div className="flex flex-wrap items-center gap-4">
            <NpsSmileyButton state="nonExisting" size="small" selected />
            <NpsSmileyButton state="sad" size="small" selected />
            <NpsSmileyButton state="somewhatSad" size="small" selected />
            <NpsSmileyButton state="neutral" size="small" selected />
            <NpsSmileyButton state="somewhatHappy" size="small" selected />
            <NpsSmileyButton state="happy" size="small" selected />
          </div>
        </div>
      </Section>

      <h2 className="text-h3 font-demibold text-black pt-4">Move Button</h2>

      <Section title="Default">
        <div className="flex flex-wrap items-center gap-4">
          <MoveButton direction="down" />
          <MoveButton direction="up" />
        </div>
      </Section>

      <h2 className="text-h3 font-demibold text-black pt-4">Tab Button</h2>

      <Section title="Big">
        <div className="flex items-end gap-0" role="tablist" aria-label="Example tabs">
          <TabButton size="big">Default</TabButton>
          <TabButton size="big" active>Active</TabButton>
        </div>
      </Section>

      <Section title="Small">
        <div className="flex items-end gap-0" role="tablist" aria-label="Example tabs small">
          <TabButton size="small">Default</TabButton>
          <TabButton size="small" active>Active</TabButton>
        </div>
      </Section>

      <h2 className="text-h3 font-demibold text-black pt-4">Filter Button</h2>

      <Section title="States">
        <div className="flex flex-wrap items-center gap-3">
          <FilterButton>All</FilterButton>
          <FilterButton>Courses</FilterButton>
          <FilterButton active>Active filter</FilterButton>
        </div>
      </Section>

      <h2 className="text-h3 font-demibold text-black pt-4">Round Filled Button</h2>

      <Section title="Default">
        <div className="flex flex-col gap-3">
          <Label>Lime → Ocean on hover</Label>
          <div className="flex flex-wrap items-center gap-4">
            <RoundFilledButton type="pause" />
            <RoundFilledButton type="play" />
            <RoundFilledButton type="rec" />
            <RoundFilledButton type="moveLeft" />
            <RoundFilledButton type="moveRight" />
            <RoundFilledButton type="send" />
            <RoundFilledButton type="speaking" />
          </div>
        </div>
      </Section>

      <h2 className="text-h3 font-demibold text-black pt-4">Icon Action Button</h2>

      <Section title="Normal — hover to see tooltip + lime bg">
        <div className="flex items-center gap-6 pt-8">
          <IconActionButton icon={<ArrowDownIcon size={20} />} label="Move down" onClick={() => {}} />
          <IconActionButton icon={<ArrowUpIcon size={20} />} label="Move up" onClick={() => {}} />
          <IconActionButton icon={<EditPencilIcon size={20} />} label="Edit" onClick={() => {}} />
          <IconActionButton icon={<RemoveIcon size={20} />} label="Delete" onClick={() => {}} />
          <IconActionButton icon={<AddIcon size={20} />} label="Add" onClick={() => {}} />
        </div>
      </Section>

      <Section title="Small — hover to see tooltip + lime bg">
        <div className="flex items-center gap-6 pt-6">
          <IconActionButton size="small" icon={<ArrowDownIcon size={12} />} label="Move down" onClick={() => {}} />
          <IconActionButton size="small" icon={<ArrowUpIcon size={12} />} label="Move up" onClick={() => {}} />
          <IconActionButton size="small" icon={<EditPencilIcon size={12} />} label="Edit" onClick={() => {}} />
          <IconActionButton size="small" icon={<RemoveIcon size={12} />} label="Delete" onClick={() => {}} />
          <IconActionButton size="small" icon={<AddIcon size={12} />} label="Add" onClick={() => {}} />
        </div>
      </Section>

      <h2 className="text-h3 font-demibold text-black pt-4">Browser Download Button</h2>

      <Section title="Logo + download icon (258px)">
        <div className="flex flex-col gap-3">
          <BrowserDownloadButton label="Download Firefox" icon={<FirefoxLogo size={24} />} />
          <BrowserDownloadButton label="Download Chrome"  icon={<ChromeLogo  size={24} />} />
          <BrowserDownloadButton label="Download Safari"  icon={<SafariLogo  size={24} />} />
          <BrowserDownloadButton label="Download Edge"    icon={<EdgeLogo    size={24} />} />
        </div>
      </Section>

      <Section title="Download icon only (214px)">
        <div className="flex flex-col gap-3">
          <BrowserDownloadButton label="Download Firefox" />
        </div>
      </Section>

      <Section title="Logo only (content-width)">
        <div className="flex flex-col items-start gap-3">
          <BrowserDownloadButton label="Download Firefox" icon={<FirefoxLogo size={24} />} rightIcon={null} />
          <BrowserDownloadButton label="Download Chrome"  icon={<ChromeLogo  size={24} />} rightIcon={null} />
          <BrowserDownloadButton label="Download Safari"  icon={<SafariLogo  size={24} />} rightIcon={null} />
          <BrowserDownloadButton label="Download Edge"    icon={<EdgeLogo    size={24} />} rightIcon={null} />
        </div>
      </Section>

      <Section title="Label only (content-width)">
        <div className="flex flex-col items-start gap-3">
          <BrowserDownloadButton label="Download Firefox" rightIcon={null} />
          <BrowserDownloadButton label="Download Chrome"  rightIcon={null} />
          <BrowserDownloadButton label="Download Safari"  rightIcon={null} />
          <BrowserDownloadButton label="Download Edge"    rightIcon={null} />
        </div>
      </Section>

      <h2 className="text-h3 font-demibold text-black pt-4">Survey Option</h2>

      <Section title="Big">
        <div className="flex flex-wrap items-start gap-4">
          <SurveyOption label="Strongly disagree" />
          <SurveyOption label="Strongly disagree" selected />
        </div>
      </Section>

      <Section title="Small">
        <div className="flex flex-wrap items-start gap-4">
          <SurveyOption label="Strongly disagree" size="small" />
          <SurveyOption label="Strongly disagree" size="small" selected />
        </div>
      </Section>

      <Section title="Interactive (click to toggle)">
        <SurveyOptionDemo />
      </Section>

    </div>
  )
}

function CarouselDotsDemo() {
  const [active, setActive] = useState(0)
  return (
    <div className="flex flex-col gap-3 mt-4">
      <CarouselDots count={5} active={active} onChange={setActive} />
      <span className="text-xs text-black-50">Slide {active + 1} of 5</span>
    </div>
  )
}

function SurveyOptionDemo() {
  const [selected, setSelected] = useState(null)
  const options = ['Strongly disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly agree']
  return (
    <div className="flex flex-wrap gap-3">
      {options.map(opt => (
        <SurveyOption
          key={opt}
          label={opt}
          size="small"
          selected={selected === opt}
          onChange={() => setSelected(selected === opt ? null : opt)}
        />
      ))}
    </div>
  )
}

function OnboardingChoiceDemo() {
  const SUB_OPTIONS_PLAIN = [
    { label: 'Sales Team Expansion' },
    { label: 'Research and Development Investment' },
    { label: 'Talent Acquisition and Development' },
    { label: 'Sustainability Initiatives Implementation' },
  ]
  const SUB_OPTIONS_DESC = [
    { label: 'Sales Team Expansion', description: 'Expand your sales team to penetrate new markets and drive revenue growth in key regions.' },
    { label: 'Research and Development Investment', description: 'Invest in R&D to innovate products and stay ahead of competitors in the global market.' },
    { label: 'Talent Acquisition and Development', description: 'Strengthen your workforce by recruiting top talent and providing ongoing training and development programs.' },
    { label: 'Sustainability Initiatives Implementation', description: 'Implement sustainability initiatives across operations to enhance corporate responsibility and environmental stewardship.' },
  ]

  const [simple, setSimple] = useState(false)
  const [withDesc, setWithDesc] = useState(false)
  const [withOpts, setWithOpts] = useState(false)
  const [selectedOpt, setSelectedOpt] = useState(null)
  const [withOptsDesc, setWithOptsDesc] = useState(false)
  const [selectedOptDesc, setSelectedOptDesc] = useState(null)
  const [smallUnchecked] = useState(false)
  const [smallChecked] = useState(true)

  return (
    <div className="flex flex-col gap-10">
      <Section title="Unchecked / Checked — no description">
        <div className="flex flex-col gap-4 w-[602px]">
          <OnboardingChoice label="Custom Choice" checked={simple} onChange={() => setSimple(v => !v)} />
        </div>
      </Section>

      <Section title="Unchecked / Checked — with description">
        <div className="flex flex-col gap-4 w-[602px]">
          <OnboardingChoice label="Custom Choice" description="Custom Description" checked={withDesc} onChange={() => setWithDesc(v => !v)} />
        </div>
      </Section>

      <Section title="Checked options 1 — sub-options (no descriptions)">
        <div className="flex flex-col gap-4 w-[602px]">
          <OnboardingChoice
            label="Custom Choice"
            checked={withOpts}
            onChange={() => { setWithOpts(v => !v); setSelectedOpt(null) }}
            options={SUB_OPTIONS_PLAIN}
            selectedOption={selectedOpt}
            onOptionChange={setSelectedOpt}
          />
        </div>
      </Section>

      <Section title="Checked options 2 — sub-options with descriptions">
        <div className="flex flex-col gap-4 w-[602px]">
          <OnboardingChoice
            label="Custom Choice"
            description="Custom Description"
            checked={withOptsDesc}
            onChange={() => { setWithOptsDesc(v => !v); setSelectedOptDesc(null) }}
            options={SUB_OPTIONS_DESC}
            selectedOption={selectedOptDesc}
            onOptionChange={setSelectedOptDesc}
          />
        </div>
      </Section>

      <Section title="Small variant">
        <div className="flex flex-col gap-4 w-[300px]">
          <OnboardingChoice label="Social Talent" size="small" checked={smallUnchecked} onChange={() => {}} />
          <OnboardingChoice label="Social Talent" size="small" checked={smallChecked} onChange={() => {}} />
        </div>
      </Section>
    </div>
  )
}

function SmallComponentsTab() {
  const [itemsPerPage, setItemsPerPage] = useState(10)
  const [toggleOnOff, setToggleOnOff] = useState(false)
  const [toggleYesNo, setToggleYesNo] = useState(false)
  const [contentFilter, setContentFilter] = useState('Learning paths')
  const [page, setPage] = useState(1)
  const [viewByRoles, setViewByRoles] = useState('Roles')
  const [viewByLearn, setViewByLearn] = useState('Learn')
  return (
    <div className="flex flex-col gap-10">
      <h2 className="text-h3 font-demibold text-black">Select options</h2>

      <Section title="Checkbox">
        <div className="flex flex-wrap items-center gap-6">
          <Checkbox ariaLabel="Unchecked" />
          <Checkbox checked ariaLabel="Checked" />
        </div>
      </Section>

      <Section title="Radio button">
        <div className="flex flex-wrap items-center gap-6">
          <RadioButton ariaLabel="Unselected small" />
          <RadioButton checked ariaLabel="Selected small" />
          <RadioButton size="big" ariaLabel="Unselected big" />
          <RadioButton size="big" checked ariaLabel="Selected big" />
        </div>
      </Section>

      <Section title="Check item">
        <div className="flex flex-wrap items-center gap-6">
          <CheckItem label="Social Talent" />
          <CheckItem label="Social Talent" checked />
          <CheckItem label="Social Talent" size="big" />
          <CheckItem label="Social Talent" size="big" checked />
        </div>
      </Section>

      <Section title="Search tag">
        <div className="flex flex-wrap items-center gap-4">
          <SearchTag label="Selected search term" />
        </div>
      </Section>

      <Section title="View by toggle">
        <div className="flex flex-col gap-4">
          <ViewByToggle
            options={['Roles', 'Frequency']}
            value={viewByRoles}
            onChange={setViewByRoles}
          />
          <ViewByToggle
            options={['Learn', 'Hire']}
            value={viewByLearn}
            onChange={setViewByLearn}
          />
        </div>
      </Section>

      <Section title="Alert badge">
        <div className="flex flex-wrap items-center gap-4">
          <AlertBadge count={7} />
          <AlertBadge count={10} />
        </div>
      </Section>

      <Section title="Progress circle">
        <div className="flex flex-wrap items-center gap-6">
          <ProgressCircle progress={0} />
          <ProgressCircle progress={25} />
          <ProgressCircle progress={75} />
          <ProgressCircle progress={100} />
        </div>
      </Section>

      <Section title="Items per page">
        <ItemsPerPage value={itemsPerPage} onChange={setItemsPerPage} />
      </Section>

      <Section title="Scrollbar">
        <div className="flex items-start gap-10">
          <div className="flex flex-col items-center gap-2">
            <Scrollbar className="h-40" thumbRatio={0.66} scrollProgress={0} />
            <span className="text-xs text-black-50">Top</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Scrollbar className="h-40" thumbRatio={0.66} scrollProgress={0.5} />
            <span className="text-xs text-black-50">Middle</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Scrollbar className="h-40" thumbRatio={0.66} scrollProgress={1} />
            <span className="text-xs text-black-50">Bottom</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <Scrollbar className="h-40" thumbRatio={0.3} scrollProgress={0.5} />
            <span className="text-xs text-black-50">Small thumb</span>
          </div>
        </div>
      </Section>

      <Section title="Tooltip">
        <div className="flex flex-col gap-8">
          <div>
            <Label>Big</Label>
            <div className="flex items-start gap-10 mt-4">
              <div className="flex flex-col items-center gap-2">
                <Tooltip text="Save to favourites" />
                <span className="text-xs text-black-50">Center</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Tooltip text="Save to favourites" align="Left" />
                <span className="text-xs text-black-50">Left</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Tooltip text="Save to favourites" align="Right" />
                <span className="text-xs text-black-50">Right</span>
              </div>
            </div>
          </div>
          <div>
            <Label>Small</Label>
            <div className="flex items-start gap-10 mt-4">
              <div className="flex flex-col items-center gap-2">
                <Tooltip text="Save to favourites" size="Small" />
                <span className="text-xs text-black-50">Center</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Tooltip text="Save to favourites" size="Small" align="Left" />
                <span className="text-xs text-black-50">Left</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Tooltip text="Save to favourites" size="Small" align="Right" />
                <span className="text-xs text-black-50">Right</span>
              </div>
            </div>
          </div>
          <div>
            <Label>Long text — wraps at max-width (340px Big / 280px Small)</Label>
            <div className="flex items-start gap-10 mt-4">
              <div className="flex flex-col items-start gap-2">
                <Tooltip text="Interviewing training by John Vlastelica - Admin this is so long I don't think it would ever be a longer name for an learning Path" />
                <span className="text-xs text-black-50">Big · 340px</span>
              </div>
              <div className="flex flex-col items-start gap-2">
                <Tooltip size="Small" text="Interviewing training by John Vlastelica - Admin this is so long I don't think it would ever be a longer name for an learning Path" />
                <span className="text-xs text-black-50">Small · 280px</span>
              </div>
            </div>
          </div>
        </div>
      </Section>
      <Section title="Progress badge">
        <div className="flex flex-col gap-6">
          <div>
            <Label>Progress</Label>
            <div className="flex items-center gap-6 mt-4">
              <ProgressBadge type="progress" progress={0} />
              <ProgressBadge type="progress" progress={80} />
              <ProgressBadge type="progress" progress={100} />
            </div>
          </div>
          <div>
            <Label>Challenge</Label>
            <div className="flex items-center gap-6 mt-4">
              <ProgressBadge type="challenge" progress={0} label="0/5" />
              <ProgressBadge type="challenge" progress={80} label="4/5" />
              <ProgressBadge type="challenge" progress={100} label="5/5" />
              <ProgressBadge type="challenge" progress={0} state="closed" label="Closed" />
              <ProgressBadge type="challenge" progress={0} state="open" label="Open" />
              <ProgressBadge type="challenge" progress={100} label="Passed" />
            </div>
          </div>
          <div>
            <Label>Score</Label>
            <div className="flex items-center gap-6 mt-4">
              <ProgressBadge type="score" progress={0} value="3.50" />
              <ProgressBadge type="score" progress={50} value="3.50" />
              <ProgressBadge type="score" progress={100} value="3.50" />
            </div>
          </div>
          <div>
            <Label>Percentage</Label>
            <div className="flex items-center gap-6 mt-4">
              <ProgressBadge type="percentage" progress={0} />
              <ProgressBadge type="percentage" progress={84} />
              <ProgressBadge type="percentage" progress={100} />
            </div>
          </div>
        </div>
      </Section>

      <Section title="Content filter">
        <div className="flex flex-col gap-4">
          <ContentFilter value="Learning paths" onChange={() => {}} />
          <ContentFilter value="Missions" onChange={() => {}} />
          <ContentFilter value="Courses" onChange={() => {}} />
          <ContentFilter value={contentFilter} onChange={setContentFilter} />
          <span className="text-xs text-black-50">Interactive</span>
        </div>
      </Section>

      <Section title="Info bar">
        <div className="flex flex-col gap-4">
          <div>
            <Label>Normal</Label>
            <div className="flex items-center gap-4 mt-4">
              <InfoBar type="new" size="normal" />
              <InfoBar type="addedAI" size="normal" />
              <InfoBar type="refreshed" size="normal" />
            </div>
          </div>
          <div>
            <Label>Small</Label>
            <div className="flex items-center gap-4 mt-4">
              <InfoBar type="new" size="small" />
              <InfoBar type="addedAI" size="small" />
              <InfoBar type="refreshed" size="small" />
            </div>
          </div>
        </div>
      </Section>

      <Section title="Progress bar">
        <div className="flex flex-col gap-3 w-[200px]">
          <ProgressBar progress={0} />
          <ProgressBar progress={25} />
          <ProgressBar progress={50} />
          <ProgressBar progress={75} />
          <ProgressBar progress={100} />
        </div>
      </Section>

      <Section title="Pagination">
        <div className="flex flex-col gap-4">
          <Pagination currentPage={1} totalPages={23} onChange={() => {}} />
          <Pagination currentPage={12} totalPages={23} onChange={() => {}} />
          <Pagination currentPage={23} totalPages={23} onChange={() => {}} />
          <Pagination currentPage={1} totalPages={4} onChange={() => {}} />
          <div className="flex flex-col gap-2">
            <Pagination currentPage={page} totalPages={23} onChange={setPage} />
            <span className="text-xs text-black-50">Interactive — page {page} of 23</span>
          </div>
        </div>
      </Section>

      <Section title="Load spinner">
        <Label>Default — colour cycles emerald → ocean each quarter turn</Label>
        <div className="flex items-center gap-8 mt-4">
          <LoadSpinner size={24} />
          <LoadSpinner size={32} />
          <LoadSpinner size={40} />
          <LoadSpinner size={48} />
          <LoadSpinner size={64} />
        </div>
      </Section>

      <Section title="Talking indicator">
        <div className="flex flex-col gap-6">
          <div>
            <Label>Animated (default) — cycles Talking 1 → 4</Label>
            <div className="flex h-[40px] items-center w-fit mt-4">
              <TalkingIndicator />
            </div>
          </div>
          <div>
            <Label>Every frame (static)</Label>
            <div className="flex flex-wrap gap-10 items-start mt-4">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="flex flex-col gap-2 items-center">
                  <p className="text-xxs font-medium text-black-50 leading-[14px]">
                    {i === 0 ? 'Start' : `Talking ${i}`}
                  </p>
                  <div className="flex h-[40px] items-center">
                    <TalkingIndicator animated={false} frame={i} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section title="Talking to Cara">
        <div className="flex flex-col gap-6">
          <div>
            <Label>Paused — indicator at rest, mic button</Label>
            <div className="mt-4">
              <TalkingToCara recording={false} onChange={() => {}} onSend={() => {}} />
            </div>
          </div>
          <div>
            <Label>Recording — indicator animates, button flips to Send</Label>
            <div className="mt-4">
              <TalkingToCara recording onChange={() => {}} onSend={() => {}} />
            </div>
          </div>
          <div>
            <Label>Interactive — tap mic to start, tap Send to submit</Label>
            <div className="mt-4">
              <TalkingToCara onSend={() => {}} />
            </div>
          </div>
        </div>
      </Section>

      <Section title="Carousel dots">
        <div className="flex flex-col gap-4">
          <div>
            <Label>Static</Label>
            <div className="flex flex-col gap-4 mt-4">
              <CarouselDots count={3} active={0} />
              <CarouselDots count={5} active={2} />
              <CarouselDots count={8} active={7} />
            </div>
          </div>
          <div>
            <Label>Interactive</Label>
            <CarouselDotsDemo />
          </div>
        </div>
      </Section>

      <Section title="Toggle">
        <div className="flex flex-col gap-6">
          <div>
            <Label>On / Off</Label>
            <div className="flex items-center gap-8 mt-4">
              <div className="flex flex-col items-center gap-2">
                <Toggle checked={false} variant="onoff" onChange={() => {}} />
                <span className="text-xs text-black-50">Off</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Toggle checked={true} variant="onoff" onChange={() => {}} />
                <span className="text-xs text-black-50">On</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Toggle checked={toggleOnOff} variant="onoff" onChange={setToggleOnOff} />
                <span className="text-xs text-black-50">Interactive</span>
              </div>
            </div>
          </div>
          <div>
            <Label>Yes / No</Label>
            <div className="flex items-center gap-8 mt-4">
              <div className="flex flex-col items-center gap-2">
                <Toggle checked={false} variant="yesno" onChange={() => {}} />
                <span className="text-xs text-black-50">No</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Toggle checked={true} variant="yesno" onChange={() => {}} />
                <span className="text-xs text-black-50">Yes</span>
              </div>
              <div className="flex flex-col items-center gap-2">
                <Toggle checked={toggleYesNo} variant="yesno" onChange={setToggleYesNo} />
                <span className="text-xs text-black-50">Interactive</span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <h2 className="text-h3 font-demibold text-black pt-4">Access Indicator</h2>

      <Section title="States">
        <div className="flex items-center gap-8">
          <AccessIndicator access={true} />
          <AccessIndicator access={false} />
        </div>
      </Section>

      <h2 className="text-h3 font-demibold text-black pt-4">Performance Card</h2>

      <Section title="Percentage">
        <div className="flex items-start gap-6">
          <PerformanceCard progress={84} label="Of all interviewers assessed the full hiring criteria." tooltip="Based on last 30 days of activity" />
          <PerformanceCard progress={42} label="Of candidates passed the technical screening round." tooltip="Updated weekly" />
          <PerformanceCard progress={100} label="Completion rate across all assigned learning paths." tooltip="All active learning paths included" />
        </div>
      </Section>

      <Section title="Count (Roles info block)">
        <div className="flex items-start gap-6">
          <PerformanceCard variant="count" count={24} label="Roles owned by you." tooltip="Your active hiring roles" />
          <PerformanceCard variant="count" count={12} label="Candidates in review." tooltip="Awaiting your feedback" />
          <PerformanceCard variant="count" count={7} label="Interviews scheduled this week." tooltip="Across all open roles" />
        </div>
      </Section>

      <h2 className="text-h3 font-demibold text-black pt-4">Onboarding Choice</h2>

      <OnboardingChoiceDemo />

      <h2 className="text-h3 font-demibold text-black pt-4">Content Meta Row</h2>

      <Section title="Learning path / Mission / Course — default">
        <div className="flex flex-col gap-4">
          <ContentMetaRow type="learning-path" duration="6 hr 35 mins" count={7} />
          <ContentMetaRow type="mission" duration="1 hr 45 mins" count={5} points={660} />
          <ContentMetaRow type="course" duration="30 mins" points={90} />
        </div>
      </Section>

      <Section title="BETA badge">
        <div className="flex flex-col gap-4">
          <ContentMetaRow type="learning-path" duration="6 hr 35 mins" count={7} badge="beta" />
          <ContentMetaRow type="mission" duration="1 hr 45 mins" count={5} points={660} badge="beta" />
          <ContentMetaRow type="course" duration="30 mins" points={90} badge="beta" />
        </div>
      </Section>

      <Section title="AI badge">
        <div className="flex flex-col gap-4">
          <ContentMetaRow type="learning-path" duration="6 hr 35 mins" count={7} badge="ai" activities={6} />
          <ContentMetaRow type="mission" duration="1 hr 45 mins" count={5} points={660} badge="ai" activities={4} />
          <ContentMetaRow type="course" duration="30 mins" points={90} badge="ai" activities={2} />
        </div>
      </Section>

      <h2 className="text-h3 font-demibold text-black pt-4">Content Meta Title (stacked)</h2>

      <Section title="Default — type label + duration + sub-content">
        <div className="flex flex-wrap gap-[24px]">
          <ContentMetaTitle type="learning-path" duration="1 hr 35 mins" count={2} />
          <ContentMetaTitle type="mission" duration="45 mins" count={4} />
          <ContentMetaTitle type="course" duration="15 mins" points={80} />
        </div>
      </Section>

      <Section title="BETA badge — replaces the trailing sub-content">
        <div className="flex flex-wrap gap-[24px]">
          <ContentMetaTitle type="learning-path" duration="1 hr 35 mins" badge="beta" />
          <ContentMetaTitle type="mission" duration="45 mins" badge="beta" />
          <ContentMetaTitle type="course" duration="15 mins" badge="beta" />
        </div>
      </Section>

      <Section title="AI activities — AI icon + Activities label">
        <div className="flex flex-wrap gap-[24px]">
          <ContentMetaTitle type="learning-path" duration="1 hr 35 mins" badge="ai" />
          <ContentMetaTitle type="mission" duration="45 mins" badge="ai" />
          <ContentMetaTitle type="course" duration="15 mins" badge="ai" />
        </div>
      </Section>

      <h2 className="text-h3 font-demibold text-black pt-4">Step Indicator</h2>

      <Section title="Choice variants">
        <div className="flex items-start gap-4">
          <StepIndicator variant="choice-default" label="Strongly disagree" />
          <StepIndicator variant="choice-selected" label="Strongly disagree" />
        </div>
      </Section>

      <Section title="Step variants">
        <div className="flex items-start gap-4">
          <StepIndicator variant="step-default"   label="Step 1" step={1} />
          <StepIndicator variant="step-current"   label="Step 2" step={2} />
          <StepIndicator variant="step-completed" label="Step 3" step={3} />
        </div>
      </Section>

      <h2 className="text-h3 font-demibold text-black pt-4">Avatar</h2>

      <Section title="Initials variants">
        <div className="flex items-center gap-6">
          <Avatar variant="nav-bar" initials="SD" />
          <Avatar variant="big" initials="SD" />
          <Avatar variant="tag" />
          <Avatar variant="my-progress" initials="SD" />
        </div>
      </Section>

      <Section title="Photo variants">
        <div className="flex items-center gap-6">
          <Avatar variant="photo-small" src={caraImg} alt="Cara" />
          <Avatar variant="photo-chat" src={caraImg} alt="Cara" />
          <Avatar variant="photo-feedback" src={caraImg} alt="Cara" />
        </div>
      </Section>

      <h2 className="text-h3 font-demibold text-black pt-4">Presented By Badge</h2>

      <Section title="Partner logos">
        <div className="flex flex-wrap items-start gap-4">
          <PresentedByBadge logo="ericsson" />
          <PresentedByBadge logo="accenture" />
          <PresentedByBadge logo="avanade" />
          <PresentedByBadge logo="cloudnova" />
          <PresentedByBadge logo="equinix" />
        </div>
      </Section>

      <h2 className="text-h3 font-demibold text-black pt-4">Presenter Image Circle</h2>

      <Section title="Sizes">
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-center gap-2">
            <PresenterImageCircle size="big" src={debbieImg} alt="Debbie Danon" />
            <span className="text-xs text-black-50">Big (60px)</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <PresenterImageCircle size="small" src={debbieImg} alt="Debbie Danon" />
            <span className="text-xs text-black-50">Small (32px)</span>
          </div>
        </div>
      </Section>

      <h2 className="text-h3 font-demibold text-black pt-4">Filter Apply</h2>

      <Section title="States">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <FilterApply state="apply" />
            <span className="text-xs text-black-50">Apply</span>
          </div>
          <div className="flex flex-col gap-2">
            <FilterApply state="loading" />
            <span className="text-xs text-black-50">Loading</span>
          </div>
          <div className="flex flex-col gap-2">
            <FilterApply state="clear" />
            <span className="text-xs text-black-50">Clear (applied)</span>
          </div>
          <div className="flex flex-col gap-2">
            <FilterApply state="apply-and-clear" />
            <span className="text-xs text-black-50">Apply and clear</span>
          </div>
        </div>
      </Section>

      <Section title="Sort button (table header)">
        <p className="text-xs text-black-75 mb-3">
          Inline sort control used in table headers (Figma node 7847-12357).
          Three states — unsorted (black-75, both arrows) / ascending
          (link-blue, up arrow) / descending (link-blue, down arrow). Hidden
          arrows keep the column width stable via `opacity-0`. Used inside
          the `InsightsRow` header on the Interview performance table.
        </p>
        <div className="flex flex-wrap items-center gap-10">
          <div className="flex flex-col gap-2">
            <SortButton label="Mission" state="none" onClick={() => {}} />
            <span className="text-xs text-black-50">Unsorted</span>
          </div>
          <div className="flex flex-col gap-2">
            <SortButton label="Mission" state="desc" onClick={() => {}} />
            <span className="text-xs text-black-50">Descending</span>
          </div>
          <div className="flex flex-col gap-2">
            <SortButton label="Mission" state="asc" onClick={() => {}} />
            <span className="text-xs text-black-50">Ascending</span>
          </div>
        </div>
      </Section>
    </div>
  )
}

// ── Dropdown tab ───────────────────────────────────────────────────────────────

function DropdownTab() {
  const [a, setA] = useState(false)
  const [b, setB] = useState(true)
  const [c, setC] = useState(false)
  const [d, setD] = useState(true)

  const skillOptions = [
    'Career Coaching',
    'Coaching',
    'Collaboration',
    'Communication',
    'Decision Making',
    'Empowering Teams',
    'Inclusive Leadership',
    'Hiring Manager',
  ]
  const longSkillOptions = [
    'Career Coaching', 'Coaching', 'Collaboration', 'Communication',
    'Decision Making', 'Empowering Teams', 'Inclusive Leadership',
    'Hiring Manager', 'Results Orientation', 'Team Strategy',
    'Conflict Resolution', 'Project Management', 'Strategic Thinking',
    'Change Management', 'Emotional Intelligence',
  ]
  const [checkboxValues, setCheckboxValues] = useState(['Collaboration', 'Communication'])
  const [radioValue, setRadioValue] = useState('Coaching')
  const [twoColValues, setTwoColValues] = useState(['Career Coaching'])
  const [fourColValues, setFourColValues] = useState(['Coaching'])

  return (
    <div className="flex flex-col gap-10">
      <h2 className="text-h3 font-demibold text-black">Dropdown</h2>

      <Section title="Filter dropdown">
        <div className="flex flex-wrap items-start gap-6">
          <div className="flex flex-col gap-2">
            <Dropdown label="Skills" open={a} onClick={() => setA(o => !o)} />
            <span className="text-xs text-black-50">No filter selected</span>
          </div>
          <div className="flex flex-col gap-2">
            <Dropdown label="Skills" open={b} count={4} onClick={() => setB(o => !o)} />
            <span className="text-xs text-black-50">Open + filter applied</span>
          </div>
          <div className="flex flex-col gap-2">
            <Dropdown label="Skills" open={c} count={4} onClick={() => setC(o => !o)} />
            <span className="text-xs text-black-50">Closed + filter applied</span>
          </div>
          <div className="flex flex-col gap-2">
            <Dropdown label="Skills" open={d} onClick={() => setD(o => !o)} />
            <span className="text-xs text-black-50">Open, no filter</span>
          </div>
        </div>
      </Section>

      <Section title="Dropdown list — 1 column (checkbox)">
        <DropdownList
          columns={[{ title: 'Title', options: skillOptions }]}
          value={checkboxValues}
          onChange={setCheckboxValues}
        />
      </Section>

      <Section title="Dropdown list — 1 column (radio)">
        <DropdownList
          type="radio"
          columns={[{ title: 'Title', options: skillOptions }]}
          value={radioValue}
          onChange={setRadioValue}
        />
      </Section>

      <Section title="Dropdown list — 2 columns">
        <DropdownList
          columns={[
            { title: 'Title', options: skillOptions },
            { title: 'Title', options: skillOptions },
          ]}
          value={twoColValues}
          onChange={setTwoColValues}
        />
      </Section>

      <Section title="Dropdown list — 3 columns">
        <DropdownList
          columns={[
            { title: 'Title', options: skillOptions },
            { title: 'Title', options: skillOptions },
            { title: 'Title', options: skillOptions },
          ]}
          value={twoColValues}
          onChange={setTwoColValues}
        />
      </Section>

      <Section title="Dropdown list — 4 columns">
        <DropdownList
          columns={[
            { title: 'Title', options: skillOptions },
            { title: 'Title', options: skillOptions },
            { title: 'Title', options: skillOptions },
            { title: 'Title', options: skillOptions },
          ]}
          value={twoColValues}
          onChange={setTwoColValues}
        />
      </Section>

      <Section title="Dropdown list — 4 columns (with scrollbar)">
        <DropdownList
          columns={[
            { title: 'Title', options: longSkillOptions },
            { title: 'Title', options: longSkillOptions },
            { title: 'Title', options: longSkillOptions },
            { title: 'Title', options: longSkillOptions },
          ]}
          value={fourColValues}
          onChange={setFourColValues}
        />
      </Section>

      <Section title="User row">
        <div className="flex flex-col gap-2 w-fit">
          <UserRow name="Stella Davids" email="stella.davids@socialtalent.com" />
          <UserRow name="Stella Davids" email="stella.davids@socialtalent.com" certified />
        </div>
        <p className="text-xs text-black-50">Hover a row to see the frost background state.</p>
      </Section>

      <Section title="Dropdown menu item">
        <div className="flex flex-wrap items-start gap-4">
          <div className="flex flex-col gap-2">
            <DropdownMenuItem label="Text goes here" />
            <span className="text-xs text-black-50">Default</span>
          </div>
          <div className="flex flex-col gap-2">
            <DropdownMenuItem label="Text goes here" selected />
            <span className="text-xs text-black-50">Selected</span>
          </div>
        </div>
        <p className="text-xs text-black-50 mt-2">Hover the default item to see the emerald hover state.</p>
      </Section>

      <Section title="Dropdown menu">
        <div className="flex flex-wrap items-start gap-6">
          <div className="flex flex-col gap-2">
            <DropdownMenu
              options={['The longest text marks the width', 'Shorter text have same width', 'Another option here']}
              onSelect={() => {}}
            />
            <span className="text-xs text-black-50">Default (no selection)</span>
          </div>
          <div className="flex flex-col gap-2">
            <DropdownMenu
              options={['The longest text marks the width', 'Shorter text have same width', 'Another option here']}
              selected="Shorter text have same width"
              onSelect={() => {}}
            />
            <span className="text-xs text-black-50">With selection</span>
          </div>
          <div className="flex flex-col gap-2">
            <DropdownMenu
              options={[
                'Career Coaching', 'Coaching', 'Collaboration', 'Communication',
                'Decision Making', 'Empowering Teams', 'Inclusive Leadership',
                'Hiring Manager', 'Results Orientation', 'Team Strategy',
                'Conflict Resolution', 'Project Management',
              ]}
              selected="Collaboration"
              onSelect={() => {}}
            />
            <span className="text-xs text-black-50">With scrollbar (many options)</span>
          </div>
        </div>
      </Section>

      <Section title="Combined — dropdown menu with filter trigger">
        <div className="pb-[250px]">
          <DropdownMenuFilterExample />
        </div>
      </Section>

      <Section title="Combined — dropdown menu with dots icon (right-aligned)">
        <div className="pb-[200px] flex justify-end w-[300px]">
          <DropdownMenuDotsExample />
        </div>
      </Section>

      <Section title="Combined — user picker dropdown">
        <div className="pb-[300px]">
          <UserPickerExample />
        </div>
      </Section>

      <Section title="Combined — user picker dropdown with scrollbar (many users)">
        <div className="pb-[400px]">
          <UserPickerScrollExample />
        </div>
      </Section>
    </div>
  )
}

function DropdownMenuFilterExample() {
  const menuOptions = ['Career Coaching', 'Coaching', 'Collaboration', 'Communication', 'Decision Making']
  const [open, setOpen] = useState(true)
  const [selected, setSelected] = useState('Collaboration')

  return (
    <div className="relative w-fit">
      <Dropdown
        label="Skills"
        open={open}
        count={open && selected ? 1 : 0}
        onClick={() => setOpen(o => !o)}
      />
      {open && (
        <div className="absolute top-full mt-1 left-0 right-0 z-10">
          <DropdownMenu
            options={menuOptions}
            selected={selected}
            className="w-full"
            onSelect={setSelected}
          />
        </div>
      )}
    </div>
  )
}

function DropdownMenuDotsExample() {
  const menuOptions = ['Edit', 'Duplicate', 'Move to folder', 'Delete']
  const [open, setOpen] = useState(true)
  const [selected, setSelected] = useState(null)

  return (
    <div className="relative w-fit">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="p-2"
      >
        <DotsVerticalIcon size={20} />
      </button>
      {open && (
        <div className="absolute top-full mt-1 right-0 z-10">
          <DropdownMenu
            options={menuOptions}
            selected={selected}
            onSelect={setSelected}
          />
        </div>
      )}
    </div>
  )
}

function UserPickerExample() {
  const users = [
    { name: 'Stella Davids',   email: 'stella.davids@socialtalent.com',   certified: true  },
    { name: 'Marcus Lee',      email: 'marcus.lee@socialtalent.com',      certified: false },
    { name: 'Priya Patel',     email: 'priya.patel@socialtalent.com',     certified: true  },
    { name: 'Jonah Fischer',   email: 'jonah.fischer@socialtalent.com',   certified: false },
    { name: 'Amelia Okafor',   email: 'amelia.okafor@socialtalent.com',   certified: false },
  ]
  const [open, setOpen] = useState(true)
  const [picked, setPicked] = useState(new Set(['stella.davids@socialtalent.com']))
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
  }, [open, updateScroll])

  function toggle(email) {
    setPicked(prev => {
      const next = new Set(prev)
      if (next.has(email)) next.delete(email)
      else next.add(email)
      return next
    })
  }

  return (
    <div className="relative w-[300px]">
      <Dropdown
        label="Assignee"
        open={open}
        count={open ? picked.size : 0}
        onClick={() => setOpen(o => !o)}
        className="w-full"
      />
      {open && (
        <div className="absolute top-full mt-1 left-0 right-0 z-10 bg-white border border-black rounded-[4px] shadow-[0_0_10px_0_rgba(29,29,27,0.13)] pl-2 pt-2 pb-2 flex items-stretch">
          <div
            ref={scrollRef}
            onScroll={updateScroll}
            className="flex flex-col gap-1 max-h-[386px] overflow-y-auto flex-1 scrollbar-hide"
            style={{ scrollbarWidth: 'none' }}
          >
            {users.map(u => (
              <UserRow
                key={u.email}
                name={u.name}
                email={u.email}
                certified={u.certified}
                onClick={() => toggle(u.email)}
              />
            ))}
          </div>
          {overflows && (
            <div className="px-1 py-1 flex items-stretch">
              <Scrollbar
                thumbRatio={scrollState.thumbRatio}
                scrollProgress={scrollState.progress}
                className="h-full"
              />
            </div>
          )}
        </div>
      )}
    </div>
  )
}

function UserPickerScrollExample() {
  const users = [
    { name: 'Stella Davids',   email: 'stella.davids@socialtalent.com',   certified: true  },
    { name: 'Marcus Lee',      email: 'marcus.lee@socialtalent.com',      certified: false },
    { name: 'Priya Patel',     email: 'priya.patel@socialtalent.com',     certified: true  },
    { name: 'Jonah Fischer',   email: 'jonah.fischer@socialtalent.com',   certified: false },
    { name: 'Amelia Okafor',   email: 'amelia.okafor@socialtalent.com',   certified: false },
    { name: 'Liam Chen',       email: 'liam.chen@socialtalent.com',       certified: true  },
    { name: 'Sofia Novak',     email: 'sofia.novak@socialtalent.com',     certified: false },
    { name: 'Oliver Brown',    email: 'oliver.brown@socialtalent.com',    certified: false },
    { name: 'Emma Wilson',     email: 'emma.wilson@socialtalent.com',     certified: true  },
    { name: 'Noah Garcia',     email: 'noah.garcia@socialtalent.com',     certified: false },
  ]
  const [open, setOpen] = useState(true)
  const [picked, setPicked] = useState(new Set(['stella.davids@socialtalent.com']))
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
  }, [open, updateScroll])

  function toggle(email) {
    setPicked(prev => {
      const next = new Set(prev)
      if (next.has(email)) next.delete(email)
      else next.add(email)
      return next
    })
  }

  return (
    <div className="relative w-[300px]">
      <Dropdown
        label="Assignee"
        open={open}
        count={open ? picked.size : 0}
        onClick={() => setOpen(o => !o)}
        className="w-full"
      />
      {open && (
        <div className="absolute top-full mt-1 left-0 right-0 z-10 bg-white border border-black rounded-[4px] shadow-[0_0_10px_0_rgba(29,29,27,0.13)] pl-2 pt-2 pb-2 flex items-stretch">
          <div
            ref={scrollRef}
            onScroll={updateScroll}
            className="flex flex-col gap-1 max-h-[386px] overflow-y-auto flex-1 scrollbar-hide"
            style={{ scrollbarWidth: 'none' }}
          >
            {users.map(u => (
              <UserRow
                key={u.email}
                name={u.name}
                email={u.email}
                certified={u.certified}
                onClick={() => toggle(u.email)}
              />
            ))}
          </div>
          {overflows && (
            <div className="px-1 py-1 flex items-stretch">
              <Scrollbar
                thumbRatio={scrollState.thumbRatio}
                scrollProgress={scrollState.progress}
                className="h-full"
              />
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ── App ────────────────────────────────────────────────────────────────────────

// ─── Input Fields Tab ──────────────────────────────────────────────────────
function InputFieldsTab() {
  const [search1, setSearch1] = useState('')
  const [search2, setSearch2] = useState('Typing')

  // SearchLearningBlock — interactive autocomplete variant. Pre-populated
  // with "Lead" so the suggestions panel is visible on first render; user
  // can keep typing or click a suggestion to commit it.
  const [learnQuery, setLearnQuery] = useState('Lead')
  const [learnCommitted, setLearnCommitted] = useState(false)
  const learnPool = ['Leadership', 'Leadership training', 'Leadership goal', 'Leadership style', 'Leadership problems']
  const learnSuggestions = learnQuery && !learnCommitted
    ? learnPool.filter(s => s.toLowerCase().includes(learnQuery.toLowerCase())).slice(0, 5)
    : []

  // Standard search — plain field + CTA, no suggestions / committed state
  // ever surfaces the dropdown panel (Figma variant without autocomplete).
  const [standardQuery, setStandardQuery] = useState('')

  const [text1, setText1] = useState('')
  const [text2, setText2] = useState('Text has been entered')
  const [text3, setText3] = useState('')
  const [text4, setText4] = useState('')
  const [text5, setText5] = useState('Text has been entered')
  const [textarea1, setTextarea1] = useState('')
  const [textarea2, setTextarea2] = useState('Text has been entered')
  const [textareaScroll, setTextareaScroll] = useState("Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum.\n\nIt is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).\n\nContrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source.")
  const [password1, setPassword1] = useState('Passwo1!')
  const [password2, setPassword2] = useState('Passwo1!')

  return (
    <div className="flex flex-col gap-10">
      <section>
        <h2 className="text-h3 font-demibold text-black mb-6">Search fields</h2>
        <div className="flex flex-col gap-8">
          <div>
            <p className="text-xs font-medium text-black-75 mb-2">Search Input — Default (empty)</p>
            <SearchInput value={search1} onChange={setSearch1} />
          </div>
          <div>
            <p className="text-xs font-medium text-black-75 mb-2">Search Input — With value (shows clear button)</p>
            <SearchInput value={search2} onChange={setSearch2} />
          </div>

          <div>
            <p className="text-xs font-medium text-black-75 mb-2">
              Standard search — field + CTA, no autocomplete dropdown.
              Same `SearchLearningBlock` component with the
              `suggestions` / `onSuggestionClick` props omitted, so the
              panel never renders.
            </p>
            <SearchLearningBlock
              value={standardQuery}
              onChange={setStandardQuery}
              onClear={() => setStandardQuery('')}
              onSearch={() => {}}
            />
          </div>

          {/* Suggestions panel is absolutely positioned inside the
              SearchLearningBlock, so this wrapper needs `pb-[220px]` to
              reserve space for the panel and keep the next caption from
              being overlapped in the showcase view. */}
          <div className="pb-[220px]">
            <p className="text-xs font-medium text-black-75 mb-2">
              Typing with suggestions — click a suggestion to commit it
              and dismiss the panel.
            </p>
            <SearchLearningBlock
              value={learnQuery}
              onChange={(v) => { setLearnQuery(v); setLearnCommitted(false) }}
              onClear={() => { setLearnQuery(''); setLearnCommitted(false) }}
              onSearch={() => setLearnCommitted(true)}
              suggestions={learnSuggestions}
              onSuggestionClick={(s) => { setLearnQuery(s); setLearnCommitted(true) }}
            />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-h3 font-demibold text-black mb-6">Text Input — Single line</h2>
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-xs font-medium text-black-75 mb-2">Empty (with label and hint)</p>
            <TextInput value={text1} onChange={setText1} label="Label" hint="Hint text" />
          </div>
          <div>
            <p className="text-xs font-medium text-black-75 mb-2">Filled</p>
            <TextInput value={text2} onChange={setText2} />
          </div>
          <div>
            <p className="text-xs font-medium text-black-75 mb-2">Disabled</p>
            <TextInput value={text5} onChange={setText5} disabled />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-h3 font-demibold text-black mb-6">Text Input — Password</h2>
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-xs font-medium text-black-75 mb-2">Password hidden</p>
            <TextInput type="password" value={password1} onChange={setPassword1} label="Label" hint="Hint text" />
          </div>
          <div>
            <p className="text-xs font-medium text-black-75 mb-2">Password (click eye to toggle)</p>
            <TextInput type="password" value={password2} onChange={setPassword2} />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-h3 font-demibold text-black mb-6">Text Area — Large</h2>
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-xs font-medium text-black-75 mb-2">Empty (with label and hint)</p>
            <TextInput type="textarea" value={textarea1} onChange={setTextarea1} label="Label" hint="Hint text" />
          </div>
          <div>
            <p className="text-xs font-medium text-black-75 mb-2">Filled</p>
            <TextInput type="textarea" value={textarea2} onChange={setTextarea2} />
          </div>
          <div>
            <p className="text-xs font-medium text-black-75 mb-2">Disabled</p>
            <TextInput type="textarea" value="Text has been entered" onChange={() => {}} disabled />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-h3 font-demibold text-black mb-6">Text Area — With scroll (max-height 300px)</h2>
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-xs font-medium text-black-75 mb-2">Long content with scrollbar</p>
            <TextInput type="textarea" value={textareaScroll} onChange={setTextareaScroll} maxHeight={300} />
          </div>
          <div>
            <p className="text-xs font-medium text-black-75 mb-2">Small textarea (min-height 60px)</p>
            <TextInput type="textarea" value={text3} onChange={setText3} minHeight={60} />
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-h3 font-demibold text-black mb-6">Date Input</h2>
        <div className="flex flex-wrap gap-6">
          <div>
            <p className="text-xs font-medium text-black-75 mb-2">Empty</p>
            <DateInput value="" onChange={() => {}} />
          </div>
          <div>
            <p className="text-xs font-medium text-black-75 mb-2">Filled</p>
            <DateInput value="12.12.2022" onChange={() => {}} />
          </div>
          <div>
            <p className="text-xs font-medium text-black-75 mb-2">Disabled (empty)</p>
            <DateInput value="" onChange={() => {}} disabled />
          </div>
          <div>
            <p className="text-xs font-medium text-black-75 mb-2">Disabled (filled)</p>
            <DateInput value="12.12.2022" onChange={() => {}} disabled />
          </div>
          <div>
            <p className="text-xs font-medium text-black-75 mb-2">Error (empty)</p>
            <DateInput value="" onChange={() => {}} error hint="Please enter a date" />
          </div>
          <div>
            <p className="text-xs font-medium text-black-75 mb-2">Error (filled)</p>
            <DateInput value="12.12.2022" onChange={() => {}} error hint="Invalid date" />
          </div>
          <div>
            <p className="text-xs font-medium text-black-75 mb-2">With label and hint</p>
            <DateInput value="" onChange={() => {}} label="Label" hint="Hint text" />
          </div>
        </div>
      </section>

      <h2 className="text-h3 font-demibold text-black">LoginInput (login / sign-up)</h2>
      <p className="text-xs text-black-75 -mt-8">
        Floating-label input used on login and sign-up pages. Label sits as a placeholder inside when empty,
        floats onto the top border when focused or filled.
      </p>

      <LoginInputDemo />
    </div>
  )
}

// ─── Pop-ups Tab ─────────────────────────────────────────────────────────
function PopupsTab() {
  return (
    <div className="flex flex-col gap-10">
      <h2 className="text-h3 font-demibold text-black">Popup (modal confirmation window)</h2>
      <p className="text-xs text-black-75 -mt-6">
        Card-style popup with optional icon, CTAs, and "don't show again" checkbox.
        732px wide, white card with soft 20px diffuse shadow and a top-right close button.
      </p>

      <PopupDemo />

      <h2 className="text-h3 font-demibold text-black mt-8">Message (status / notification banner)</h2>
      <p className="text-xs text-black-75 -mt-6">
        Toast-style banner with four colour types (success / info / warning / error) and three trailing
        actions (none / "More info" link / undo CTA). 24px DemiBold title, 16px Medium body, "Drop 1" shadow,
        coloured 1px border, and a top-right close button.
      </p>

      <MessageDemo />

      <h2 className="text-h3 font-demibold text-black mt-8">Date range popup (custom date filter)</h2>
      <p className="text-xs text-black-75 -mt-6">
        Modal popup used to filter reports by a custom date range. 954px wide card with a
        read-only From/To display on the left and a range-aware month calendar on the right.
        Start and end dates fill emerald; dates between them fill pastel.
      </p>

      <DateRangeDemo />

      <h2 className="text-h3 font-demibold text-black mt-8">Launch interview content blocks</h2>
      <p className="text-xs text-black-75 -mt-6">
        Content stages used inside the Launch-interview popup — four building blocks that
        swap in as the user progresses: pick an interview method, pick a round, pick or
        add a candidate. All blocks are fixed at 390px wide.
      </p>

      <InterviewBlocksDemo />

      <h2 className="text-h3 font-demibold text-black mt-8">Launch interview popup</h2>
      <p className="text-xs text-black-75 -mt-6">
        Modal shell that wraps the interview stage blocks. 732px card with a 56px icon,
        centred title, and a top-right close button. Swap the title + body block as the
        user progresses through the flow.
      </p>

      <LaunchInterviewPopupDemo />
    </div>
  )
}

function LaunchInterviewPopupDemo() {
  const [stage, setStage] = useState('method')
  const [candidates, setCandidates] = useState([
    { id: 'ethan', label: 'Ethan Sunburst' },
    { id: 'maya', label: 'Maya Moonbeam' },
  ])

  return (
    <section className="flex flex-col gap-10">
      {/* Interactive flow — swaps stages through the same shell */}
      <div>
        <p className="text-xs font-medium text-black-75 mb-2">
          Interactive flow — current stage: <span className="font-demibold">{stage}</span>
        </p>
        {stage === 'method' && (
          <LaunchInterviewPopup title="Launch interview" onClose={() => {}}>
            <InterviewMethodBlock onSelect={() => setStage('candidate')} />
          </LaunchInterviewPopup>
        )}
        {stage === 'candidate' && (
          <LaunchInterviewPopup title="Select candidate" onClose={() => {}}>
            <InterviewCandidateBlock
              variant="list"
              candidates={candidates}
              onSelect={() => setStage('round')}
              onAdd={() => setStage('add')}
            />
          </LaunchInterviewPopup>
        )}
        {stage === 'add' && (
          <LaunchInterviewPopup title="Add candidate" onClose={() => {}}>
            <InterviewAddCandidateBlock
              onBack={() => setStage('candidate')}
              onAdd={({ name }) => {
                if (name) {
                  setCandidates((prev) => [
                    ...prev,
                    { id: `c-${prev.length}`, label: name },
                  ])
                }
                setStage('candidate')
              }}
            />
          </LaunchInterviewPopup>
        )}
        {stage === 'round' && (
          <LaunchInterviewPopup title="Select round" onClose={() => {}}>
            <InterviewRoundBlock
              onBack={() => setStage('candidate')}
              onSelect={() => setStage('method')}
            />
          </LaunchInterviewPopup>
        )}
      </div>

      {/* Static snapshots — all three Figma variants side-by-side */}
      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Default — Launch interview</p>
        <LaunchInterviewPopup title="Launch interview" onClose={() => {}}>
          <InterviewMethodBlock onSelect={() => {}} />
        </LaunchInterviewPopup>
      </div>

      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Variant 2 — Select candidate</p>
        <LaunchInterviewPopup title="Select candidate" onClose={() => {}}>
          <InterviewCandidateBlock
            variant="list"
            candidates={[
              { id: 'ethan', label: 'Ethan Sunburst' },
              { id: 'maya', label: 'Maya Moonbeam' },
            ]}
            onSelect={() => {}}
            onAdd={() => {}}
          />
        </LaunchInterviewPopup>
      </div>

      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Variant 3 — Select round</p>
        <LaunchInterviewPopup title="Select round" onClose={() => {}}>
          <InterviewRoundBlock onBack={() => {}} onSelect={() => {}} />
        </LaunchInterviewPopup>
      </div>
    </section>
  )
}

function InterviewBlocksDemo() {
  const demoCandidates = [
    { id: 'ethan', label: 'Ethan Sunburst' },
    { id: 'maya', label: 'Maya Moonbeam' },
  ]
  const longList = [
    'Ethan Sunburst', 'Maya Moonbeam', 'Liam Starshine', 'Ethan Moonshine',
    'Aiden Brightstar', 'Oliver Sunflare', 'Noah Starlight', 'Lucas Nightglow',
    'Mason Skywalker', 'Logan Cometshine',
  ].map((label, i) => ({ id: `c${i}`, label }))
  const [search, setSearch] = useState('')
  return (
    <section className="flex flex-col gap-10">
      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Where to do interview</p>
        <InterviewMethodBlock onSelect={() => {}} />
      </div>

      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Round</p>
        <InterviewRoundBlock onBack={() => {}} onSelect={() => {}} />
      </div>

      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Candidate — list (default)</p>
        <InterviewCandidateBlock variant="list" candidates={demoCandidates} onSelect={() => {}} onAdd={() => {}} />
      </div>

      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Candidate — search (long list, scrollable)</p>
        <InterviewCandidateBlock
          variant="search"
          candidates={longList}
          searchValue={search}
          onSearchChange={setSearch}
          onSearchClear={() => setSearch('')}
          onSearchSubmit={() => {}}
          onSelect={() => {}}
          onAdd={() => {}}
        />
      </div>

      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Candidate — search selected (single result)</p>
        <InterviewCandidateBlock
          variant="selected"
          candidates={[{ id: 'ethan-m', label: 'Ethan Moonshine' }]}
          searchValue="Ethan Moonshine"
          onSearchChange={() => {}}
          onSearchClear={() => {}}
          onSearchSubmit={() => {}}
          onSelect={() => {}}
          onAdd={() => {}}
        />
      </div>

      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Candidate — empty (no candidate yet)</p>
        <InterviewCandidateBlock variant="empty" onAdd={() => {}} />
      </div>

      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Add candidate (form)</p>
        <InterviewAddCandidateBlock onBack={() => {}} onAdd={() => {}} />
      </div>
    </section>
  )
}

function DateRangeDemo() {
  const [range, setRange] = useState({
    start: new Date(2025, 0, 2),
    end: new Date(2025, 0, 9),
  })
  return (
    <section className="flex flex-col gap-4">
      <p className="text-xs font-medium text-black-75">
        Interactive — click a start date, then a second date to complete the range.
        Selected: <span className="font-demibold">{range.start ? range.start.toLocaleDateString() : '—'}</span>
        {' → '}
        <span className="font-demibold">{range.end ? range.end.toLocaleDateString() : '—'}</span>
      </p>
      <DateRangePopup
        value={range}
        onChange={setRange}
        onApply={() => {}}
        onCancel={() => setRange({ start: null, end: null })}
        onClose={() => {}}
      />
    </section>
  )
}

function PopupDemo() {
  const lorem = (
    <>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum ultrices, justo eget vehicula fringilla, sapien est fringilla est, vel congue elit quam sed lectus.{'\n\n'}
      Proin nec elit ut felis vehicula suscipit nec eu justo. Nulla facilisi. Duis vehicula, mauris vel dapibus bibendum, dui ante elementum tellus, eu interdum ligula libero a tortor.
    </>
  )
  const [dontShow, setDontShow] = useState(false)
  return (
    <section className="flex flex-col gap-10">
      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Icon + CTAs + Don’t show again (full)</p>
        <Popup
          title="Title goes here"
          icon={<LearningPathIcon size={56} />}
          showCancel
          ctaLabel="CTA goes here"
          showDontShowAgain
          dontShowChecked={dontShow}
          onDontShowChange={setDontShow}
          onClose={() => {}}
        >
          {lorem}
        </Popup>
      </div>

      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Icon + CTAs (no don’t-show)</p>
        <Popup
          title="Title goes here"
          icon={<LearningPathIcon size={56} />}
          showCancel
          onClose={() => {}}
        >
          {lorem}
        </Popup>
      </div>

      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Icon only — no CTAs, no don’t-show</p>
        <Popup
          title="Title goes here"
          icon={<LearningPathIcon size={56} />}
          onClose={() => {}}
        >
          {lorem}
        </Popup>
      </div>

      <div>
        <p className="text-xs font-medium text-black-75 mb-2">CTAs + Don’t show again (no icon)</p>
        <Popup
          title="Title goes here"
          showCancel
          showDontShowAgain
          onClose={() => {}}
        >
          {lorem}
        </Popup>
      </div>

      <div>
        <p className="text-xs font-medium text-black-75 mb-2">CTAs only (no icon, no don’t-show)</p>
        <Popup title="Title goes here" showCancel onClose={() => {}}>
          {lorem}
        </Popup>
      </div>

      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Don’t show again only (no icon, no CTAs)</p>
        <Popup title="Title goes here" showDontShowAgain onClose={() => {}}>
          {lorem}
        </Popup>
      </div>

      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Title + body only (minimal)</p>
        <Popup title="Title goes here" onClose={() => {}}>
          {lorem}
        </Popup>
      </div>
    </section>
  )
}

function MessageDemo() {
  return (
    <section className="flex flex-col gap-10">
      <Section title="Default — no trailing action">
        <div className="flex flex-col gap-4">
          <Message type="success" onClose={() => {}}>Write message here</Message>
          <Message type="warning" onClose={() => {}}>Write message here</Message>
          <Message type="error"   onClose={() => {}}>Write message here</Message>
          <Message type="info"    onClose={() => {}}>Write message here</Message>
        </div>
      </Section>

      <Section title="With “More info” link">
        <div className="flex flex-col gap-4">
          <Message type="success" action="moreInfo" href="#" onClose={() => {}}>Write message here</Message>
          <Message type="warning" action="moreInfo" href="#" onClose={() => {}}>Write message here</Message>
          <Message type="error"   action="moreInfo" href="#" onClose={() => {}}>Write message here</Message>
          <Message type="info"    action="moreInfo" href="#" onClose={() => {}}>Write message here</Message>
        </div>
      </Section>

      <Section title="With undo / retry CTA">
        <div className="flex flex-col gap-4">
          <Message type="success" action="undo" actionLabel="Undo changes" onAction={() => {}} onClose={() => {}}>
            Write message here
          </Message>
          <Message type="error" action="undo" actionLabel="Retry again" onAction={() => {}} onClose={() => {}}>
            Write message here
          </Message>
        </div>
      </Section>
    </section>
  )
}

function LoginInputDemo() {
  const [first, setFirst] = useState('')
  const [last, setLast] = useState('Conner')
  const [email, setEmail] = useState('')
  const [email2] = useState('deanna.conner@socialtalent.com')
  const [pw, setPw] = useState('')
  const [pw2, setPw2] = useState('Passwo1!')
  const [pwErr, setPwErr] = useState('WrongPw123')
  const [confirm, setConfirm] = useState('Mismatch!')

  return (
    <section className="flex flex-col gap-6">
      <div className="grid grid-cols-2 gap-x-8 gap-y-6">
        <div>
          <p className="text-xs font-medium text-black-75 mb-2">Empty (label as placeholder)</p>
          <LoginInput label="First Name" value={first} onChange={setFirst} />
        </div>
        <div>
          <p className="text-xs font-medium text-black-75 mb-2">Filled (label floats)</p>
          <LoginInput label="Last Name" value={last} onChange={setLast} />
        </div>

        <div>
          <p className="text-xs font-medium text-black-75 mb-2">Email — empty</p>
          <LoginInput label="Email" type="email" value={email} onChange={setEmail} />
        </div>
        <div>
          <p className="text-xs font-medium text-black-75 mb-2">Email — filled (valid)</p>
          <LoginInput label="Email" type="email" value={email2} onChange={() => {}} />
        </div>

        <div>
          <p className="text-xs font-medium text-black-75 mb-2">Password — empty (eye icon)</p>
          <LoginInput label="Password" type="password" value={pw} onChange={setPw} />
        </div>
        <div>
          <p className="text-xs font-medium text-black-75 mb-2">Password — filled (click eye to toggle)</p>
          <LoginInput label="Password" type="password" value={pw2} onChange={setPw2} />
        </div>

        <div>
          <p className="text-xs font-medium text-black-75 mb-2">Error — incorrect first name</p>
          <LoginInput label="First Name" value="Deanna" onChange={() => {}} error hint="Incorrect First Name" />
        </div>
        <div>
          <p className="text-xs font-medium text-black-75 mb-2">Error — incorrect password</p>
          <LoginInput label="Password" type="password" value={pwErr} onChange={setPwErr} error hint="Incorrect Password" />
        </div>

        <div className="col-span-2">
          <p className="text-xs font-medium text-black-75 mb-2">Error — account exists (hint with link)</p>
          <LoginInput
            label="Email"
            type="email"
            value="deanna.conner@socialtalent.com"
            onChange={() => {}}
            error
            hint={
              <>
                <span className="text-stop">This email is already linked to an account. </span>
                <span className="text-black">Click </span>
                <a href="#" className="text-link underline font-medium">here</a>
                <span className="text-black"> to log in.</span>
              </>
            }
          />
        </div>

        <div>
          <p className="text-xs font-medium text-black-75 mb-2">Confirm Password — mismatch</p>
          <LoginInput label="Confirm Password" type="password" value={confirm} onChange={setConfirm} error hint="Password doesn’t match" />
        </div>
      </div>
    </section>
  )
}

// ─── Calendar Tab ─────────────────────────────────────────────────────────
function CalendarTab() {
  return (
    <div className="flex flex-col gap-10">
      <h2 className="text-h3 font-demibold text-black">Calendar Date Cell</h2>

      <Section title="Regular">
        <div className="flex flex-wrap items-center gap-2">
          <CalendarDate day={1} />
          <CalendarDate day={12} />
          <CalendarDate day={28} />
        </div>
        <p className="text-xs text-black-50">White background, black text. Hover for pastel bg.</p>
      </Section>

      <Section title="Today — not selected">
        <div className="flex flex-wrap items-center gap-2">
          <CalendarDate day={15} today />
        </div>
        <p className="text-xs text-black-50">White bg with emerald 2px border.</p>
      </Section>

      <Section title="Selected">
        <div className="flex flex-wrap items-center gap-2">
          <CalendarDate day={7} selected />
          <CalendarDate day={15} selected today />
        </div>
        <p className="text-xs text-black-50">Emerald bg, white text. Second cell is today + selected.</p>
      </Section>

      <Section title="Outside month">
        <div className="flex flex-wrap items-center gap-2">
          <CalendarDate day={29} outside />
          <CalendarDate day={30} outside />
          <CalendarDate day={31} outside />
        </div>
        <p className="text-xs text-black-50">Black-2.5 background, black-75 text. Non-interactive.</p>
      </Section>

      <Section title="Disabled">
        <div className="flex flex-wrap items-center gap-2">
          <CalendarDate day={3} disabled />
          <CalendarDate day={14} disabled />
        </div>
        <p className="text-xs text-black-50">Strikethrough line over the number.</p>
      </Section>

      <Section title="Interactive (click to select)">
        <CalendarDateDemo />
      </Section>

      <h2 className="text-h3 font-demibold text-black pt-4">Day of Week Header</h2>

      <Section title="Monday start (default)">
        <CalendarDayOfWeek />
      </Section>

      <Section title="Sunday start">
        <CalendarDayOfWeek weekStartsOn="sunday" />
      </Section>

      <h2 className="text-h3 font-demibold text-black pt-4">Month Button</h2>

      <Section title="Normal (closed)">
        <div className="flex flex-wrap items-start gap-3">
          <CalendarMonthButton month="January" />
          <CalendarMonthButton month="June" />
          <CalendarMonthButton month="December" />
        </div>
      </Section>

      <Section title="Active (open)">
        <div className="flex flex-wrap items-start gap-3">
          <CalendarMonthButton month="January" active />
          <CalendarMonthButton month="September" active />
        </div>
      </Section>

      <h2 className="text-h3 font-demibold text-black pt-4">Year Button</h2>

      <Section title="Normal (closed)">
        <div className="flex flex-wrap items-start gap-3">
          <CalendarYearButton year="2016" />
          <CalendarYearButton year="2020" />
          <CalendarYearButton year="2025" />
        </div>
      </Section>

      <Section title="Active (open)">
        <div className="flex flex-wrap items-start gap-3">
          <CalendarYearButton year="2016" active />
          <CalendarYearButton year="2025" active />
        </div>
      </Section>

      <h2 className="text-h3 font-demibold text-black pt-4">Dropdown Item</h2>

      <Section title="Default / Hover / Selected">
        <div className="flex items-start gap-4">
          <div className="flex flex-col">
            {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December', '2016'].map(label => (
              <CalendarDropdownItem key={label} label={label} />
            ))}
          </div>
          <div className="flex flex-col">
            {['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December', '2016'].map(label => (
              <CalendarDropdownItem key={label} label={label} selected />
            ))}
          </div>
        </div>
        <span className="text-xs text-black-50">Left: default (hover to see frost bg). Right: selected (emerald text).</span>
      </Section>

      <h2 className="text-h3 font-demibold text-black pt-4">Calendar Dropdown</h2>

      <Section title="Month / Year">
        <div className="flex items-start gap-6">
          <CalendarDropdown
            items={['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']}
            selected="April"
          />
          <CalendarDropdown
            items={['2011', '2012', '2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024']}
            selected="2024"
          />
        </div>
      </Section>

      <h2 className="text-h3 font-demibold text-black pt-4">Calendar Header</h2>

      <Section title="States: default / beginning / end">
        <div className="flex flex-col gap-4">
          <CalendarHeader month="January" year="2016" />
          <CalendarHeader month="January" year="2016" state="beginning" />
          <CalendarHeader month="January" year="2016" state="end" />
        </div>
        <span className="text-xs text-black-50">Beginning hides the left arrow; end hides the right arrow (both kept in layout).</span>
      </Section>

      <h2 className="text-h3 font-demibold text-black pt-4">Calendar (functional)</h2>

      <Section title="Interactive date picker">
        <CalendarDemo />
        <span className="text-xs text-black-50">Click month or year to open picker. Arrows navigate months. Click a date to select.</span>
      </Section>
    </div>
  )
}

function CalendarDemo() {
  const [date, setDate] = useState(null)
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-start gap-6">
        <Calendar value={date} onChange={setDate} />
        <div className="text-sm text-black-75">
          Selected: <span className="font-demibold text-black">
            {date ? date.toDateString() : 'None'}
          </span>
        </div>
      </div>
      <div>
        <h3 className="text-sm-strong font-demibold text-black mb-2">DatePicker (DateInput + Calendar popup)</h3>
        <DatePickerDemo />
      </div>
    </div>
  )
}

function DatePickerDemo() {
  const [value, setValue] = useState('')
  return (
    <div className="flex flex-col gap-3">
      <DatePicker value={value} onChange={setValue} label="Start date" />
      <span className="text-xs text-black-50">
        Click the field to open the calendar (appears 24px to the right, bottom-aligned). Picking a date closes it and fills the field.
      </span>
      <span className="text-xs text-black-50">Current value: <span className="font-demibold text-black">{value || '(empty)'}</span></span>
    </div>
  )
}

function CalendarDateDemo() {
  const [selected, setSelected] = useState(null)
  const days = [1, 2, 3, 4, 5, 6, 7]
  const todayDay = 4

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-1">
        {days.map(d => (
          <CalendarDate
            key={d}
            day={d}
            today={d === todayDay}
            selected={selected === d}
            disabled={d === 6}
            onClick={d !== 6 ? () => setSelected(selected === d ? null : d) : undefined}
          />
        ))}
      </div>
      <span className="text-xs text-black-50">
        Day 4 is today, day 6 is disabled. Click to select/deselect.
        {selected && ` Selected: ${selected}`}
      </span>
    </div>
  )
}

function SidebarsTab() {
  return (
    <div className="flex flex-col gap-10">
      <h2 className="text-h3 font-demibold text-black">My Settings sidebar</h2>
      <p className="text-xs text-black-75 -mt-6">
        First assembled sidebar (Figma node 5419-9024). 302px column with a right divider,
        "My Settings" heading, and a stack of menu rows. "Notifications" is an expandable
        dropdown that reveals Email + Platform sub-options when open.
      </p>

      <MySettingsSidebarDemo />

      <h2 className="text-h3 font-demibold text-black mt-8">Bulk actions sidebar</h2>
      <p className="text-xs text-black-75 -mt-6">
        Action-flow sidebar (Figma node 8977-2286). Same 302px shell as "My Settings"
        but with no heading — a small back button sits at the top, followed by a
        stack of bulk-action rows (Add / Update / Deactivate / Reactivate / Delete
        users). Uses the generic `Sidebar` shell via its `header` + `gap` slots.
      </p>

      <BulkActionsSidebarDemo />

      <h2 className="text-h3 font-demibold text-black mt-8">Organisation sidebar</h2>
      <p className="text-xs text-black-75 -mt-6">
        Admin settings sidebar (Figma node 9354-12799). 302px column titled
        "Organisation" with eight nav rows — six expandable groups (Company settings,
        Platform customisation, Team management, Email notifications, Content access,
        Integration) and two plain links (File export, Swift signup). Only one group
        expands at a time, revealing the section's sub-options in a pastel container.
      </p>

      <OrganisationSidebarDemo />

      <h2 className="text-h3 font-demibold text-black mt-8">AI chat sidebar</h2>
      <p className="text-xs text-black-75 -mt-6">
        AI interaction history sidebar (Figma node 11155-2244). Narrow 273px
        column with a top "New chat" row and dated history groups below
        (Previous 7 Days / Previous 30 Days / January / 2024). Three variants:
        Start (empty), First chat saved (one saved conversation), and Long list
        with scroll (overlay scrollbar appears when content overflows).
      </p>

      <AiChatSidebarDemo />

      <h2 className="text-h3 font-demibold text-black mt-8">Sidebar option (menu row)</h2>
      <p className="text-xs text-black-75 -mt-6">
        Row used inside the app sidebar. Two shape variants — "menu" (276px, icon + 14px
        DemiBold label, optional dropdown chevron) and "aiChat" (240px, 12px Regular label,
        optional delete/add trailing icon). Three states: default, hover (frost),
        selected (pastel).
      </p>

      <section className="flex flex-col gap-8">
        <div>
          <p className="text-xs font-medium text-black-75 mb-2">Menu item — with dropdown</p>
          <div className="flex flex-col gap-4 bg-white p-4 rounded-[4px] border border-black-10 w-fit">
            <SidebarOption label="Organisation" dropdown />
            <SidebarOption label="Organisation" dropdown selected />
            <SidebarDropdownOpenDemo />
          </div>
        </div>

        <div>
          <p className="text-xs font-medium text-black-75 mb-2">Menu item — no dropdown</p>
          <div className="flex flex-col gap-2 bg-white p-4 rounded-[4px] border border-black-10 w-fit">
            <SidebarOption label="Organisation" />
            <SidebarOption label="Organisation" selected />
          </div>
        </div>

        <div>
          <p className="text-xs font-medium text-black-75 mb-2">AI chat — delete action</p>
          <div className="flex flex-col gap-2 bg-white p-4 rounded-[4px] border border-black-10 w-fit">
            <SidebarOption variant="aiChat" label="Organisation" />
            <SidebarOption variant="aiChat" label="Organisation" action="delete" />
            <SidebarOption variant="aiChat" label="Organisation" action="delete" selected />
          </div>
        </div>

        <div>
          <p className="text-xs font-medium text-black-75 mb-2">AI chat — new chat (add action)</p>
          <div className="flex flex-col gap-2 bg-white p-4 rounded-[4px] border border-black-10 w-fit">
            <SidebarOption variant="aiChat" label="New chat" />
            <SidebarOption variant="aiChat" label="New chat" action="add" />
            <SidebarOption variant="aiChat" label="New chat" action="add" selected />
          </div>
        </div>
      </section>
    </div>
  )
}

function MySettingsSidebarDemo() {
  const [section, setSection] = useState('account')
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [notifyChoice, setNotifyChoice] = useState('email')

  const menuItems = [
    { id: 'account',  label: 'Account',             icon: <UserIcon size={16} /> },
    { id: 'learning', label: 'Learning experience', icon: <AchievementIcon size={16} /> },
    { id: 'password', label: 'Password',            icon: <LockIcon size={16} /> },
    { id: 'geography',label: 'Geography',           icon: <GlobeIcon size={16} /> },
  ]

  return (
    <section className="flex gap-12">
      {/* Default — notifications collapsed */}
      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium text-black-75">Default</p>
        <Sidebar title="My Settings" className="h-[900px]">
          {menuItems.map((item) => (
            <SidebarOption
              key={item.id}
              label={item.label}
              icon={item.icon}
              selected={section === item.id}
              onClick={() => setSection(item.id)}
            />
          ))}
          <SidebarSection
            label="Notifications"
            icon={<NotificationsIcon size={16} />}
            open={false}
            onToggle={() => setNotificationsOpen(true)}
          />
        </Sidebar>
      </div>

      {/* Interactive — notifications controllable */}
      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium text-black-75">Interactive — notifications open</p>
        <Sidebar title="My Settings" className="h-[900px]">
          {menuItems.map((item) => (
            <SidebarOption
              key={item.id}
              label={item.label}
              icon={item.icon}
              selected={section === item.id && !notificationsOpen}
              onClick={() => {
                setSection(item.id)
                setNotificationsOpen(false)
              }}
            />
          ))}
          <SidebarSection
            label="Notifications"
            icon={<NotificationsIcon size={16} />}
            open={notificationsOpen}
            onToggle={() => setNotificationsOpen(o => !o)}
            items={[
              { id: 'email',    label: 'Email notifications',    icon: <EmailIcon size={16} /> },
              { id: 'platform', label: 'Platform notifications', icon: <PlatformIcon size={16} /> },
            ]}
            selectedId={notificationsOpen ? notifyChoice : undefined}
            onSelect={(id) => {
              setNotifyChoice(id)
              setSection('notifications')
            }}
          />
        </Sidebar>
      </div>
    </section>
  )
}

function BulkActionsSidebarDemo() {
  const [action, setAction] = useState('add')

  const actions = [
    { id: 'add',        label: 'Add users',        icon: <AddIcon size={16} /> },
    { id: 'update',     label: 'Update users',     icon: <ResetIcon size={16} /> },
    { id: 'deactivate', label: 'Deactivate users', icon: <XIcon size={16} /> },
    { id: 'reactivate', label: 'Reactivate users', icon: <CheckIcon size={16} /> },
    { id: 'delete',     label: 'Delete users',     icon: <EraseIcon size={16} /> },
  ]

  // 30×30 back square with ocean border — same visual as InterviewRoundBlock.
  const backButton = (
    <button
      type="button"
      aria-label="Back"
      className="flex items-center justify-center size-[30px] bg-white border border-ocean rounded-[4px] hover:bg-frost transition-colors"
    >
      <ArrowLeftIcon size={12} className="text-black" />
    </button>
  )

  return (
    <section className="flex gap-12">
      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium text-black-75">Default — Add users selected</p>
        <Sidebar header={backButton} gap={40} className="h-[900px]">
          {actions.map((item) => (
            <SidebarOption
              key={item.id}
              label={item.label}
              icon={item.icon}
              selected={action === item.id}
              onClick={() => setAction(item.id)}
            />
          ))}
        </Sidebar>
      </div>
    </section>
  )
}

function AiChatSidebarDemo() {
  const [selected, setSelected] = useState('open-roles-7d')

  const firstSavedGroups = [
    {
      label: 'Previous 7 Days',
      items: [
        { id: 'open-roles-7d', label: 'Current Open Roles Overview' },
      ],
    },
  ]

  const longListGroups = [
    {
      label: 'Previous 7 Days',
      items: [
        { id: 'ifs',      label: 'Interview Feedback Summary' },
        { id: 'core',     label: 'Current Open Roles Overview' },
        { id: 'cca',      label: 'Candidate Comparison Analysis' },
        { id: 'orsu',     label: 'Open Roles Status Update' },
        { id: 'car',      label: 'Candidate Attendance Records' },
      ],
    },
    {
      label: 'Previous 30 Days',
      items: [
        { id: 'ifo',      label: 'Interview Feedback Overview' },
        { id: 'cca-30',   label: 'Candidate Certification Achievements' },
        { id: 'trends',   label: 'Trends in Candidate Applications' },
        { id: 'insights', label: 'Insights on Candidate Skill Development' },
        { id: 'progress', label: 'Progress of Candidates in the Hiring Process' },
      ],
    },
    {
      label: 'January',
      items: [
        { id: 'metrics',  label: 'Metrics on Candidate Performance' },
        { id: 'eff',      label: 'Effectiveness of Interview Content' },
        { id: 'upcoming', label: 'Upcoming Interview Sessions' },
        { id: 'stats',    label: 'Statistics on Resource Utilization in Hiring' },
        { id: 'engage',   label: 'Improvement in Candidate Engagement' },
      ],
    },
    {
      label: '2024',
      items: [
        { id: 'outcomes', label: 'Outcomes of the Hiring Process' },
        { id: 'sat',      label: 'Candidate Satisfaction Ratings' },
        { id: 'analytics', label: 'Analytics on Platform Usage for Recruitment' },
        { id: 'reports',  label: 'Reports on Candidate Comparisons' },
        { id: 'impact',   label: 'Overall Impact of the Hiring Process' },
      ],
    },
  ]

  return (
    <section className="flex gap-10 flex-wrap">
      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium text-black-75">Start — empty</p>
        <AiChatSidebar className="h-[500px]" onNewChat={() => {}} />
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium text-black-75">First chat saved</p>
        <AiChatSidebar
          className="h-[500px]"
          onNewChat={() => {}}
          groups={firstSavedGroups}
          selectedId={selected}
          onSelect={setSelected}
          onDelete={(id) => { /* demo: delete chat id */ void id }}
        />
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium text-black-75">Long list — scrolls</p>
        <AiChatSidebar
          className="h-[500px]"
          onNewChat={() => {}}
          groups={longListGroups}
          selectedId={selected}
          onSelect={setSelected}
          onDelete={(id) => { /* demo: delete chat id */ void id }}
        />
      </div>
    </section>
  )
}

function OrganisationSidebarDemo() {
  // Single-open accordion: at most one group expanded at a time.
  const [openSection, setOpenSection] = useState('content')
  // Track the last selected sub-row per section so toggling preserves state.
  const [selectedSub, setSelectedSub] = useState({
    company:     'details',
    platform:    'brand',
    team:        'teams',
    email:       'learning',
    content:     'learning-path',
    integration: 'ats',
  })

  const toggle = (id) => setOpenSection((prev) => (prev === id ? null : id))
  const pick = (section, subId) => {
    setOpenSection(section)
    setSelectedSub((s) => ({ ...s, [section]: subId }))
  }

  const sections = {
    company: {
      label: 'Company settings',
      icon:  <AdminIcon size={16} />,
      items: [
        { id: 'details', label: 'Company details', icon: <AdminIcon size={16} /> },
        { id: 'reports', label: 'Reports',         icon: <ReportsIcon size={16} /> },
      ],
    },
    platform: {
      label: 'Platform customisation',
      icon:  <FilterIcon size={16} />,
      items: [
        { id: 'brand',     label: 'Custom Branding',         icon: <EditPencilIcon size={16} /> },
        { id: 'email',     label: 'Customise welcome email', icon: <EmailIcon size={16} /> },
        { id: 'ai',        label: 'AI Assistant',            icon: <AiPoweredIcon size={16} /> },
        { id: 'interview', label: 'Interview plan builder',  icon: <UserIcon size={16} /> },
        { id: 'recording', label: 'Interview recording',     icon: <PodcastIcon size={16} /> },
      ],
    },
    team: {
      label: 'Team management',
      icon:  <TeamIcon size={16} />,
      items: [
        { id: 'teams',       label: 'Teams',                   icon: <TeamIcon size={16} /> },
        { id: 'leaders',     label: 'Team leaders permission', icon: <AccessKeyIcon size={16} /> },
        { id: 'privacy',     label: 'Team privacy',            icon: <HideIcon size={16} /> },
        { id: 'comments',    label: 'Team comments',           icon: <CommentIcon size={16} /> },
      ],
    },
    email: {
      label: 'Email notifications',
      icon:  <EmailIcon size={16} />,
      items: [
        { id: 'learning', label: 'Learning notifications', icon: <AchievementIcon size={16} /> },
        { id: 'hire',     label: 'Hire notifications',     icon: <GoalIcon size={16} /> },
      ],
    },
    content: {
      label: 'Content access',
      icon:  <AccessKeyIcon size={16} />,
      items: [
        { id: 'learning-path', label: 'Learning path',    icon: <LearningPathIcon size={16} /> },
        { id: 'all',           label: 'All content',      icon: <ContentIcon size={16} /> },
        { id: 'new',           label: 'New content',      icon: <StarIcon size={16} /> },
        { id: 'settings',      label: 'Content settings', icon: <MySettingsIcon size={16} /> },
      ],
    },
    integration: {
      label: 'Integration',
      icon:  <IntegrationsIcon size={16} />,
      items: [
        { id: 'ats',   label: 'ATS',                icon: <LearningPathIcon size={16} /> },
        { id: 'lms',   label: 'LMS',                icon: <ContentIcon size={16} /> },
        { id: 'xapi',  label: 'LMS xAPI',           icon: <IntegrationsIcon size={16} /> },
        { id: 'sso',   label: 'Single sign-on',     icon: <LockIcon size={16} /> },
        { id: 'video', label: 'Video conferencing', icon: <VideoIcon size={16} /> },
      ],
    },
  }

  const renderSection = (id) => (
    <SidebarSection
      label={sections[id].label}
      icon={sections[id].icon}
      open={openSection === id}
      onToggle={() => toggle(id)}
      items={sections[id].items}
      selectedId={openSection === id ? selectedSub[id] : undefined}
      onSelect={(subId) => pick(id, subId)}
    />
  )

  return (
    <section className="flex gap-12">
      <div className="flex flex-col gap-2">
        <p className="text-xs font-medium text-black-75">Interactive — one group open at a time</p>
        <Sidebar title="Organisation" gap={40} className="h-[900px]">
          {renderSection('company')}
          {renderSection('platform')}
          {renderSection('team')}
          {renderSection('email')}
          {renderSection('content')}
          <SidebarOption label="File export"  icon={<DocumentIcon size={16} />} />
          <SidebarOption label="Swift signup" icon={<AddIcon size={16} />} />
          {renderSection('integration')}
        </Sidebar>
      </div>
    </section>
  )
}

function SidebarDropdownOpenDemo() {
  const [open, setOpen] = useState(true)
  const [selected, setSelected] = useState('brand')

  const items = [
    { id: 'brand',     label: 'Custom Branding',         icon: <EditPencilIcon size={16} /> },
    { id: 'email',     label: 'Customise welcome email', icon: <EmailIcon size={16} /> },
    { id: 'ai',        label: 'AI Assistant',            icon: <AiPoweredIcon size={16} /> },
    { id: 'interview', label: 'Interview plan builder',  icon: <UserIcon size={16} /> },
    { id: 'recording', label: 'Interview recording',     icon: <PodcastIcon size={16} /> },
  ]

  // Open-state variant — same menu-with-dropdown pattern, expanded to
  // show its child rows in a pastel container (Figma node 10056-22405).
  return (
    <SidebarSection
      label="Platform customization"
      icon={<FilterIcon size={16} />}
      open={open}
      onToggle={() => setOpen(o => !o)}
      items={items}
      selectedId={selected}
      onSelect={setSelected}
    />
  )
}

function NavBarTab() {
  const [current, setCurrent] = useState('home')

  const items = [
    { id: 'home',   label: 'Home',     icon: <HomeIcon size={16} /> },
    { id: 'learn',  label: 'Learn',    icon: <AchievementIcon size={16} /> },
    { id: 'team',   label: 'Team',     icon: <TeamIcon size={16} /> },
    { id: 'reports',label: 'Reports',  icon: <ReportsIcon size={16} /> },
  ]

  return (
    <div className="flex flex-col gap-10">
      <h2 className="text-h3 font-demibold text-black">Nav bar item</h2>
      <p className="text-xs text-black-75 -mt-6">
        Top-navigation item (Figma node 16008-10504). Compact 8px-padded,
        6px-rounded row with an optional 16px leading icon, a 14px DemiBold
        label, and an optional trailing dropdown chevron. Three states:
        default (transparent), hover (frost), current (pear + ocean text).
        The chevron flips from down → up on hover / current.
      </p>

      <section className="flex flex-col gap-8">
        <div>
          <p className="text-xs font-medium text-black-75 mb-2">With icon</p>
          <div className="flex items-center gap-3 bg-white p-3 rounded-[4px] border border-black-10 w-fit">
            <NavbarItem label="Home" />
            <NavbarItem label="Home" current />
            <NavbarItem label="Me" dropdown />
            <NavbarItem label="Me" dropdown current />
          </div>
        </div>

        <div>
          <p className="text-xs font-medium text-black-75 mb-2">Without icon</p>
          <div className="flex items-center gap-3 bg-white p-3 rounded-[4px] border border-black-10 w-fit">
            <NavbarItem label="Home" showIcon={false} />
            <NavbarItem label="Home" showIcon={false} current />
            <NavbarItem label="Me" showIcon={false} dropdown />
            <NavbarItem label="Me" showIcon={false} dropdown current />
          </div>
        </div>

        <div>
          <p className="text-xs font-medium text-black-75 mb-2">Interactive — one current at a time</p>
          <div className="flex items-center gap-3 bg-white p-3 rounded-[4px] border border-black-10 w-fit">
            {items.map(({ id, label, icon }) => (
              <NavbarItem
                key={id}
                label={label}
                icon={icon}
                current={current === id}
                onClick={() => setCurrent(id)}
              />
            ))}
          </div>
        </div>
      </section>

      <h2 className="text-h3 font-demibold text-black mt-8">Nav block</h2>
      <p className="text-xs text-black-75 -mt-6">
        Horizontal row of `NavbarItem` entries (Figma node 16008-11774).
        Two gap scales — primary (40px, icon rows) and secondary (12px,
        dropdown rows) — cover the four Figma variants: Primary,
        Secondary, learning only, and learning only + hire enabled.
      </p>

      <NavBlockDemo />

      <h2 className="text-h3 font-demibold text-black mt-8">Ask Cara pill</h2>
      <p className="text-xs text-black-75 -mt-6">
        AI assistant pill (Figma node 16090-5474). 40px Cara photo + "Ask
        Cara" label on a soft pastel→frost gradient. Used in the middle
        of the top nav strip when the AI assistant is enabled.
      </p>

      <div className="bg-white p-4 rounded-[4px] border border-black-10 w-fit">
        <AskCara src={caraImg} />
      </div>

      <h2 className="text-h3 font-demibold text-black mt-8">Menu row (full nav bar)</h2>
      <p className="text-xs text-black-75 -mt-6">
        Top navigation strip (Figma node 17287-90446). 1280px shell that
        assembles brand + primary NavBlock + optional centred AskCara +
        secondary NavBlock. Three Figma variants (Default, Ask Cara,
        Cobranding) are handled by swapping the slot contents.
      </p>

      <MenuRowDemo />

      <h2 className="text-h3 font-demibold text-black mt-8">Nav bar dropdown item</h2>
      <p className="text-xs text-black-75 -mt-6">
        Row inside a top-nav dropdown panel (Figma node 7577-21441).
        Optional 20px leading icon + 14px DemiBold label + optional
        trailing lime notification badge. Two states: default (white)
        and hover (frost).
      </p>

      <section className="flex flex-col gap-8">
        <div>
          <p className="text-xs font-medium text-black-75 mb-2">With icon</p>
          <div className="bg-white p-2 rounded-[10px] border border-black-10 shadow-[0_0_10px_0_rgba(29,29,27,0.13)] w-fit">
            <NavbarDropdownItem icon={<ReportsIcon size={20} />} label="Reports" />
            <NavbarDropdownItem icon={<ReportsIcon size={20} />} label="Reports" notifications={1} />
          </div>
        </div>

        <div>
          <p className="text-xs font-medium text-black-75 mb-2">Without icon</p>
          <div className="bg-white p-2 rounded-[10px] border border-black-10 shadow-[0_0_10px_0_rgba(29,29,27,0.13)] w-fit">
            <NavbarDropdownItem label="Text goes here" />
            <NavbarDropdownItem label="Text goes here" notifications={1} />
          </div>
        </div>
      </section>

      <h2 className="text-h3 font-demibold text-black mt-8">Navbar dropdown panel</h2>
      <p className="text-xs text-black-75 -mt-6">
        Dropdown panel opened from the top nav (Figma node 11230-4898).
        White card with optional user header / title / CTA and a
        body slot composed from `NavbarDropdownItem` rows grouped by
        `NavbarDropdown.Section`. Four Figma variants — Default,
        Switch account, Admin dropdown, Help — all produced via slot
        composition.
      </p>

      <NavbarDropdownDemos />

      <h2 className="text-h3 font-demibold text-black mt-8">Full navbar</h2>
      <p className="text-xs text-black-75 -mt-6">
        Complete top navigation (Figma node 16008-10676). Composes
        `MenuRow` style top bar with `NavbarDropdown` overlays on
        Admin / Me / Help. Four states: Default (closed), Admin open,
        Me open, Help open. Click a secondary nav item to toggle its
        dropdown.
      </p>

      <NavbarInteractiveDemo />
    </div>
  )
}

function NavbarInteractiveDemo() {
  const [open, setOpen] = useState(null)

  const meLearning = (
    <NavbarDropdown.Section label="Learning" className="w-[302px]">
      <NavbarDropdownItem icon={<LearningPathIcon size={20} />}    label="My assigned learning" />
      <NavbarDropdownItem icon={<MyProgressIcon size={20} />}      label="My learning progress" />
      <NavbarDropdownItem icon={<AchievementIcon size={20} />}     label="My achievements" />
      <NavbarDropdownItem icon={<SaveIcon size={20} />}            label="My saved content" />
      <NavbarDropdownItem icon={<RecommendIcon size={20} />}       label="Recommended to me" />
      <NavbarDropdownItem icon={<RecentlyWatchedIcon size={20} />} label="Recently watched" />
      <NavbarDropdownItem icon={<ContentIcon size={20} />}         label="Challenges" notifications={1} />
      <NavbarDropdownItem icon={<ProgramIcon size={20} />}         label="My program" />
    </NavbarDropdown.Section>
  )
  const meRightColumn = (
    <div className="flex flex-col gap-[40px]">
      <NavbarDropdown.Section label="What’s new">
        <NavbarDropdownItem icon={<NotificationsIcon size={20} />} label="Notifications" notifications={1} />
        <NavbarDropdownItem icon={<FlagIcon size={20} />}          label="Announcements" />
      </NavbarDropdown.Section>
      <NavbarDropdown.Section label="Settings">
        <NavbarDropdownItem icon={<MySettingsIcon size={20} />} label="My settings" />
        <NavbarDropdownItem icon={<LogOutIcon size={20} />}     label="Log out" />
      </NavbarDropdown.Section>
    </div>
  )

  return (
    <div className="bg-black-5 rounded-[4px] -mx-[80px]">
      <Navbar
        primary={<NavBlock items={primaryNavItems} />}
        secondary={[
          { id: 'admin', label: 'Admin' },
          { id: 'me',    label: 'Me', notification: true },
          { id: 'help',  label: 'Help' },
        ]}
        dropdowns={{
          admin: (
            <NavbarDropdown title="Admin settings" headerGap={12}>
              <div className="flex flex-col w-[300px]">
                <NavbarDropdownItem icon={<InsightsIcon size={20} />}      label="Insights" />
                <NavbarDropdownItem icon={<ReportsIcon size={20} />}       label="My reports" />
                <NavbarDropdownItem icon={<GridIcon size={20} />}          label="Organisation" />
                <NavbarDropdownItem icon={<TeamIcon size={20} />}          label="Users" />
                <NavbarDropdownItem icon={<ExternalVideoIcon size={20} />} label="Content" />
                <NavbarDropdownItem icon={<AdminIcon size={20} />}         label="Alter company" />
                <NavbarDropdownItem icon={<DocumentIcon size={20} />}      label="Audit Logs" />
              </div>
            </NavbarDropdown>
          ),
          me: (
            <NavbarDropdown
              user={{ initials: 'SD', name: 'Shannon Davids', subtitle: 'SocialTalent - Product' }}
            >
              <div className="flex gap-[24px] items-start">
                {meLearning}
                {meRightColumn}
              </div>
            </NavbarDropdown>
          ),
          help: (
            <NavbarDropdown title="How can we help?" headerGap={12}>
              <div className="flex flex-col w-[300px]">
                <NavbarDropdownItem icon={<ReportIssueIcon size={20} />} label="Company admin support" />
                <NavbarDropdownItem icon={<HelpCentreIcon size={20} />}  label="SocialTalent help centre" />
              </div>
            </NavbarDropdown>
          ),
        }}
        dropdownClassName={{
          admin: 'right-0 top-[78px]',
          me:    'right-0 top-[78px]',
          help:  'right-0 top-[78px]',
        }}
        open={open}
        onOpenChange={setOpen}
      />
    </div>
  )
}

function NavbarDropdownDemos() {
  const meLearning = (
    <NavbarDropdown.Section label="Learning" className="w-[302px]">
      <NavbarDropdownItem icon={<LearningPathIcon size={20} />}    label="My assigned learning" />
      <NavbarDropdownItem icon={<MyProgressIcon size={20} />}      label="My learning progress" />
      <NavbarDropdownItem icon={<AchievementIcon size={20} />}     label="My achievements" />
      <NavbarDropdownItem icon={<SaveIcon size={20} />}            label="My saved content" />
      <NavbarDropdownItem icon={<RecommendIcon size={20} />}       label="Recommended to me" />
      <NavbarDropdownItem icon={<RecentlyWatchedIcon size={20} />} label="Recently watched" />
      <NavbarDropdownItem icon={<ContentIcon size={20} />}         label="Challenges" />
      <NavbarDropdownItem icon={<ProgramIcon size={20} />}         label="My program" />
    </NavbarDropdown.Section>
  )
  const meRightColumn = (
    <div className="flex flex-col gap-[40px]">
      <NavbarDropdown.Section label="What’s new">
        <NavbarDropdownItem icon={<NotificationsIcon size={20} />} label="Notifications" notifications={1} />
        <NavbarDropdownItem icon={<FlagIcon size={20} />}          label="Announcements" />
      </NavbarDropdown.Section>
      <NavbarDropdown.Section label="Settings">
        <NavbarDropdownItem icon={<MySettingsIcon size={20} />} label="My settings" />
        <NavbarDropdownItem icon={<LogOutIcon size={20} />}     label="Log out" />
      </NavbarDropdown.Section>
    </div>
  )

  return (
    <section className="flex flex-col gap-8">
      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Default — user header + 2-column body</p>
        <NavbarDropdown
          user={{ initials: 'SD', name: 'Shannon Davids', subtitle: 'SocialTalent - Product' }}
        >
          <div className="flex gap-[24px] items-start">
            {meLearning}
            {meRightColumn}
          </div>
        </NavbarDropdown>
      </div>

      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Switch account — user header + trailing CTA</p>
        <NavbarDropdown
          user={{ initials: 'SD', name: 'Shannon Davids', subtitle: 'SocialTalent - Product' }}
          cta={{ label: 'Switch account', icon: <AdminIcon size={12} /> }}
        >
          <div className="flex gap-[24px] items-start">
            {meLearning}
            {meRightColumn}
          </div>
        </NavbarDropdown>
      </div>

      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Admin dropdown — title header + stacked body</p>
        <NavbarDropdown title="Admin settings" headerGap={12}>
          <div className="flex flex-col w-[300px]">
            <NavbarDropdownItem icon={<InsightsIcon size={20} />}       label="Insights" />
            <NavbarDropdownItem icon={<ReportsIcon size={20} />}        label="My reports" />
            <NavbarDropdownItem icon={<GridIcon size={20} />}           label="Organisation" />
            <NavbarDropdownItem icon={<TeamIcon size={20} />}           label="Users" />
            <NavbarDropdownItem icon={<ExternalVideoIcon size={20} />}  label="Content" />
            <NavbarDropdownItem icon={<AdminIcon size={20} />}          label="Alter company" />
            <NavbarDropdownItem icon={<DocumentIcon size={20} />}       label="Audit Logs" />
          </div>
        </NavbarDropdown>
      </div>

      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Help — title header + stacked body</p>
        <NavbarDropdown title="How can we help?" headerGap={12}>
          <div className="flex flex-col w-[300px]">
            <NavbarDropdownItem icon={<ReportIssueIcon size={20} />} label="Company admin support" />
            <NavbarDropdownItem icon={<HelpCentreIcon size={20} />}  label="SocialTalent help centre" />
          </div>
        </NavbarDropdown>
      </div>
    </section>
  )
}

const primaryNavItems = [
  { id: 'home',     label: 'Home',     icon: <HomeIcon size={16} />,        current: true },
  { id: 'hire',     label: 'Hire',     icon: <UserIcon size={16} /> },
  { id: 'practice', label: 'Practice', icon: <AiPoweredIcon size={16} /> },
  { id: 'learn',    label: 'Learn',    icon: <AchievementIcon size={16} /> },
]

const secondaryNavItems = [
  { id: 'admin', label: 'Admin', showIcon: false, dropdown: true },
  { id: 'me',    label: 'Me',    showIcon: false, dropdown: true },
  { id: 'help',  label: 'Help',  showIcon: false, dropdown: true },
]

function MenuRowDemo() {
  return (
    <section className="flex flex-col gap-8">
      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Default — brand + primary + secondary</p>
        <div className="bg-white p-6 rounded-[4px] border border-black-10 overflow-x-auto">
          <MenuRow
            primary={<NavBlock items={primaryNavItems} />}
            secondary={<NavBlock variant="secondary" ariaLabel="Secondary" items={secondaryNavItems} />}
          />
        </div>
      </div>

      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Ask Cara — brand + primary + AskCara + secondary</p>
        <div className="bg-white p-6 rounded-[4px] border border-black-10 overflow-x-auto">
          <MenuRow
            primary={<NavBlock items={primaryNavItems} />}
            center={<AskCara src={caraImg} />}
            secondary={<NavBlock variant="secondary" ariaLabel="Secondary" items={secondaryNavItems} />}
          />
        </div>
      </div>

      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Cobranding — partner logo + caption in the brand slot</p>
        <div className="bg-white p-6 rounded-[4px] border border-black-10 overflow-x-auto">
          <MenuRow
            brand={
              <div className="flex flex-col">
                <EricssonSvg className="h-[40px] w-auto" />
                <span className="text-xxs font-medium text-black leading-[14px]">
                  On the SocialTalent platform
                </span>
              </div>
            }
            primary={<NavBlock items={primaryNavItems} />}
            secondary={<NavBlock variant="secondary" ariaLabel="Secondary" items={secondaryNavItems} />}
          />
        </div>
      </div>
    </section>
  )
}

function NavBlockDemo() {
  return (
    <section className="flex flex-col gap-8">
      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Primary (4 items, icons, 40px gap)</p>
        <div className="bg-white p-4 rounded-[4px] border border-black-10 w-fit">
          <NavBlock
            items={[
              { id: 'home',     label: 'Home',     icon: <HomeIcon size={16} />,        current: true },
              { id: 'hire',     label: 'Hire',     icon: <UserIcon size={16} /> },
              { id: 'practice', label: 'Practice', icon: <AiPoweredIcon size={16} /> },
              { id: 'learn',    label: 'Learn',    icon: <AchievementIcon size={16} /> },
            ]}
          />
        </div>
      </div>

      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Secondary (dropdowns, no icons, 12px gap)</p>
        <div className="bg-white p-4 rounded-[4px] border border-black-10 w-fit">
          <NavBlock
            variant="secondary"
            ariaLabel="Secondary"
            items={[
              { id: 'admin', label: 'Admin', showIcon: false, dropdown: true },
              { id: 'me',    label: 'Me',    showIcon: false, dropdown: true },
              { id: 'help',  label: 'Help',  showIcon: false, dropdown: true },
            ]}
          />
        </div>
      </div>

      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Learning only (3 items)</p>
        <div className="bg-white p-4 rounded-[4px] border border-black-10 w-fit">
          <NavBlock
            items={[
              { id: 'home',     label: 'Home',     icon: <HomeIcon size={16} />,        current: true },
              { id: 'explore',  label: 'Explore',  icon: <ExploreIcon size={16} /> },
              { id: 'practice', label: 'Practice', icon: <AiPoweredIcon size={16} /> },
            ]}
          />
        </div>
      </div>

      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Learning only + hire enabled (4 items)</p>
        <div className="bg-white p-4 rounded-[4px] border border-black-10 w-fit">
          <NavBlock
            items={[
              { id: 'home',     label: 'Home',     icon: <HomeIcon size={16} />,        current: true },
              { id: 'explore',  label: 'Explore',  icon: <ExploreIcon size={16} /> },
              { id: 'practice', label: 'Practice', icon: <AiPoweredIcon size={16} /> },
              { id: 'hire',     label: 'Hire',     icon: <UserIcon size={16} /> },
            ]}
          />
        </div>
      </div>
    </section>
  )
}

function HeaderBlocksTab() {
  return (
    <div className="flex flex-col gap-10">
      <h2 className="text-h3 font-demibold text-black">Weekly goal block</h2>
      <p className="text-xs text-black-75 -mt-6">
        411×65 frost pill (Figma node 1724-2915) showing weekly learning-
        goal progress. Emerald bar fills a pastel track with the current /
        target scale below, plus a trailing target glyph. Three Figma
        variants — Start, Ongoing, Complete — are produced by varying the
        `current` prop against `target`.
      </p>

      <section className="flex flex-col gap-4">
        <div>
          <p className="text-xs font-medium text-black-75 mb-2">Start (0 / 30 min)</p>
          <WeeklyGoalBlock current={0} target={30} />
        </div>
        <div>
          <p className="text-xs font-medium text-black-75 mb-2">Ongoing (15 / 30 min)</p>
          <WeeklyGoalBlock current={15} target={30} />
        </div>
        <div>
          <p className="text-xs font-medium text-black-75 mb-2">Complete (30 / 30 min)</p>
          <WeeklyGoalBlock current={30} target={30} />
        </div>
      </section>

      <h2 className="text-h3 font-demibold text-black mt-8">Weekly goal card</h2>
      <p className="text-xs text-black-75 -mt-6">
        Composite block (Figma node 1752-4608) stacking `WeeklyGoalBlock`
        with a two-up streak row (Current streak / Best streak). Both
        streak pills share the 411px column width with an 8px gap.
      </p>

      <WeeklyGoalCard
        current={15}
        target={30}
        currentStreak={2}
        bestStreak={5}
      />

      <h2 className="text-h3 font-demibold text-black mt-8">Filter dropdown</h2>
      <p className="text-xs text-black-75 -mt-6">
        200px header filter select (Figma node 15531-23102). Two modes:
        `type="single"` shows a dropdown of mutually-exclusive options
        (Range / Licence / Content / Achievements variants); `type="multi"`
        shows a searchable checklist with an overlay scrollbar (Core team
        / Region variants). Click outside to close.
      </p>

      <FilterDropdownDemos />

      <h2 className="text-h3 font-demibold text-black mt-8">Filter bar</h2>
      <p className="text-xs text-black-75 -mt-6">
        Header filter row (Figma node 16833-28563). 1216px bar with 56px
        left inset that hosts a gap-8 row of `FilterDropdown`s and a
        right-anchored Apply CTA. The Apply button is grey at rest and
        flips to emerald when `pending` (user has unapplied changes).
      </p>

      <FilterBarDemo />

      <h2 className="text-h3 font-demibold text-black mt-8">Page header</h2>
      <p className="text-xs text-black-75 -mt-6">
        Full page header card (Figma node 15183-10920). 1280px white
        rounded card that crowns every main page — composes an icon +
        title + description column with an optional right-side slot
        (ViewByToggle, FilterDropdown, SearchLearningBlock, CTA,
        WeeklyGoalCard, stat pills) and an optional full-width
        `bottom` slot (FilterBar, ContentFilter). All 11 Figma
        variants are reachable via composition.
      </p>

      <PageHeaderDemos />
    </div>
  )
}

function PillStat({ icon, value, label }) {
  return (
    <div className="bg-pear rounded-[10px] p-[12px] flex flex-col items-center gap-[12px] shrink-0">
      <div className="bg-white h-[40px] rounded-[2px] px-[9px] flex items-center justify-center gap-[6px]">
        {icon && <span className="shrink-0 size-[20px] flex items-center justify-center text-black">{icon}</span>}
        <span className="text-accent font-demibold text-black leading-[20px] whitespace-nowrap">{value}</span>
      </div>
      <span className="text-xs font-medium text-black leading-[14px] whitespace-nowrap">{label}</span>
    </div>
  )
}

function StreakStat({ current, best }) {
  return (
    <div className="bg-pear rounded-[10px] p-[12px] flex flex-col items-center gap-[12px] shrink-0">
      <div className="flex gap-[12px]">
        <div className="bg-white h-[40px] rounded-[2px] px-[9px] flex items-center justify-center">
          <span className="text-accent font-demibold text-black leading-[20px] whitespace-nowrap">Current {current}</span>
        </div>
        <div className="bg-white h-[40px] rounded-[2px] px-[9px] flex items-center justify-center">
          <span className="text-accent font-demibold text-black leading-[20px] whitespace-nowrap">Best {best}</span>
        </div>
      </div>
      <span className="text-xs font-medium text-black leading-[14px] whitespace-nowrap">Streaks</span>
    </div>
  )
}

// Self-contained stateful FilterBar for the Insights / Insights
// learning page-header variants. Each instance manages its own
// filter values, committed snapshot and loading flag so the Apply /
// Clear action flow is fully functional inside the card.
function InsightsFilterBar() {
  const defaults = { range: 'last-90', licence: 'all', regions: [], teams: [] }
  const [range, setRange] = useState(defaults.range)
  const [licence, setLicence] = useState(defaults.licence)
  const [regions, setRegions] = useState(defaults.regions)
  const [teams, setTeams] = useState(defaults.teams)
  const [committed, setCommitted] = useState(null)
  const [loading, setLoading] = useState(false)

  const same = (a, b) => (
    a.range === b.range
    && a.licence === b.licence
    && a.regions.join('|') === b.regions.join('|')
    && a.teams.join('|') === b.teams.join('|')
  )
  const isDefault = (v) => same(v, defaults)
  const current = { range, licence, regions, teams }

  let flowState = 'none'
  if (loading) flowState = 'loading'
  else if (committed) flowState = same(current, committed) ? 'clear' : 'apply-and-clear'
  else if (!isDefault(current)) flowState = 'apply'

  const handleApply = () => {
    setLoading(true)
    setTimeout(() => { setCommitted(current); setLoading(false) }, 800)
  }
  const handleClear = () => {
    setRange(defaults.range)
    setLicence(defaults.licence)
    setRegions(defaults.regions)
    setTeams(defaults.teams)
    setCommitted(null)
  }

  return (
    <FilterBar
      width="100%"
      state={flowState}
      onApply={handleApply}
      onClear={handleClear}
    >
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
      <FilterDropdown
        options={[
          { value: 'all',         label: 'All licences' },
          { value: 'recruiter',   label: 'Recruiter' },
          { value: 'interviewer', label: 'Interviewer' },
        ]}
        value={licence}
        onChange={setLicence}
      />
      <FilterDropdown
        type="multi"
        label="Region"
        options={['Albania', 'Belgium', 'Canada', 'Denmark']}
        value={regions}
        onChange={setRegions}
      />
      <FilterDropdown
        type="multi"
        label="Team"
        options={['Legal Eagles', 'HR Heroes', 'Finance Wizards']}
        value={teams}
        onChange={setTeams}
      />
    </FilterBar>
  )
}

function PageHeaderDemos() {
  const [viewBy, setViewBy] = useState('Hire')
  const [viewByLH, setViewByLH] = useState('Learn')
  const [interviewRange, setInterviewRange] = useState('last-90')
  const [contentType, setContentType] = useState('Learning paths')
  const [contentRange, setContentRange] = useState('recently-watched')
  const [achievementFilter, setAchievementFilter] = useState('all')
  const [search, setSearch] = useState('')

  // PageHeader cards live on pages with a frost background —
  // wrapping each variant in a frost panel mirrors how it'll look
  // in production.
  const variantWrapper = 'bg-frost p-6 rounded-[8px]'

  return (
    <section className="flex flex-col gap-10">

      {/* 1. Insights */}
      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Insights</p>
        <div className={variantWrapper}>
          <PageHeader
            icon={<InsightsIcon size={32} />}
            title="Welcome back Anna, here’s your company insights"
            description="From 01 Aug 2025 to 01 Nov 2025"
            right={
              <ViewByToggle options={['Learn', 'Hire']} value={viewBy} onChange={setViewBy} />
            }
            bottom={<InsightsFilterBar />}
          />
        </div>
      </div>

      {/* 2. Interview user */}
      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Interview user</p>
        <div className={variantWrapper}>
          <PageHeader
            icon={<InsightsIcon size={32} />}
            title="Marissa, here’s your interview insights"
            description="From 01 Aug 2025 to 01 Nov 2025"
            right={
              <FilterDropdown
                options={[
                  { value: 'last-7',  label: 'Last 7 days' },
                  { value: 'last-30', label: 'Last 30 days' },
                  { value: 'last-90', label: 'Last 90 days' },
                ]}
                value={interviewRange}
                onChange={setInterviewRange}
              />
            }
          />
        </div>
      </div>

      {/* 3. Hire */}
      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Hire</p>
        <div className={variantWrapper}>
          <PageHeader
            icon={<AiPoweredIcon size={32} />}
            title="Hire"
            description="Get ready to run better interviews. Use our hiring tool to prepare your questions, build a structured rubric, and launch the Interview assistant—everything you need to hire with confidence."
            right={
              <Button iconRight={<AddIcon size={16} />}>New role</Button>
            }
          />
        </div>
      </div>

      {/* 4. Practice */}
      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Practice</p>
        <div className={variantWrapper}>
          <PageHeader
            icon={<AiPoweredIcon size={32} />}
            title="Practice"
            description="Practice with Cara and you’ll become a hiring expert! From identifying your team’s needs to making confident, data-driven hiring decisions, you’ll master the skills to hire smarter and faster."
          />
        </div>
      </div>

      {/* 5. Learn */}
      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Learn</p>
        <div className={variantWrapper}>
          <PageHeader
            icon={<AchievementIcon size={32} />}
            title="Learn"
            description="Discover essential content that will sharpen your hiring expertise. Start learning now and elevate your hiring skills!"
            right={
              <SearchLearningBlock
                value={search}
                onChange={setSearch}
                onClear={() => setSearch('')}
                placeholder="Search for content"
              />
            }
          />
        </div>
      </div>

      {/* 6. Learn no search */}
      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Learn no search</p>
        <div className={variantWrapper}>
          <PageHeader
            icon={<AchievementIcon size={32} />}
            title="Learn"
            description="Discover essential content that will sharpen your hiring expertise. Start learning now and elevate your hiring skills!"
          />
        </div>
      </div>

      {/* 7. Insights learning (with filter bar) */}
      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Insights learning</p>
        <div className={variantWrapper}>
          <PageHeader
            icon={<InsightsIcon size={32} />}
            title="Welcome back Anna, here’s your company insights"
            description="From 01 Aug 2025 to 01 Nov 2025"
            right={
              <ViewByToggle options={['Learn', 'Hire']} value={viewByLH} onChange={setViewByLH} />
            }
            bottom={<InsightsFilterBar />}
          />
        </div>
      </div>

      {/* 8. My progress */}
      <div>
        <p className="text-xs font-medium text-black-75 mb-2">My progress</p>
        <div className={variantWrapper}>
          <PageHeader
            avatar={<Avatar variant="my-progress" initials="SD" />}
            title="Shannon Davids"
            subtitle="Employees"
            cta={
              <Button size="small" variant="secondary" alt iconRight={<ArrowRightIcon size={12} />}>
                My settings
              </Button>
            }
            right={<WeeklyGoalCard current={0} target={30} currentStreak={2} bestStreak={5} />}
          />
        </div>
      </div>

      {/* 9. My progress streaks */}
      <div>
        <p className="text-xs font-medium text-black-75 mb-2">My progress streaks</p>
        <div className={variantWrapper}>
          <PageHeader
            avatar={<Avatar variant="my-progress" initials="SD" />}
            title="Shannon Davids"
            subtitle="Employees"
            cta={
              <Button size="small" variant="secondary" alt iconRight={<ArrowRightIcon size={12} />}>
                My settings
              </Button>
            }
            right={
              <div className="flex flex-col gap-[8px] items-end">
                <div className="flex gap-[12px]">
                  <PillStat icon={<MissionBadgeIcon size={20} />} value="47" label="Badges" />
                  <PillStat icon={<GoalIcon size={20} />}         value="28" label="Goals" />
                  <StreakStat current={2} best={12} />
                </div>
                <a href="#" className="text-xxs font-regular text-link leading-[14px] underline">More Info</a>
              </div>
            }
          />
        </div>
      </div>

      {/* 10. My content */}
      <div>
        <p className="text-xs font-medium text-black-75 mb-2">My content</p>
        <div className={variantWrapper}>
          <PageHeader
            icon={<UserIcon size={32} />}
            title="My content"
            description="Your recently watched, saved, and recommended content."
            right={
              <FilterDropdown
                options={[
                  { value: 'recently-watched',  label: 'Recently watched' },
                  { value: 'saved',             label: 'Saved' },
                  { value: 'recommended',       label: 'Recommended to me' },
                ]}
                value={contentRange}
                onChange={setContentRange}
              />
            }
            bottom={
              <ContentFilter value={contentType} onChange={setContentType} />
            }
          />
        </div>
      </div>

      {/* 11. My achievements */}
      <div>
        <p className="text-xs font-medium text-black-75 mb-2">My achievements</p>
        <div className={variantWrapper}>
          <PageHeader
            icon={<AchievementIcon size={32} />}
            title="My achievements"
            description="Your certificates and badges from completed learning paths and missions."
            right={
              <FilterDropdown
                options={[
                  { value: 'all',           label: 'All' },
                  { value: 'certificates',  label: 'Certificates' },
                  { value: 'badges',        label: 'Badges' },
                ]}
                value={achievementFilter}
                onChange={setAchievementFilter}
              />
            }
          />
        </div>
      </div>
    </section>
  )
}

function FilterBarDemo() {
  const defaults = { range: 'last-90', licence: 'all', regions: [], teams: [] }
  const [range, setRange] = useState(defaults.range)
  const [licence, setLicence] = useState(defaults.licence)
  const [regions, setRegions] = useState(defaults.regions)
  const [teams, setTeams] = useState(defaults.teams)
  // `committed` is the last-applied snapshot. `null` means "never applied".
  const [committed, setCommitted] = useState(null)
  const [loading, setLoading] = useState(false)

  const same = (a, b) => (
    a.range === b.range
    && a.licence === b.licence
    && a.regions.join('|') === b.regions.join('|')
    && a.teams.join('|') === b.teams.join('|')
  )
  const isDefault = (v) => same(v, defaults)
  const current = { range, licence, regions, teams }

  // Derive the action-flow state.
  let flowState = 'none'
  if (loading) {
    flowState = 'loading'
  } else if (committed) {
    // Filters have been applied at least once.
    flowState = same(current, committed) ? 'clear' : 'apply-and-clear'
  } else if (!isDefault(current)) {
    // No prior commit but user has diverged from defaults → Apply only.
    flowState = 'apply'
  }

  const handleApply = () => {
    setLoading(true)
    // Fake latency so the LoadSpinner state is visible in the showcase.
    setTimeout(() => {
      setCommitted(current)
      setLoading(false)
    }, 800)
  }

  const handleClear = () => {
    setRange(defaults.range)
    setLicence(defaults.licence)
    setRegions(defaults.regions)
    setTeams(defaults.teams)
    setCommitted(null)
  }

  return (
    <div className="overflow-x-auto">
      <FilterBar
        state={flowState}
        onApply={handleApply}
        onClear={handleClear}
      >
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
        <FilterDropdown
          options={[
            { value: 'all',         label: 'All licences' },
            { value: 'recruiter',   label: 'Recruiter' },
            { value: 'interviewer', label: 'Interviewer' },
          ]}
          value={licence}
          onChange={setLicence}
        />
        <FilterDropdown
          type="multi"
          label="Region"
          options={['Albania', 'Belgium', 'Canada', 'Denmark', 'Egypt', 'Finland', 'Germany', 'Hungary', 'India', 'Japan']}
          value={regions}
          onChange={setRegions}
        />
        <FilterDropdown
          type="multi"
          label="Team"
          options={['Legal Eagles', 'HR Heroes', 'Finance Wizards', 'Marketing Mavericks', 'Diversity Champions', 'Recruitment Rangers']}
          value={teams}
          onChange={setTeams}
        />
      </FilterBar>
    </div>
  )
}

function FilterDropdownDemos() {
  const [range, setRange] = useState('last-90')
  const [licence, setLicence] = useState('all')
  const [teams, setTeams] = useState([])
  const [regions, setRegions] = useState([])

  return (
    <section className="flex flex-wrap items-start gap-8">
      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Range (single)</p>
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
      </div>

      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Licence type (single)</p>
        <FilterDropdown
          options={[
            { value: 'all',         label: 'All licences' },
            { value: 'recruiter',   label: 'Recruiter' },
            { value: 'interviewer', label: 'Interviewer' },
          ]}
          value={licence}
          onChange={setLicence}
        />
      </div>

      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Core team (multi)</p>
        <FilterDropdown
          type="multi"
          label="Team"
          options={[
            'Legal Eagles', 'HR Heroes', 'Finance Wizards', 'Marketing Mavericks',
            'Diversity Champions', 'Recruitment Rangers', 'Performance Pioneers',
            'Tactical Innovators', 'Visionary Planners', 'Insight Architects',
            'Strategic Navigators', 'Future Thinkers', 'Dynamic Strategists',
            'Creative Analysts', 'Proactive Strategists',
          ]}
          value={teams}
          onChange={setTeams}
        />
      </div>

      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Region (multi)</p>
        <FilterDropdown
          type="multi"
          label="Region"
          options={[
            'Albania', 'Belgium', 'Canada', 'Denmark', 'Egypt', 'Finland',
            'Germany', 'Hungary', 'India', 'Japan', 'Kenya', 'Latvia',
            'Mexico', 'Norway', 'Oman',
          ]}
          value={regions}
          onChange={setRegions}
        />
      </div>
    </section>
  )
}

function LoginOnboardingTab() {
  return (
    <div className="flex flex-col gap-10">
      <h2 className="text-h3 font-demibold text-black">Onboarding background</h2>
      <p className="text-xs text-black-75 -mt-6">
        Animated gradient backdrop (Figma node 1435-21389). A full-bleed
        `gradient-8` panel whose fill direction rotates slowly so the
        four Figma frames (Rectangle 1557–1560) blend into a continuous
        "breathing" motion. Used on login, sign-up, and onboarding pages.
        Pass the page body as children; use `className` to size (e.g.
        `min-h-screen`, fixed dimensions, etc.).
      </p>

      <OnboardingBackground className="w-full h-[480px] rounded-[12px] border border-black-10" />

      <h2 className="text-h3 font-demibold text-black mt-8">Login footer</h2>
      <p className="text-xs text-black-75 -mt-6">
        Copyright footer for login / onboarding pages (Figma node
        4953-8620). 160px `LogoHorizontal` stacked above a 12px Medium
        copyright line. Current year is auto-injected at runtime.
      </p>

      <LoginFooter />

      <h2 className="text-h3 font-demibold text-black mt-8">Language selector</h2>
      <p className="text-xs text-black-75 -mt-6">
        Language picker for login / onboarding pages (Figma node
        5755-26562). Composes `LanguagesIcon` (32px) + a 298px
        single-select `FilterDropdown` with a 274px scrollable panel.
        Default list covers the 9 languages shipped in Figma.
      </p>

      <LanguageSelectorDemo />

      <h2 className="text-h3 font-demibold text-black mt-8">Login / signup panel</h2>
      <p className="text-xs text-black-75 -mt-6">
        Marketing panel (Figma node 5755-26317) that sits on the right
        side of the login / sign-up split layout. 817×900 slot-based
        shell composing `OnboardingBackground` + heading (or co-brand
        logo + subtitle + description) + `LanguageSelector` + optional
        App Store / Google Play download row.
      </p>

      <LoginSignupPanelDemos />

      <h2 className="text-h3 font-demibold text-black mt-8">Free-trial block</h2>
      <p className="text-xs text-black-75 -mt-6">
        Selectable learning-path card (Figma node 1678-9776) used on
        the free-trial signup flow. 628px white card with a full-bleed
        header image, `ContentMetaRow` meta strip, title + description,
        presenter row (`PresenterImageCircle`), and a big `RadioButton`
        selector. Selected state adds an emerald border.
      </p>

      <FreeTrialBlockDemo />
    </div>
  )
}

function FreeTrialBlockDemo() {
  const [pick, setPick] = useState('inclusive')
  return (
    <section className="flex flex-col gap-6 items-start">
      <FreeTrialBlock
        image={debbieImg}
        imageAlt="Debbie Danon"
        title="Licensed Inclusive Leader"
        duration="28 mins"
        count={1}
        description="Teams will perform at their best when they feel included and empowered at work. In this learning path, discover the keys to allyship and the language of inclusion. Learn how to discuss mental health with your team, the importance of adjusting your style to reflect need, and other tools for becoming a truly inclusion-focused leader."
        presenter={{ name: 'Cobih Obih', photo: caraImg }}
        selected={pick === 'inclusive'}
        onSelect={() => setPick('inclusive')}
      />
      <FreeTrialBlock
        image={aimeeImg}
        imageAlt="Aimee Bateman"
        title="Interview Like a Pro"
        duration="35 mins"
        count={2}
        description="Master the art of structured interviews — from rubric design to live Q&A. Learn how to probe candidate responses, manage bias, and commit to decisions you can defend."
        presenter={{ name: 'Ed Nathanson', photo: edImg }}
        selected={pick === 'interview'}
        onSelect={() => setPick('interview')}
      />
    </section>
  )
}

function LanguageSelectorDemo() {
  const [lang, setLang] = useState('en-us')
  return <LanguageSelector value={lang} onChange={setLang} />
}

function LoginSignupPanelDemos() {
  const [langA, setLangA] = useState('en-us')
  const [langB, setLangB] = useState('en-us')
  return (
    <section className="flex flex-col gap-8">
      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Normal — heading + language + app badges</p>
        <LoginSignupPanel
          heading="Enabling hiring excellence!"
          language={<LanguageSelector value={langA} onChange={setLangA} />}
        />
      </div>

      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Co-brand (Accenture) — logo + subtitle + description</p>
        <LoginSignupPanel
          brand={<AccentureSvg width={302} className="h-[83px]" />}
          brandSubtitle="On the SocialTalent platform"
          description="Welcome to our interview training program! Throughout this training, we'll equip you with essential techniques and valuable insights to boost your interview skills and confidence. Let's embrace challenges and make your interview experiences."
          language={<LanguageSelector value={langB} onChange={setLangB} />}
        />
      </div>

      <div>
        <p className="text-xs font-medium text-black-75 mb-2">Normal without app badges</p>
        <LoginSignupPanel
          heading="Enabling hiring excellence!"
          language={<LanguageSelector value={langA} onChange={setLangA} />}
          showAppBadges={false}
        />
      </div>
    </section>
  )
}

function HomePageTab() {
  const videoMeta = <ContentMetaRow size="compact" type="learning-path" duration="1 hr 35 mins" badge="ai" activities="Activities" />
  const practiceMeta = <ContentMetaRow size="compact" type="practice" duration="10 mins" />

  return (
    <div className="flex flex-col gap-10">
      <h2 className="text-h3 font-demibold text-black">Home greeting header</h2>
      <p className="text-xs text-black-75 -mt-6">
        Home-page greeting header (Figma node 15699-3762). Stacks a 12px
        Medium date caption above a 40px DemiBold greeting + trailing smile
        icon. The greeting auto-derives from the current hour (Morning
        05:01–12:00 · Afternoon 12:01–21:00 · Night 21:01–05:00), and the
        date auto-formats as "Weekday DD Month". Override either by passing
        explicit `greeting` / `date` props.
      </p>

      <section className="flex flex-col gap-8 p-[40px] rounded-[20px] bg-frost">
        <div>
          <p className="text-xs font-medium text-black-75 mb-2">Auto (uses current time)</p>
          <HomeGreeting name="Marissa" />
        </div>

        <div>
          <p className="text-xs font-medium text-black-75 mb-2">Compact meta row — Learning path (home-page block)</p>
          <ContentMetaRow
            size="compact"
            type="learning-path"
            duration="1 hr 35 mins"
            badge="ai"
            activities="Activities"
          />
        </div>

        <div>
          <p className="text-xs font-medium text-black-75 mb-2">Compact meta row — Practice</p>
          <ContentMetaRow size="compact" type="practice" duration="10 mins" />
        </div>

        <div>
          <p className="text-xs font-medium text-black-75 mb-2">Forced morning</p>
          <HomeGreeting name="Marissa" timeOfDay="morning" />
        </div>

        <div>
          <p className="text-xs font-medium text-black-75 mb-2">Forced afternoon</p>
          <HomeGreeting name="Marissa" timeOfDay="afternoon" />
        </div>

        <div>
          <p className="text-xs font-medium text-black-75 mb-2">Forced night</p>
          <HomeGreeting name="Marissa" timeOfDay="night" />
        </div>
      </section>

      <h2 className="text-h3 font-demibold text-black pt-4">Home block</h2>
      <p className="text-xs text-black-75 -mt-6">
        564px home-page content widget (Figma node 15698-24647 "RolesBlock").
        Four types × two colours. Hover any card to reveal the View/Prepare
        CTA + Remove button — the Remove button reuses `IconActionButton`
        (small) with an X icon and the "Remove" tooltip. Media variants
        compose `ContentMetaRow size="compact"`.
      </p>

      <section className="grid grid-cols-2 gap-[16px] max-w-[1160px]">
        {/* Notification — green / grey × default / hover demo (hover lives on the card) */}
        <HomeBlock
          type="notification"
          colour="green"
          title="Feedback"
          description="Cara have some important feedback for you"
          ctaLabel="View"
          onCta={() => {}}
          onRemove={() => {}}
        />
        <HomeBlock
          type="notification"
          colour="grey"
          title="Feedback"
          description="Cara have some important feedback for you"
          ctaLabel="View"
          onCta={() => {}}
          onRemove={() => {}}
        />

        {/* Interview */}
        <HomeBlock
          type="interview"
          colour="green"
          name="Amanda Collins"
          role="Product owner"
          meta={['Round 2', '23 Feb 2026', '10.15 am']}
          ctaLabel="Prepare"
          onCta={() => {}}
          onRemove={() => {}}
        />
        <HomeBlock
          type="interview"
          colour="grey"
          name="Amanda Collins"
          role="Product owner"
          meta={['Round 2', '23 Feb 2026', '10.15 am']}
          ctaLabel="Prepare"
          onCta={() => {}}
          onRemove={() => {}}
        />

        {/* Media — Video */}
        <HomeBlock
          type="media"
          colour="green"
          thumbnail={edImg}
          thumbnailAlt="Ed Nathanson"
          title="How to Hire for Senior Leadership Positions as a Hiring Manager"
          meta={videoMeta}
          ctaLabel="View"
          onCta={() => {}}
          onRemove={() => {}}
        />
        <HomeBlock
          type="media"
          colour="grey"
          thumbnail={edImg}
          thumbnailAlt="Ed Nathanson"
          title="How to Hire for Senior Leadership Positions as a Hiring Manager"
          meta={videoMeta}
          ctaLabel="View"
          onCta={() => {}}
          onRemove={() => {}}
        />

        {/* Media — Activity (Practice meta) */}
        <HomeBlock
          type="media"
          colour="green"
          thumbnail={debbieImg}
          thumbnailAlt="Debbie Danon"
          title="Using hiring criteria to write interview questions"
          meta={practiceMeta}
          ctaLabel="View"
          onCta={() => {}}
          onRemove={() => {}}
        />
        <HomeBlock
          type="media"
          colour="grey"
          thumbnail={debbieImg}
          thumbnailAlt="Debbie Danon"
          title="Using hiring criteria to write interview questions"
          meta={practiceMeta}
          ctaLabel="View"
          onCta={() => {}}
          onRemove={() => {}}
        />

        {/* Empty state */}
        <HomeBlock type="empty" colour="green" emptyLabel="Text goes here" />
      </section>

      <h2 className="text-h3 font-demibold text-black pt-4">Interview metrics block</h2>
      <p className="text-xs text-black-75 -mt-6">
        Horizontal three-up metrics row (Figma node 15744-3032). Three sizes
        — small / long / roles — each composing three `PerformanceCard`
        instances. Hover any info icon to see its tooltip (native
        PerformanceCard behaviour, no extra state).
      </p>

      <section className="flex flex-col gap-[40px] bg-frost rounded-[20px] p-[40px]">
        <div>
          <p className="text-xs font-medium text-black-75 mb-2">Small — 564px, 180px percent cards</p>
          <InterviewMetricsBlock
            size="small"
            items={[
              { progress: 84, label: 'Your average hiring plan coverage rate.', tooltip: '% of interviews where you followed the plan' },
              { progress: 0.2, label: 'Your interviews with risky behaviours.', tooltip: '% of interviews where you displayed risky behaviours or asked risky questions', tone: 'negative' },
              { progress: 52, label: 'Your average candidate talk ratio.', tooltip: '% of time the candidate was speaking during an interview' },
            ]}
          />
        </div>

        <div>
          <p className="text-xs font-medium text-black-75 mb-2">Long — 768px, 240px percent cards</p>
          <InterviewMetricsBlock
            size="long"
            items={[
              { progress: 84, label: 'Your average hiring plan coverage rate.', tooltip: '% of interviews where you followed the plan' },
              { progress: 0.2, label: 'Your interviews with risky behaviours.', tooltip: '% of interviews where you displayed risky behaviours or asked risky questions', tone: 'negative' },
              { progress: 52, label: 'Your average candidate talk ratio.', tooltip: '% of time the candidate was speaking during an interview' },
            ]}
          />
        </div>

        <div>
          <p className="text-xs font-medium text-black-75 mb-2">Small roles — 564px, 180px count cards</p>
          <InterviewMetricsBlock
            size="roles"
            items={[
              { count: 24, label: 'Roles owned by you.', tooltip: 'These are roles that you have either created or been assigned as the owner.' },
              { count: 24, label: 'Roles with interviews assigned to you.', tooltip: 'These are roles that you have been assigned to conduct one or more interview round.' },
              { count: '21/36', label: 'Roles that have undergone one or more interviews', tooltip: 'The number of roles that you have access to where one or more candidates have had at least one interview.' },
            ]}
          />
        </div>
      </section>

      <h2 className="text-h3 font-demibold text-black pt-4">Hiring block (home-page section shell)</h2>
      <p className="text-xs text-black-75 -mt-6">
        628px titled white card (Figma node 15698-24682 "Hiring blocs") that
        holds any combination of home-page content via slots. Figma's Type ×
        Status × Scroll matrix is produced entirely by composition — no
        monolithic variant enum. Set `maxHeight` to enable the overlay
        Scrollbar. Use `HiringBlock.List` to wrap a stack of rows with the
        Figma 8px gap (Upcoming interviews / Newest content / Activities /
        Catch up). Use `HiringBlock.SubSection` for labelled sub-sections.
      </p>

      {(() => {
        const upcomingInterviews = [
          { name: 'Jessica Taylor',  role: 'Project Coordinator',    meta: ['Round 3', 'March 15, 2026', '9:30 AM'] },
          { name: 'Amanda Collins',  role: 'Team Leader',            meta: ['Round 1', 'April 10, 2026', '2:00 PM'] },
          { name: 'Samantha Lee',    role: 'Operations Manager',     meta: ['Round 4', 'May 30, 2026', '11:45 AM'] },
          { name: 'Sondra Ewans',    role: 'Development Supervisor', meta: ['Round 2', 'June 5, 2026', '3:15 PM'] },
          { name: 'Alex Chen',       role: 'Product Designer',       meta: ['Round 1', 'June 7, 2026', '9:00 AM'] },
          { name: 'Priya Raman',     role: 'Engineering Manager',    meta: ['Round 2', 'June 10, 2026', '1:30 PM'] },
        ]

        const notificationRows = (
          <>
            <HomeBlock
              type="notification" colour="green"
              title="Your interview with Adam Prottel"
              description="Cara have some important feedback for you."
              ctaLabel="View" onCta={() => {}} onRemove={() => {}}
            />
            <HomeBlock
              type="notification" colour="grey"
              title="Positive interviewing trend"
              description="Your performance has gently gone down, check the latest feedback to improve your strenght."
              ctaLabel="View" onCta={() => {}} onRemove={() => {}}
            />
          </>
        )

        const catchUpRows = (
          <>
            <HomeBlock type="notification" colour="green" title="Marketing Specialist" description="Interviews completed, read Christina by Alex Thompson."       ctaLabel="View" onCta={() => {}} onRemove={() => {}} />
            <HomeBlock type="notification" colour="grey"  title="Sales rep"             description="You have been assigned to HR for the Sales rep role by Rachel Miller."    ctaLabel="View" onCta={() => {}} onRemove={() => {}} />
            <HomeBlock type="notification" colour="green" title="Product marketing manager" description="You have been assigned as Hiring manager."                ctaLabel="View" onCta={() => {}} onRemove={() => {}} />
            <HomeBlock type="notification" colour="grey"  title="Product marketing manager" description="Cara has generated a hiring plan for you to review and feedback."    ctaLabel="View" onCta={() => {}} onRemove={() => {}} />
          </>
        )

        const metricsStart = (
          <InterviewMetricsBlock size="small" items={[
            { progress: 0, label: 'Your average hiring plan coverage rate.', tooltip: '% of interviews where you followed the plan' },
            { progress: 0, label: 'Your interviews with risky behaviours.',  tooltip: '% of interviews with risky behaviours', tone: 'negative' },
            { progress: 0, label: 'Your average candidate talk ratio.',      tooltip: '% of time the candidate was speaking' },
          ]} />
        )

        const metricsActive = (
          <InterviewMetricsBlock size="small" items={[
            { progress: 84,  label: 'Your average hiring plan coverage rate.', tooltip: '% of interviews where you followed the plan' },
            { progress: 0.2, label: 'Your interviews with risky behaviours.',  tooltip: '% of interviews with risky behaviours', tone: 'negative' },
            { progress: 52,  label: 'Your average candidate talk ratio.',      tooltip: '% of time the candidate was speaking' },
          ]} />
        )

        const rolesMetrics = (
          <InterviewMetricsBlock size="roles" items={[
            { count: 24,     label: 'Roles owned by you.' },
            { count: 24,     label: 'Roles with interviews assigned to you.' },
            { count: '21/36', label: 'Roles that have undergone one or more interviews' },
          ]} />
        )

        const StageLabel = ({ children }) => (
          <p className="text-xs font-medium text-black-75 mb-3">{children}</p>
        )

        const StageGroup = ({ title, children }) => (
          <div className="flex flex-col gap-[16px] w-full items-start">
            <h3 className="text-h4 font-demibold text-black">{title}</h3>
            <div className="flex flex-wrap gap-[32px]">{children}</div>
          </div>
        )

        return (
          <section className="flex flex-col gap-[48px] bg-frost rounded-[20px] p-[40px] items-start">

            {/* ─────────── Latest notifications ─────────── */}
            <StageGroup title="Latest notifications">
              <div>
                <StageLabel>Start</StageLabel>
                <HiringBlock icon={<NotificationsIcon size={24} />} title="Your interview performance" onViewAll={() => {}}>
                  {metricsStart}
                  <HiringBlock.SubSection title="Interview performance feedback">
                    <HomeBlock type="empty" emptyIcon={<InterviewingIcon size={20} />} emptyLabel="No interview feedback." />
                  </HiringBlock.SubSection>
                </HiringBlock>
              </div>
              <div>
                <StageLabel>Active</StageLabel>
                <HiringBlock icon={<NotificationsIcon size={24} />} title="Your interview performance" onViewAll={() => {}}>
                  {metricsActive}
                  <HiringBlock.SubSection title="Interview performance feedback">
                    <HiringBlock.List>{notificationRows}</HiringBlock.List>
                  </HiringBlock.SubSection>
                </HiringBlock>
              </div>
            </StageGroup>

            {/* ─────────── Upcoming interviews ─────────── */}
            <StageGroup title="Upcoming interviews">
              <div>
                <StageLabel>Start</StageLabel>
                <HiringBlock icon={<CalenderIcon size={24} />} title="Upcoming interviews" onViewAll={() => {}}>
                  <HomeBlock type="empty" emptyIcon={<InterviewingIcon size={20} />} emptyLabel="No interviews scheduled." />
                </HiringBlock>
              </div>
              <div>
                <StageLabel>Active</StageLabel>
                <HiringBlock icon={<CalenderIcon size={24} />} title="Upcoming interviews" onViewAll={() => {}}>
                  <HiringBlock.List>
                    {upcomingInterviews.slice(0, 4).map((iv, i) => (
                      <HomeBlock key={i} type="interview" colour={i % 2 === 0 ? 'green' : 'grey'}
                        name={iv.name} role={iv.role} meta={iv.meta}
                        ctaLabel="Prepare" onCta={() => {}} />
                    ))}
                  </HiringBlock.List>
                </HiringBlock>
              </div>
              <div>
                <StageLabel>Active + Scroll</StageLabel>
                <HiringBlock icon={<CalenderIcon size={24} />} title="Upcoming interviews" onViewAll={() => {}}>
                  <HiringBlock.List maxHeight={330}>
                    {upcomingInterviews.map((iv, i) => (
                      <HomeBlock key={i} type="interview" colour={i % 2 === 0 ? 'green' : 'grey'}
                        name={iv.name} role={iv.role} meta={iv.meta}
                        ctaLabel="Prepare" onCta={() => {}} />
                    ))}
                  </HiringBlock.List>
                </HiringBlock>
              </div>
            </StageGroup>

            {/* ─────────── Your open roles + Catch up ─────────── */}
            <StageGroup title="Catch up (with Your open roles metrics)">
              <div>
                <StageLabel>Start</StageLabel>
                <HiringBlock icon={<StarIcon size={24} />} title="Your open roles" onViewAll={() => {}}>
                  {rolesMetrics}
                  <HiringBlock.SubSection title="Catch up">
                    <HomeBlock type="empty" emptyLabel="You are all caught up." />
                  </HiringBlock.SubSection>
                </HiringBlock>
              </div>
              <div>
                <StageLabel>Active</StageLabel>
                <HiringBlock icon={<StarIcon size={24} />} title="Your open roles" onViewAll={() => {}}>
                  {rolesMetrics}
                  <HiringBlock.SubSection title="Catch up">
                    <HiringBlock.List>{catchUpRows}</HiringBlock.List>
                  </HiringBlock.SubSection>
                </HiringBlock>
              </div>
              <div>
                <StageLabel>Active + Scroll</StageLabel>
                <HiringBlock icon={<StarIcon size={24} />} title="Your open roles" onViewAll={() => {}}>
                  {rolesMetrics}
                  <HiringBlock.SubSection title="Catch up">
                    <HiringBlock.List maxHeight={250}>
                      {catchUpRows}
                      {catchUpRows}
                    </HiringBlock.List>
                  </HiringBlock.SubSection>
                </HiringBlock>
              </div>
            </StageGroup>

            {/* ─────────── Newest released content ─────────── */}
            <StageGroup title="Newest released content">
              <div>
                <StageLabel>Active</StageLabel>
                <HiringBlock icon={<StarIcon size={24} />} title="Newest released content" onViewAll={() => {}}>
                  <HiringBlock.List>
                    <HomeBlock type="media" colour="green" thumbnail={edImg}    thumbnailAlt="Ed Nathanson"
                      title="How to Hire for Senior Leadership Positions as a Hiring Manager"
                      meta={<ContentMetaRow size="compact" type="learning-path" duration="1 hr 35 mins" badge="ai" activities="Activities" />}
                      ctaLabel="View" onCta={() => {}} />
                    <HomeBlock type="media" colour="grey"  thumbnail={aimeeImg} thumbnailAlt="Aimee Bateman"
                      title="The Hiring Manager's Storytelling Playbook"
                      meta={<ContentMetaRow size="compact" type="learning-path" duration="1 hr 10 mins" badge="ai" activities="Activities" />}
                      ctaLabel="View" onCta={() => {}} />
                  </HiringBlock.List>
                </HiringBlock>
              </div>
            </StageGroup>

            {/* ─────────── Activities, practice with Cara ─────────── */}
            <StageGroup title="Activities, practice with Cara">
              <div>
                <StageLabel>Active</StageLabel>
                <HiringBlock icon={<AiPoweredIcon size={24} />} title="Activities, practice with Cara" onViewAll={() => {}}>
                  <HiringBlock.List>
                    <HomeBlock type="media" colour="green" thumbnail={aimeeImg} thumbnailAlt="Practice"
                      title="Using hiring criteria to write interview questions"
                      meta={<ContentMetaRow size="compact" type="practice" duration="10 mins" />}
                      ctaLabel="View" onCta={() => {}} />
                    <HomeBlock type="media" colour="grey"  thumbnail={edImg}    thumbnailAlt="Practice"
                      title="Creating a great interview process reflection"
                      meta={<ContentMetaRow size="compact" type="practice" duration="12 mins" />}
                      ctaLabel="View" onCta={() => {}} />
                  </HiringBlock.List>
                </HiringBlock>
              </div>
            </StageGroup>

          </section>
        )
      })()}

      <h2 className="text-h3 font-demibold text-black pt-4">Resume learning card</h2>
      <p className="text-xs text-black-75 -mt-6">
        564×317 home-page learning card (Figma node 15718-2127 "ResumeLearning").
        Six variants — Start / Continue (hero image + Play CTA), Quiz /
        Challenge / Activity / Next LP locked (gradient panel + centred glyph
        + Arrow CTA). Locked drops the CTA for an "Available on …" date.
        Activity inverts to the dark emerald→ocean gradient with white text
        and a round portrait in the centre — drop a photo into the
        `centerSlot` prop.
      </p>

      <section className="flex flex-col gap-[32px] bg-frost rounded-[20px] p-[40px] items-start">
        <div className="grid grid-cols-2 gap-[32px]">
          <div>
            <p className="text-xs font-medium text-black-75 mb-3">Start</p>
            <ResumeLearning variant="start" image={johnnyImg} imageAlt="Presenter" onCta={() => {}} />
          </div>
          <div>
            <p className="text-xs font-medium text-black-75 mb-3">Continue</p>
            <ResumeLearning variant="continue" image={johnnyImg} imageAlt="Presenter" onCta={() => {}} />
          </div>

          <div>
            <p className="text-xs font-medium text-black-75 mb-3">Quiz</p>
            <ResumeLearning variant="quiz" onCta={() => {}} />
          </div>
          <div>
            <p className="text-xs font-medium text-black-75 mb-3">Challenge</p>
            <ResumeLearning variant="challenge" onCta={() => {}} />
          </div>

          <div>
            <p className="text-xs font-medium text-black-75 mb-3">Next LP locked</p>
            <ResumeLearning variant="locked" availabilityLabel="Available on 27th of May 2024" />
          </div>
          <div>
            <p className="text-xs font-medium text-black-75 mb-3">Activity (with Cara portrait)</p>
            <ResumeLearning
              variant="activity"
              description={
                <>
                  <p className="leading-[14px] mb-0">Make the most of what you&rsquo;ve learned by jumping into this activity with Cara.</p>
                  <p className="leading-[14px]">It&rsquo;ll only take 10 minutes!</p>
                </>
              }
              centerSlot={
                <div className="size-[60px] rounded-full overflow-hidden ring-2 ring-white">
                  <img src={caraImg} alt="Cara" className="w-full h-full object-cover" />
                </div>
              }
              onCta={() => {}}
            />
          </div>
        </div>
      </section>

      <h2 className="text-h3 font-demibold text-black pt-4">Assigned learning block</h2>
      <p className="text-xs text-black-75 -mt-6">
        628px "Your currently assigned learning path" card (Figma node
        15718-2141 "LearningBlocks"). Composes `HiringBlock` (shell + header
        with "More info" CTA) + `ResumeLearning` (hero) + `ProgressBar` rows
        (time left + missions completed). Two variants — Start (empty bars)
        and Progress (filled bars + Continue CTA).
      </p>

      <section className="flex flex-col gap-[32px] bg-frost rounded-[20px] p-[40px] items-start">
        <div className="flex flex-col gap-[32px]">
          <div>
            <p className="text-xs font-medium text-black-75 mb-3">Start</p>
            <AssignedLearningBlock variant="start" image={johnnyImg} imageAlt="Johnny Campbell" onCta={() => {}} onMoreInfo={() => {}} />
          </div>
          <div>
            <p className="text-xs font-medium text-black-75 mb-3">Progress</p>
            <AssignedLearningBlock variant="progress" image={johnnyImg} imageAlt="Johnny Campbell" onCta={() => {}} onMoreInfo={() => {}} />
          </div>
        </div>
      </section>

      <h2 className="text-h3 font-demibold text-black pt-4">Interview performance block</h2>
      <p className="text-xs text-black-75 -mt-6">
        1280px KPI card (Figma node 15901-30112 "InterviewPerformance"). Same
        shell pattern as `InterviewFeedbackBlock` (icon + H3 title + 14px
        description indented 56px), with an `InterviewMetricsBlock size="long"`
        body instead of a table. Ships with sensible default metrics so you
        get the exact Figma render out of the box; pass your own `metrics`
        array to customise.
      </p>

      <section className="flex flex-col gap-[24px] bg-frost rounded-[20px] py-[40px] items-center -mx-[20px]">
        <InterviewPerformanceBlock />
      </section>

      <h2 className="text-h3 font-demibold text-black pt-4">Interview feedback block</h2>
      <p className="text-xs text-black-75 -mt-6">
        1280px insights table card (Figma node 15831-3546 "InterviewerMetric").
        Three variants driven by data: pass `rows=[]` for the empty state,
        pass a row array for the plain list, and add the `pagination` prop
        to get the items-per-page selector + centred `Pagination` footer.
        Composes `InsightsRow` (header + rows via `SortButton`), `ItemsPerPage`
        and `Pagination` — no new primitives.
      </p>

      {(() => {
        // Data shared across the Less-than-10 and More-than-10 variants.
        const sampleRows = [
          { cells: ['Confidential or sensitive information', 'Critical', '23 Feb 2026'] },
          { cells: ['Non job related questions',             'Critical', '23 Feb 2026'] },
          { cells: ['Hiring plan coverage',                  'Critical', '23 Feb 2026'] },
          { cells: ['Hiring plan coverage',                  'Critical', '23 Feb 2026'] },
          { cells: ['Confidential or sensitive information', 'Critical', '23 Feb 2026'] },
        ]
        const tenPlus = [
          ...sampleRows,
          { cells: ['Non job related questions',             'Critical', '23 Feb 2026'] },
          { cells: ['Confidential or sensitive information', 'Critical', '23 Feb 2026'] },
          { cells: ['Confidential or sensitive information', 'Critical', '23 Feb 2026'] },
          { cells: ['Hiring plan coverage',                  'Critical', '23 Feb 2026'] },
          { cells: ['Hiring plan coverage',                  'Critical', '23 Feb 2026'] },
        ].map((r, i) => ({ ...r, onView: () => void i }))

        return (
          <section className="flex flex-col gap-[40px] bg-frost rounded-[20px] py-[40px] items-center -mx-[20px]">
            <div className="flex flex-col gap-2">
              <p className="text-xs font-medium text-black-75">No feedback yet</p>
              <InterviewFeedbackBlock rows={[]} onSort={() => {}} />
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-xs font-medium text-black-75">Less than 10</p>
              <InterviewFeedbackBlock rows={sampleRows.map(r => ({ ...r, onView: () => {} }))} onSort={() => {}} />
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-xs font-medium text-black-75">More than 10 — paginated</p>
              <InterviewFeedbackBlock
                rows={tenPlus}
                onSort={() => {}}
                pagination={{
                  currentPage: 1,
                  totalPages: 3,
                  onPageChange: () => {},
                  itemsPerPage: 10,
                  onItemsPerPageChange: () => {},
                }}
              />
            </div>
          </section>
        )
      })()}
    </div>
  )
}

// ── Hire ───────────────────────────────────────────────────────────────────────

function HireTab() {
  // Per-tab state for the interactive "Roles panel" demo. Each tab owns
  // its own page cursor so paginating "Your roles" doesn't reset when you
  // flip to "Assigned interviews".
  const [rolesTab, setRolesTab] = useState('Your roles')
  const [rolesQuery, setRolesQuery] = useState('')
  const [pagePerTab, setPagePerTab] = useState({
    'Your roles': 1,
    'Assigned interviews': 1,
    'Role templates': 1,
  })
  const setActivePage = (p) => setPagePerTab((s) => ({ ...s, [rolesTab]: p }))
  const [rolesPerPage, setRolesPerPage] = useState(10)

  // Per-tab content configuration. Covers the Figma matrix across
  // node 15878-26598 (Roles Full / Interviews Some / Templates Empty)
  // so clicking each tab surfaces a different state.
  const TAB_CONFIG = {
    'Your roles': {
      searchPlaceholder: 'Search for roles',
      headerLabel: 'Your roles',
      emptyLabel: "So far there's no roles created by you",
      rows: Array.from({ length: 10 }, (_, i) => (
        <RolesBlock
          key={i}
          type="role"
          colour={i % 2 === 0 ? 'green' : 'grey'}
          edit
          width={1216}
        />
      )),
      totalPages: 3,
    },
    'Assigned interviews': {
      searchPlaceholder: 'Search for interviews',
      headerLabel: 'Assigned interviews',
      emptyLabel: "So far there's no interviews assigned to you",
      rows: Array.from({ length: 3 }, (_, i) => (
        <RolesBlock
          key={i}
          type="role"
          colour={i % 2 === 0 ? 'green' : 'grey'}
          edit={false}
          width={1216}
        />
      )),
      totalPages: 1,
    },
    'Role templates': {
      searchPlaceholder: 'Search for templates',
      headerLabel: 'Role templates',
      emptyLabel: "So far there's no templates created by you",
      rows: [], // empty state
      totalPages: 0,
    },
  }
  const active = TAB_CONFIG[rolesTab]

  return (
    <div className="flex flex-col gap-10">
      <h2 className="text-h3 font-demibold text-black">Role header</h2>
      <p className="text-xs text-black-75 -mt-6">
        1280×60 pear pill (Figma node 12364-13244 "RoleHeader") that crowns
        the Hire-page roles table. Single left-aligned label in 12px DemiBold.
        Kept as a standalone primitive because the Hire table's geometry
        differs from the insights table (no sort controls, no action column).
      </p>

      <section className="flex flex-col gap-[24px] items-start">
        <RoleHeader />
      </section>

      <h2 className="text-h3 font-demibold text-black pt-4">Roles block</h2>
      <p className="text-xs text-black-75 -mt-6">
        1280px row (Figma node 12364-13249 "RolesBlock") placed below
        `RoleHeader`. Covers the full Figma matrix — `type` (role /
        template) × `colour` (green / grey) × `edit` (owner 3-dot menu on
        /off). Hover states use native CSS `hover:` (frost → pear for green,
        black-5 → black-10 for grey). Role variants expose Interview plan /
        Candidates / Practice / Launch interview; template variants show an
        info icon + Use this template CTA.
      </p>

      <section className="flex flex-col gap-[8px] items-start">
        <p className="text-xs font-medium text-black-75 w-[1280px]">Template — edit (owner mode), green / grey</p>
        <RolesBlock type="template" colour="green" edit />
        <RolesBlock type="template" colour="grey"  edit />

        <p className="text-xs font-medium text-black-75 w-[1280px] pt-[16px]">Template — viewer mode (no 3-dot menu), green / grey</p>
        <RolesBlock type="template" colour="green" edit={false} />
        <RolesBlock type="template" colour="grey"  edit={false} />

        <p className="text-xs font-medium text-black-75 w-[1280px] pt-[16px]">Role — edit (owner mode), green / grey</p>
        <RolesBlock type="role" colour="green" edit />
        <RolesBlock type="role" colour="grey"  edit />

        <p className="text-xs font-medium text-black-75 w-[1280px] pt-[16px]">Role — viewer mode, green / grey</p>
        <RolesBlock type="role" colour="green" edit={false} />
        <RolesBlock type="role" colour="grey"  edit={false} />
      </section>

      <h2 className="text-h3 font-demibold text-black pt-4">Roles panel</h2>
      <p className="text-xs text-black-75 -mt-6">
        1280px white card (Figma node 15878-26587) wrapping the full roles
        / interviews / templates overview — fixed-width tab row (forest /
        frost), `SearchLearningBlock`, `RoleHeader`, row slot or
        empty-state pill, and an optional `Pagination` footer that mirrors
        the 868px "Full" variant. Three states driven by data: empty
        (pass no children), some (pass a few `RolesBlock` rows), full
        (pass rows + `pagination`).
      </p>

      {/* ── Static display of all 12 Figma variants (frame 15878-26598) ──
           4 types × 3 states. Each panel is purely visual — no state
           wiring — so the user can scan the full matrix. No frost
           backdrop per user request. */}
      <section className="flex flex-col gap-[40px] items-start">

        {/* Roles — 2 tabs, "Your roles" active, role-type rows, owner (edit) */}
        <p className="text-xs font-medium text-black-75 w-[1280px] pt-[8px]">Roles — Empty</p>
        <RolesPanel
          tabs={['Your roles', 'Assigned interviews']}
          activeTab="Your roles"
          headerLabel="Your roles"
          searchPlaceholder="Search for roles"
          emptyLabel="So far there's no roles created by you"
        />
        <p className="text-xs font-medium text-black-75 w-[1280px] pt-[8px]">Roles — Some</p>
        <RolesPanel
          tabs={['Your roles', 'Assigned interviews']}
          activeTab="Your roles"
          headerLabel="Your roles"
          searchPlaceholder="Search for roles"
        >
          {[0, 1].map((i) => (
            <RolesBlock key={i} type="role" colour={i % 2 === 0 ? 'green' : 'grey'} edit width={1216} />
          ))}
        </RolesPanel>
        <p className="text-xs font-medium text-black-75 w-[1280px] pt-[8px]">Roles — Full</p>
        <RolesPanel
          tabs={['Your roles', 'Assigned interviews']}
          activeTab="Your roles"
          headerLabel="Your roles"
          searchPlaceholder="Search for roles"
          pagination={{ currentPage: 1, totalPages: 3, onPageChange: () => {}, itemsPerPage: 10, onItemsPerPageChange: () => {} }}
        >
          {Array.from({ length: 10 }, (_, i) => (
            <RolesBlock key={i} type="role" colour={i % 2 === 0 ? 'green' : 'grey'} edit width={1216} />
          ))}
        </RolesPanel>

        {/* Your templates — template rows owned by the current user (edit) */}
        <p className="text-xs font-medium text-black-75 w-[1280px] pt-[24px]">Your templates — Empty</p>
        <RolesPanel
          tabs={['Your roles', 'Assigned interviews']}
          activeTab="Your roles"
          headerLabel="Your templates"
          searchPlaceholder="Search for templates"
          emptyLabel="So far there's no templates created by you"
        />
        <p className="text-xs font-medium text-black-75 w-[1280px] pt-[8px]">Your templates — Some</p>
        <RolesPanel
          tabs={['Your roles', 'Assigned interviews']}
          activeTab="Your roles"
          headerLabel="Your templates"
          searchPlaceholder="Search for templates"
        >
          {[0, 1].map((i) => (
            <RolesBlock key={i} type="template" colour={i % 2 === 0 ? 'green' : 'grey'} edit width={1216} />
          ))}
        </RolesPanel>
        <p className="text-xs font-medium text-black-75 w-[1280px] pt-[8px]">Your templates — Full</p>
        <RolesPanel
          tabs={['Your roles', 'Assigned interviews']}
          activeTab="Your roles"
          headerLabel="Your templates"
          searchPlaceholder="Search for templates"
          pagination={{ currentPage: 1, totalPages: 3, onPageChange: () => {}, itemsPerPage: 10, onItemsPerPageChange: () => {} }}
        >
          {Array.from({ length: 10 }, (_, i) => (
            <RolesBlock key={i} type="template" colour={i % 2 === 0 ? 'green' : 'grey'} edit width={1216} />
          ))}
        </RolesPanel>

        {/* Interviews — "Assigned interviews" tab active, role rows viewer-mode */}
        <p className="text-xs font-medium text-black-75 w-[1280px] pt-[24px]">Interviews — Empty</p>
        <RolesPanel
          tabs={['Your roles', 'Assigned interviews']}
          activeTab="Assigned interviews"
          headerLabel="Assigned interviews"
          searchPlaceholder="Search for interviews"
          emptyLabel="So far there's no interviews assigned to you"
        />
        <p className="text-xs font-medium text-black-75 w-[1280px] pt-[8px]">Interviews — Some</p>
        <RolesPanel
          tabs={['Your roles', 'Assigned interviews']}
          activeTab="Assigned interviews"
          headerLabel="Assigned interviews"
          searchPlaceholder="Search for interviews"
        >
          {[0, 1].map((i) => (
            <RolesBlock key={i} type="role" colour={i % 2 === 0 ? 'green' : 'grey'} edit={false} width={1216} />
          ))}
        </RolesPanel>
        <p className="text-xs font-medium text-black-75 w-[1280px] pt-[8px]">Interviews — Full</p>
        <RolesPanel
          tabs={['Your roles', 'Assigned interviews']}
          activeTab="Assigned interviews"
          headerLabel="Assigned interviews"
          searchPlaceholder="Search for interviews"
          pagination={{ currentPage: 1, totalPages: 3, onPageChange: () => {}, itemsPerPage: 10, onItemsPerPageChange: () => {} }}
        >
          {Array.from({ length: 10 }, (_, i) => (
            <RolesBlock key={i} type="role" colour={i % 2 === 0 ? 'green' : 'grey'} edit={false} width={1216} />
          ))}
        </RolesPanel>

        {/* Company templates — 3 tabs, "Role templates" active, template rows viewer-mode */}
        <p className="text-xs font-medium text-black-75 w-[1280px] pt-[24px]">Company templates — Empty</p>
        <RolesPanel
          tabs={['Your roles', 'Assigned interviews', 'Role templates']}
          activeTab="Role templates"
          headerLabel="Role templates"
          searchPlaceholder="Search for templates"
          emptyLabel="So far there's no company templates"
        />
        <p className="text-xs font-medium text-black-75 w-[1280px] pt-[8px]">Company templates — Some</p>
        <RolesPanel
          tabs={['Your roles', 'Assigned interviews', 'Role templates']}
          activeTab="Role templates"
          headerLabel="Role templates"
          searchPlaceholder="Search for templates"
        >
          {[0, 1].map((i) => (
            <RolesBlock key={i} type="template" colour={i % 2 === 0 ? 'green' : 'grey'} edit={false} width={1216} />
          ))}
        </RolesPanel>
        <p className="text-xs font-medium text-black-75 w-[1280px] pt-[8px]">Company templates — Full</p>
        <RolesPanel
          tabs={['Your roles', 'Assigned interviews', 'Role templates']}
          activeTab="Role templates"
          headerLabel="Role templates"
          searchPlaceholder="Search for templates"
          pagination={{ currentPage: 1, totalPages: 3, onPageChange: () => {}, itemsPerPage: 10, onItemsPerPageChange: () => {} }}
        >
          {Array.from({ length: 10 }, (_, i) => (
            <RolesBlock key={i} type="template" colour={i % 2 === 0 ? 'green' : 'grey'} edit={false} width={1216} />
          ))}
        </RolesPanel>
      </section>

      <h2 className="text-h3 font-demibold text-black pt-4">Roles panel — interactive</h2>
      <p className="text-xs text-black-75 -mt-6">
        Live tab-navable example composed with a `TAB_CONFIG` map so
        `RolesPanel` swaps rows, header label, search placeholder,
        empty message, and pagination together as you click tabs.
      </p>

      <section className="flex flex-col gap-[24px] bg-frost rounded-[20px] py-[40px] items-center -mx-[20px]">
        <p className="text-xs font-medium text-black-75 w-[1280px]">
          Navable — click a tab to switch content. "Your roles" → Full
          (10 rows + pagination). "Assigned interviews" → Some (3 rows,
          no pagination). "Role templates" → Empty state. Search
          placeholder, header label, and empty message update per tab.
        </p>
        <RolesPanel
          tabs={['Your roles', 'Assigned interviews', 'Role templates']}
          activeTab={rolesTab}
          onTabChange={(next) => { setRolesTab(next); setRolesQuery('') }}
          searchValue={rolesQuery}
          onSearchChange={setRolesQuery}
          onSearch={() => {}}
          onSearchClear={() => setRolesQuery('')}
          searchPlaceholder={active.searchPlaceholder}
          headerLabel={active.headerLabel}
          emptyLabel={active.emptyLabel}
          pagination={
            active.totalPages > 1
              ? {
                  currentPage: pagePerTab[rolesTab],
                  totalPages: active.totalPages,
                  onPageChange: setActivePage,
                  itemsPerPage: rolesPerPage,
                  onItemsPerPageChange: setRolesPerPage,
                }
              : undefined
          }
        >
          {active.rows}
        </RolesPanel>
      </section>

      <h2 className="text-h3 font-demibold text-black pt-4">Candidate header</h2>
      <p className="text-xs text-black-75 -mt-6">
        40px initials avatar + name block (Figma node 12727-1136
        "CandidateHeader"). Two variants: <code>default</code> shows
        "Role: …" beneath the name, <code>link</code> shows a small
        "Link to ATS profile, CV, Linkedin profile:" row with a blue
        underlined URL.
      </p>

      <section className="flex flex-col gap-[24px] bg-white rounded-[20px] p-[40px]">
        <CandidateHeader name="Ethan Sunburst" role="Product marketing manager" />
        <CandidateHeader
          variant="link"
          name="Ethan Sunburst"
          linkHref="https://www.linkedin.com/Ethan_Sunburst/"
        />
      </section>

      <h2 className="text-h3 font-demibold text-black pt-4">Candidate block</h2>
      <p className="text-xs text-black-75 -mt-6">
        1062px Hire-page candidate row (Figma node 12827-2587). Composes
        <code> CandidateHeader</code> (link variant) + primary "Review
        interviews" CTA. Owner mode (<code>edit</code>) trails a 3-dots
        <code> DotsMenu</code> with "Edit candidate" / "Delete this
        candidate" options; interviewer mode (<code>edit={'{'}false{'}'}</code>)
        drops the menu.
      </p>

      <section className="flex flex-col gap-[16px] bg-white rounded-[20px] p-[40px]">
        <CandidateBlock />
        <CandidateBlock edit={false} />
      </section>
    </div>
  )
}

// ── Interview plan ─────────────────────────────────────────────────────────────

// Rubric copy for the Hiring-criteria demo — verbatim from Figma
// node 14376-10055 "Hiring criteria 1 / Default". There's always
// exactly one rubric per hiring-criteria block, sitting below the
// question rows — regardless of how many criterion questions the
// block contains.
const HIRING_CRITERIA_RUBRIC = [
  { state: 'nonExisting',   description: "Candidate don't have this criteria." },
  { state: 'sad',           description: 'Generic global messaging.' },
  { state: 'somewhatSad',   description: 'Clear story + one metric.' },
  { state: 'neutral',       description: 'Clear adaptation + one test.' },
  { state: 'somewhatHappy', description: 'Multiple refinements based on feedback.' },
  { state: 'happy',         description: 'Data-driven localization with high engagement.' },
]

// Rubric copy for the Screening-with-rubric demo — verbatim from
// Figma node 14792-11964 "Screening with rubrik / Default", including
// the spelling as shipped in the design file ("Por", "Exelent").
const SCREENING_RUBRIC = [
  { state: 'nonExisting',   description: 'None existing' },
  { state: 'sad',           description: 'Por' },
  { state: 'somewhatSad',   description: 'Fair' },
  { state: 'neutral',       description: 'Good' },
  { state: 'somewhatHappy', description: 'Great' },
  { state: 'happy',         description: 'Exelent' },
]

function InterviewIntelligenceTab() {
  const [roundIndex2, setRoundIndex2] = useState(0)
  const [roundIndex3, setRoundIndex3] = useState(0)
  const [roundIndex4, setRoundIndex4] = useState(0)

  return (
    <div className="flex flex-col gap-10">
      <h2 className="text-h3 font-demibold text-black">Interview plan tabs</h2>
      <p className="text-xs text-black-75 -mt-6">
        Tab row for selecting between interview rounds (Figma node
        12719-1344 "InterviewPlanTabs"). Fixed 193×50 pills with
        rounded top corners, 24px gap, 14px DemiBold labels, separated
        by a 1px black underline that stretches full-width. Matches
        the Hire-page tab geometry (`RolesPanel` uses the same 14px
        DemiBold on 194×50 pills with forest/frost colouring) but
        kept as its own component because the API shape diverges —
        this row is always a numbered list of rounds where the parent
        typically just supplies `count`.
      </p>

      <section className="flex flex-col gap-[24px] items-start">
        <p className="text-xs font-medium text-black-75">2 rounds (default) — interactive</p>
        <InterviewPlanTabs count={2} activeIndex={roundIndex2} onChange={setRoundIndex2} />

        <p className="text-xs font-medium text-black-75 pt-[16px]">3 rounds — interactive</p>
        <InterviewPlanTabs count={3} activeIndex={roundIndex3} onChange={setRoundIndex3} />

        <p className="text-xs font-medium text-black-75 pt-[16px]">4 rounds — interactive</p>
        <InterviewPlanTabs count={4} activeIndex={roundIndex4} onChange={setRoundIndex4} />

        <p className="text-xs font-medium text-black-75 pt-[16px]">Custom labels via `rounds` prop</p>
        <InterviewPlanTabs
          rounds={['Phone screen', 'Technical', 'Culture fit', 'Final']}
          defaultActiveIndex={1}
        />
      </section>

      <h2 className="text-h3 font-demibold text-black pt-4">Interview plan topbar</h2>
      <p className="text-xs text-black-75 -mt-6">
        1062px sticky top bar (Figma node 14416-12564
        "InterviewPlanStickyTopbar") — heading block on the left,
        CTAs on the right, `InterviewPlanTabs` across the bottom. Three
        variants swap the default title, description, and CTA set:
        `default` (Add round + Approve), `role-owner` (View candidates +
        Add round), `interviewer` (View candidates only). Reuses `Button`
        for every CTA (default emerald colour scheme, 20/12 padding,
        16px gap — already matches Figma).
      </p>

      <section className="flex flex-col gap-[32px] items-start">
        <p className="text-xs font-medium text-black-75">Default — review & approve (Add round + Approve Interview Plan)</p>
        <InterviewPlanTopbar variant="default" />

        <p className="text-xs font-medium text-black-75 pt-[16px]">Role owner — View candidates + Add round</p>
        <InterviewPlanTopbar variant="role-owner" />

        <p className="text-xs font-medium text-black-75 pt-[16px]">Interviewer — View candidates only</p>
        <InterviewPlanTopbar variant="interviewer" />
      </section>

      <h2 className="text-h3 font-demibold text-black pt-4">Scoring badge</h2>
      <p className="text-xs text-black-75 -mt-6">
        NPS sentiment smiley + optional count label (Figma node
        12767-1491 "ScoringComponent"). Two layout variants: default
        (smiley only — outlined or filled) and panel (smiley + 4px gap
        + 14px DemiBold count to the right). The panel variant only
        exists in the filled state — a count of raters implies at
        least one user has scored, so the badge is always shown
        filled. Hover any panel badge to see a small ocean tooltip
        listing the rater names.
      </p>

      <section className="flex flex-col gap-[24px] items-start">
        <p className="text-xs font-medium text-black-75">Default — smiley only, all states, outlined</p>
        <div className="flex items-center gap-[24px]">
          <ScoringBadge state="nonExisting" />
          <ScoringBadge state="sad" />
          <ScoringBadge state="somewhatSad" />
          <ScoringBadge state="neutral" />
          <ScoringBadge state="somewhatHappy" />
          <ScoringBadge state="happy" />
        </div>

        <p className="text-xs font-medium text-black-75 pt-[16px]">Default — selected (filled)</p>
        <div className="flex items-center gap-[24px]">
          <ScoringBadge state="nonExisting" selected />
          <ScoringBadge state="sad" selected />
          <ScoringBadge state="somewhatSad" selected />
          <ScoringBadge state="neutral" selected />
          <ScoringBadge state="somewhatHappy" selected />
          <ScoringBadge state="happy" selected />
        </div>

        <p className="text-xs font-medium text-black-75 pt-[16px]">Default — outlined with single rater tooltip (hover)</p>
        <div className="flex items-center gap-[24px]">
          <ScoringBadge state="sad" users={['Anna Brightlight']} />
          <ScoringBadge state="somewhatSad" users={['Marcus Lake']} />
          <ScoringBadge state="neutral" users={['Priya Singh']} />
          <ScoringBadge state="somewhatHappy" users={['Tomás Rivera']} />
          <ScoringBadge state="happy" users={['Yuki Tanaka']} />
        </div>

        <p className="text-xs font-medium text-black-75 pt-[16px]">Default — selected with single rater tooltip (hover)</p>
        <div className="flex items-center gap-[24px]">
          <ScoringBadge state="sad" selected users={['Anna Brightlight']} />
          <ScoringBadge state="somewhatSad" selected users={['Marcus Lake']} />
          <ScoringBadge state="neutral" selected users={['Priya Singh']} />
          <ScoringBadge state="somewhatHappy" selected users={['Tomás Rivera']} />
          <ScoringBadge state="happy" selected users={['Yuki Tanaka']} />
        </div>

        <p className="text-xs font-medium text-black-75 pt-[16px]">Panel — smiley + count (min 2), hover for rater names</p>
        <div className="flex items-center gap-[24px]">
          <ScoringBadge state="sad" count={2} users={['Anna Brightlight', 'Marcus Lake']} />
          <ScoringBadge state="somewhatSad" count={2} users={['Marcus Lake', 'Priya Singh']} />
          <ScoringBadge state="neutral" count={3} users={['Marcus Lake', 'Priya Singh', 'Tomás Rivera']} />
          <ScoringBadge state="somewhatHappy" count={4} users={['Marcus Lake', 'Priya Singh', 'Tomás Rivera', 'Yuki Tanaka']} />
          <ScoringBadge state="happy" count={5} users={['Marcus Lake', 'Priya Singh', 'Tomás Rivera', 'Yuki Tanaka', 'Hassan El-Sayed']} />
        </div>
      </section>

      <h2 className="text-h3 font-demibold text-black pt-4">Scoring rubric</h2>
      <p className="text-xs text-black-75 -mt-6">
        998px rubric row (Figma node 12610-3052
        "ScoringRubricInterviewPlan"). 14px DemiBold "Scoring Rubric"
        title above a 6-criterion row — each cell stacks a 32px
        `ScoringBadge` above a 136px description line, separated by
        1px vertical dividers. The `items` array is fully
        override­able, so parents can reorder or rename criteria
        without touching the component.
      </p>

      <section className="flex flex-col gap-[24px] items-start">
        <ScoringRubric />
      </section>

      <h2 className="text-h3 font-demibold text-black pt-4">Interview content block</h2>
      <p className="text-xs text-black-75 -mt-6">
        Content pills for the interview-plan page (Figma node
        12574-11296 "ContentBlocksHiringHelper", 15 variants). Four
        semantic types (`question`, `followUp`, `aiSummary`,
        `myNotes`) share the same rounded pill shell, with distinct
        bg colours and default icons. Size axis (`small` 295px /
        `big` 487px) applies to `question` + `followUp`; state flags
        (`loading`, `empty`, `edit`, `undo`, `scroll`) layer on top.
      </p>

      <section className="flex flex-col gap-[24px] items-start">
        <p className="text-xs font-medium text-black-75">Question — small (compact pill)</p>
        <InterviewContentBlock
          type="question"
          size="small"
          number={1}
          question="Tell me about a time when you developed or led a go-to-market strategy for a product launch. How did you approach it, what was your biggest challenges and how did you overcome them?"
        />

        <p className="text-xs font-medium text-black-75 pt-[16px]">Follow up — small</p>
        <InterviewContentBlock
          type="followUp"
          size="small"
          items={[
            'What were your key goals and how did you define them?',
            'How did you determine target audiences and channels?',
          ]}
        />

        <p className="text-xs font-medium text-black-75 pt-[16px]">Question — big (no edit)</p>
        <InterviewContentBlock
          type="question"
          size="big"
          number={1}
          question="Tell me about a time when you developed or led a go-to-market strategy for a product launch. How did you approach it, what was your biggest challenges and how did you overcome them?"
        />

        <p className="text-xs font-medium text-black-75 pt-[16px]">Question — big, edit (Modify)</p>
        <InterviewContentBlock
          type="question"
          size="big"
          number={1}
          question="Tell me about a time when you developed or led a go-to-market strategy for a product launch. How did you approach it, what was your biggest challenges and how did you overcome them?"
          edit
          onEdit={() => {}}
        />

        <p className="text-xs font-medium text-black-75 pt-[16px]">Question — big, undo + edit</p>
        <InterviewContentBlock
          type="question"
          size="big"
          number={1}
          question="Tell me about a time when you developed or led a go-to-market strategy for a product launch. How did you approach it, what was your biggest challenges and how did you overcome them?"
          edit
          undo
          onEdit={() => {}}
          onUndo={() => {}}
        />

        <p className="text-xs font-medium text-black-75 pt-[16px]">Question — big, loading</p>
        <InterviewContentBlock type="question" size="big" loading />

        <p className="text-xs font-medium text-black-75 pt-[16px]">Follow up — big (no edit)</p>
        <InterviewContentBlock
          type="followUp"
          size="big"
          items={[
            'What were your key goals and how did you define them?',
            'How did you determine target audiences and channels?',
          ]}
        />

        <p className="text-xs font-medium text-black-75 pt-[16px]">Follow up — big, edit</p>
        <InterviewContentBlock
          type="followUp"
          size="big"
          items={[
            'What were your key goals and how did you define them?',
            'How did you determine target audiences and channels?',
          ]}
          edit
          onEdit={() => {}}
        />

        <p className="text-xs font-medium text-black-75 pt-[16px]">Follow up — big, undo + edit</p>
        <InterviewContentBlock
          type="followUp"
          size="big"
          items={[
            'What were your key goals and how did you define them?',
            'How did you determine target audiences and channels?',
          ]}
          edit
          undo
          onEdit={() => {}}
          onUndo={() => {}}
        />

        <p className="text-xs font-medium text-black-75 pt-[16px]">Follow up — big, loading</p>
        <InterviewContentBlock type="followUp" size="big" loading />

        <p className="text-xs font-medium text-black-75 pt-[16px]">AI summary — default</p>
        <InterviewContentBlock
          type="aiSummary"
          summary={
            <>
              <p>The candidate kicked off with confidence, ready to dive into their 3–5 years of B2B SaaS product-marketing wins and share how they've nailed Irish GTM campaigns.</p>
              <p>&nbsp;</p>
              <p>They grasped the two-question, 15-minute-per-topic format instantly and were eager to showcase their expertise. We'll be in touch within two business days about next steps.</p>
            </>
          }
        />

        <p className="text-xs font-medium text-black-75 pt-[16px]">AI summary — loading (generating)</p>
        <InterviewContentBlock
          type="aiSummary"
          summary="Our AI summary is currently being generated. Please check back in a moment."
          loading
        />

        <p className="text-xs font-medium text-black-75 pt-[16px]">AI summary — empty (no transcript)</p>
        <InterviewContentBlock type="aiSummary" empty />

        <p className="text-xs font-medium text-black-75 pt-[16px]">AI summary — scroll (300px viewport)</p>
        <InterviewContentBlock
          type="aiSummary"
          scroll
          maxHeight={300}
          summary={
            <>
              {Array.from({ length: 4 }, (_, i) => (
                <div key={i}>
                  <p>The candidate kicked off with confidence, ready to dive into their 3–5 years of B2B SaaS product-marketing wins and share how they've nailed Irish GTM campaigns.</p>
                  <p>&nbsp;</p>
                  <p>They grasped the two-question, 15-minute-per-topic format instantly and were eager to showcase their expertise. We'll be in touch within two business days about next steps.</p>
                  <p>&nbsp;</p>
                </div>
              ))}
            </>
          }
        />

        <p className="text-xs font-medium text-black-75 pt-[16px]">My notes — textarea</p>
        <InterviewContentBlock
          type="myNotes"
          notes="The candidate was enthusiastic about the role and actively participated in the discussion."
          onNotesChange={() => {}}
        />
      </section>

      <h2 className="text-h3 font-demibold text-black pt-4">Interview plan block</h2>
      <p className="text-xs text-black-75 -mt-6">
        Collapsible 1062px section card (Figma frame 14376-10010, 28
        variants). Slot-based body — compose `InterviewContentBlock`
        rows (paired Question + Follow-up via
        `InterviewPlanBlock.Row`) and `ScoringRubric` strips to match
        any type. Attribute axis covers editable (`default`),
        interviewer view (`noEdit`), the assign-question CTA state,
        and the multi-interviewer assignee display. Sequence rules:
        first block hides `Move up`, last hides `Move down`.
      </p>

      <section className="flex flex-col gap-[24px] items-start">
        <p className="text-xs font-medium text-black-75">Closed — collapsed header only</p>
        <InterviewPlanBlock
          type="closed"
          title="Introduction"
          duration="5 mins"
          goal="Goal: Establish a good first impression"
          defaultCollapsed
          isFirst
        />

        <p className="text-xs font-medium text-black-75 pt-[16px]">Closed — no edit (interviewer view, no chevron)</p>
        <InterviewPlanBlock
          type="closed"
          title="Introduction"
          duration="5 mins"
          goal="Goal: Establish a good first impression"
          attribute="noEdit"
          defaultCollapsed
        />

        <p className="text-xs font-medium text-black-75 pt-[16px]">Introduction — expanded, highlighted ocean border</p>
        <InterviewPlanBlock
          type="introduction"
          title="Introduction"
          duration="5 mins"
          goal="Goal: Establish a good first impression"
          highlighted
          isFirst
        >
          <InterviewContentBlock
            type="question"
            size="big"
            number={1}
            question="Briefly share who you are, your role, and what to expect from the interview. Then invite the candidate to introduce themselves and talk a little about their background."
            edit
            onEdit={() => {}}
          />
        </InterviewPlanBlock>

        <p className="text-xs font-medium text-black-75 pt-[16px]">Screening — expanded, 5 Question blocks in a 2+2+1 grid (no follow-ups)</p>
        <InterviewPlanBlock
          type="screening"
          title="Screening questions"
          duration="10 mins"
          goal="Goal: Validate core HR and People Partnering experience relevant to the role"
        >
          {/* Row 1 — two question blocks side by side */}
          <InterviewPlanBlock.Row>
            <InterviewContentBlock
              type="question"
              size="big"
              number={1}
              question="What are your current salary expectations?"
              edit
              onEdit={() => {}}
            />
            <InterviewContentBlock
              type="question"
              size="big"
              number={1}
              question="What prompted your interest in this role and our company?"
              edit
              onEdit={() => {}}
            />
          </InterviewPlanBlock.Row>
          {/* Row 2 — two question blocks side by side */}
          <InterviewPlanBlock.Row>
            <InterviewContentBlock
              type="question"
              size="big"
              number={1}
              question="What is your current notice period or availability?"
              edit
              onEdit={() => {}}
            />
            <InterviewContentBlock
              type="question"
              size="big"
              number={1}
              question="Why are you leaving (or why did you leave) your current/most recent role?"
              edit
              onEdit={() => {}}
            />
          </InterviewPlanBlock.Row>
          {/* Row 3 — single question block, left-aligned */}
          <InterviewContentBlock
            type="question"
            size="big"
            number={1}
            question="Are you eligible to work in the Country/Region that this role is based in?"
            edit
            onEdit={() => {}}
          />
        </InterviewPlanBlock>

        <p className="text-xs font-medium text-black-75 pt-[16px]">Screening with rubric — same 5 question blocks + one rubric below (None existing / Por / Fair / Good / Great / Exelent, verbatim from Figma)</p>
        <InterviewPlanBlock
          type="screeningWithRubric"
          title="Screening questions"
          duration="10 mins"
          goal="Goal: Validate core HR and People Partnering experience relevant to the role"
        >
          <InterviewPlanBlock.Row>
            <InterviewContentBlock
              type="question"
              size="big"
              number={1}
              question="What are your current salary expectations?"
              edit
              onEdit={() => {}}
            />
            <InterviewContentBlock
              type="question"
              size="big"
              number={1}
              question="What prompted your interest in this role and in our company?"
              edit
              onEdit={() => {}}
            />
          </InterviewPlanBlock.Row>
          <InterviewPlanBlock.Row>
            <InterviewContentBlock
              type="question"
              size="big"
              number={1}
              question="What is your current notice period or availability?"
              edit
              onEdit={() => {}}
            />
            <InterviewContentBlock
              type="question"
              size="big"
              number={1}
              question="Why are you leaving (or why did you leave) your current/most recent role?"
              edit
              onEdit={() => {}}
            />
          </InterviewPlanBlock.Row>
          <InterviewContentBlock
            type="question"
            size="big"
            number={1}
            question="Are you eligible to work in the Country/Region that this role is based in?"
            edit
            onEdit={() => {}}
          />
          <ScoringRubric items={SCREENING_RUBRIC} />
        </InterviewPlanBlock>

        <p className="text-xs font-medium text-black-75 pt-[16px]">Hiring criteria 1 — one criterion section</p>
        <InterviewPlanBlock
          type="hiringCriteria"
          title="Hiring criteria"
          duration="10 mins"
          goal="Goal: Validate core HR and People Partnering experience relevant to the role"
        >
          <InterviewPlanBlock.Row>
            <InterviewContentBlock
              type="question"
              size="big"
              number={1}
              question="Tell me about a time when you developed or led a go-to-market strategy for a product launch. How did you approach it, what was your biggest challenges and how did you overcome them?"
              edit
              onEdit={() => {}}
            />
            <InterviewContentBlock
              type="followUp"
              size="big"
              items={[
                'What were your key goals and how did you define them?',
                'How did you determine target audiences and channels?',
              ]}
              edit
              onEdit={() => {}}
            />
          </InterviewPlanBlock.Row>
          <ScoringRubric items={HIRING_CRITERIA_RUBRIC} />
        </InterviewPlanBlock>

        <p className="text-xs font-medium text-black-75 pt-[16px]">Hiring criteria 3 — three question rows + one rubric total (one rubric per block, not per row)</p>
        <InterviewPlanBlock
          type="hiringCriteria"
          title="Hiring criteria"
          duration="30 mins"
          goal="Goal: Validate core HR and People Partnering experience relevant to the role"
        >
          {[0, 1, 2].map((i) => (
            <InterviewPlanBlock.Row key={i}>
              <InterviewContentBlock
                type="question"
                size="big"
                number={i + 1}
                question="Tell me about a time when you developed or led a go-to-market strategy for a product launch. How did you approach it, what was your biggest challenges and how did you overcome them?"
                edit
                onEdit={() => {}}
              />
              <InterviewContentBlock
                type="followUp"
                size="big"
                items={[
                  'What were your key goals and how did you define them?',
                  'How did you determine target audiences and channels?',
                ]}
                edit
                onEdit={() => {}}
              />
            </InterviewPlanBlock.Row>
          ))}
          <ScoringRubric items={HIRING_CRITERIA_RUBRIC} />
        </InterviewPlanBlock>

        <p className="text-xs font-medium text-black-75 pt-[16px]">Close out — expanded, last-block rule (no Move down)</p>
        <InterviewPlanBlock
          type="closeOut"
          title="Close out"
          duration="5 mins"
          goal="Goal: Answer candidate questions and close on a positive note"
          isLast
        >
          <InterviewContentBlock
            type="question"
            size="big"
            number={1}
            question="Invite the candidate to ask any questions and explain next steps in the hiring process."
            edit
            onEdit={() => {}}
          />
        </InterviewPlanBlock>

        <p className="text-xs font-medium text-black-75 pt-[16px]">Assign question — radio list of interviewers, only Edit time action visible</p>
        <InterviewPlanBlock
          type="introduction"
          title="Introduction"
          duration="5 mins"
          goal="Goal: Establish a good first impression"
          attribute="assignQuestion"
          assigneeOptions={['George Harris', 'Maria Smith', 'Jordan Lee']}
          selectedAssignee={null}
          onAssigneeChange={() => {}}
        >
          <InterviewContentBlock
            type="question"
            size="big"
            number={1}
            question="Briefly share who you are, your role, and what to expect from the interview. Then invite the candidate to introduce themselves and talk a little about their background."
            edit
            onEdit={() => {}}
          />
        </InterviewPlanBlock>

        <p className="text-xs font-medium text-black-75 pt-[16px]">Question assigned — "Questions asked by: {`{name}`}" inline label, no action icons</p>
        <InterviewPlanBlock
          type="introduction"
          title="Introduction"
          duration="5 mins"
          goal="Goal: Establish a good first impression"
          attribute="questionAssigned"
          assigneeName="Anna Brightlight"
        >
          <InterviewContentBlock
            type="question"
            size="big"
            number={1}
            question="Briefly share who you are, your role, and what to expect from the interview. Then invite the candidate to introduce themselves and talk a little about their background."
          />
        </InterviewPlanBlock>

        <p className="text-xs font-medium text-black-75 pt-[16px]">No edit — interviewer view, no action icons or chevron</p>
        <InterviewPlanBlock
          type="hiringCriteria"
          title="Hiring criteria"
          duration="10 mins"
          goal="Goal: Validate core HR and People Partnering experience relevant to the role"
          attribute="noEdit"
        >
          <InterviewPlanBlock.Row>
            <InterviewContentBlock
              type="question"
              size="big"
              number={1}
              question="Tell me about a time when you developed or led a go-to-market strategy for a product launch."
            />
            <InterviewContentBlock
              type="followUp"
              size="big"
              items={[
                'What were your key goals and how did you define them?',
                'How did you determine target audiences and channels?',
              ]}
            />
          </InterviewPlanBlock.Row>
          <ScoringRubric items={HIRING_CRITERIA_RUBRIC} />
        </InterviewPlanBlock>
      </section>
    </div>
  )
}

// ── Interview assistant ────────────────────────────────────────────────────────

// ── Co-pilot section helpers + showcase data ──────────────────────────────────

// Notes textarea — Figma shows 60px min-height in the Default
// (placeholder) state and 120px when the user has focused / typed.
// Inlined here (rather than reusing `TextInput`) so we can vary the
// height per state without adding TextInput-specific minHeight props
// to every showcase line.
function CoPilotNotes({
  state = 'default',
  placeholder = 'Notes can be entered now or after the interview on the SocialTalent platform.',
  value,
  darkMode = false,
}) {
  const tall = state !== 'default'
  const minH = tall ? 'min-h-[120px]' : 'min-h-[60px]'

  // Dark-mode swap (Figma frame 16974-36980): textarea bg flips to
  // black (#1D1D1B), border to black-25, placeholder to black-25, the
  // filled note copy stays white, and the blink caret flips white.
  const surface = darkMode
    ? 'bg-black border-black-25'
    : 'bg-white border-black'
  const filledText = darkMode ? 'text-white' : 'text-black'
  const placeholderText = darkMode ? 'text-black-25' : 'text-black-50'
  const caret = darkMode ? 'bg-white' : 'bg-black'

  return (
    <div className="w-[295px] flex flex-col gap-[8px] items-start">
      <div
        className={`border rounded-[8px] px-[12px] py-[8px] flex items-start ${surface} ${minH} w-full overflow-hidden shadow-[0_1px_2px_0_rgba(16,24,40,0.05)]`}
      >
        {state === 'note start' && (
          <span className={`inline-block w-px h-[18px] animate-pulse ${caret}`} />
        )}
        {state === 'note' && value ? (
          <p className={`flex-1 text-sm font-regular leading-[18px] m-0 ${filledText}`}>
            {value}
          </p>
        ) : state === 'default' ? (
          <p className={`flex-1 text-sm font-regular leading-[18px] m-0 ${placeholderText}`}>
            {placeholder}
          </p>
        ) : null}
      </div>
    </div>
  )
}

// Centralised copy / icons for the Figma variants — one source of
// truth so each showcase row stays a single line of JSX.
const CO_PILOT_COPY = {
  introQuestion:
    'Welcome to the [Candidate name] - [Type of interview title]. Ask for consent for [Cara] to listen in on the call.a Then explain the agenda to them.',
  introNote:
    'The candidate was enthusiastic about the role and actively participated in the discussion.',
  goToMarketQ:
    'Tell me about a time when you developed or led a go-to-market strategy for a product launch. How did you approach it, what was your biggest challenges and how did you overcome them?',
  goToMarketFollow: [
    'What were your key goals and how did you define them?',
    'How did you determine target audiences and channels?',
  ],
  goToMarketNote:
    'Candidate described leading a SaaS launch — defined OKRs, segmented target accounts, and ran a 90-day GTM with marketing + sales alignment.',
  closeOutFollow: [
    'What were your key goals and how did you define them?',
    'How did you determine target audiences and channels?',
  ],
  closeOutPlaceholder:
    'Notes can be entered now or after the interview on the SocialTalent platform.',
  overallPlaceholder:
    'Your overall impression of [Candidate name] can be entered now or after the interview on the SocialTalent platform.',
  screening: [
    'What are your current salary expectations?',
    'What is your current notice period or availability?',
    'Are you eligible to work in the Country/Region that this role is based in?',
    'What prompted your interest in this role and our company?',
    'Why are you leaving (or why did you leave) your current/most recent role?',
  ],
  screeningNotes: [
    'Candidate feels comfortable within 80 000 -110 000€',
    'Candidate can start within 2 months notice from it’s current employer.',
    'Candidate is a EU resident currently living in Dublin.',
    'Candidate is looking for a more challenging role. To expand and grow as a Product marketing manager within the tech sector.',
    'Candidate was looking for a better opportunity. Has been working for 4 years in current company.',
  ],
  firstRound: [
    'Can you walk me through your recent experience as an HR professional, particularly in handling employee relations or people partnering?',
    'How have you applied your knowledge of Indian labour laws and HR policies in your current or previous roles?',
    'Performance management and disciplinary processes are part of this role. Can you tell me about a time you supported or facilitated one of these processes?',
    'This role involves supporting line managers with complex employee matters. Can you share an example where you guided a manager through a sensitive or challenging situation?',
    'In your experience, how have you used HR systems or digital platforms (such as HRIS, knowledge hubs, or case management tools) to resolve employee queries or improve processes?',
  ],
}

function ConsentBlockDemo() {
  // Functional consent flow:
  //   ask         → Yes  → allowed
  //                 No   → denied
  //   allowed     → "Turn off recording" → confirmOff
  //   confirmOff  → Yes    → denied
  //                 Cancel → allowed
  //   denied      → "Reset" → ask
  const [state, setState] = useState('ask')

  return (
    <div className="flex flex-col gap-[12px] items-start">
      <ConsentBlock
        state={state}
        onYes={() => setState('allowed')}
        onNo={() => setState('denied')}
        onConfirm={() => setState('denied')}
        onCancel={() => setState('allowed')}
      />

      {/* Tiny secondary controls so the demo can travel through every
          state without leaving the page. */}
      <div className="flex gap-[8px] items-center">
        {state === 'allowed' && (
          <button
            type="button"
            onClick={() => setState('confirmOff')}
            className="text-xxs font-medium text-link underline"
          >
            Turn off recording
          </button>
        )}
        {(state === 'allowed' || state === 'denied') && (
          <button
            type="button"
            onClick={() => setState('ask')}
            className="text-xxs font-medium text-black-75 underline"
          >
            Reset demo
          </button>
        )}
        <span className="text-xxs font-regular text-black-50 ml-auto">
          state: <code className="text-black">{state}</code>
        </span>
      </div>
    </div>
  )
}

function InterviewAssistantTab() {
  return (
    <div className="flex flex-col gap-[40px]">
      <h2 className="text-h3 font-demibold text-black">Co-pilot header</h2>
      <p className="text-xs text-black-75 -mt-6">
        375px white header card for the AI assistant side panel that
        lives inside the MS Teams / Zoom marketplace app during a video
        call (Figma node 12591-9767). 20px `AiPoweredIcon` + brand
        label, candidate name, and "Role | Round" meta line, with a
        20px close button right-aligned via `justify-between`. Shown on
        a neutral grey to mimic the host conferencing chrome.
      </p>

      <section className="bg-black-5 rounded-[20px] p-[40px] flex">
        <CoPilotHeader />
      </section>

      <h2 className="text-h3 font-demibold text-black pt-4">Consent block</h2>
      <p className="text-xs text-black-75 -mt-6">
        295px frost card asking — and confirming — whether the candidate
        consents to recording (Figma node 15323-20788, 4 variants):
        <code> ask</code>, <code>confirmOff</code>, <code>allowed</code>,
        <code> denied</code>. Reuses <code>ChecklistCircleIcon</code>
        and <code>FailFilledIcon</code> with `[&_circle]:fill-*`
        recolouring.
      </p>

      <section className="bg-black-5 rounded-[20px] p-[40px] flex flex-col gap-[16px] items-start">
        <ConsentBlock state="ask" />
        <ConsentBlock state="confirmOff" />
        <ConsentBlock state="allowed" />
        <ConsentBlock state="denied" />
      </section>

      <h2 className="text-h3 font-demibold text-black pt-4">Consent block — functional</h2>
      <p className="text-xs text-black-75 -mt-6">
        Live state machine wiring up the four variants:
        Yes → <code>allowed</code>, No → <code>denied</code>,
        "Turn off recording" → <code>confirmOff</code>, Cancel → back
        to <code>allowed</code>, Yes (in confirm) → <code>denied</code>.
        Click around to trace the full flow.
      </p>

      <section className="bg-black-5 rounded-[20px] p-[40px] flex">
        <ConsentBlockDemo />
      </section>

      {/* ─── Co-pilot section ─────────────────────────────────────────── */}

      <h2 className="text-h3 font-demibold text-black pt-4">Co-pilot section</h2>
      <p className="text-xs text-black-75 -mt-6">
        327px section card that runs the in-call AI assistant. Figma
        frame 12586-8121 covers 7 section types × 4 states (Default /
        Note start / Note / Completed) × Panel No/Yes (assignee
        subtitle). Each variant below is composed from <code>CoPilotSection</code>
        + <code>CoPilotContentBlock</code> + <code>CoPilotScoringPanel</code>
        + <code>ConsentBlock</code> + a notes textarea slot.
      </p>

      {/* ── Closed states ─────────────────────────────── */}
      <h3 className="text-accent font-demibold text-black pt-2">Closed</h3>
      <section className="bg-black-5 rounded-[20px] p-[40px] flex flex-wrap gap-[24px] items-start">
        <div className="flex flex-col gap-[8px]">
          <p className="text-xxs font-medium text-black-75">Closed · Default · Panel = No</p>
          <CoPilotSection title="Introduction" duration="5 min" defaultCollapsed />
        </div>
        <div className="flex flex-col gap-[8px]">
          <p className="text-xxs font-medium text-black-75">Closed · Completed · Panel = No</p>
          <CoPilotSection title="Introduction" duration={null} defaultCollapsed completed />
        </div>
        <div className="flex flex-col gap-[8px]">
          <p className="text-xxs font-medium text-black-75">Closed · Default · Panel = Yes</p>
          <CoPilotSection title="Introduction" subtitle="Paula Hatch (me)" duration="5 min" defaultCollapsed />
        </div>
        <div className="flex flex-col gap-[8px]">
          <p className="text-xxs font-medium text-black-75">Closed · Completed · Panel = Yes</p>
          <CoPilotSection title="Introduction" subtitle="Paula Hatch (me)" duration={null} defaultCollapsed completed />
        </div>
        <div className="flex flex-col gap-[8px]">
          <p className="text-xxs font-medium text-black-75">Closed overall · Default</p>
          <CoPilotSection title="Overall feedback" titleWidth={148} duration="After interview" defaultCollapsed />
        </div>
        <div className="flex flex-col gap-[8px]">
          <p className="text-xxs font-medium text-black-75">Closed overall · Completed</p>
          <CoPilotSection title="Overall feedback" titleWidth={148} duration={null} defaultCollapsed completed />
        </div>
      </section>

      {/* ── Instruction section ───────────────────────── */}
      <h3 className="text-accent font-demibold text-black pt-2">Instruction section</h3>
      <section className="bg-black-5 rounded-[20px] p-[40px] flex flex-wrap gap-[24px] items-start">
        <div className="flex flex-col gap-[8px]">
          <p className="text-xxs font-medium text-black-75">Default · Panel = No</p>
          <CoPilotSection title="Introduction" duration="5 min">
            <CoPilotContentBlock tone="pear" icon={<FaceHappyIcon size={20} />} items={[CO_PILOT_COPY.introQuestion]} />
            <ConsentBlock state="ask" />
            <CoPilotNotes state="default" />
          </CoPilotSection>
        </div>
        <div className="flex flex-col gap-[8px]">
          <p className="text-xxs font-medium text-black-75">Note start · Panel = No</p>
          <CoPilotSection title="Introduction" duration="5 min">
            <CoPilotContentBlock tone="pear" icon={<FaceHappyIcon size={20} />} items={[CO_PILOT_COPY.introQuestion]} />
            <ConsentBlock state="ask" />
            <CoPilotNotes state="note start" />
          </CoPilotSection>
        </div>
        <div className="flex flex-col gap-[8px]">
          <p className="text-xxs font-medium text-black-75">Note · Panel = No</p>
          <CoPilotSection title="Introduction" duration="5 min">
            <CoPilotContentBlock tone="pear" icon={<FaceHappyIcon size={20} />} items={[CO_PILOT_COPY.introQuestion]} />
            <ConsentBlock state="ask" />
            <CoPilotNotes state="note" value={CO_PILOT_COPY.introNote} />
          </CoPilotSection>
        </div>
        <div className="flex flex-col gap-[8px]">
          <p className="text-xxs font-medium text-black-75">Default · Panel = Yes</p>
          <CoPilotSection title="Introduction" subtitle="Paula Hatch (me)" duration="5 min">
            <CoPilotContentBlock tone="pear" icon={<FaceHappyIcon size={20} />} items={[CO_PILOT_COPY.introQuestion]} />
            <ConsentBlock state="ask" />
            <CoPilotNotes state="default" />
          </CoPilotSection>
        </div>
        <div className="flex flex-col gap-[8px]">
          <p className="text-xxs font-medium text-black-75">Note start · Panel = Yes</p>
          <CoPilotSection title="Introduction" subtitle="Paula Hatch (me)" duration="5 min">
            <CoPilotContentBlock tone="pear" icon={<FaceHappyIcon size={20} />} items={[CO_PILOT_COPY.introQuestion]} />
            <ConsentBlock state="ask" />
            <CoPilotNotes state="note start" />
          </CoPilotSection>
        </div>
        <div className="flex flex-col gap-[8px]">
          <p className="text-xxs font-medium text-black-75">Note · Panel = Yes</p>
          <CoPilotSection title="Introduction" subtitle="Paula Hatch (me)" duration="5 min">
            <CoPilotContentBlock tone="pear" icon={<FaceHappyIcon size={20} />} items={[CO_PILOT_COPY.introQuestion]} />
            <ConsentBlock state="ask" />
            <CoPilotNotes state="note" value={CO_PILOT_COPY.introNote} />
          </CoPilotSection>
        </div>
      </section>

      {/* ── Criteria 1 (single question + follow-up) ──── */}
      <h3 className="text-accent font-demibold text-black pt-2">Criteria 1</h3>
      <section className="bg-black-5 rounded-[20px] p-[40px] flex flex-wrap gap-[24px] items-start">
        {[
          { state: 'default', subtitle: undefined, label: 'Default · Panel = No' },
          { state: 'note start', subtitle: undefined, label: 'Note start · Panel = No' },
          { state: 'note', subtitle: undefined, label: 'Note · Panel = No' },
          { state: 'default', subtitle: 'Paula Hatch (me)', label: 'Default · Panel = Yes' },
          { state: 'note start', subtitle: 'Paula Hatch (me)', label: 'Note start · Panel = Yes' },
          { state: 'note', subtitle: 'Paula Hatch (me)', label: 'Note · Panel = Yes' },
        ].map(({ state, subtitle, label }) => (
          <div key={label} className="flex flex-col gap-[8px]">
            <p className="text-xxs font-medium text-black-75">{label}</p>
            <CoPilotSection title="Go-to-Market Strategy Development" subtitle={subtitle} duration="10 min">
              <div className="flex flex-col gap-[8px] items-start w-full">
                <CoPilotContentBlock tone="pear" icon={<ReflectionIcon size={20} />} items={[CO_PILOT_COPY.goToMarketQ]} />
                <CoPilotContentBlock tone="frost" icon={<MoreQuestionsIcon size={20} />} items={CO_PILOT_COPY.goToMarketFollow} />
              </div>
              <CoPilotScoringPanel value={state === 'note' ? 'happy' : undefined} />
              <CoPilotNotes state={state} value={state === 'note' ? CO_PILOT_COPY.goToMarketNote : undefined} />
            </CoPilotSection>
          </div>
        ))}
      </section>

      {/* ── Criteria 2 (two questions + scoring) ──────── */}
      <h3 className="text-accent font-demibold text-black pt-2">Criteria 2</h3>
      <section className="bg-black-5 rounded-[20px] p-[40px] flex flex-wrap gap-[24px] items-start">
        {[
          { state: 'default', subtitle: undefined, label: 'Default · Panel = No' },
          { state: 'note start', subtitle: undefined, label: '2 note start · Panel = No' },
          { state: 'note', subtitle: undefined, label: '2 note · Panel = No' },
          { state: 'default', subtitle: 'Paula Hatch (me)', label: 'Default · Panel = Yes' },
          { state: 'note start', subtitle: 'Paula Hatch (me)', label: '2 note start · Panel = Yes' },
          { state: 'note', subtitle: 'Paula Hatch (me)', label: '2 note · Panel = Yes' },
        ].map(({ state, subtitle, label }) => (
          <div key={label} className="flex flex-col gap-[8px]">
            <p className="text-xxs font-medium text-black-75">{label}</p>
            <CoPilotSection title="Go-to-Market Strategy Development" subtitle={subtitle} duration="10 min">
              {[1, 2].map((i) => (
                <div key={i} className="flex flex-col gap-[8px] items-start w-full">
                  <CoPilotContentBlock tone="pear" icon={<ReflectionIcon size={20} />} items={[CO_PILOT_COPY.goToMarketQ]} start={i} />
                  <CoPilotContentBlock tone="frost" icon={<MoreQuestionsIcon size={20} />} items={CO_PILOT_COPY.goToMarketFollow} />
                </div>
              ))}
              <CoPilotScoringPanel value={state === 'note' ? 'somewhatHappy' : undefined} />
              <CoPilotNotes state={state} value={state === 'note' ? CO_PILOT_COPY.goToMarketNote : undefined} />
            </CoPilotSection>
          </div>
        ))}
      </section>

      {/* ── Close out (pear + frost next-step + notes) ── */}
      <h3 className="text-accent font-demibold text-black pt-2">Close out</h3>
      <section className="bg-black-5 rounded-[20px] p-[40px] flex flex-wrap gap-[24px] items-start">
        {[
          { state: 'default', subtitle: undefined, label: 'Default · Panel = No' },
          { state: 'note start', subtitle: undefined, label: 'Note start · Panel = No' },
          { state: 'note', subtitle: undefined, label: 'Note · Panel = No' },
          { state: 'default', subtitle: 'Paula Hatch (me)', label: 'Default · Panel = Yes' },
          { state: 'note start', subtitle: 'Paula Hatch (me)', label: 'Note start · Panel = Yes' },
          { state: 'note', subtitle: 'Paula Hatch (me)', label: 'Note · Panel = Yes' },
        ].map(({ state, subtitle, label }) => (
          <div key={label} className="flex flex-col gap-[8px]">
            <p className="text-xxs font-medium text-black-75">{label}</p>
            <CoPilotSection title="Close out" subtitle={subtitle} duration="5 min">
              <div className="flex flex-col gap-[8px] items-start w-full">
                <CoPilotContentBlock tone="pear" icon={<ReflectionIcon size={20} />} items={[CO_PILOT_COPY.goToMarketQ]} />
                <CoPilotContentBlock tone="frost" icon={<MoreQuestionsIcon size={20} />} items={CO_PILOT_COPY.closeOutFollow} />
              </div>
              <CoPilotNotes state={state} value={state === 'note' ? CO_PILOT_COPY.goToMarketNote : undefined} />
            </CoPilotSection>
          </div>
        ))}
      </section>

      {/* ── Checklist Questions ───────────────────────── */}
      <h3 className="text-accent font-demibold text-black pt-2">Checklist questions (Screening)</h3>
      <section className="bg-black-5 rounded-[20px] p-[40px] flex flex-wrap gap-[24px] items-start">
        {[
          { state: 'default', label: 'Default · Panel = No', filled: false },
          { state: 'note start', label: 'Note start · Panel = No', filled: false },
          { state: 'note', label: 'Completed · Panel = No', filled: true },
        ].map(({ state, label, filled }) => (
          <div key={label} className="flex flex-col gap-[8px]">
            <p className="text-xxs font-medium text-black-75">{label}</p>
            <CoPilotSection title="Screening questions" duration="5 min">
              {CO_PILOT_COPY.screening.map((q, i) => (
                <div key={i} className="flex flex-col gap-[8px] items-start w-full">
                  <CoPilotContentBlock tone="pear" icon={<ReflectionIcon size={20} />} items={[q]} start={i + 1} />
                  <CoPilotNotes
                    state={state}
                    value={filled ? CO_PILOT_COPY.screeningNotes[i] : undefined}
                  />
                </div>
              ))}
            </CoPilotSection>
          </div>
        ))}
      </section>

      {/* ── First round ───────────────────────────────── */}
      <h3 className="text-accent font-demibold text-black pt-2">First round questions</h3>
      <section className="bg-black-5 rounded-[20px] p-[40px] flex flex-wrap gap-[24px] items-start">
        {[
          { state: 'default', label: 'Default · Panel = No' },
          { state: 'note start', label: 'Note start · Panel = No' },
          { state: 'note', label: 'Completed · Panel = No' },
        ].map(({ state, label }) => (
          <div key={label} className="flex flex-col gap-[8px]">
            <p className="text-xxs font-medium text-black-75">{label}</p>
            <CoPilotSection title="Experience & Skill Validation" duration="10 min">
              {CO_PILOT_COPY.firstRound.map((q, i) => (
                <CoPilotContentBlock
                  key={i}
                  tone="pear"
                  icon={<ReflectionIcon size={20} />}
                  items={[q]}
                  start={i + 1}
                />
              ))}
              <CoPilotScoringPanel value={state === 'note' ? 'happy' : undefined} />
              <CoPilotNotes state={state} value={state === 'note' ? CO_PILOT_COPY.goToMarketNote : undefined} />
            </CoPilotSection>
          </div>
        ))}
      </section>

      {/* ── Overall feedback ──────────────────────────── */}
      <h3 className="text-accent font-demibold text-black pt-2">Overall feedback</h3>
      <section className="bg-black-5 rounded-[20px] p-[40px] flex flex-wrap gap-[24px] items-start">
        {[
          { state: 'default', label: 'Default · Panel = No' },
          { state: 'note start', label: 'Note start · Panel = No' },
          { state: 'note', label: 'Note · Panel = No' },
        ].map(({ state, label }) => (
          <div key={label} className="flex flex-col gap-[8px]">
            <p className="text-xxs font-medium text-black-75">{label}</p>
            <CoPilotSection
              title="Overall feedback"
              titleWidth={148}
              duration="After interview"
            >
              <CoPilotNotes
                state={state}
                placeholder={CO_PILOT_COPY.overallPlaceholder}
                value={state === 'note' ? CO_PILOT_COPY.introNote : undefined}
              />
            </CoPilotSection>
          </div>
        ))}
      </section>

      {/* ── Interview complete CTA (final footer state) ─ */}
      <h3 className="text-accent font-demibold text-black pt-2">Interview complete CTA</h3>
      <p className="text-xs text-black-75 -mt-6">
        Footer CTA / state for the in-call assistant (Figma node
        15318-20783) — sits at the very bottom of the side panel.
        Two states: <code>pending</code> (outlined emerald secondary
        `Button` with a 16px filled checklist circle) and
        <code> completed</code> (read-only "Interview completed" label
        + 24px filled checklist circle).
      </p>
      <section className="bg-black-5 rounded-[20px] p-[40px] flex flex-wrap gap-[40px] items-start">
        <div className="flex flex-col gap-[8px]">
          <p className="text-xxs font-medium text-black-75">Pending</p>
          <InterviewCompleteButton state="pending" />
        </div>
        <div className="flex flex-col gap-[8px]">
          <p className="text-xxs font-medium text-black-75">Completed</p>
          <InterviewCompleteButton state="completed" />
        </div>
      </section>
    </div>
  )
}

// ── Interview assistant — Dark mode ────────────────────────────────────────────

function InterviewAssistantDarkTab() {
  const STATES = ['nonExisting', 'sad', 'somewhatSad', 'neutral', 'somewhatHappy', 'happy']

  return (
    <div className="flex flex-col gap-[40px]">
      <p className="text-sm text-black-75">
        Dark-mode variants of the in-call AI assistant components — for
        when the host conferencing app (Teams / Zoom) renders the side
        panel in dark mode. Showcased on a black backdrop to reflect
        the surrounding chrome.
      </p>

      <h2 className="text-h3 font-demibold text-black">NPS smiley — dark mode</h2>
      <p className="text-xs text-black-75 -mt-6">
        Dark-mode palette for `NpsSmileyButton` (Figma node 16982-40985):
        <code> nonExisting</code> → black-25, <code>neutral</code> → white,
        <code> somewhatHappy</code> → lime, <code>happy</code> → leaf.
        Sad / somewhatSad keep their stop / warning colours. Toggle via
        the new <code>darkMode</code> prop on the existing component —
        no duplicate component.
      </p>

      <section className="bg-black rounded-[20px] p-[40px] flex flex-col gap-[24px] items-start">
        <p className="text-xxs font-medium text-white/70">Big · Outlined</p>
        <div className="flex items-center gap-[24px]">
          {STATES.map((s) => (
            <NpsSmileyButton key={s} darkMode state={s} size="big" />
          ))}
        </div>

        <p className="text-xxs font-medium text-white/70 pt-[16px]">Big · Filled</p>
        <div className="flex items-center gap-[24px]">
          {STATES.map((s) => (
            <NpsSmileyButton key={s} darkMode state={s} size="big" selected />
          ))}
        </div>

        <p className="text-xxs font-medium text-white/70 pt-[16px]">Small · Outlined</p>
        <div className="flex items-center gap-[24px]">
          {STATES.map((s) => (
            <NpsSmileyButton key={s} darkMode state={s} size="small" />
          ))}
        </div>

        <p className="text-xxs font-medium text-white/70 pt-[16px]">Small · Filled</p>
        <div className="flex items-center gap-[24px]">
          {STATES.map((s) => (
            <NpsSmileyButton key={s} darkMode state={s} size="small" selected />
          ))}
        </div>
      </section>

      <h2 className="text-h3 font-demibold text-black pt-2">Co-pilot header — dark mode</h2>
      <p className="text-xs text-black-75 -mt-6">
        Dark variant of <code>CoPilotHeader</code> (Figma node
        16974-37450). Reuses the same component with a new
        <code> darkMode</code> prop — palette flips to
        <code> bg-black</code> + white text + white hairline divider.
        Layout is unchanged (375px, justify-between).
      </p>
      <section className="bg-black rounded-[20px] p-[40px] flex">
        <CoPilotHeader darkMode />
      </section>

      <h2 className="text-h3 font-demibold text-black pt-2">Consent block — dark mode</h2>
      <p className="text-xs text-black-75 -mt-6">
        Dark variant of <code>ConsentBlock</code> (Figma node
        16974-37532). Reuses the same component with a new
        <code> darkMode</code> prop — card surface flips
        <code> bg-frost</code> → <code>bg-ocean</code>, body copy
        flips black → white. Inner CTAs stay legible: outlined No / Yes
        keep their white bg + red / emerald text, filled Yes stays
        emerald, status icons (check / X) keep their emerald / stop
        disc.
      </p>
      <section className="bg-black rounded-[20px] p-[40px] flex flex-col gap-[16px] items-start">
        <ConsentBlock darkMode state="ask" />
        <ConsentBlock darkMode state="confirmOff" />
        <ConsentBlock darkMode state="allowed" />
        <ConsentBlock darkMode state="denied" />
      </section>

      <h2 className="text-h3 font-demibold text-black pt-2">Co-pilot section — dark mode</h2>
      <p className="text-xs text-black-75 -mt-6">
        Dark variant of <code>CoPilotSection</code> + body primitives
        (Figma frame 16974-36980, same 7 types × 4 states matrix as
        light mode). Each component takes the same <code>darkMode</code>
        prop — no duplicate components. Palette swaps:
        <code> bg-white</code> card → transparent + black-25 border,
        all text → white, pear pill → forest, frost pill → ocean,
        notes textarea → black bg + black-25 border + black-25
        placeholder. Smileys / consent / header all wired up.
      </p>

      {/* Closed states */}
      <h3 className="text-accent font-demibold text-black pt-2">Closed</h3>
      <section className="bg-black rounded-[20px] p-[40px] flex flex-wrap gap-[24px] items-start">
        <div className="flex flex-col gap-[8px]">
          <p className="text-xxs font-medium text-white/70">Closed · Default · Panel = No</p>
          <CoPilotSection darkMode title="Introduction" duration="5 min" defaultCollapsed />
        </div>
        <div className="flex flex-col gap-[8px]">
          <p className="text-xxs font-medium text-white/70">Closed · Completed · Panel = No</p>
          <CoPilotSection darkMode title="Introduction" duration={null} defaultCollapsed completed />
        </div>
        <div className="flex flex-col gap-[8px]">
          <p className="text-xxs font-medium text-white/70">Closed · Default · Panel = Yes</p>
          <CoPilotSection darkMode title="Introduction" subtitle="Paula Hatch (me)" duration="5 min" defaultCollapsed />
        </div>
        <div className="flex flex-col gap-[8px]">
          <p className="text-xxs font-medium text-white/70">Closed · Completed · Panel = Yes</p>
          <CoPilotSection darkMode title="Introduction" subtitle="Paula Hatch (me)" duration={null} defaultCollapsed completed />
        </div>
        <div className="flex flex-col gap-[8px]">
          <p className="text-xxs font-medium text-white/70">Closed overall · Default</p>
          <CoPilotSection darkMode title="Overall feedback" titleWidth={148} duration="After interview" defaultCollapsed />
        </div>
        <div className="flex flex-col gap-[8px]">
          <p className="text-xxs font-medium text-white/70">Closed overall · Completed</p>
          <CoPilotSection darkMode title="Overall feedback" titleWidth={148} duration={null} defaultCollapsed completed />
        </div>
      </section>

      {/* Instruction section */}
      <h3 className="text-accent font-demibold text-black pt-2">Instruction section</h3>
      <section className="bg-black rounded-[20px] p-[40px] flex flex-wrap gap-[24px] items-start">
        {[
          { state: 'default', subtitle: undefined, label: 'Default · Panel = No' },
          { state: 'note start', subtitle: undefined, label: 'Note start · Panel = No' },
          { state: 'note', subtitle: undefined, label: 'Note · Panel = No' },
          { state: 'default', subtitle: 'Paula Hatch (me)', label: 'Default · Panel = Yes' },
          { state: 'note start', subtitle: 'Paula Hatch (me)', label: 'Note start · Panel = Yes' },
          { state: 'note', subtitle: 'Paula Hatch (me)', label: 'Note · Panel = Yes' },
        ].map(({ state, subtitle, label }) => (
          <div key={label} className="flex flex-col gap-[8px]">
            <p className="text-xxs font-medium text-white/70">{label}</p>
            <CoPilotSection darkMode title="Introduction" subtitle={subtitle} duration="5 min">
              <CoPilotContentBlock darkMode tone="pear" icon={<FaceHappyIcon size={20} />} items={[CO_PILOT_COPY.introQuestion]} />
              <ConsentBlock darkMode state="ask" />
              <CoPilotNotes darkMode state={state} value={state === 'note' ? CO_PILOT_COPY.introNote : undefined} />
            </CoPilotSection>
          </div>
        ))}
      </section>

      {/* Criteria 1 */}
      <h3 className="text-accent font-demibold text-black pt-2">Criteria 1</h3>
      <section className="bg-black rounded-[20px] p-[40px] flex flex-wrap gap-[24px] items-start">
        {[
          { state: 'default', subtitle: undefined, label: 'Default · Panel = No' },
          { state: 'note start', subtitle: undefined, label: 'Note start · Panel = No' },
          { state: 'note', subtitle: undefined, label: 'Note · Panel = No' },
          { state: 'default', subtitle: 'Paula Hatch (me)', label: 'Default · Panel = Yes' },
          { state: 'note start', subtitle: 'Paula Hatch (me)', label: 'Note start · Panel = Yes' },
          { state: 'note', subtitle: 'Paula Hatch (me)', label: 'Note · Panel = Yes' },
        ].map(({ state, subtitle, label }) => (
          <div key={label} className="flex flex-col gap-[8px]">
            <p className="text-xxs font-medium text-white/70">{label}</p>
            <CoPilotSection darkMode title="Go-to-Market Strategy Development" subtitle={subtitle} duration="10 min">
              <div className="flex flex-col gap-[8px] items-start w-full">
                <CoPilotContentBlock darkMode tone="pear" icon={<ReflectionIcon size={20} />} items={[CO_PILOT_COPY.goToMarketQ]} />
                <CoPilotContentBlock darkMode tone="frost" icon={<MoreQuestionsIcon size={20} />} items={CO_PILOT_COPY.goToMarketFollow} />
              </div>
              <CoPilotScoringPanel darkMode value={state === 'note' ? 'happy' : undefined} />
              <CoPilotNotes darkMode state={state} value={state === 'note' ? CO_PILOT_COPY.goToMarketNote : undefined} />
            </CoPilotSection>
          </div>
        ))}
      </section>

      {/* Criteria 2 */}
      <h3 className="text-accent font-demibold text-black pt-2">Criteria 2</h3>
      <section className="bg-black rounded-[20px] p-[40px] flex flex-wrap gap-[24px] items-start">
        {[
          { state: 'default', subtitle: undefined, label: 'Default · Panel = No' },
          { state: 'note start', subtitle: undefined, label: '2 note start · Panel = No' },
          { state: 'note', subtitle: undefined, label: '2 note · Panel = No' },
          { state: 'default', subtitle: 'Paula Hatch (me)', label: 'Default · Panel = Yes' },
          { state: 'note start', subtitle: 'Paula Hatch (me)', label: '2 note start · Panel = Yes' },
          { state: 'note', subtitle: 'Paula Hatch (me)', label: '2 note · Panel = Yes' },
        ].map(({ state, subtitle, label }) => (
          <div key={label} className="flex flex-col gap-[8px]">
            <p className="text-xxs font-medium text-white/70">{label}</p>
            <CoPilotSection darkMode title="Go-to-Market Strategy Development" subtitle={subtitle} duration="10 min">
              {[1, 2].map((i) => (
                <div key={i} className="flex flex-col gap-[8px] items-start w-full">
                  <CoPilotContentBlock darkMode tone="pear" icon={<ReflectionIcon size={20} />} items={[CO_PILOT_COPY.goToMarketQ]} start={i} />
                  <CoPilotContentBlock darkMode tone="frost" icon={<MoreQuestionsIcon size={20} />} items={CO_PILOT_COPY.goToMarketFollow} />
                </div>
              ))}
              <CoPilotScoringPanel darkMode value={state === 'note' ? 'somewhatHappy' : undefined} />
              <CoPilotNotes darkMode state={state} value={state === 'note' ? CO_PILOT_COPY.goToMarketNote : undefined} />
            </CoPilotSection>
          </div>
        ))}
      </section>

      {/* Close out */}
      <h3 className="text-accent font-demibold text-black pt-2">Close out</h3>
      <section className="bg-black rounded-[20px] p-[40px] flex flex-wrap gap-[24px] items-start">
        {[
          { state: 'default', subtitle: undefined, label: 'Default · Panel = No' },
          { state: 'note start', subtitle: undefined, label: 'Note start · Panel = No' },
          { state: 'note', subtitle: undefined, label: 'Note · Panel = No' },
          { state: 'default', subtitle: 'Paula Hatch (me)', label: 'Default · Panel = Yes' },
          { state: 'note start', subtitle: 'Paula Hatch (me)', label: 'Note start · Panel = Yes' },
          { state: 'note', subtitle: 'Paula Hatch (me)', label: 'Note · Panel = Yes' },
        ].map(({ state, subtitle, label }) => (
          <div key={label} className="flex flex-col gap-[8px]">
            <p className="text-xxs font-medium text-white/70">{label}</p>
            <CoPilotSection darkMode title="Close out" subtitle={subtitle} duration="5 min">
              <div className="flex flex-col gap-[8px] items-start w-full">
                <CoPilotContentBlock darkMode tone="pear" icon={<ReflectionIcon size={20} />} items={[CO_PILOT_COPY.goToMarketQ]} />
                <CoPilotContentBlock darkMode tone="frost" icon={<MoreQuestionsIcon size={20} />} items={CO_PILOT_COPY.closeOutFollow} />
              </div>
              <CoPilotNotes darkMode state={state} value={state === 'note' ? CO_PILOT_COPY.goToMarketNote : undefined} />
            </CoPilotSection>
          </div>
        ))}
      </section>

      {/* Checklist Questions */}
      <h3 className="text-accent font-demibold text-black pt-2">Checklist questions (Screening)</h3>
      <section className="bg-black rounded-[20px] p-[40px] flex flex-wrap gap-[24px] items-start">
        {[
          { state: 'default', label: 'Default · Panel = No', filled: false },
          { state: 'note start', label: 'Note start · Panel = No', filled: false },
          { state: 'note', label: 'Completed · Panel = No', filled: true },
        ].map(({ state, label, filled }) => (
          <div key={label} className="flex flex-col gap-[8px]">
            <p className="text-xxs font-medium text-white/70">{label}</p>
            <CoPilotSection darkMode title="Screening questions" duration="5 min">
              {CO_PILOT_COPY.screening.map((q, i) => (
                <div key={i} className="flex flex-col gap-[8px] items-start w-full">
                  <CoPilotContentBlock darkMode tone="pear" icon={<ReflectionIcon size={20} />} items={[q]} start={i + 1} />
                  <CoPilotNotes darkMode state={state} value={filled ? CO_PILOT_COPY.screeningNotes[i] : undefined} />
                </div>
              ))}
            </CoPilotSection>
          </div>
        ))}
      </section>

      {/* First round */}
      <h3 className="text-accent font-demibold text-black pt-2">First round questions</h3>
      <section className="bg-black rounded-[20px] p-[40px] flex flex-wrap gap-[24px] items-start">
        {[
          { state: 'default', label: 'Default · Panel = No' },
          { state: 'note start', label: 'Note start · Panel = No' },
          { state: 'note', label: 'Completed · Panel = No' },
        ].map(({ state, label }) => (
          <div key={label} className="flex flex-col gap-[8px]">
            <p className="text-xxs font-medium text-white/70">{label}</p>
            <CoPilotSection darkMode title="Experience & Skill Validation" duration="10 min">
              {CO_PILOT_COPY.firstRound.map((q, i) => (
                <CoPilotContentBlock
                  key={i}
                  darkMode
                  tone="pear"
                  icon={<ReflectionIcon size={20} />}
                  items={[q]}
                  start={i + 1}
                />
              ))}
              <CoPilotScoringPanel darkMode value={state === 'note' ? 'happy' : undefined} />
              <CoPilotNotes darkMode state={state} value={state === 'note' ? CO_PILOT_COPY.goToMarketNote : undefined} />
            </CoPilotSection>
          </div>
        ))}
      </section>

      {/* Overall feedback */}
      <h3 className="text-accent font-demibold text-black pt-2">Overall feedback</h3>
      <section className="bg-black rounded-[20px] p-[40px] flex flex-wrap gap-[24px] items-start">
        {[
          { state: 'default', label: 'Default · Panel = No' },
          { state: 'note start', label: 'Note start · Panel = No' },
          { state: 'note', label: 'Note · Panel = No' },
        ].map(({ state, label }) => (
          <div key={label} className="flex flex-col gap-[8px]">
            <p className="text-xxs font-medium text-white/70">{label}</p>
            <CoPilotSection darkMode title="Overall feedback" titleWidth={148} duration="After interview">
              <CoPilotNotes
                darkMode
                state={state}
                placeholder={CO_PILOT_COPY.overallPlaceholder}
                value={state === 'note' ? CO_PILOT_COPY.introNote : undefined}
              />
            </CoPilotSection>
          </div>
        ))}
      </section>

      <h2 className="text-h3 font-demibold text-black pt-2">SSO sign-in — dark mode</h2>
      <p className="text-xs text-black-75 -mt-6">
        "Continue with Microsoft" SSO row (Figma node 16987-38867).
        Reuses the existing <code>BrowserDownloadButton</code> with a
        new <code>darkMode</code> prop — same shape, only the palette
        flips: <code>border-black</code> → <code>border-black-25</code>,
        <code> bg-white</code> → <code>bg-transparent</code>,
        <code> hover:bg-frost</code> → <code>hover:bg-ocean</code>,
        text → white. 350px width via the existing className override.
      </p>
      <section className="bg-black rounded-[20px] p-[40px] flex flex-col gap-[24px] items-start">
        <p className="text-xxs font-medium text-white/70">Default · hover bg = ocean</p>
        <BrowserDownloadButton
          darkMode
          label="Continue with Microsoft"
          icon={<MicrosoftLogo size={24} />}
          rightIcon={null}
          className="w-[350px]"
        />
        <p className="text-xxs font-medium text-white/70 pt-[16px]">Other SSO providers — same dark treatment</p>
        <BrowserDownloadButton
          darkMode
          label="Continue with Google"
          icon={<GoogleLogo size={24} />}
          rightIcon={null}
          className="w-[350px]"
        />
      </section>

      <h2 className="text-h3 font-demibold text-black pt-2">Interview complete CTA — dark mode</h2>
      <p className="text-xs text-black-75 -mt-6">
        Dark variant of <code>InterviewCompleteButton</code> (Figma
        node 16974-37525). Same component, new <code>darkMode</code>
        prop — pending flips from outlined secondary to filled
        emerald primary so the CTA reads on the black panel; completed
        label flips black → white. Status check disc stays emerald.
      </p>
      <section className="bg-black rounded-[20px] p-[40px] flex flex-wrap gap-[40px] items-start">
        <div className="flex flex-col gap-[8px]">
          <p className="text-xxs font-medium text-white/70">Pending</p>
          <InterviewCompleteButton darkMode state="pending" />
        </div>
        <div className="flex flex-col gap-[8px]">
          <p className="text-xxs font-medium text-white/70">Completed</p>
          <InterviewCompleteButton darkMode state="completed" />
        </div>
      </section>
    </div>
  )
}

function InPersonInterviewTab() {
  return (
    <div className="flex flex-col gap-[40px]">
      <p className="text-sm text-black-75 max-w-[760px]">
        In-person interview — components used when the interviewer
        runs the interview face-to-face rather than over a video
        conferencing tool. The <code>TalkingIndicator</code>{' '}
        voice-activity glyph used inside the recording control lives
        in the Small components tab.
      </p>

      <p className="text-sm text-black-75 max-w-[760px] mt-[8px]">
        Recording control (Figma node 16333-58033) — label +{' '}
        <code>TalkingIndicator</code> on the left, 48px{' '}
        <code>RoundFilledButton</code> on the right. Tapping the button
        toggles between Paused (Rec disc, indicator at rest) and
        Recording (Pause disc, indicator animating). Controlled or
        uncontrolled.
      </p>

      <Section title="Recording component — interactive">
        <div className="inline-flex w-fit">
          <RecordingComponent />
        </div>
      </Section>

      <Section title="Recording component — both states (static)">
        <div className="flex flex-wrap gap-[80px] items-end">
          <div className="flex flex-col gap-[8px]">
            <p className="text-xxs font-medium text-black-50">Paused</p>
            <RecordingComponent recording={false} onChange={() => {}} />
          </div>
          <div className="flex flex-col gap-[8px]">
            <p className="text-xxs font-medium text-black-50">Recording</p>
            <RecordingComponent recording onChange={() => {}} />
          </div>
        </div>
      </Section>

      <p className="text-sm text-black-75 max-w-[760px] mt-[8px]">
        In-person interview page header (Figma node 16333-58065) —
        1062px white shell. Brand row + role + round on top, 24px
        candidate name below, and a <code>RecordingComponent</code>{' '}
        toggle on the right. Sits at the top of the in-person
        interview desktop page.
      </p>

      <Section title="In-person interview header">
        <InPersonInterviewHeader />
      </Section>

      <p className="text-sm text-black-75 max-w-[760px] mt-[8px]">
        In-person interview section card (Figma frame 16341-58080,
        16 variants — 8 types × 2 attributes). Sister of{' '}
        <code>InterviewPlanBlock</code> for the live interview view:
        no edit-icons in the header, slot-based body composed from{' '}
        <code>InPersonHintBlock</code> + <code>InPersonNotes</code> +{' '}
        <code>ScoringRubric</code>. Two attribute variants —{' '}
        <code>noEdit</code> (black border) and{' '}
        <code>questionAssigned</code> (ocean border + "Questions
        asked by:" line above the body).
      </p>

      <InPersonInterviewBlockShowcase />
    </div>
  )
}

// ── In-person interview block — 16-variant showcase ───────────────────────────

const IN_PERSON_INTRO = {
  title: 'Introduction',
  duration: '5 mins',
  goal: 'Establish a good first impression',
}
const IN_PERSON_SCREENING = {
  title: 'Screening questions',
  duration: '10 mins',
  goal: 'Validate core HR and People Partnering experience relevant to the role',
}
const IN_PERSON_HIRING = {
  title: 'Hiring criteria',
  duration: '15 mins',
  goal: 'Assess the criteria that this role is hired against',
}
const IN_PERSON_CLOSE = {
  title: 'Close out',
  duration: '5 mins',
  goal: 'Outline the next steps in the interview process',
}
const IN_PERSON_OVERALL = {
  title: 'Overall feedback',
  duration: '- mins',
  goal: 'Write down your overall impression of the candidate, strength, weakness, motivation ect.',
}

const SCREENING_QUESTIONS = [
  'What are your current salary expectations?',
  'What prompted your interest in this role and our company?',
  'What is your current notice period or availability?',
  'Why are you leaving (or why did you leave) your current/most recent role?',
  'Are you eligible to work in the Country/Region that this role is based in?',
]

const HIRING_PAIRS = [
  {
    question: 'Tell me about a time when you developed or led a go-to-market strategy for a product launch. How did you approach it, what was your biggest challenges and how did you overcome them?',
    followUps: [
      'What were your key goals and how did you define them?',
      'How did you determine target audiences and channels?',
    ],
  },
  {
    question: 'Describe a moment where you challenged a senior leader\'s decision. What approach did you take and what did you learn?',
    followUps: [
      'Who was involved and what was the outcome?',
      'What would you do differently next time?',
    ],
  },
  {
    question: 'Walk me through a project where you had to ramp up on a new domain quickly. How did you become effective fast?',
    followUps: [
      'What resources did you lean on?',
      'How did you measure your own progress?',
    ],
  },
]

const HIRING_RUBRIC = [
  { state: 'nonExisting', description: 'Candidate don’t have this criteria.' },
  { state: 'sad',         description: 'Generic global messaging.' },
  { state: 'somewhatSad', description: 'Clear story + one metric.' },
  { state: 'neutral',     description: 'Clear adaptation + one test.' },
  { state: 'somewhatHappy', description: 'Multiple refinements based on feedback.' },
  { state: 'happy',       description: 'Data-driven localization with high engagement.' },
]

// Outlined checklist circle for screening question hints. The default
// `ChecklistCircleIcon` ships as a filled emerald disc + white check;
// we strip the inner fill so only the ring + check render outlined
// (matches Figma node 16341-58415 "Hire" overlay shape).
function ScreeningQuestionIcon() {
  return (
    <ChecklistCircleIcon
      size={20}
      className="[&_circle]:fill-transparent [&_circle]:stroke-black [&_circle]:[stroke-width:2] [&_path]:fill-black"
    />
  )
}

// "Next steps" icon for the Close-out frost pill — outlined circle
// with an arrow inside. We don't ship a circled-arrow primitive, so
// we compose it from a 16px `ArrowRightIcon` inside a 20px ring.
function NextStepsIcon() {
  return (
    <span className="inline-flex items-center justify-center size-[20px] rounded-full border border-black">
      <ArrowRightIcon size={12} />
    </span>
  )
}

function IntroBody({ number = 1 }) {
  return (
    <div className="flex flex-col gap-[24px] items-start w-full">
      <InPersonHintBlock
        tone="pear"
        icon={<FaceHappyIcon size={20} />}
        number={number}
        title="Welcome candidate"
        description="Briefly share who you are, your role, and what to expect from the interview. Then invite the candidate to introduce themselves and talk a little about their background."
      />
      <InPersonNotes />
    </div>
  )
}

function OverallFeedbackBody() {
  return (
    <div className="flex flex-col gap-[24px] items-start w-full">
      <InPersonNotes />
    </div>
  )
}

// Screening — N (Question pear pill + notes) cells in 2-up flow.
// Per Figma node 16341-58402 each question gets its OWN notes
// textarea below it (because each screening answer is short and
// captured per-question). Optional rubric below.
function ScreeningBody({ withRubric = false }) {
  const cells = SCREENING_QUESTIONS.map((q, i) => (
    <div key={i} className="flex flex-col gap-[8px] items-start w-[487px]">
      <InPersonHintBlock
        tone="pear"
        icon={<ScreeningQuestionIcon />}
        number={i + 1}
        title="Question"
        description={q}
      />
      <InPersonNotes width={487} />
    </div>
  ))
  return (
    <div className="flex flex-col gap-[24px] items-start w-[998px]">
      <div className="flex flex-wrap gap-[24px] items-start w-[998px]">
        {cells}
      </div>
      {withRubric && <ScoringRubric items={HIRING_RUBRIC} />}
    </div>
  )
}

// Hiring criteria 1/2/3 — N (Question pear pill + Follow-up frost
// pill) PAIRS, each pair occupying a 998px 2-column row. Single
// ScoringRubric strip below, single full-width notes textarea at
// the bottom (matches Figma node 16341-58421 / 437 / 456).
function HiringCriteriaBody({ count = 1 }) {
  const pairs = HIRING_PAIRS.slice(0, count).map((p, i) => (
    <div key={i} className="flex gap-[24px] items-start w-[998px]">
      <InPersonHintBlock
        tone="pear"
        icon={<ReflectionIcon size={20} />}
        number={i + 1}
        title="Question"
        description={p.question}
        fluid
      />
      <InPersonHintBlock
        tone="frost"
        icon={<MoreQuestionsIcon size={20} />}
        title="Follow up questions"
        bullets={p.followUps}
        fluid
      />
    </div>
  ))
  return (
    <div className="flex flex-col gap-[24px] items-start w-full">
      {pairs}
      <ScoringRubric items={HIRING_RUBRIC} />
      <InPersonNotes />
    </div>
  )
}

// Close out — single (Question pear pill + Next-steps frost pill)
// pair in a 998px 2-column row, single full-width notes textarea
// below (matches Figma node 16341-58478).
function CloseOutBody({ number = 10 }) {
  return (
    <div className="flex flex-col gap-[24px] items-start w-full">
      <div className="flex gap-[24px] items-start w-[998px]">
        <InPersonHintBlock
          tone="pear"
          icon={<ReflectionIcon size={20} />}
          number={number}
          title="Question"
          description="Do you have any questions for us regarding the role or our company?"
          fluid
        />
        <InPersonHintBlock
          tone="frost"
          icon={<NextStepsIcon />}
          title="Next steps"
          bullets={[
            'Our next step, if successful, will be a skills and achievements interview.',
            'We’re aiming to complete this within the next week.',
          ]}
          fluid
        />
      </div>
      <InPersonNotes />
    </div>
  )
}

function VariantLabel({ children }) {
  return (
    <p className="text-xxs-strong font-demibold uppercase tracking-wider text-black-50">
      {children}
    </p>
  )
}

function InPersonInterviewBlockShowcase() {
  return (
    <div className="flex flex-col gap-[24px]">
      {/* Closed (collapsed header only) */}
      <VariantLabel>Closed — No edit</VariantLabel>
      <InPersonInterviewBlock
        {...IN_PERSON_INTRO}
        attribute="noEdit"
        defaultCollapsed
      />

      <VariantLabel>Closed — Question assigned</VariantLabel>
      <InPersonInterviewBlock
        {...IN_PERSON_INTRO}
        attribute="questionAssigned"
        assigneeName="Paula Hatch"
        defaultCollapsed
      />

      {/* Introduction */}
      <VariantLabel>Introduction — No edit</VariantLabel>
      <InPersonInterviewBlock {...IN_PERSON_INTRO} attribute="noEdit">
        <IntroBody number={1} />
      </InPersonInterviewBlock>

      <VariantLabel>Introduction — Question assigned</VariantLabel>
      <InPersonInterviewBlock
        {...IN_PERSON_INTRO}
        attribute="questionAssigned"
        assigneeName="Paula Hatch"
      >
        <IntroBody number={1} />
      </InPersonInterviewBlock>

      {/* Screening */}
      <VariantLabel>Screening — No edit</VariantLabel>
      <InPersonInterviewBlock {...IN_PERSON_SCREENING} attribute="noEdit">
        <ScreeningBody />
      </InPersonInterviewBlock>

      <VariantLabel>Screening — Question assigned</VariantLabel>
      <InPersonInterviewBlock
        {...IN_PERSON_SCREENING}
        attribute="questionAssigned"
        assigneeName="Paula Hatch"
      >
        <ScreeningBody />
      </InPersonInterviewBlock>

      {/* Screening with rubric */}
      <VariantLabel>Screening with rubric — No edit</VariantLabel>
      <InPersonInterviewBlock {...IN_PERSON_SCREENING} attribute="noEdit">
        <ScreeningBody withRubric />
      </InPersonInterviewBlock>

      <VariantLabel>Screening with rubric — Question assigned</VariantLabel>
      <InPersonInterviewBlock
        {...IN_PERSON_SCREENING}
        attribute="questionAssigned"
        assigneeName="Paula Hatch"
      >
        <ScreeningBody withRubric />
      </InPersonInterviewBlock>

      {/* Hiring criteria 1 / 2 / 3 */}
      <VariantLabel>Hiring criteria 1 — No edit</VariantLabel>
      <InPersonInterviewBlock {...IN_PERSON_HIRING} attribute="noEdit">
        <HiringCriteriaBody count={1} />
      </InPersonInterviewBlock>

      <VariantLabel>Hiring criteria 1 — Question assigned</VariantLabel>
      <InPersonInterviewBlock
        {...IN_PERSON_HIRING}
        attribute="questionAssigned"
        assigneeName="Paula Hatch"
      >
        <HiringCriteriaBody count={1} />
      </InPersonInterviewBlock>

      <VariantLabel>Hiring criteria 2 — No edit</VariantLabel>
      <InPersonInterviewBlock {...IN_PERSON_HIRING} attribute="noEdit">
        <HiringCriteriaBody count={2} />
      </InPersonInterviewBlock>

      <VariantLabel>Hiring criteria 2 — Question assigned</VariantLabel>
      <InPersonInterviewBlock
        {...IN_PERSON_HIRING}
        attribute="questionAssigned"
        assigneeName="Paula Hatch"
      >
        <HiringCriteriaBody count={2} />
      </InPersonInterviewBlock>

      <VariantLabel>Hiring criteria 3 — No edit</VariantLabel>
      <InPersonInterviewBlock {...IN_PERSON_HIRING} attribute="noEdit">
        <HiringCriteriaBody count={3} />
      </InPersonInterviewBlock>

      <VariantLabel>Hiring criteria 3 — Question assigned</VariantLabel>
      <InPersonInterviewBlock
        {...IN_PERSON_HIRING}
        attribute="questionAssigned"
        assigneeName="Paula Hatch"
      >
        <HiringCriteriaBody count={3} />
      </InPersonInterviewBlock>

      {/* Close out */}
      <VariantLabel>Close out — No edit</VariantLabel>
      <InPersonInterviewBlock {...IN_PERSON_CLOSE} attribute="noEdit">
        <CloseOutBody />
      </InPersonInterviewBlock>

      <VariantLabel>Close out — Question assigned</VariantLabel>
      <InPersonInterviewBlock
        {...IN_PERSON_CLOSE}
        attribute="questionAssigned"
        assigneeName="Paula Hatch"
      >
        <CloseOutBody />
      </InPersonInterviewBlock>

      {/* Overall feedback (Figma only ships the noEdit variant) */}
      <VariantLabel>Overall feedback — No edit</VariantLabel>
      <InPersonInterviewBlock {...IN_PERSON_OVERALL} attribute="noEdit">
        <OverallFeedbackBody />
      </InPersonInterviewBlock>
    </div>
  )
}

function PostInterviewReviewTab() {
  const [selected, setSelected] = useState('ethan')
  const candidates = [
    { id: 'ethan',  name: 'Ethan Sunburst' },
    { id: 'amelia', name: 'Amelia Brightwater' },
    { id: 'jonas',  name: 'Jonas Riverstone' },
    { id: 'maya',   name: 'Maya Moonbeam' },
  ]

  return (
    <div className="flex flex-col gap-[40px]">
      <p className="text-sm text-black-75 max-w-[760px]">
        Post interview review — components used after the interview when
        the reviewer is going through the captured notes and scoring. First
        component: <code>CandidateNavRow</code> (Figma node 13608-9176) —
        the compact 16px-avatar + 14px-DemiBold-name pill used to navigate
        between candidates being reviewed. Three states: default, hover
        (CSS only), and Selected.
      </p>

      <Section title="States">
        <div className="flex flex-col items-start gap-[8px]">
          <CandidateNavRow name="Ethan Sunburst" />
          <CandidateNavRow name="Ethan Sunburst" className="bg-pear" />
          <CandidateNavRow name="Ethan Sunburst" selected />
        </div>
      </Section>

      <Section title="Interactive list — pick a candidate to review">
        <div className="flex flex-col items-start gap-[8px]">
          {candidates.map((c) => (
            <CandidateNavRow
              key={c.id}
              name={c.name}
              selected={selected === c.id}
              onClick={() => setSelected(c.id)}
            />
          ))}
        </div>
      </Section>

      <SpiderChartBlockShowcase />

      <PostReviewBlockShowcase />
    </div>
  )
}

const SPIDER_DEFAULT_CRITERIA = [
  { letter: 'A', label: 'Skills and Motivation' },
  { letter: 'B', label: 'Strategic Thinking for Positioning and Messaging' },
  { letter: 'C', label: 'Content Creation Across Various Channels' },
  { letter: 'D', label: 'Data and Metrics-Driven Decision-Making' },
  { letter: 'E', label: 'Demonstrated Success in Go-to-Market Strategies' },
  { letter: 'F', label: 'Proven Track Record of Driving High Product Adoption' },
  { letter: 'G', label: 'Communication Skills' },
  { letter: 'H', label: 'Teamwork' },
  { letter: 'I', label: 'Fit with the Broader Team' },
  { letter: 'J', label: 'Motivation' },
]

function checkOnly(letters) {
  const set = new Set(letters)
  return SPIDER_DEFAULT_CRITERIA.map((c) => ({ ...c, checked: set.has(c.letter) }))
}

function SpiderChartBlockShowcase() {
  // Round 01 — only A assessed (skills + motivation), partial filled polygon
  const round1 = {
    criteria: checkOnly(['A']),
    series: [{ name: 'Ethan Sunburst', color: '#147D5C', scores: [4, 0, 0, 0, 0, 0, 0, 0, 0, 0], filled: true }],
  }
  // Round 02 — A,B,I assessed
  const round2 = {
    criteria: checkOnly(['A', 'B', 'I']),
    series: [{ name: 'Ethan Sunburst', color: '#147D5C', scores: [4, 3, 0, 0, 0, 0, 0, 0, 4, 0], filled: true }],
  }
  // Round 03 — all assessed, full polygon
  const round3 = {
    criteria: checkOnly(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J']),
    series: [{ name: 'Ethan Sunburst', color: '#147D5C', scores: [4, 4, 5, 4, 4, 4, 4, 4, 4, 4], filled: true }],
  }

  // Compare scenarios — multi-candidate stroked-only overlays
  const ETHAN  = { name: 'Ethan Sunburst',  color: '#02271F' } // ocean
  const MAYA   = { name: 'Maya Moonbeam',   color: '#97F881' } // lime
  const LIAM   = { name: 'Liam Starshine',  color: '#147D5C' } // emerald

  const compareCriteria = checkOnly(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'])

  const compareAll = {
    criteria: compareCriteria,
    series: [
      { ...ETHAN, scores: [5, 4, 4, 3, 4, 3, 4, 5, 4, 3] },
      { ...MAYA,  scores: [4, 3, 3, 4, 5, 5, 3, 4, 3, 4] },
      { ...LIAM,  scores: [4, 5, 5, 4, 4, 4, 3, 3, 3, 3] },
    ],
  }

  const summaryAll = (
    <>
      <p>
        When comparing candidates, <strong className="font-demibold">Maya Moonbeam</strong> and{' '}
        <strong className="font-demibold">Liam Starshine</strong> both demonstrated relevant
        experience with cross-functional teams, but feedback suggests that each focused on different
        aspects — <strong className="font-demibold">Maya Moonbeam</strong> on influence, and{' '}
        <strong className="font-demibold">Liam Starshine</strong> on delivery execution.
      </p>
      <p className="mt-[18px]">
        Only <strong className="font-demibold">Ethan Sunburst</strong> received strong ratings from
        all interviewers on stakeholder alignment, which may be an important area for further
        discussion depending on team priorities. Some overlap exists in scoring between{' '}
        <strong className="font-demibold">Ethan Sunburst</strong> and{' '}
        <strong className="font-demibold">Maya Moonbeam</strong> on leadership potential, though
        there was divergence in how their responses were interpreted.
      </p>
    </>
  )

  const summaryFor = (name, focus) => (
    <>
      <p>
        Only <strong className="font-demibold">{name}</strong> received strong ratings from all
        interviewers on stakeholder alignment, which may be an important area for further
        discussion depending on team priorities.
      </p>
      <p className="mt-[18px]">
        Interviewers noted consistent scoring for <strong className="font-demibold">{name}</strong>{' '}
        in the area of {focus}, particularly in responses to scenario-based questions. Multiple
        interviewers provided additional commentary highlighting how{' '}
        <strong className="font-demibold">{name}</strong> structured their examples.
      </p>
    </>
  )

  return (
    <Section title="Spider chart block — all 8 Figma variants">
      <div className="flex flex-col gap-[24px]">
        <VariantLabel>round 0 — no criteria assessed yet (empty radar)</VariantLabel>
        <SpiderChartBlock criteria={checkOnly([])} series={[]} />

        <VariantLabel>Round 01 — only criterion A assessed</VariantLabel>
        <SpiderChartBlock {...round1} />

        <VariantLabel>Round 02 — A, B, I assessed</VariantLabel>
        <SpiderChartBlock {...round2} />

        <VariantLabel>Round 03 — all criteria assessed (full polygon)</VariantLabel>
        <SpiderChartBlock {...round3} />

        <VariantLabel>
          Compare completed candidates — all 3 stroked overlays, no selection, summary covers
          everyone
        </VariantLabel>
        <SpiderChartBlock
          title="Candidate performance overview"
          {...compareAll}
          summaryTitle="Interview summary: All candidates"
          summary={summaryAll}
        />

        <VariantLabel>
          Compare completed candidates 1 — Ethan Sunburst selected (filled polygon + frost legend
          chip + per-candidate summary)
        </VariantLabel>
        <SpiderChartBlock
          title="Candidate performance overview"
          {...compareAll}
          selectedSeries="Ethan Sunburst"
          summaryTitle="Interview summary: Ethan Sunburst"
          summary={summaryFor('Ethan Sunburst', 'stakeholder communication')}
        />

        <VariantLabel>Compare completed candidates 2 — Maya Moonbeam selected</VariantLabel>
        <SpiderChartBlock
          title="Candidate performance overview"
          {...compareAll}
          selectedSeries="Maya Moonbeam"
          summaryTitle="Interview summary: Maya Moonbeam"
          summary={summaryFor('Maya Moonbeam', 'cross-functional influence')}
        />

        <VariantLabel>Compare completed candidates 3 — Liam Starshine selected</VariantLabel>
        <SpiderChartBlock
          title="Candidate performance overview"
          {...compareAll}
          selectedSeries="Liam Starshine"
          summaryTitle="Interview summary: Liam Starshine"
          summary={summaryFor('Liam Starshine', 'delivery execution')}
        />

        <VariantLabel>
          Bonus — interactive: click a candidate in the legend to swap which one's filled.
          Clicking the same candidate again deselects and returns to the all-stroked / all-candidates view.
        </VariantLabel>
        <InteractiveCompare
          compareAll={compareAll}
          summaryAll={summaryAll}
          summaryFor={summaryFor}
        />
      </div>
    </Section>
  )
}

/* ─── Post review block showcase ─────────────────────────────────── */

const POST_REVIEW_SUMMARY =
  'The candidate shared their background in product marketing, highlighting experience with messaging strategy, cross-functional collaboration, and a strong interest in joining a product-led company.'

const POST_REVIEW_NOTES =
  'The candidate was enthusiastic about the role and actively participated in the discussion.'

const POST_REVIEW_OVERALL =
  'The candidate demonstrated a strong understanding of product positioning, messaging, and go-to-market strategies. Communication skills are clear and confident, with the ability to articulate value propositions effectively. Experience collaborating cross-functionally with product, sales, and marketing teams was evident.'

const POST_REVIEW_HIRING_RUBRIC = [
  { state: 'nonExisting',  description: "Candidate don't have this criteria." },
  { state: 'sad',          description: 'Generic global messaging.' },
  { state: 'somewhatSad',  description: 'Clear story + one metric.' },
  { state: 'neutral',      description: 'Clear adaptation + one test.' },
  { state: 'somewhatHappy', description: 'Multiple refinements based on feedback.' },
  { state: 'happy',        description: 'Data-driven localization with high engagement.' },
]

const POST_REVIEW_SCREENING_QS = [
  'What are your current salary expectations?',
  'What is your current notice period or availability?',
  'Are you eligible to work in the Country/Region that this role is based in?',
  'What prompted your interest in this role and our company?',
  'Why are you leaving (or why did you leave) your current/most recent role?',
]

const POST_REVIEW_PANEL_FEEDBACK = [
  {
    name: 'Maria Smith',
    feedback:
      'The candidate shows strong expertise in product positioning, messaging, and go-to-market strategies. Communication is clear and confident, with an ability to articulate value propositions effectively. They also demonstrate solid experience collaborating with product, sales, and marketing teams. This is very important for continuing growing as a leader.',
  },
  {
    name: 'Jordan Lee',
    feedback:
      'The candidate demonstrates a deep understanding of product positioning, messaging, and go-to-market planning. They communicate with confidence and clarity, effectively highlighting value propositions. Their background reflects meaningful collaboration across product, sales, and marketing functions.',
  },
]

function PanelFeedbackRow() {
  return (
    <div className="flex gap-[24px] items-start w-[998px]">
      {POST_REVIEW_PANEL_FEEDBACK.map((p) => (
        <InPersonHintBlock
          key={p.name}
          tone="pear"
          icon={<ArticleIcon size={20} />}
          title={`General feedback from ${p.name}`}
          description={p.feedback}
          fluid
        />
      ))}
    </div>
  )
}

function ReviewIntroBody() {
  return (
    <div className="flex gap-[24px] items-stretch">
      <InterviewContentBlock type="aiSummary" summary={POST_REVIEW_SUMMARY} />
      <InterviewContentBlock type="myNotes" notes={POST_REVIEW_NOTES} />
    </div>
  )
}

function ReviewScreeningBody() {
  // CSS Grid: 3 fixed-width 314px columns + auto rows. Items in the
  // same row inherit the row's max height, so cards line up to the
  // tallest neighbour exactly like Figma — without us having to
  // hardcode `h-[212px]` per Figma frame.
  return (
    <>
      <InterviewContentBlock type="aiSummary" summary={POST_REVIEW_SUMMARY} />
      <div className="grid grid-cols-[repeat(3,314px)] gap-[24px] w-full">
        {POST_REVIEW_SCREENING_QS.map((q) => (
          <ReviewQACard
            key={q}
            question={q}
            answer={POST_REVIEW_NOTES}
            fluid
            className="h-full"
          />
        ))}
      </div>
    </>
  )
}

function ReviewCriteriaBody() {
  return (
    <>
      <div className="flex gap-[24px] items-stretch">
        <InterviewContentBlock type="aiSummary" summary={POST_REVIEW_SUMMARY} />
        <InterviewContentBlock type="myNotes" notes={POST_REVIEW_NOTES} />
      </div>
      <ScoringRubric items={POST_REVIEW_HIRING_RUBRIC} />
    </>
  )
}

function FullWidthOverallNotes() {
  // Black-5 wrapper card whose body is a bordered "Overall feedback"
  // textarea. Mirrors the InterviewContentBlock myNotes shape but
  // stretched to the card's full inner width (998px) instead of 487px.
  return (
    <div className="bg-black-5 rounded-[5px] px-[24px] py-[16px] flex flex-col gap-[6px] items-start w-full">
      <div className="flex gap-[8px] items-center">
        <span className="inline-flex shrink-0 size-[20px] text-black">
          <EditPencilIcon size={20} />
        </span>
        <p className="text-sm-strong font-demibold leading-[18px] text-black">
          Overall feedback
        </p>
      </div>
      <div className="bg-white border border-black rounded-[8px] px-[12px] py-[8px] min-h-[120px] w-full shadow-[0px_1px_2px_0px_rgba(16,24,40,0.05)]">
        <p className="text-sm font-regular leading-[18px] text-black">
          {POST_REVIEW_OVERALL}
        </p>
      </div>
    </div>
  )
}

const POST_REVIEW_INTRO_HEADER = {
  title: 'Introduction',
  duration: '5 mins',
  goal: 'Establish a good first impression',
}

const POST_REVIEW_SCREENING_HEADER = {
  title: 'Practical & Logistics',
  duration: '10 mins',
  goal: 'Confirm non-negotiables early to avoid misalignment',
}

const POST_REVIEW_OVERALL_HEADER = {
  variant: 'overallFeedback',
  title: 'Screening Interview',
  description: 'Confirm basic qualifications, align on initial skills, and understand motivation.',
  duration: '30 mins',
  interviewer: 'Maria Smith',
}

function PostReviewBlockShowcase() {
  return (
    <Section title="Post review block — all 12 Figma variants (6 types × 2 panel attributes)">
      <div className="flex flex-col gap-[24px]">
        {/* Closed states — header only */}
        <VariantLabel>Intro/closeout — Closed (Panel No)</VariantLabel>
        <PostReviewBlock {...POST_REVIEW_INTRO_HEADER} defaultCollapsed />

        <VariantLabel>No score yet — Closed (Panel No)</VariantLabel>
        <PostReviewBlock
          {...POST_REVIEW_INTRO_HEADER}
          defaultCollapsed
          closedSummary={
            <span className="text-sm font-regular leading-[18px] text-black whitespace-nowrap">
              Criteria has not been scored yet
            </span>
          }
        />

        <VariantLabel>Score — Closed (Panel No)</VariantLabel>
        <PostReviewBlock
          {...POST_REVIEW_INTRO_HEADER}
          defaultCollapsed
          closedSummary={
            <ScoringBadge
              state="somewhatHappy"
              selected
              users={['Maria Smith']}
            />
          }
        />

        <VariantLabel>
          Score — Closed (Panel Yes — 3 panelists with counts; hover any
          smiley to see who voted)
        </VariantLabel>
        <PostReviewBlock
          {...POST_REVIEW_INTRO_HEADER}
          defaultCollapsed
          closedSummary={
            <div className="flex gap-[40px] items-center">
              <ScoringBadge
                state="neutral"
                selected
                count={2}
                users={['Maria Smith', 'Jordan Lee']}
              />
              <ScoringBadge
                state="somewhatHappy"
                selected
                count={2}
                users={['Priya Patel', 'Tom Reyes']}
              />
              <ScoringBadge
                state="happy"
                selected
                count={2}
                users={['Anika Rao', 'Chris Mendez']}
              />
            </div>
          }
        />

        {/* Intro/closeout open — Panel No / Yes */}
        <VariantLabel>Intro/closeout — Open (Panel No)</VariantLabel>
        <PostReviewBlock {...POST_REVIEW_INTRO_HEADER}>
          <ReviewIntroBody />
        </PostReviewBlock>

        <VariantLabel>Intro/closeout — Open (Panel Yes)</VariantLabel>
        <PostReviewBlock {...POST_REVIEW_INTRO_HEADER}>
          <ReviewIntroBody />
          <PanelFeedbackRow />
        </PostReviewBlock>

        {/* Screening open — Panel No / Yes */}
        <VariantLabel>Screening — Open (Panel No)</VariantLabel>
        <PostReviewBlock {...POST_REVIEW_SCREENING_HEADER}>
          <ReviewScreeningBody />
        </PostReviewBlock>

        <VariantLabel>Screening — Open (Panel Yes)</VariantLabel>
        <PostReviewBlock {...POST_REVIEW_SCREENING_HEADER}>
          <ReviewScreeningBody />
          <PanelFeedbackRow />
        </PostReviewBlock>

        {/* Criteria open — Panel No / Yes */}
        <VariantLabel>Criteria — Open (Panel No)</VariantLabel>
        <PostReviewBlock {...POST_REVIEW_INTRO_HEADER}>
          <ReviewCriteriaBody />
        </PostReviewBlock>

        <VariantLabel>Criteria — Open (Panel Yes)</VariantLabel>
        <PostReviewBlock {...POST_REVIEW_INTRO_HEADER}>
          <ReviewCriteriaBody />
          <PanelFeedbackRow />
        </PostReviewBlock>

        {/* Overall feedback — Panel No / Yes */}
        <VariantLabel>Overall feedback — Open (Panel No)</VariantLabel>
        <PostReviewBlock {...POST_REVIEW_OVERALL_HEADER}>
          <FullWidthOverallNotes />
        </PostReviewBlock>

        <VariantLabel>Overall feedback — Open (Panel Yes)</VariantLabel>
        <PostReviewBlock {...POST_REVIEW_OVERALL_HEADER}>
          <FullWidthOverallNotes />
          <PanelFeedbackRow />
        </PostReviewBlock>
      </div>
    </Section>
  )
}

function InteractiveCompare({ compareAll, summaryAll, summaryFor }) {
  const [picked, setPicked] = useState(null)
  const focusByName = {
    'Ethan Sunburst': 'stakeholder communication',
    'Maya Moonbeam':  'cross-functional influence',
    'Liam Starshine': 'delivery execution',
  }
  // Click the currently-selected chip again → deselect → fall back to the
  // all-stroked / "All candidates" summary state.
  const handleSelect = (name) => setPicked((prev) => (prev === name ? null : name))

  return (
    <SpiderChartBlock
      title="Candidate performance overview"
      {...compareAll}
      selectedSeries={picked ?? undefined}
      onSeriesSelect={handleSelect}
      summaryTitle={picked ? `Interview summary: ${picked}` : 'Interview summary: All candidates'}
      summary={picked ? summaryFor(picked, focusByName[picked]) : summaryAll}
    />
  )
}

function CaraChatTab() {
  return (
    <div className="flex flex-col gap-[40px]">
      <p className="text-sm text-black-75 max-w-[760px]">
        Cara chat — components for the AI assistant chat surface. First
        component: <code>ThinkingIndicator</code> (Figma node 2023-875){' '}
        — Cara's reply-pending loader. Five 24px circles whose
        complementary-palette colours rotate right one position per
        frame, producing a soft wave across the row. Cycles 5 frames
        automatically; pass <code>animated={'{false}'}</code> and a{' '}
        <code>frame</code> prop (0–4) to render any single frame statically.
      </p>

      <Section title="Thinking indicator — animated (default)">
        <div className="inline-flex items-center w-fit">
          <ThinkingIndicator />
        </div>
      </Section>

      <Section title="Thinking indicator — five static frames">
        <div className="flex flex-col gap-[12px]">
          {[0, 1, 2, 3, 4].map((f) => (
            <div key={f} className="flex items-center gap-[16px]">
              <span className="text-xs font-medium text-black-75 w-[80px]">
                Frame {String(f + 1).padStart(2, '0')}
              </span>
              <ThinkingIndicator animated={false} frame={f} />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Cara ST loading — Thinking indicator under name row">
        <CaraChatMessage variant="loading" src={caraImg} />
      </Section>

      <CaraChatStreamingShowcase />

      <CaraChatMessageShowcase />

      <CaraChatInputShowcase />

      <Section title="Newest content block — Default / New tag / Co branding">
        <div className="flex flex-wrap gap-[24px] items-start">
          <div className="flex flex-col gap-[8px]">
            <VariantLabel>Default</VariantLabel>
            <NewContentBlock
              image={edImg}
              imageAlt="Ed Nathanson"
              imagePosition="50% 30%"
            />
          </div>
          <div className="flex flex-col gap-[8px]">
            <VariantLabel>New tag — forest InfoBar overlay (top-left)</VariantLabel>
            <NewContentBlock
              image={edImg}
              imageAlt="Ed Nathanson"
              imagePosition="50% 30%"
              newBadge
            />
          </div>
          <div className="flex flex-col gap-[8px]">
            <VariantLabel>Co branding — PresentedByBadge overlay (bottom-left)</VariantLabel>
            <NewContentBlock
              image={edImg}
              imageAlt="Ed Nathanson"
              imagePosition="50% 30%"
              brand="ericsson"
            />
          </div>
        </div>
      </Section>

      <Section title="AI powered activity badge — Default & beta">
        <div className="flex flex-col gap-[24px]">
          <AiPoweredActivity />
          <AiPoweredActivity beta />
        </div>
      </Section>

      <Section title="Fade background — animated emerald hero backdrop">
        <div className="flex flex-col gap-[16px]">
          <VariantLabel>Animated — bright emerald hot-spot orbits clockwise (TL → TR → BR → BL)</VariantLabel>
          <FadeBackground width={720} height={416} className="rounded-[10px]" />

          <VariantLabel>Static — 4 Figma frames (TL · TR · BR · BL)</VariantLabel>
          <div className="flex flex-wrap gap-[16px]">
            {[
              { frame: 0, label: 'TL (Rectangle 1567)' },
              { frame: 1, label: 'TR (Rectangle 1568)' },
              { frame: 2, label: 'BR (Rectangle 1570)' },
              { frame: 3, label: 'BL (Rectangle 1569)' },
            ].map((f) => (
              <div key={f.frame} className="flex flex-col gap-[8px] items-start">
                <p className="text-xxs font-medium text-black-50">{f.label}</p>
                <FadeBackground
                  width={320}
                  height={184}
                  animated={false}
                  frame={f.frame}
                  className="rounded-[10px]"
                />
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Talking block — hero voice / thinking states">
        <div className="flex flex-col gap-[40px]">
          <div className="flex flex-col gap-[16px]">
            <VariantLabel>Start — single 80px disc (resting pre-state)</VariantLabel>
            <TalkingBlock state="start" />
          </div>

          <div className="flex flex-col gap-[16px]">
            <VariantLabel>Ready — 4 capsules in a 368px row</VariantLabel>
            <TalkingBlock state="ready" />
          </div>

          <div className="flex flex-col gap-[16px]">
            <VariantLabel>Talking — animated wave (cycles Talking 1 → 4)</VariantLabel>
            <TalkingBlock state="talking" />
          </div>

          <div className="flex flex-col gap-[16px]">
            <VariantLabel>Talking — every static frame</VariantLabel>
            <div className="flex flex-wrap gap-[40px] items-end">
              {[0, 1, 2, 3].map((f) => (
                <div key={f} className="flex flex-col gap-[8px] items-center">
                  <p className="text-xxs font-medium text-black-50">Talking {f + 1}</p>
                  <TalkingBlock state="talking" animated={false} frame={f} />
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-[16px]">
            <VariantLabel>Thinking — capsule pulse on rotating voice backdrop</VariantLabel>
            <div className="relative size-[400px]">
              <VoiceBackgroundAnimation className="absolute inset-0" />
              <div className="absolute inset-0 flex items-center justify-center">
                <TalkingBlock state="thinking" />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-[16px]">
            <VariantLabel>Thinking — both static frames (no backdrop)</VariantLabel>
            <div className="flex gap-[40px] items-center">
              <div className="flex flex-col gap-[8px] items-center">
                <p className="text-xxs font-medium text-black-50">Vertical</p>
                <TalkingBlock state="thinking" animated={false} frame={0} />
              </div>
              <div className="flex flex-col gap-[8px] items-center">
                <p className="text-xxs font-medium text-black-50">Horizontal</p>
                <TalkingBlock state="thinking" animated={false} frame={1} />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-[16px]">
            <VariantLabel>Voice background animation — 4 static rotation frames</VariantLabel>
            <div className="flex flex-wrap gap-[24px]">
              {[0, 90, 180, 270].map((a) => (
                <div key={a} className="flex flex-col gap-[8px] items-center">
                  <p className="text-xxs font-medium text-black-50">{a}°</p>
                  <VoiceBackgroundAnimation size={180} animated={false} angle={a} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>
    </div>
  )
}

const CARA_STREAM_PARAGRAPHS = [
  'Great, your task is to create a good behavioral interview question for this skill:',
  'Communication: The ability to effectively communicate and actively listen to clients and team members, adapting to various communication styles, delivering clear, persuasive messages, and accurately interpreting client feedback and needs.',
  'What would you ask a candidate to assess their communication skills?',
]

function CaraChatStreamingShowcase() {
  const [runId, setRunId] = useState(0)
  const [done, setDone] = useState(false)
  return (
    <Section title="Coach ST responding — streaming with gradient fade-in">
      <div className="flex flex-col gap-[16px]">
        <p className="text-xs font-medium text-black-75 max-w-[760px]">
          The same response variant typed out at 79 cps. Each
          freshly-streamed character runs the <code>cara-fade-in</code>{' '}
          keyframe (black-25 → black with a 2px upward drift + tiny
          blur), so a soft grey→black gradient slides along the leading
          edge of the text as it appears.
        </p>
        <CaraChatMessage
          key={runId}
          variant="response"
          src={caraImg}
          typing
          paragraphs={CARA_STREAM_PARAGRAPHS}
          onTypingDone={() => setDone(true)}
        />
        <div className="flex items-center gap-[16px]">
          <Button
            size="small"
            iconRight={<ResetIcon size={12} className="-scale-x-100" />}
            onClick={() => { setDone(false); setRunId((n) => n + 1) }}
          >
            Replay
          </Button>
          <span className="text-xs font-medium text-black-50">
            {done ? 'Streaming complete.' : 'Streaming…'}
          </span>
        </div>
      </div>
    </Section>
  )
}

function CaraChatInputShowcase() {
  const [textMic, setTextMic] = useState('')
  const [textNoMic, setTextNoMic] = useState('')
  const [speaking, setSpeaking] = useState(false)
  return (
    <Section title="Cara chat input — all 5 variants">
      <div className="flex flex-col gap-[32px]">
        <VariantLabel>Start — mic + placeholder + disabled (grey) Send</VariantLabel>
        <CaraChatInput
          value=""
          onChange={() => {}}
          onSend={() => {}}
        />

        <VariantLabel>Writing — mic + text + active (emerald) Send</VariantLabel>
        <CaraChatInput
          value="Would you say you have been an effective communicator in your past jobs?"
          onChange={() => {}}
          onSend={() => {}}
        />

        <VariantLabel>Speaking — ocean × close + TalkingIndicator + active Send</VariantLabel>
        <CaraChatInput
          speaking
          onCancelSpeaking={() => {}}
          onSend={() => {}}
        />

        <VariantLabel>Start no mic — placeholder + disabled Send</VariantLabel>
        <CaraChatInput
          mic={false}
          value=""
          onChange={() => {}}
          onSend={() => {}}
        />

        <VariantLabel>Writing no mic — text + active Send</VariantLabel>
        <CaraChatInput
          mic={false}
          value="Would you say you have been an effective communicator in your past jobs?"
          onChange={() => {}}
          onSend={() => {}}
        />

        <VariantLabel>Interactive — type to flip Send active; click mic to toggle Speaking</VariantLabel>
        <CaraChatInput
          value={speaking ? '' : textMic}
          onChange={setTextMic}
          speaking={speaking}
          onMicClick={() => setSpeaking(true)}
          onCancelSpeaking={() => setSpeaking(false)}
          onSend={() => { setSpeaking(false); setTextMic('') }}
        />

        <VariantLabel>Interactive — no mic</VariantLabel>
        <CaraChatInput
          mic={false}
          value={textNoMic}
          onChange={setTextNoMic}
          onSend={() => setTextNoMic('')}
        />
      </div>
    </Section>
  )
}

function CaraChatMessageShowcase() {
  return (
    <Section title="Cara chat message — remaining variants">
      <div className="flex flex-col gap-[32px]">
        <VariantLabel>Coach ST responding — multi-paragraph reply</VariantLabel>
        <CaraChatMessage variant="response" src={caraImg}>
          <p>Great, your task is to create a good behavioral interview question for this skill:</p>
          <p>
            Communication: The ability to effectively communicate and actively listen to clients
            and team members, adapting to various communication styles, delivering clear,
            persuasive messages, and accurately interpreting client feedback and needs.
          </p>
          <p>What would you ask a candidate to assess their communication skills?</p>
        </CaraChatMessage>

        <VariantLabel>Error blocked — error caption + Try again CTA</VariantLabel>
        <CaraChatMessage variant="error" src={caraImg} onTryAgain={() => {}} />

        <VariantLabel>User asking — pear pill (left)</VariantLabel>
        <CaraChatMessage
          variant="user"
          message="How would you describe your communication style?"
        />

        <VariantLabel>Template block (green) — frost pill with Review template CTA</VariantLabel>
        <CaraChatMessage
          variant="template"
          title="Product manager"
          onInfo={() => {}}
          onReviewTemplate={() => {}}
        />

        <VariantLabel>Criteria block — frost numbered item with × remove button</VariantLabel>
        <CaraChatMessage
          variant="criteria"
          number={1}
          text="Demonstrated experience managing the lifecycle of a product (from ideation to launch and iteration)"
          onRemove={() => {}}
        />
      </div>
    </Section>
  )
}

const RECRUITING_ITEMS = [
  {
    image: recruitingImg1,
    title: 'Aligning with the Hiring Manager',
    paragraphs: [
      'Drive alignment from the start.',
      'Practice leading strategic conversations with hiring managers to build trust, set expectations, and align on roles and timelines. Learn to confidently navigate every phase of a successful strategy meeting - from prep to follow-up - so you can lead with clarity and prevent misalignment down the line.',
    ],
  },
  {
    image: recruitingImg2,
    title: 'Sourcing Candidates',
    paragraphs: [
      'Source smarter, not harder.',
      'Master the art and science of advanced search with hands-on practice in Boolean, x-ray, and semantic techniques that help you uncover top talent faster. From writing powerful search strings to uncovering hidden candidates, this journey gives you the tools and confidence to find the right people with precision and speed.',
    ],
  },
  {
    image: recruitingImg3,
    title: 'Engaging Passive Candidates',
    paragraphs: [
      'Turn cold outreach into real connections.',
      'Learn how to craft outreach messages that capture attention and spark interest using proven behavioral and neuroscience techniques. Practice writing compelling emails with real-time feedback so you can confidently engage passive candidates and boost your response rates.',
    ],
  },
  {
    image: recruitingImg4,
    title: 'Screening Candidates',
    paragraphs: [
      'Screen with confidence and clarity.',
      "Learn how to gather the right insights and ask focused questions to define job-relevant screening criteria—even for unfamiliar roles. You'll get to put your skills to the test in a realistic simulation that helps you qualify candidates with precision and purpose.",
    ],
  },
  {
    image: recruitingImg5,
    title: 'Coordinating the Interviewing Process',
    paragraphs: [
      'Orchestrate interviews that lead to better hires.',
      "Practice guiding your hiring team through structured, evidence-based debriefs and ensure every voice is heard and every insight counts. From designing strong interview questions to uncovering what truly drives candidates, you'll be ready to run a smooth, strategic interview process from start to finish.",
    ],
  },
  {
    image: recruitingImg6,
    title: 'Facilitating Hiring Decisions',
    paragraphs: [
      'Lead debriefs that drive decisive outcomes.',
      'Sharpen your ability to facilitate high-stakes hiring conversations, reduce bias, and keep your team aligned when it matters most. Practice navigating real-world challenges in the moment so you can turn confusion into clarity and guide your team to confident, evidence-based decisions.',
    ],
  },
  {
    image: recruitingImg7,
    title: 'Closing Candidates and Coordinating Offers',
    paragraphs: [
      'Close with confidence and impact.',
      'Practice realistic closing conversations that help you influence candidate decisions, manage risk, and secure stronger commitments. Learn how to assess offer acceptance likelihood and guide candidates toward a confident "yes."',
    ],
  },
]

const HIRING_ITEMS = [
  {
    image: hiringImg1,
    title: 'Identify your hiring needs',
    paragraphs: [
      'Uncover what your team really needs to thrive.',
      "Dive deep into your team's dynamics and business goals. In this step, you'll learn to spot gaps, prioritise roles, and pinpoint the skills that will take your team to the next level. With immersive scenarios, you'll become a strategic hiring detective.",
    ],
  },
  {
    image: hiringImg2,
    title: 'Opening a job requisition',
    paragraphs: [
      'Create job postings that wow and attract the best talent.',
      'Bring job requisitions to life! Practice crafting descriptions that stand out, communicate your mission, and draw the perfect candidates. Say goodbye to boring, cookie-cutter postings - your talent search just got a major upgrade.',
    ],
  },
  {
    image: hiringImg3,
    title: 'Preparing for an interview',
    paragraphs: [
      'Plan interviews that get you real insights.',
      "Get ready to crush the prep work! Learn to design interviews that cut through the noise and focus on what really matters. You'll practice creating sharp, targeted questions and discover how to set the stage for success—for you and your candidates.",
    ],
  },
  {
    image: hiringImg4,
    title: 'Interviewing a candidate',
    paragraphs: [
      'Nail the interview and uncover the perfect fit.',
      "Step into realistic, high-energy simulations where you'll practice asking powerful questions, navigating tricky conversations, and staying sharp under pressure. By the end, you'll know exactly how to spot a top performer—and keep them engaged.",
    ],
  },
  {
    image: hiringImg5,
    title: 'Final interview/closing a candidate',
    paragraphs: [
      'Seal the deal with confidence and class.',
      "The final stretch is where champions are made! Master the art of the close by delivering standout final interviews and crafting offers candidates can't refuse. You'll practice handling objections like a pro and ensuring every candidate leaves impressed, no matter the outcome.",
    ],
  },
  {
    image: hiringImg6,
    title: 'How to make hiring decisions after an interview',
    paragraphs: [
      'Turn feedback into winning decisions.',
      "It's time to put it all together. Learn how to sift through feedback, analyze performance, and collaborate with your team to make hiring decisions you can stand behind. Practice turning interviews into insights and ensure you always hire with clarity and purpose.",
    ],
  },
  {
    image: hiringImg7,
    title: 'Giving feedback to candidates',
    paragraphs: [
      'Better feedback. Better hires. Better business.',
      'Learn how to gather, craft, and deliver meaningful candidate feedback that improves hiring decisions, elevates candidate experience, and strengthens your recruitment process - without adding extra work.',
    ],
  },
]

function buildBody(paragraphs) {
  return (
    <>
      {paragraphs.map((p, i) => (
        <p key={i} className={`leading-[18px] ${i < paragraphs.length - 1 ? 'mb-[18px]' : ''}`}>
          {p}
        </p>
      ))}
    </>
  )
}

function PracticeHubShowcase({ items, tabs, defaultActiveTab, getItems }) {
  const [tab, setTab] = useState(defaultActiveTab ?? (tabs ? tabs[0] : null))
  const list = getItems ? getItems(tab) : items
  return (
    <PracticeHubTabBlock tabs={tabs} activeTab={tab} onTabChange={setTab}>
      {/* Keying the row stack by tab forces every `PracticeBlock`
          to fully unmount + remount on tab change. Each block then
          plays the standard `block-reveal` keyframe with a staggered
          inline `animation-delay`, so the new tab starts blank and
          reveals one card at a time in a smooth top-down sequence. */}
      <div key={tab ?? 'untabbed'} className="flex flex-col gap-[24px] w-full">
        {list.map((item, i) => (
          <div
            key={item.title}
            className="animate-block-reveal"
            style={{ animationDelay: `${i * 120}ms` }}
          >
            <PracticeBlock
              image={item.image}
              imageAlt={item.title}
              title={item.title}
              description={buildBody(item.paragraphs)}
              onCta={() => {}}
            />
          </div>
        ))}
      </div>
    </PracticeHubTabBlock>
  )
}

function FeedbackTab() {
  return (
    <div className="flex flex-col gap-[40px]">
      <p className="text-sm text-black-75 max-w-[760px]">
        Feedback — components used on the standalone interview-feedback page
        where reviewers see the candidate, date and severity guidance for the
        next steps. First component: <code>FeedbackHeader</code> (Figma node
        15057-14174) — 20px-tall metadata strip pairing the page title,
        candidate, date and severity-guidance level, separated by 1px black
        hairlines.
      </p>

      <Section title="Default">
        <FeedbackHeader />
      </Section>

      <Section title="Custom values">
        <div className="flex flex-col items-start gap-[16px]">
          <FeedbackHeader
            candidate="Ethan Sunburst"
            date="04 May 2026"
            severity="High"
          />
          <FeedbackHeader
            candidate="Maya Moonbeam"
            date="22 Mar 2026"
            severity="Medium"
          />
          <FeedbackHeader
            candidate="Jonas Riverstone"
            date="08 Feb 2026"
            severity="Low"
          />
        </div>
      </Section>

      <Section title="Learning block — Figma 15069-23207">
        <p className="text-sm text-black-75 max-w-[820px]">
          686×104 white card suggesting follow-up learning after the
          interview. <code>variant="video"</code> pairs a 100×72 presenter
          thumbnail with a "Play video" emerald CTA;{' '}
          <code>variant="activity"</code> swaps to the AI-powered Cara
          activity with a "Start activity" arrow CTA. Showcased on the
          intended <code>bg-frost</code> page background.
        </p>

        <div className="bg-frost rounded-[10px] p-[40px] flex flex-col gap-[16px] items-start">
          <LearningBlockFeedback variant="video"    imageSrc={johnnyImg} imageAlt="Johnny Campbell" />
          <LearningBlockFeedback variant="activity" imageSrc={caraImg}   imageAlt="Cara" />
        </div>
      </Section>

      <Section title="Feedback block — Figma 15057-14172">
        <p className="text-sm text-black-75 max-w-[820px]">
          846×476 frost panel pairing a 60px circular Cara avatar header
          with a variant-specific body. Five variants:{' '}
          <code>default</code> (long-form feedback narrative),{' '}
          <code>agreeOrNot</code> (4-up <code>SurveyOption</code> + textarea
          + ocean <code>Submit feedback</code> CTA),{' '}
          <code>trainingRec</code> (heading + two
          <code>LearningBlockFeedback</code> rows),{' '}
          <code>submitted</code> (centred emerald check disc), and{' '}
          <code>multipleIssues</code> (312px scroll viewport with the
          canonical <code>Scrollbar</code> overlay so multiple issues stay
          inside the fixed card height).
        </p>

        <Label>Default</Label>
        <FeedbackBlock variant="default" avatarSrc={caraImg} />

        <Label>Agree or not</Label>
        <FeedbackBlock variant="agreeOrNot" avatarSrc={caraImg} />

        <Label>Training rec</Label>
        <FeedbackBlock
          variant="trainingRec"
          avatarSrc={caraImg}
          trainingCards={[
            { variant: 'video',    imageSrc: johnnyImg, imageAlt: 'Johnny Campbell' },
            { variant: 'activity', imageSrc: caraImg,   imageAlt: 'Cara' },
          ]}
        />

        <Label>Feedback submitted</Label>
        <FeedbackBlock variant="submitted" avatarSrc={caraImg} />

        <Label>Multiple feedback issues</Label>
        <FeedbackBlock variant="multipleIssues" avatarSrc={caraImg} />
      </Section>

      <Section title="Feedback video — Figma 14988-28124">
        <p className="text-sm text-black-75 max-w-[820px]">
          New <code>size="feedback"</code> Player variant — 845×476 (same
          954/537 aspect as <code>size="normal"</code>, scaled to 88.6%).
          The optional <code>title</code> + <code>description</code> props
          render an H3 + 16/20 body caption centred over the poster on
          Start and Start-hover only, paired with a near-vertical
          dark→transparent gradient so the frost copy stays legible. Once
          play begins the overlay disappears.
        </p>

        <Player
          size="feedback"
          src={playerVideoSrc}
          poster={johnVlastelicaImg}
          title="Avoiding Non-Job-Related Questions in Interviews"
          description="To better understand how to keep interviews job-focused and fair, please watch this short video on how to avoid questions that may introduce bias or touch on protected topics."
        />
      </Section>
    </div>
  )
}

function PracticeTab() {
  return (
    <div className="flex flex-col gap-12">
      <Section title="Activity block (Figma 10534-18276)">
        <VariantLabel>Default — Start activity CTA</VariantLabel>
        <ActivityBlock onStart={() => {}} />

        <VariantLabel>Continue — resume an in-progress activity</VariantLabel>
        <ActivityBlock state="continue" onContinue={() => {}} />

        <VariantLabel>Completed — Review last attempt + Repeat activity</VariantLabel>
        <ActivityBlock state="completed" onReview={() => {}} onRepeat={() => {}} />
      </Section>

      <Section title="Practice block — Type of training (Figma 6335-1054)">
        <VariantLabel>Default — hero image + AI-powered title + 3-paragraph body + View activities CTA</VariantLabel>
        <div className="bg-frost rounded-[20px] p-[24px]">
          <PracticeBlock
            image={practiceImg}
            imageAlt="Hiring team aligned"
            title="Getting Aligned with the Hiring Team"
            description={buildBody([
              'Turn feedback into winning decisions.',
              "It's time to put it all together. Learn how to sift through feedback, analyze performance, and collaborate with your team to make hiring decisions you can stand behind. Practice turning interviews into insights and ensure you always hire with clarity and purpose.",
            ])}
            onCta={() => {}}
          />
        </div>
      </Section>

      <Section title="Practice hub tab block (Figma 16039-2549)">
        <VariantLabel>Recruiting / Hiring tabs — switch between curated tracks</VariantLabel>
        <div className="bg-frost rounded-[20px] p-[40px] -mx-[20px]">
          <PracticeHubShowcase
            tabs={['Recruiting', 'Hiring']}
            defaultActiveTab="Recruiting"
            getItems={(tab) => (tab === 'Hiring' ? HIRING_ITEMS : RECRUITING_ITEMS)}
          />
        </div>

        <VariantLabel>Variant3 — no tab row, just stacked rows (uses Hiring images)</VariantLabel>
        <div className="bg-frost rounded-[20px] p-[40px] -mx-[20px]">
          <PracticeHubShowcase items={HIRING_ITEMS} />
        </div>
      </Section>
    </div>
  )
}

// Newest released content — 8 cards driving the carousel demo. Mix of types
// (learning-path / mission / course) so the meta row varies card to card,
// and presenter images so the row reads as a real content stream.
const NEWEST_CONTENT_ITEMS = [
  { image: johnnyImg,  type: 'learning-path', duration: '1 hr 35 mins', count: 2,  badge: 'none', title: 'Understanding the Principles of Strategic Sourcing' },
  { image: glenImg,    type: 'mission',       duration: '45 mins',      count: 4,  badge: 'none', title: 'Introduction to Strategic Sourcing' },
  { image: joannaImg,  type: 'learning-path', duration: '1 hr 35 mins', count: 2,  badge: 'none', title: 'Introduction to Strategic Sourcing' },
  { image: hollyImg,   type: 'course',        duration: '15 mins',      points: 80, badge: 'none', title: 'Introduction to Strategic Sourcing' },
  { image: aimeeImg,   type: 'learning-path', duration: '1 hr 35 mins', count: 2,  badge: 'none', title: 'Introduction to Strategic Sourcing' },
  { image: jasonImg,   type: 'mission',       duration: '45 mins',      count: 4,  badge: 'none', title: 'Introduction to Strategic Sourcing' },
  { image: lianneImg,  type: 'learning-path', duration: '1 hr 35 mins', count: 2,  badge: 'none', title: 'Introduction to Strategic Sourcing' },
  { image: joanneImg,  type: 'course',        duration: '15 mins',      points: 80, badge: 'none', title: 'Introduction to Strategic Sourcing' },
]

const NEWEST_CONTENT_DESCRIPTION =
  'Find out why the key to a thriving team is to develop a cultivation mindset, and how you can elevate the mindset of all your team members. Creating a ...'

// Pool of autocomplete suggestions surfaced under the Explore search
// field once the user starts typing — drives the canonical
// `SearchLearningBlock` "Typing with suggestions" variant inside
// `ExploreFilterBar`.
const EXPLORE_SEARCH_SUGGESTIONS = [
  'Optimizing Sourcing Strategies',
  'Inclusive Hiring Foundations',
  'Interview Feedback Mastery',
  'Building a Strong Talent Pipeline',
  'Diversity & Inclusion in Hiring',
  'Candidate Experience Excellence',
  'Structured Interviewing',
  'Hiring Manager Mindset',
]

// Highest rated content — 8 in-progress course rows. Different
// progress / time / presenter mix so this carousel reads as a
// distinct content stream from Continue watching.
const HIGHEST_RATED_ITEMS = [
  { image: aimeeImg,   eyebrow: '7 / 9 in Mission title', progress: 88, time: '8:14 / 9:20' },
  { image: lianneImg,  eyebrow: '4 / 6 in Mission title', progress: 67, time: '5:00 / 7:30' },
  { image: johnnyImg,  eyebrow: '2 / 5 in Mission title', progress: 40, time: '2:48 / 7:00' },
  { image: hollyImg,   eyebrow: '6 / 8 in Mission title', progress: 75, time: '6:30 / 8:40' },
  { image: glenImg,    eyebrow: '3 / 7 in Mission title', progress: 43, time: '3:12 / 7:25' },
  { image: jasonImg,   eyebrow: '5 / 6 in Mission title', progress: 83, time: '7:45 / 9:10' },
  { image: joannaImg,  eyebrow: '1 / 5 in Mission title', progress: 20, time: '1:05 / 5:30' },
  { image: joanneImg,  eyebrow: '4 / 7 in Mission title', progress: 57, time: '4:22 / 7:48' },
]

// Continue watching — 8 in-progress course rows. Mix of presenters +
// progress percentages so the carousel visibly varies card-to-card.
const CONTINUE_WATCHING_ITEMS = [
  { image: johnnyImg,  eyebrow: '3 / 8 in Mission title', progress: 69, time: '5:38 / 8:52' },
  { image: glenImg,    eyebrow: '2 / 6 in Mission title', progress: 33, time: '2:14 / 6:40' },
  { image: hollyImg,   eyebrow: '5 / 7 in Mission title', progress: 71, time: '7:02 / 9:55' },
  { image: joannaImg,  eyebrow: '1 / 4 in Mission title', progress: 25, time: '1:30 / 6:00' },
  { image: aimeeImg,   eyebrow: '4 / 9 in Mission title', progress: 44, time: '3:48 / 8:30' },
  { image: jasonImg,   eyebrow: '6 / 8 in Mission title', progress: 75, time: '6:10 / 8:15' },
  { image: lianneImg,  eyebrow: '2 / 5 in Mission title', progress: 40, time: '2:24 / 6:00' },
  { image: joanneImg,  eyebrow: '3 / 6 in Mission title', progress: 50, time: '4:00 / 8:00' },
]

function LearnExploreTab() {
  return (
    <div className="flex flex-col gap-12">
      <Section title="Learn / Explore card (Figma 16474-10414) — 596×335">
        <p className="text-sm font-regular text-black-75 mb-4">
          Same shape family as the home-page <code>ResumeLearning</code> card,
          rendered at the larger Learn/Explore dimensions via <code>size="learn"</code>.
          Adds the new <code>completed</code> variant (certificate glyph + emerald
          "Explore more content" CTA) on top of the original six.
        </p>

        <div className="bg-frost rounded-[20px] p-[40px] -mx-[20px]">
          <div className="grid grid-cols-2 gap-[24px] w-fit mx-auto">
            {[
              { variant: 'start',     image: johnnyImg },
              { variant: 'continue',  image: johnnyImg },
              { variant: 'quiz' },
              { variant: 'challenge' },
              { variant: 'locked' },
              {
                variant: 'activity',
                description: (
                  <>
                    <p className="leading-[14px] mb-0">Make the most of what you’ve learned by jumping into this activity with Cara.</p>
                    <p className="leading-[14px]">It’ll only take 10 minutes!</p>
                  </>
                ),
                centerSlot: (
                  <div className="size-[60px] rounded-full overflow-hidden ring-2 ring-white">
                    <img src={caraImg} alt="Cara" className="w-full h-full object-cover" />
                  </div>
                ),
              },
              {
                variant: 'completed',
                description: (
                  <>
                    <p className="leading-[14px] mb-0">You’ve passed your final challenge, and completed your Learning Path:</p>
                    <p className="leading-[14px]">How to Support Women in Your Workplace as a Leader</p>
                  </>
                ),
              },
            ].map((props, i) => (
              <div
                key={props.variant}
                className="animate-block-reveal"
                style={{ animationDelay: `${i * 120}ms` }}
              >
                <ResumeLearning size="learn" onCta={() => {}} {...props} />
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Assigned learning path — 1280px (Figma 16044-27956)">
        <p className="text-sm font-regular text-black-75 mb-4">
          Sister of the 628px home-page <code>AssignedLearningBlock</code> at the
          full Learn/Explore page width. Header + horizontal two-column body:
          596×335 <code>ResumeLearning size="learn"</code> hero on the left, H3
          title + description + due date + two-up progress row on the right.
          Three states drive the hero variant + progress values.
        </p>

        {/* Frost backdrop extended into the page padding (`-mx-[56px]`)
            so the panel aligns visually with the carousel section —
            both share the 1392 px outer frost width, with the 1280 px
            content (1280 LearnAssigned block / 1280 carousel row)
            centred inside. */}
        <div className="bg-frost rounded-[20px] p-[40px] -mx-[56px]">
          <div className="flex flex-col gap-[24px] w-fit mx-auto">
            {[
              { variant: 'start',     image: johnnyImg },
              { variant: 'progress',  image: johnnyImg },
              { variant: 'completed' },
            ].map((props, i) => (
              <div
                key={props.variant}
                className="animate-block-reveal"
                style={{ animationDelay: `${i * 120}ms` }}
              >
                <LearnAssignedBlock onCta={() => {}} onMoreInfo={() => {}} {...props} />
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Resume learning — in-progress course card (Figma 1727-1139)">
        <p className="text-sm font-regular text-black-75 mb-4">
          Sister of <code>NewContentBlock</code> for the in-progress
          course-resume row. Shares the overlay flags
          (<code>newBadge</code> / <code>brand</code> / <code>playOverlay</code>)
          but the body is a course-progress layout: 7.675px primary-green
          progress bar flush under the image, eyebrow + 12px course title +
          14px description, then a clock + "X:XX / X:XX" time row.
        </p>

        <div className="bg-frost rounded-[20px] p-[40px] -mx-[20px]">
          <div className="flex gap-[24px] flex-wrap justify-center">
            {[
              { key: 'default', props: {} },
              { key: 'co-branding', props: { brand: 'ericsson' } },
              { key: 'new-tag', props: { newBadge: true } },
            ].map(({ key, props }, i) => (
              <div
                key={key}
                className="animate-block-reveal"
                style={{ animationDelay: `${i * 120}ms` }}
              >
                <ResumeContentBlock
                  image={johnnyImg}
                  imageAlt="Johnny Campbell"
                  onPlay={() => {}}
                  {...props}
                />
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Newest content — play card (Figma 1728-1947)">
        <p className="text-sm font-regular text-black-75 mb-4">
          Sister of the home-page <code>NewContentBlock</code> — same 302px
          shell + meta-title + image, but the bottom row swaps the "Learn more"
          CTA for a 14px Regular description, and the image gains a 40px lime
          Play overlay anchored bottom-right. Three variants (Default / Co
          branding / New tag) compose via the existing <code>newBadge</code> /
          <code>brand</code> overlay flags.
        </p>

        <div className="bg-frost rounded-[20px] p-[40px] -mx-[20px]">
          <div className="flex gap-[24px] flex-wrap justify-center">
            {[
              { key: 'default', props: {} },
              { key: 'co-branding', props: { brand: 'ericsson' } },
              { key: 'new-tag', props: { newBadge: true } },
            ].map(({ key, props }, i) => (
              <div
                key={key}
                className="animate-block-reveal"
                style={{ animationDelay: `${i * 120}ms` }}
              >
                <NewContentBlock
                  type="learning-path"
                  duration="1 hr 35 mins"
                  count={2}
                  badge="none"
                  image={johnnyImg}
                  imageAlt="Johnny Campbell"
                  title="Introduction to Strategic Sourcing"
                  description="Find out why the key to a thriving team is to develop a cultivation mindset, and how you can elevate the mindset of all your team members. Creating a ..."
                  ctaLabel={null}
                  playOverlay
                  onPlay={() => {}}
                  {...props}
                />
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section title="Newest released content carousel (Figma 7723-6704)">
        <p className="text-sm font-regular text-black-75 mb-4">
          Section organism wrapping a horizontal scroll row of
          <code> NewContentBlock</code> cards. 32px circular prev / next
          arrows fade in/out based on scroll position so the two Figma
          variants (start vs. mid-scroll) emerge automatically.
        </p>

        {/* Frost backdrop. Extended via `-mx-[56px]` (negative margin)
            so the panel breaks out of the page's 1280 px content
            column into the 80 px page padding on each side, giving
            the carousel the full 1392 px (1280 row + 2 × 56 gutter)
            it needs to render the move-left / move-right arrows
            outboard, in line with Figma node 7723-6704. The page
            wrapper is `max-w-[1440px] px-[80px]`, so 56 px on each
            side stays inside the page bounds with 24 px to spare. */}
        <div className="bg-frost rounded-[20px] py-[32px] -mx-[56px]">
          <NewestContentCarousel>
            {NEWEST_CONTENT_ITEMS.map((item, i) => (
              <NewContentBlock
                key={i}
                type={item.type}
                duration={item.duration}
                count={item.count}
                points={item.points}
                badge={item.badge}
                image={item.image}
                imageAlt={item.title}
                title={item.title}
                description={NEWEST_CONTENT_DESCRIPTION}
                ctaLabel={null}
                playOverlay
                onPlay={() => {}}
                className="shrink-0 self-stretch"
              />
            ))}
          </NewestContentCarousel>
        </div>
      </Section>

      <Section title="Continue watching carousel (Figma 7723-7336)">
        <p className="text-sm font-regular text-black-75 mb-4">
          Same <code>NewestContentCarousel</code> shell — only the title
          and the children change. Cards inside are
          <code> ResumeContentBlock</code> instances (in-progress course
          rows with progress bar + time stamp). Reuses the same 1280 px
          row + outboard 32 px arrows + 4-card scroll step + responsive
          arrows-below fallback.
        </p>

        <div className="bg-frost rounded-[20px] py-[32px] -mx-[56px]">
          <NewestContentCarousel title="Continue watching">
            {CONTINUE_WATCHING_ITEMS.map((item, i) => (
              <ResumeContentBlock
                key={i}
                image={item.image}
                imageAlt={item.eyebrow}
                eyebrow={item.eyebrow}
                progress={item.progress}
                time={item.time}
                onPlay={() => {}}
                className="shrink-0 self-stretch"
              />
            ))}
          </NewestContentCarousel>
        </div>
      </Section>

      <Section title="Highest rated content carousel (Figma 7723-8078)">
        <p className="text-sm font-regular text-black-75 mb-4">
          Same <code>NewestContentCarousel</code> shell as Continue
          watching — only the title and the data change. Cards inside
          are <code>ResumeContentBlock</code> instances with a different
          presenter / progress / time mix so the row reads as its own
          stream.
        </p>

        <div className="bg-frost rounded-[20px] py-[32px] -mx-[56px]">
          <NewestContentCarousel title="Highest rated content">
            {HIGHEST_RATED_ITEMS.map((item, i) => (
              <ResumeContentBlock
                key={i}
                image={item.image}
                imageAlt={item.eyebrow}
                eyebrow={item.eyebrow}
                progress={item.progress}
                time={item.time}
                onPlay={() => {}}
                className="shrink-0 self-stretch"
              />
            ))}
          </NewestContentCarousel>
        </div>
      </Section>

      <Section title="Content suggestion — combined view (Figma 7728-6898)">
        <p className="text-sm font-regular text-black-75 mb-4">
          The "More content block" Figma frame stacks the three
          carousels (Continue watching, Newest released content,
          Highest rated content) inside a single 1392×n container
          to show how they read as one content-suggestion stream.
          Pure composition — no new wrapper component needed; the
          carousel reuses are stacked with a 40 px gap inside one
          shared frost backdrop.
        </p>

        <div className="bg-frost rounded-[20px] py-[40px] -mx-[56px] flex flex-col gap-[40px]">
          <NewestContentCarousel title="Continue watching">
            {CONTINUE_WATCHING_ITEMS.map((item, i) => (
              <ResumeContentBlock
                key={i}
                image={item.image}
                imageAlt={item.eyebrow}
                eyebrow={item.eyebrow}
                progress={item.progress}
                time={item.time}
                onPlay={() => {}}
                className="shrink-0 self-stretch"
              />
            ))}
          </NewestContentCarousel>

          <NewestContentCarousel>
            {NEWEST_CONTENT_ITEMS.map((item, i) => (
              <NewContentBlock
                key={i}
                type={item.type}
                duration={item.duration}
                count={item.count}
                points={item.points}
                badge={item.badge}
                image={item.image}
                imageAlt={item.title}
                title={item.title}
                description={NEWEST_CONTENT_DESCRIPTION}
                ctaLabel={null}
                playOverlay
                onPlay={() => {}}
                className="shrink-0 self-stretch"
              />
            ))}
          </NewestContentCarousel>

          <NewestContentCarousel title="Highest rated content">
            {HIGHEST_RATED_ITEMS.map((item, i) => (
              <ResumeContentBlock
                key={i}
                image={item.image}
                imageAlt={item.eyebrow}
                eyebrow={item.eyebrow}
                progress={item.progress}
                time={item.time}
                onPlay={() => {}}
                className="shrink-0 self-stretch"
              />
            ))}
          </NewestContentCarousel>
        </div>
      </Section>

      <Section title="Explore filter and search (Figma 16054-41296)">
        <p className="text-sm font-regular text-black-75 mb-4">
          1280px Explore-page filter card. 410px `SearchInput` on top,
          1216px filter row below with Sort (radio), Skills, Presenters,
          AI activities, Content type — and a +/- toggle that expands
          into the More variant adding Levels and Created by. Apply CTA
          pinned right. Atomic composition: every trigger is an
          `ExploreFilterDropdown` (sister of `FilterDropdown` with a slot
          panel), every option uses `Checkbox` / `RadioButton`, and the
          search field is the canonical `SearchInput`.
        </p>

        <div className="bg-frost rounded-[20px] p-[40px] -mx-[56px] flex flex-col gap-[24px] items-center">
          <ExploreFilterBar
            searchSuggestions={EXPLORE_SEARCH_SUGGESTIONS}
            onApply={() => {}}
          />
          <ExploreFilterBar
            defaultMore
            searchSuggestions={EXPLORE_SEARCH_SUGGESTIONS}
            onApply={() => {}}
          />
        </div>
      </Section>

      <Section title="Explore content block — right-side action (Figma 16486-37929)">
        <p className="text-sm font-regular text-black-75 mb-4">
          Right-side action block for Learn/Explore content cards: outlined
          emerald View CTA + 1–2 progress circles, with a trailing
          <code> DotsMenu</code> (default Mission/Course owner actions) or
          <code> IconActionButton</code> with the X icon (My content remove).
          6 variants = 3 content types × 2 variations.
        </p>

        <div className="grid grid-cols-3 gap-x-[80px] gap-y-[40px] w-fit mx-auto">
          <ExploreBlock contentType="lp"      variation="default"   onView={() => {}} />
          <ExploreBlock contentType="mission" variation="default"   onView={() => {}} onMenuSelect={() => {}} />
          <ExploreBlock contentType="course"  variation="default"   onView={() => {}} onMenuSelect={() => {}} />
          <ExploreBlock contentType="lp"      variation="myContent" onView={() => {}} onRemove={() => {}} />
          <ExploreBlock contentType="mission" variation="myContent" onView={() => {}} onRemove={() => {}} />
          <ExploreBlock contentType="course"  variation="myContent" onView={() => {}} onRemove={() => {}} />
        </div>
      </Section>

      <Section title="Explore card hover bar (Figma 667-5471)">
        <p className="text-sm font-regular text-black-75 mb-4">
          329×55 hover-action overlay that sits at the bottom of an Explore
          content card. 36 px lime/ocean Play button + Save / Recommend /
          Copy link icons. Hover reveals each action's label inline (pure
          CSS via Tailwind named groups). Reuses
          <code> RoundFilledButton type="play"</code> at 36 px for the play
          disc.
        </p>

        <div className="flex flex-col gap-[24px] w-fit">
          <ExploreHoverBar
            onPlay={() => {}}
            onSave={() => {}}
            onRecommend={() => {}}
            onCopyLink={() => {}}
          />
        </div>
      </Section>

      <Section title="Presenter window — Explore thumbnail card (Figma 667-5855)">
        <p className="text-sm font-regular text-black-75 mb-4">
          329×189 thumbnail with optional "New" <code>InfoBar</code> top-left
          and the <code>ExploreHoverBar</code> revealed on card hover. Pure
          composition — no new SVG assets, hover reveal via the standard
          Tailwind <code>group</code> + <code>group-hover:opacity-100</code> pattern.
        </p>

        <div className="grid grid-cols-2 gap-[40px] w-fit">
          <PresenterWindow src={debbieImg}              alt="Debbie Danon" />
          <PresenterWindow src={debbieImg} newBadge      alt="Debbie Danon" />
          <PresenterWindow src={debbieImg}              alt="Debbie Danon" onPlay={() => {}} onSave={() => {}} onRecommend={() => {}} onCopyLink={() => {}} />
          <PresenterWindow src={debbieImg} newBadge      alt="Debbie Danon" onPlay={() => {}} onSave={() => {}} onRecommend={() => {}} onCopyLink={() => {}} />
        </div>
        <p className="text-xs font-regular text-black-50 mt-2">
          Hover any card to reveal its action bar.
        </p>
      </Section>

      <Section title="Explore content block 2.0 — 1280 px (Figma 16479-28855)">
        <p className="text-sm font-regular text-black-75 mb-4">
          Full content row for the Explore page — 14 variants reachable via
          three orthogonal props: <code>contentType</code>{' '}
          (<code>lp</code>/<code>mission</code>/<code>course</code>) ×{' '}
          <code>open</code> × <code>brand</code> (any{' '}
          <code>PresentedByBadge</code> logo). Body composes
          <code> ContentMetaRow</code> + <code>PresentedByBadge</code> +
          <code> PresenterImageCircle</code>; right action reuses{' '}
          <code>ExploreBlock</code> with the matching contentType.
        </p>

        <div className="bg-frost rounded-[20px] p-[40px] -mx-[56px] flex flex-col gap-[24px] items-center">
          {/* LP — closed */}
          <ExploreContentBlock
            contentType="lp"
            image={debbieImg}
            duration="6 hr 35 mins"
            count={7}
            activities={6}
            title="Licensed Inclusive Leader"
            description="Teams thrive when they feel a sense of belonging and empowerment in their workplace. This learning path invites you to explore the essential principles of allyship and the vital language of inclusion. You will learn effective strategies for discussing mental health openly with your team, understand the significance of adapting your leadership style to meet diverse needs, and discover additional tools that will help you become a genuinely inclusion-focused leader. Embrace the journey towards fostering an inclusive environment where everyone can excel."
            presenters={[
              { src: hollyImg,  alt: 'Holly Fawcett' },
              { src: aimeeImg,  alt: 'Aimee Bateman' },
              { src: johnnyImg, alt: 'Johnny Campbell' },
              { src: edImg,     alt: 'Ed Nathanson' },
            ]}
            totalPresenters={9}
            onView={() => {}}
          />

          {/* LP — open + cobranding */}
          <ExploreContentBlock
            contentType="lp"
            image={debbieImg}
            duration="6 hr 35 mins"
            count={7}
            brand="ericsson"
            title="Licensed Inclusive Leader"
            defaultOpen
            description="Teams thrive when they feel a sense of belonging and empowerment in their workplace. This learning path invites you to explore the essential principles of allyship and the vital language of inclusion. You will learn effective strategies for discussing mental health openly with your team, understand the significance of adapting your leadership style to meet diverse needs, and discover additional tools that will help you become a genuinely inclusion-focused leader. Embrace the journey towards fostering an inclusive environment where everyone can excel."
            presenters={[
              { src: hollyImg,  alt: 'Holly Fawcett' },
              { src: aimeeImg,  alt: 'Aimee Bateman' },
              { src: johnnyImg, alt: 'Johnny Campbell' },
              { src: edImg,     alt: 'Ed Nathanson' },
            ]}
            totalPresenters={9}
            onView={() => {}}
          />

          {/* LP long title — closed */}
          <ExploreContentBlock
            contentType="lp"
            image={debbieImg}
            duration="6 hr 35 mins"
            count={7}
            activities={6}
            title="How to communicate effectively in an internal job interview as a inclusive leader for a multinational corporation without being bias"
            description="Teams thrive when they feel a sense of belonging and empowerment in their workplace. This learning path invites you to explore the essential principles of allyship and the vital language of inclusion. You will learn effective strategies for discussing mental health openly with your team, understand the significance of adapting your leadership style to meet diverse needs, and discover additional tools."
            presenters={[
              { src: hollyImg,  alt: 'Holly Fawcett' },
              { src: aimeeImg,  alt: 'Aimee Bateman' },
              { src: johnnyImg, alt: 'Johnny Campbell' },
              { src: edImg,     alt: 'Ed Nathanson' },
            ]}
            totalPresenters={9}
            onView={() => {}}
          />

          {/* Mission — closed */}
          <ExploreContentBlock
            contentType="mission"
            image={lianneImg}
            duration="1 hr 45 mins"
            count={5}
            points={660}
            activities={4}
            title="Licensed Inclusive Leader"
            description="Teams thrive when they feel a sense of belonging and empowerment in their workplace. This learning path invites you to explore the essential principles of allyship and the vital language of inclusion. You will learn effective strategies for discussing mental health openly with your team."
            presenters={[
              { src: hollyImg,  alt: 'Holly Fawcett' },
              { src: aimeeImg,  alt: 'Aimee Bateman' },
              { src: johnnyImg, alt: 'Johnny Campbell' },
            ]}
            onView={() => {}}
            onMenuSelect={() => {}}
          />

          {/* Mission — open + cobranding */}
          <ExploreContentBlock
            contentType="mission"
            image={lianneImg}
            duration="1 hr 45 mins"
            count={5}
            points={660}
            brand="ericsson"
            title="Licensed Inclusive Leader"
            defaultOpen
            description="Teams thrive when they feel a sense of belonging and empowerment in their workplace. This learning path invites you to explore the essential principles of allyship and the vital language of inclusion. You will learn effective strategies for discussing mental health openly with your team, understand the significance of adapting your leadership style to meet diverse needs, and discover additional tools that will help you become a genuinely inclusion-focused leader. Embrace the journey towards fostering an inclusive environment where everyone can excel."
            presenters={[
              { src: hollyImg,  alt: 'Holly Fawcett' },
              { src: aimeeImg,  alt: 'Aimee Bateman' },
              { src: johnnyImg, alt: 'Johnny Campbell' },
            ]}
            onView={() => {}}
            onMenuSelect={() => {}}
          />

          {/* Course — closed */}
          <ExploreContentBlock
            contentType="course"
            image={glenImg}
            duration="30 mins"
            points={90}
            activities={2}
            title="Licensed Inclusive Leader"
            description="Teams thrive when they feel a sense of belonging and empowerment in their workplace. This learning path invites you to explore the essential principles of allyship and the vital language of inclusion. You will learn effective strategies for discussing mental health openly with your team."
            presenter={{ name: 'Cobih Obih', src: glenImg, alt: 'Cobih Obih' }}
            onView={() => {}}
            onMenuSelect={() => {}}
          />

          {/* Course — open + cobranding */}
          <ExploreContentBlock
            contentType="course"
            image={glenImg}
            duration="30 mins"
            points={90}
            brand="ericsson"
            title="Licensed Inclusive Leader"
            defaultOpen
            description="Teams thrive when they feel a sense of belonging and empowerment in their workplace. This learning path invites you to explore the essential principles of allyship and the vital language of inclusion. You will learn effective strategies for discussing mental health openly with your team, understand the significance of adapting your leadership style to meet diverse needs, and discover additional tools that will help you become a genuinely inclusion-focused leader. Embrace the journey towards fostering an inclusive environment where everyone can excel."
            presenter={{ name: 'Cobih Obih', src: glenImg, alt: 'Cobih Obih' }}
            onView={() => {}}
            onMenuSelect={() => {}}
          />
        </div>
      </Section>
    </div>
  )
}

// ── Player page tab ────────────────────────────────────────────────────────────

function PlayerPageTab() {
  return (
    <div className="flex flex-col gap-12">
      <Section title="Player header">
        <p className="text-sm text-black-75 max-w-[820px]">
          Player-page top header — content metadata for Learning path /
          Program / Mission / Course (Figma node 865-4478). One row of meta
          (clock + time, progress bar + %, optional challenges count, optional
          due-date) above an H3 title with optional Beta and New chips.
          Co-branding mode replaces the 56px type icon with a "Presented by"
          partner logo + a 40px divider, and demotes the type icon to a 16px
          inline mark. Completed state for LP/Program promotes the type label
          to its own row above the meta row and swaps "Complete before" for
          "Completed" + a check circle.
        </p>

        {/* ── Learning path: Start / Ongoing / Completed ─────────── */}
        <Label>Learning path</Label>
        <div className="flex flex-col gap-8">
          <PlayerHeader type="learning-path" state="start" />
          <PlayerHeader
            type="learning-path"
            state="ongoing"
            timeLeft="1 hr 45 mins left"
            progress={36}
            challengesCompleted={2}
          />
          <PlayerHeader
            type="learning-path"
            state="completed"
            timeLeft="0 mins left"
            progress={100}
          />
        </div>

        {/* ── Program: Start / Ongoing / Completed ───────────────── */}
        <Label>Program (Learning path within a program)</Label>
        <div className="flex flex-col gap-8">
          <PlayerHeader type="program" state="start" />
          <PlayerHeader
            type="program"
            state="ongoing"
            timeLeft="1 hr 45 mins left"
            progress={36}
            challengesCompleted={2}
          />
          <PlayerHeader
            type="program"
            state="completed"
            timeLeft="0 mins left"
            progress={100}
          />
        </div>

        {/* ── Mission: Start / Ongoing / Completed ───────────────── */}
        <Label>Mission</Label>
        <div className="flex flex-col gap-8">
          <PlayerHeader type="mission" state="start" timeLeft="1 hr 25 mins left" />
          <PlayerHeader type="mission" state="ongoing" timeLeft="35 mins left" progress={58} />
          <PlayerHeader type="mission" state="completed" timeLeft="0 mins left" progress={100} />
        </div>

        {/* ── Course: Start / Ongoing / Completed ────────────────── */}
        <Label>Course</Label>
        <div className="flex flex-col gap-8">
          <PlayerHeader type="course" state="start" timeLeft="25 mins left" />
          <PlayerHeader type="course" state="ongoing" timeLeft="12 mins left" progress={51} />
          <PlayerHeader type="course" state="completed" timeLeft="0 mins left" progress={100} />
        </div>

        {/* ── Beta = Yes ─────────────────────────────────────────── */}
        <Label>Beta = Yes</Label>
        <div className="flex flex-col gap-8">
          <PlayerHeader type="learning-path" state="start" beta />
          <PlayerHeader type="program" state="ongoing" beta timeLeft="1 hr 45 mins left" progress={36} challengesCompleted={2} />
          <PlayerHeader type="mission" state="start" beta timeLeft="1 hr 25 mins left" />
          <PlayerHeader type="course" state="start" beta timeLeft="25 mins left" />
        </div>

        {/* ── Co-branding = Yes ──────────────────────────────────── */}
        <Label>Co-branding = Yes</Label>
        <div className="flex flex-col gap-8">
          <PlayerHeader type="learning-path" state="start" coBranding="ericsson" />
          <PlayerHeader type="program" state="completed" coBranding="ericsson" timeLeft="0 mins left" progress={100} />
          <PlayerHeader type="mission" state="ongoing" coBranding="ericsson" timeLeft="35 mins left" progress={58} />
          <PlayerHeader type="course" state="start" coBranding="ericsson" timeLeft="25 mins left" />
        </div>

        {/* ── New tag = Yes (Beta + New) ─────────────────────────── */}
        <Label>New tag = Yes (also showing Beta + New)</Label>
        <div className="flex flex-col gap-8">
          <PlayerHeader type="learning-path" state="start" beta newTag />
          <PlayerHeader type="program" state="start" beta newTag />
          <PlayerHeader type="mission" state="start" beta newTag timeLeft="1 hr 25 mins left" />
          <PlayerHeader type="course" state="start" beta newTag timeLeft="25 mins left" />
        </div>
      </Section>

      <Section title="Close/open arrows">
        <p className="text-sm text-black-75 max-w-[820px]">
          25×20 fold-direction indicator (Figma node 1830-13143). The arrow
          sits flush to the side opposite its direction at rest, and slides
          5px toward the direction it points on hover. Wrap the parent in
          <code className="px-1 mx-1 bg-black-5 rounded">group</code>
          to drive the animation, or pass <code className="px-1 mx-1 bg-black-5 rounded">state</code>
          to lock it to a static frame.
        </p>

        <Label>Static frames (matches the 4 Figma symbols)</Label>
        <div className="flex flex-wrap items-center gap-8">
          <div className="flex flex-col items-center gap-2">
            <CloseOpenArrows direction="left"  state="start" />
            <span className="text-xs text-black-75">start left</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <CloseOpenArrows direction="left"  state="move" />
            <span className="text-xs text-black-75">move left</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <CloseOpenArrows direction="right" state="start" />
            <span className="text-xs text-black-75">start right</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <CloseOpenArrows direction="right" state="move" />
            <span className="text-xs text-black-75">move right</span>
          </div>
        </div>

        <Label>Live (hover to animate)</Label>
        <div className="flex items-center gap-8">
          <button type="button" className="group p-2" aria-label="Fold left">
            <CloseOpenArrows direction="left" />
          </button>
          <button type="button" className="group p-2" aria-label="Fold right">
            <CloseOpenArrows direction="right" />
          </button>
        </div>
      </Section>

      <Section title="Player nav toggle">
        <p className="text-sm text-black-75 max-w-[820px]">
          Pistache strip that doubles as the clickable handle for opening /
          closing the player's side navigation (Figma node 891-4956). Open
          state is a 326×40 horizontal bar with <code>«</code> on the right
          (sits on top of the player); closed state is an 85×673 vertical
          bar with <code>»</code> near the top (the only thing visible on
          the side when the sidebar is hidden). The whole bar is the click
          target and the arrow auto-animates on hover.
        </p>

        <Label>Open (sidebar expanded — click to close)</Label>
        <div className="flex items-start gap-8">
          <PlayerNavToggle state="open" onToggle={() => {}} />
        </div>

        <Label>Closed (sidebar hidden — click to open)</Label>
        <div className="flex items-start gap-8">
          <PlayerNavToggle state="closed" onToggle={() => {}} />
        </div>

        <Label>Live (toggles between states)</Label>
        <PlayerNavToggleLiveDemo />
      </Section>

      <LearningItemSection />

      <CourseBlockNumberCircleSection />

      <CourseBlockSection />

      <MissionBlockArrowsSection />

      <ChallengeBlockSection />

      <MissionBlockSection />

      <PlayerSidebarSection />

      <PlayerChoiceSection />

      <VolumeSection />

      <SpeedSection />

      <CcLanguageChoiceSection />

      <FullscreenSection />

      <PlayerHoverControlBarSection />

      <PlayerSection />

      <PlayerWithSidebarSection />

      <QuizChallengeBackgroundSection />

      <LearningCardSection />

      <TrailerSection />

      <PlayerActionsMenuSection />

      <PlayerTabsSection />

      <TranscriptSection />

      <AddCommentSection />

      <CommentSection />
    </div>
  )
}

function CommentSection() {
  const replies = [
    { author: 'Sandra David', initials: 'SD', time: '1 second ago', body: 'Me to it really makes you think' },
    { author: 'Sandra David', initials: 'SD', time: '1 hour ago',   body: 'Me to it really makes you think' },
  ]
  return (
    <Section title="Comment — thread row with replies">
      <p className="text-sm text-black-75 max-w-[820px]">
        Player-page comment row (Figma node 990-3628, 3 variants). 40px
        pear-bg avatar + right column with header (author + time), body
        (supports inline DemiBold for @-mentions), action row
        (`HeartIcon` / `HeartFilledIcon` toggle, `CommentIcon` Reply,
        optional View / Hide replies toggle), and nested reply stack
        when expanded. Nested replies render header + body only (no
        action row) per Figma. Reuses the canonical pear avatar
        treatment from <code>AddComment</code>.
      </p>

      <Label>1. New comment — @-mention with 0 likes</Label>
      <Comment
        author="Sandra David"
        initials="SD"
        time="1 second ago"
        body={{ parts: [
          { text: '@Deanna Higgins', bold: true },
          { text: ' So glad we get to watch this learning path' },
        ] }}
      />

      <Label>2. Old reply hidden — 24 likes, 1 reply collapsed</Label>
      <Comment
        author="David byrne"
        initials="DB"
        time="1 days ago"
        body="Brilliant content! I’ve learned so much from this course."
        likes={24}
        liked
        replies={[
          { author: 'Sandra David', initials: 'SD', time: '2 hours ago', body: 'Totally agree, the storytelling was on point.' },
        ]}
      />

      <Label>3. Old reply show — 2 replies expanded</Label>
      <Comment
        author="Ally Boulder"
        initials="AB"
        time="3 days ago"
        body="I feel so in lighted right now."
        likes={24}
        liked
        replies={replies}
        defaultShowReplies
      />
    </Section>
  )
}

function AddCommentSection() {
  const [v1, setV1] = useState('')
  const [v2, setV2] = useState('@')
  const [v3, setV3] = useState('@alic')
  const [v4, setV4] = useState('[alice.brown@socialtalent.com] You will love this course :)')
  return (
    <Section title="Add comment — input field with @-mention dropdown">
      <p className="text-sm text-black-75 max-w-[820px]">
        Player-page comment input with @-mention dropdown (Figma node
        960-10239, 4 variants). 902px row of pear-bg author avatar + line
        input + 32px @-trigger; while the active token starts with "@"
        the dropdown opens beneath, sticky "Colleagues and Teams" header
        with a Drop-1 shadow + scrollable list of matching{' '}
        <code>UserRow</code>s + canonical <code>Scrollbar</code> on the
        right. Composes <code>Avatar</code>, <code>UserRow</code>,
        <code>Scrollbar</code>, <code>Button</code>, and{' '}
        <code>TeamIcon</code>.
      </p>

      <Label>1. Default — empty placeholder + grey "Comment" affordance</Label>
      <AddComment value={v1} onChange={setV1} />

      <Label>2. @ open — full Colleagues and Teams list with scrollbar</Label>
      <AddComment value={v2} onChange={setV2} />

      <Label>3. @ open typed — filtered to "@alic"</Label>
      <AddComment value={v3} onChange={setV3} />

      <Label>4. Text and tagged — Cancel / Comment actions</Label>
      <AddComment value={v4} onChange={setV4} />
    </Section>
  )
}

function TranscriptSection() {
  return (
    <Section title="Transcript — scrollable transcript card">
      <p className="text-sm text-black-75 max-w-[820px]">
        Player-page transcript card (Figma node 1005-4350). 845×461
        rounded card with a thin black-50 ring (drawn inside via{' '}
        <code>ring-inset</code>), scrollable body and an overlay vertical{' '}
        <code>Scrollbar</code> on the right edge. Paragraphs support
        inline DemiBold spans for emphasised phrases like{' '}
        <em>"Yasmin Sheikh's story"</em> and{' '}
        <em>"I'm a former lawyer"</em>.
      </p>

      <Label>Default — Yasmin Sheikh's story</Label>
      <Transcript />
    </Section>
  )
}

function PlayerTabsSection() {
  const tabs = ['Team Comments', 'Transcript', 'Resources']
  const [active, setActive] = useState('Team Comments')
  return (
    <Section title="Player tabs — Team Comments / Transcript / Resources">
      <p className="text-sm text-black-75 max-w-[820px]">
        Player-page tab row (Figma node 927-4316). 1280px wide with three
        194×50 top-rounded tabs separated by 24px, plus a 1px black
        baseline that spans the full width below them. Composes the
        existing <code>TabButton</code> (size="small") — frost default /
        pistache hover / forest+white active — so styling stays in sync
        across the design system.
      </p>

      <Label>Interactive — click to switch active tab</Label>
      <PlayerTabs tabs={tabs} activeTab={active} onTabChange={setActive} />
    </Section>
  )
}

function PlayerActionsMenuSection() {
  return (
    <Section title="Player actions menu — Recommend / Save / Report / Copy link">
      <p className="text-sm text-black-75 max-w-[820px]">
        Player-page action row (Figma node 938-5472, 5 variants). Reuses
        the same trigger + absolute-panel pattern as <code>DotsMenu</code>
        (the "Combined — dropdown menu with dots icon" example),
        repeated four times: Recommend · Save · Report issue · Copy
        link. Each 20px icon opens its own <code>DropdownMenu</code>{' '}
        below it on hover / focus, with options scoped to learning path
        / mission / course (or a single 2-line "Report an issue" item).
        Every panel right-anchors to its trigger icon so the panel's
        right edge sits flush with the icon — matching the canonical
        <code> DotsMenu</code> behaviour.
      </p>

      <Label>Hover any icon to reveal its panel</Label>
      <div className="pb-[200px] flex justify-end w-[328px]">
        <PlayerActionsMenu />
      </div>
    </Section>
  )
}

function TrailerSection() {
  return (
    <Section title="Trailer — end-of-Learning-Path video card">
      <p className="text-sm text-black-75 max-w-[820px]">
        End-of-Learning-Path "Congratulations" trailer (Figma node
        927-4056, 4 variants = 2 sizes × 2 states). A still video frame
        with a 119° dark→transparent overlay so left-side text stays
        legible. Default state shows the completion + continue blocks
        and stacked CTAs; hover state surfaces the player overlay
        (move-left / move-right / pause / sound).
      </p>

      <Label>Large · Default (1195×673)</Label>
      <Trailer size="large" state="default" />

      <Label>Large · Hover (1195×673) — player controls</Label>
      <Trailer size="large" state="hover" />

      <Label>Normal · Default (954×537)</Label>
      <Trailer size="normal" state="default" />

      <Label>Normal · Hover (954×537) — player controls</Label>
      <Trailer size="normal" state="hover" />
    </Section>
  )
}

function LearningCardSection() {
  const variants = [
    { type: 'challenge',          label: 'Challenge' },
    { type: 'quiz',               label: 'Quiz' },
    { type: 'external-link',      label: 'External link' },
    { type: 'pdf-reader',         label: 'PDF reader' },
    { type: 'lp-complete',        label: 'LP complete' },
    { type: 'lp-complete-locked', label: 'LP complete — locked next' },
    { type: 'ai-start',           label: 'AI start' },
    { type: 'ai-completed',       label: 'AI completed' },
  ]
  return (
    <Section title="Learning card — non-video learning surfaces">
      <p className="text-sm text-black-75 max-w-[820px]">
        Player-page card shown when the active learning step is something
        other than a video — challenges, quizzes, external links, PDF
        readers, learning-path completion screens, and AI-powered
        activities (Figma node 1021-6902, 16 variants = 8 types × 2 sizes).
        Backed by <code>QuizChallengeBackground</code> so the gradient
        animation stays in sync with the rest of the player surface.
      </p>

      <Label>Normal — 954×536</Label>
      <div className="flex flex-col gap-8">
        {variants.map((v) => (
          <div key={v.type} className="flex flex-col gap-2">
            <p className="text-xs font-medium text-black-50">{v.label}</p>
            <LearningCard type={v.type} size="normal" />
          </div>
        ))}
      </div>

      <Label>Big — 1195×673</Label>
      <div className="flex flex-col gap-8">
        {variants.map((v) => (
          <div key={v.type} className="flex flex-col gap-2">
            <p className="text-xs font-medium text-black-50">{v.label}</p>
            <LearningCard type={v.type} size="big" />
          </div>
        ))}
      </div>
    </Section>
  )
}

function QuizChallengeBackgroundSection() {
  return (
    <Section title="Quiz challenge background — animated quiz / challenge backdrop">
      <p className="text-sm text-black-75 max-w-[820px]">
        Sister motion of <code>FadeBackground</code> for the player-page
        quiz / challenge surfaces (Figma node 1011-6341, 16 variants =
        2 sizes × 2 colors × 4 directions). A 150° linear gradient on a
        square layer rotates clockwise so the bright hot-spot orbits the
        4 corners (TL → TR → BR → BL) over a 16s loop — same{' '}
        <code>fade-bg</code> keyframe so the two backdrops feel related
        when used together. <code>variant="quiz"</code> uses Gradient 6
        (frost → lime); <code>variant="ai"</code> uses Gradient 1
        (emerald → ocean) for AI-powered challenges.
      </p>

      <Label>Animated — Normal · Quiz (frost → lime, 954×536)</Label>
      <QuizChallengeBackground />

      <Label>Animated — Normal · AI (emerald → ocean, 954×536)</Label>
      <QuizChallengeBackground variant="ai" />

      <Label>Animated — Big · Quiz (1195×673)</Label>
      <QuizChallengeBackground size="big" />

      <Label>Animated — Big · AI (1195×673)</Label>
      <QuizChallengeBackground variant="ai" size="big" />

      <Label>Static — 4 Figma directions (Quiz)</Label>
      <div className="flex flex-wrap gap-[16px]">
        {[
          { frame: 0, label: 'Direction 1 — light TL' },
          { frame: 1, label: 'Direction 2 — light TR' },
          { frame: 2, label: 'Direction 3 — light BR' },
          { frame: 3, label: 'Direction 4 — light BL' },
        ].map((f) => (
          <div key={f.frame} className="flex flex-col gap-[8px] items-start">
            <p className="text-xxs font-medium text-black-50">{f.label}</p>
            <QuizChallengeBackground
              width={320}
              height={184}
              animated={false}
              frame={f.frame}
            />
          </div>
        ))}
      </div>

      <Label>Static — 4 Figma directions (AI)</Label>
      <div className="flex flex-wrap gap-[16px]">
        {[
          { frame: 0, label: 'Direction 1 — light TL' },
          { frame: 1, label: 'Direction 2 — light TR' },
          { frame: 2, label: 'Direction 3 — light BR' },
          { frame: 3, label: 'Direction 4 — light BL' },
        ].map((f) => (
          <div key={f.frame} className="flex flex-col gap-[8px] items-start">
            <p className="text-xxs font-medium text-black-50">{f.label}</p>
            <QuizChallengeBackground
              variant="ai"
              width={320}
              height={184}
              animated={false}
              frame={f.frame}
            />
          </div>
        ))}
      </div>
    </Section>
  )
}

function CourseBlockNumberCircleSection() {
  return (
    <Section title="Course block number circle">
      <p className="text-sm text-black-75 max-w-[820px]">
        24px course-step disc used in the player-page course block header
        (Figma node 867-4754). Pastel ring + black step number, with an
        emerald arc that fills clockwise as <code>progress</code> advances
        (0 = start, 1–99 = in-progress). For the completed state, render{' '}
        <code>CheckedFilledIcon</code> directly (emerald disc + white check).
      </p>

      <Label>Progress (0 → 100)</Label>
      <div className="flex items-center gap-6 bg-white p-4">
        <CourseBlockNumberCircle progress={0}  number={1} />
        <CourseBlockNumberCircle progress={25} number={1} />
        <CourseBlockNumberCircle progress={50} number={1} />
        <CourseBlockNumberCircle progress={75} number={1} />
        <CheckedFilledIcon size={24} />
      </div>

      <Label>Sequence</Label>
      <div className="flex items-center gap-6 bg-white p-4">
        <CheckedFilledIcon size={24} />
        <CheckedFilledIcon size={24} />
        <CourseBlockNumberCircle progress={40} number={3} />
        <CourseBlockNumberCircle progress={0}  number={4} />
        <CourseBlockNumberCircle progress={0}  number={5} />
      </div>
    </Section>
  )
}

function ChallengeBlockSection() {
  return (
    <Section title="Challenge block">
      <p className="text-sm text-black-75 max-w-[820px]">
        316×72 footer above the mission block (Figma 867-4737). Three states
        — <code>locked</code>, <code>available</code>, <code>completed</code>{' '}
        — each with a hover frame. Locked hover swaps the message to "Watch
        all of the content…", emerald states deepen to leaf.
      </p>

      <Label>Default — Locked / Available / Completed</Label>
      <div className="flex flex-col gap-2 bg-white">
        <ChallengeBlock state="locked" />
        <ChallengeBlock state="available" />
        <ChallengeBlock state="completed" />
      </div>

      <Label>Forced hover</Label>
      <div className="flex flex-col gap-2 bg-white">
        <ChallengeBlock state="locked"    hovered />
        <ChallengeBlock state="available" hovered />
        <ChallengeBlock state="completed" hovered />
      </div>
    </Section>
  )
}

function MissionBlockSection() {
  const sampleCourses = (
    <>
      <CourseBlock type="completed" timeLabel="0 mins left" />
      <CourseBlock type="current"   progress={45} timeLabel="12 mins left" />
      <CourseBlock type="start"     number={3} timeLabel="22 mins" />
      <CourseBlock type="start"     number={4} timeLabel="22 mins" />
    </>
  )

  return (
    <Section title="Mission block (sidebar)">
      <p className="text-sm text-black-75 max-w-[820px]">
        316px collapsible mission card composed for the player sidebar
        (Figma 881-4934). The closed card shows a mission badge eyebrow,
        title, course count and time meta on the left, and the 74px
        <code> MissionBlockArrows</code> tile on the right. When{' '}
        <code>open</code>, the header sits on a frost background and the
        body slot renders <code>CourseBlock</code> rows separated by 1px
        dividers, capped by the optional <code>challenge</code> footer slot.
        <code> isNew</code> / <code>isRefreshed</code> insert an
        <code> InfoBar</code> between eyebrow and title.
      </p>

      <Label>Closed — Start / Current / Completed</Label>
      <div className="flex gap-6 items-start">
        <MissionBlock type="start" />
        <MissionBlock type="current" />
        <MissionBlock type="completed" />
      </div>

      <Label>Closed — New / Refreshed</Label>
      <div className="flex gap-6 items-start">
        <MissionBlock type="start" isNew />
        <MissionBlock type="start" isRefreshed />
      </div>

      <Label>Open — Start (locked challenge)</Label>
      <div className="flex gap-6 items-start">
        <MissionBlock
          type="start"
          open
          challenge={<ChallengeBlock state="locked" />}
        >
          {sampleCourses}
        </MissionBlock>
      </div>

      <Label>Open — Current (take the challenge)</Label>
      <div className="flex gap-6 items-start">
        <MissionBlock
          type="current"
          open
          challenge={<ChallengeBlock state="available" />}
        >
          {sampleCourses}
        </MissionBlock>
      </div>

      <Label>Open — Completed (challenge completed)</Label>
      <div className="flex gap-6 items-start">
        <MissionBlock
          type="completed"
          open
          challenge={<ChallengeBlock state="completed" />}
        >
          <CourseBlock type="completed" timeLabel="0 mins left" />
          <CourseBlock type="completed" number={2} timeLabel="0 mins left" />
          <CourseBlock type="completed" number={3} timeLabel="0 mins left" />
          <CourseBlock type="completed" number={4} timeLabel="0 mins left" />
        </MissionBlock>
      </div>

      <Label>Open + New / Open + Refreshed</Label>
      <div className="flex gap-6 items-start">
        <MissionBlock
          type="start"
          open
          isNew
          challenge={<ChallengeBlock state="locked" />}
        >
          {sampleCourses}
        </MissionBlock>
        <MissionBlock
          type="start"
          open
          isRefreshed
          challenge={<ChallengeBlock state="locked" />}
        >
          {sampleCourses}
        </MissionBlock>
      </div>

      <Label>Live (click arrow to toggle)</Label>
      <MissionBlockLiveDemo />
    </Section>
  )
}

function ToggleableCourseBlock(props) {
  const [open, setOpen] = useState(false)
  return (
    <CourseBlock
      {...props}
      open={open}
      onToggle={() => setOpen(o => !o)}
    >
      <LearningItem state="completed" title="The impact of racial discrimination" />
      <LearningItem state="completed" title="Facing adversity" />
      <LearningItem state="playing"   title="Inclusive language for correct interactions with your team members" />
      <LearningItem state="beginning" title="Owning your mistakes" />
      <LearningItem state="beginning" title="Quiz" />
    </CourseBlock>
  )
}

function MissionBlockLiveDemo() {
  const [open, setOpen] = useState(false)
  return (
    <MissionBlock
      type="current"
      open={open}
      onToggle={() => setOpen(o => !o)}
      challenge={<ChallengeBlock state="available" />}
    >
      <ToggleableCourseBlock type="completed" timeLabel="0 mins left" />
      <ToggleableCourseBlock type="current"   progress={45} timeLabel="12 mins left" />
      <ToggleableCourseBlock type="start"     number={3} timeLabel="22 mins" />
      <ToggleableCourseBlock type="start"     number={4} timeLabel="22 mins" />
    </MissionBlock>
  )
}

function PlayerWithSidebarSection() {
  return (
    <Section title="Player + Sidebar (composed)">
      <p className="text-sm text-black-75 max-w-[820px]">
        Combined player surface — 0px gap, sidebar on the left of the
        player. Open sidebar (326×537) pairs with the Normal player
        (954×537); closing the sidebar (85×673) expands the player to
        Large (1195×673) with a 400ms width/height transition. The big
        Start-hover play button animates its left/bottom offset along
        with the canvas resize.
      </p>

      <Label>Live — click the close arrows on the sidebar bar to collapse it; expand each mission and course inside the sidebar</Label>
      <PlayerWithSidebar src={playerVideoSrc}>
        <LiveMissionBlock type="current" missionNumber={1} title="Being an Ally"                                challengeState="available" />
        <LiveMissionBlock type="start"   missionNumber={2} title="LGBTQI+ Inclusion in the Workplace"           challengeState="locked" />
        <LiveMissionBlock type="start"   missionNumber={3} title="Personal Storytelling to Build Empathy at Work" challengeState="locked" />
        <LiveMissionBlock type="start"   missionNumber={4} title="Pronouns: It's not just about your email signature" challengeState="locked" />
      </PlayerWithSidebar>
    </Section>
  )
}

function PlayerSection() {
  return (
    <Section title="Player (composed)">
      <p className="text-sm text-black-75 max-w-[820px]">
        Full video player surface (Figma 909-2390). Composes a native{' '}
        <code>&lt;video&gt;</code> element with two overlays driven by
        internal state: a 100px (Large) / 80px (Normal){' '}
        <code>RoundFilledButton type="play"</code> in the bottom-left for
        the Start-hover frame, and{' '}
        <code>PlayerHoverControlBar</code> across the bottom for the
        Playing/Paused-hover frames. Once playback starts, clicking the
        canvas toggles play/pause; the control bar's controls (volume,
        mute, speed, captions, fullscreen) all flow into the underlying
        video element. Sample uses{' '}
        <code>prototype-videos/Moving Through Stress as a Manager.mp4</code>.
      </p>

      <Label>Large (1195×673) — hover to reveal the play button, click to start</Label>
      <div className="bg-ocean p-6">
        <Player src={playerVideoSrc} size="large" />
      </div>

      <Label>Normal (954×537) — same behaviour, scaled-down play button</Label>
      <div className="bg-ocean p-6">
        <Player src={playerVideoSrc} size="normal" />
      </div>
    </Section>
  )
}

function PlayerHoverControlBarLiveDemo() {
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(100)
  const [muted, setMuted] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [captionLanguage, setCaptionLanguage] = useState(null)
  const [captionsOpen, setCaptionsOpen] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)
  return (
    <PlayerHoverControlBar
      playing={playing}
      onPlayPause={() => setPlaying(p => !p)}
      volume={volume}
      muted={muted}
      onVolumeChange={setVolume}
      onToggleMute={() => setMuted(m => !m)}
      speed={speed}
      onSpeedChange={setSpeed}
      captionLanguage={captionLanguage}
      captionsOpen={captionsOpen}
      onToggleCaptionMenu={() => setCaptionsOpen(o => !o)}
      onCaptionChange={code => { setCaptionLanguage(code); setCaptionsOpen(false) }}
      fullscreen={fullscreen}
      onToggleFullscreen={() => setFullscreen(f => !f)}
    />
  )
}

function PlayerHoverControlBarSection() {
  return (
    <Section title="Player hover control bar (composed)">
      <p className="text-sm text-black-75 max-w-[820px]">
        1195px-wide bar that overlays the player on hover (Figma
        17355-28160). Composes a 3px <code>bg-frost</code> /{' '}
        <code>bg-leaf</code> progress track on top of a 64px action row
        (<code>bg-black/35</code>) with two clusters at 40px gap:
        Play/Pause + time + <code>Volume</code> on the left,{' '}
        <code>Speed</code> + <code>CcLanguageChoice</code> +{' '}
        <code>Fullscreen</code> on the right.
      </p>

      <Label>Default — paused at 21%, full volume, no captions</Label>
      <div className="bg-ocean p-6">
        <div className="w-[1195px]">
          <PlayerHoverControlBar />
        </div>
      </div>

      <Label>Playing at 60%, captions on (English), 1.5× speed, fullscreen</Label>
      <div className="bg-ocean p-6">
        <div className="w-[1195px]">
          <PlayerHoverControlBar
            playing
            progress={60}
            currentTime="2:14"
            duration="3:43"
            speed={1.5}
            captionLanguage="en-us"
            fullscreen
          />
        </div>
      </div>

      <Label>Live — every control wired together</Label>
      <div className="bg-ocean p-6 pt-[400px]">
        <div className="w-[1195px]">
          <PlayerHoverControlBarLiveDemo />
        </div>
      </div>
    </Section>
  )
}

function FullscreenLiveDemo() {
  const [fs, setFs] = useState(false)
  return <FullscreenControl fullscreen={fs} onClick={() => setFs(f => !f)} />
}

function FullscreenSection() {
  return (
    <Section title="Fullscreen">
      <p className="text-sm text-black-75 max-w-[820px]">
        Player action-bar fullscreen toggle (Figma 1529-10372). 20×20
        trigger swaps between <code>ExpandIcon</code>{' '}
        (<code>fullscreen=false</code>) and <code>MinimizeIcon</code>{' '}
        (<code>fullscreen=true</code>). Hover reveals a "Fullscreen" /
        "Exit fullscreen" tooltip floating 8px above the icon, right-aligned
        with the icon's right edge (PlayerChoice-small frame).
      </p>

      <Label>Default — Fullscreen / Exit fullscreen (hover to reveal tooltip)</Label>
      <div className="flex gap-12 justify-end bg-black-25 p-6 pl-[320px]">
        <FullscreenControl />
        <FullscreenControl fullscreen />
      </div>

      <Label>Forced hover — Fullscreen tooltip</Label>
      <div className="bg-black-25 p-6 pt-[60px] flex justify-end pl-[320px]">
        <FullscreenControl hovered />
      </div>

      <Label>Forced hover — Exit fullscreen tooltip</Label>
      <div className="bg-black-25 p-6 pt-[60px] flex justify-end pl-[320px]">
        <FullscreenControl fullscreen hovered />
      </div>

      <Label>Live (click to toggle, hover for tooltip)</Label>
      <div className="bg-black-25 p-6 pt-[60px] flex justify-end pl-[320px]">
        <FullscreenLiveDemo />
      </div>
    </Section>
  )
}

function CcLanguageChoiceLiveDemo() {
  const [value, setValue] = useState('en-us')
  const [open, setOpen] = useState(false)
  return (
    <CcLanguageChoice
      value={value}
      open={open}
      onChange={code => { setValue(code); setOpen(false) }}
      onToggle={() => setOpen(o => !o)}
    />
  )
}

function CcLanguageChoiceSection() {
  return (
    <Section title="CC with language choice">
      <p className="text-sm text-black-75 max-w-[820px]">
        Player action-bar captions + language picker (Figma 1540-10477).
        24×24 trigger swaps between <code>CcOnIcon</code> (a language is
        selected) and <code>CcOffIcon</code> (<code>value = null</code> →
        captions off). When open, a 280px popup floats above with
        "Captions off" + the language list — the row matching{' '}
        <code>value</code> renders bg-white + black text, all others
        bg-black + white text. Inner pastel layer keeps a 1px divider
        between the "Captions off" header and the first language; remaining
        languages run flush.
      </p>

      <Label>Closed — captions on (English) / captions off</Label>
      <div className="flex gap-12 justify-end bg-black-25 p-6 pl-[320px]">
        <CcLanguageChoice value="en-us" />
        <CcLanguageChoice value={null} />
      </div>

      <Label>Open — captions on (English selected)</Label>
      <div className="bg-black-25 p-6 pt-[360px] flex justify-end pl-[320px]">
        <CcLanguageChoice value="en-us" hovered />
      </div>

      <Label>Open — captions off (Captions off selected)</Label>
      <div className="bg-black-25 p-6 pt-[360px] flex justify-end pl-[320px]">
        <CcLanguageChoice value={null} hovered />
      </div>

      <Label>Live (click trigger to toggle, click a row to pick)</Label>
      <div className="bg-black-25 p-6 pt-[360px] flex justify-end pl-[320px]">
        <CcLanguageChoiceLiveDemo />
      </div>
    </Section>
  )
}

function SpeedLiveDemo() {
  const [value, setValue] = useState(1)
  return <Speed value={value} onChange={setValue} />
}

function SpeedSection() {
  return (
    <Section title="Speed">
      <p className="text-sm text-black-75 max-w-[820px]">
        Player action-bar playback-speed control (Figma 1540-11596). 20×20
        trigger showing <code>x{'{'}value{'}'}</code> in 16px white, with a
        43px popup of 6 PlayerChoice-small pills floating 2px above on
        hover. Pills run fastest → slowest (2x → 0.75x); the pill matching{' '}
        <code>value</code> flips to white + black text.
      </p>

      <Label>Default — trigger only (hover to reveal menu)</Label>
      <div className="bg-black-25 p-6 flex justify-center">
        <Speed value={1} />
      </div>

      <Label>Forced hover — value 1 (selected)</Label>
      <div className="bg-black-25 p-6 pt-[220px] flex justify-center">
        <Speed value={1} hovered />
      </div>

      <Label>Forced hover — value 1.5 (selected)</Label>
      <div className="bg-black-25 p-6 pt-[220px] flex justify-center">
        <Speed value={1.5} hovered />
      </div>

      <Label>Forced hover — value 2 (selected, fastest)</Label>
      <div className="bg-black-25 p-6 pt-[220px] flex justify-center">
        <Speed value={2} hovered />
      </div>

      <Label>Live (hover to open, click a pill to change speed)</Label>
      <div className="bg-black-25 p-6 pt-[220px] flex justify-center">
        <SpeedLiveDemo />
      </div>
    </Section>
  )
}

function VolumeLiveDemo() {
  const [value, setValue] = useState(100)
  const [muted, setMuted] = useState(false)
  return (
    <Volume
      value={value}
      muted={muted}
      onChange={setValue}
      onToggleMute={() => setMuted(m => !m)}
    />
  )
}

function VolumeSection() {
  return (
    <Section title="Volume">
      <p className="text-sm text-black-75 max-w-[820px]">
        Player action-bar volume control (Figma 899-11062). Default frame is
        the speaker icon alone; on hover the 66px horizontal slider expands
        to its right and a "Volume {'{'}N{'}'}%" tooltip floats 38px above
        (PlayerChoice small frame). The icon swaps to <code>SoundOffIcon</code>
        when <code>muted</code> is true.
      </p>

      {/* The control draws white iconography intended for a dark surface, so
          mount the showcase rows on a dark backdrop. */}
      <Label>Default — icon only (hover to reveal slider)</Label>
      <div className="bg-black-25 p-6">
        <Volume value={75} />
      </div>

      <Label>Forced hover — volume on (75%)</Label>
      <div className="bg-black-25 p-6 pt-12">
        <Volume value={75} hovered />
      </div>

      <Label>Forced hover — volume off (muted)</Label>
      <div className="bg-black-25 p-6 pt-12">
        <Volume value={0} muted hovered />
      </div>

      <Label>Live (hover to reveal slider, drag to change, click icon to mute)</Label>
      <div className="bg-black-25 p-6 pt-12">
        <VolumeLiveDemo />
      </div>
    </Section>
  )
}

function PlayerChoiceSection() {
  return (
    <Section title="Player choice">
      <p className="text-sm text-black-75 max-w-[820px]">
        Pill-shaped option used inside the player overlay menus
        (Figma 899-11081). Two sizes — <code>small</code> (71×30, 10px text,
        rounded) and <code>big</code> (98×40, 12px text, sharp corners) —
        each with three states: default (black), hover (black-75) and
        selected (white bg + black text).
      </p>

      <Label>Small — Default / Hover / Selected</Label>
      <div className="flex flex-col gap-2 items-start bg-white p-4">
        <PlayerChoice size="small" label="Captions off" />
        <PlayerChoice size="small" label="Captions off" hovered />
        <PlayerChoice size="small" label="Captions off" selected />
      </div>

      <Label>Big — Default / Hover / Selected</Label>
      <div className="flex flex-col gap-2 items-start bg-white p-4">
        <PlayerChoice size="big" label="Text goes here" />
        <PlayerChoice size="big" label="Text goes here" hovered />
        <PlayerChoice size="big" label="Text goes here" selected />
      </div>
    </Section>
  )
}

function LiveCourseBlock(props) {
  const [open, setOpen] = useState(false)
  return (
    <CourseBlock
      {...props}
      open={open}
      onToggle={() => setOpen(o => !o)}
    >
      <LearningItem state="completed" title="The impact of racial discrimination" />
      <LearningItem state="completed" title="Facing adversity" />
      <LearningItem state="playing"   title="Inclusive language for correct interactions with your team members" />
      <LearningItem state="beginning" title="Owning your mistakes" />
      <LearningItem state="beginning" title="Quiz" />
    </CourseBlock>
  )
}

function LiveMissionBlock({ challengeState = 'locked', ...props }) {
  const [open, setOpen] = useState(false)
  return (
    <MissionBlock
      {...props}
      open={open}
      onToggle={() => setOpen(o => !o)}
      challenge={<ChallengeBlock state={challengeState} />}
    >
      <LiveCourseBlock type="completed" timeLabel="0 mins left" />
      <LiveCourseBlock type="current"   progress={45} timeLabel="12 mins left" />
      <LiveCourseBlock type="start"     number={3} timeLabel="22 mins" />
      <LiveCourseBlock type="start"     number={4} timeLabel="22 mins" />
    </MissionBlock>
  )
}

function PlayerSidebarSection() {
  const [open, setOpen] = useState(true)

  const staticMissions = (
    <>
      <MissionBlock type="current" missionNumber={1} title="Being an Ally" />
      <MissionBlock type="start"   missionNumber={2} title="LGBTQI+ Inclusion in the Workplace" />
      <MissionBlock type="start"   missionNumber={3} title="Personal Storytelling to Build Empathy at Work" />
      <MissionBlock type="start"   missionNumber={4} title="Pronouns: It's not just about your email signature" />
    </>
  )

  return (
    <Section title="Player sidebar (composed)">
      <p className="text-sm text-black-75 max-w-[820px]">
        Player-page mission sidebar (Figma 2-3946 / 3-1100). Composes
        <code> MissionBlock</code> rows into a 326px shell with a 40px
        pistache top bar (close arrows on the right) and a 4px overlay
        <code> Scrollbar</code> on the right edge. Collapsed state is an
        85px pistache rail with a single right-pointing
        <code> CloseOpenArrows</code> button.
      </p>

      <Label>Open / Closed — side-by-side</Label>
      <div className="flex gap-6 items-start bg-white">
        <PlayerSidebar open>
          {staticMissions}
        </PlayerSidebar>
        <PlayerSidebar open={false} />
      </div>

      <Label>Live (click bar / rail to toggle, expand each mission and course)</Label>
      <div className="bg-white">
        <PlayerSidebar open={open} onToggle={() => setOpen(o => !o)}>
          <LiveMissionBlock type="current" missionNumber={1} title="Being an Ally" challengeState="available" />
          <LiveMissionBlock type="start"   missionNumber={2} title="LGBTQI+ Inclusion in the Workplace" challengeState="locked" />
          <LiveMissionBlock type="start"   missionNumber={3} title="Personal Storytelling to Build Empathy at Work" challengeState="locked" />
          <LiveMissionBlock type="start"   missionNumber={4} title="Pronouns: It's not just about your email signature" challengeState="locked" />
        </PlayerSidebar>
      </div>
    </Section>
  )
}

function MissionBlockArrowsSection() {
  const [open, setOpen] = useState(false)
  return (
    <Section title="Mission block arrows">
      <p className="text-sm text-black-75 max-w-[820px]">
        74×134 collapse/expand tile that sits beside a mission block in the
        player sidebar (Figma node 5909-21402). Pastel by default, pistache
        on hover; chevron points right when closed and up when open.
      </p>

      <Label>Closed / Open — default vs forced hover</Label>
      <div className="flex gap-6 items-start">
        <MissionBlockArrows />
        <MissionBlockArrows hovered />
        <MissionBlockArrows open />
        <MissionBlockArrows open hovered />
      </div>

      <Label>Live (click to toggle)</Label>
      <MissionBlockArrows open={open} onClick={() => setOpen(o => !o)} />
    </Section>
  )
}

function CourseBlockSection() {
  const sampleRows = (
    <>
      <LearningItem state="completed" title="The impact of racial discrimination" />
      <LearningItem state="completed" title="Facing adversity" />
      <LearningItem state="playing"   title="Inclusive language for correct interactions with your team members" />
      <LearningItem state="beginning" title="Owning your mistakes" />
      <LearningItem state="beginning" title="Quiz" />
    </>
  )

  return (
    <Section title="Course block (sidebar)">
      <p className="text-sm text-black-75 max-w-[820px]">
        Collapsible 316px course group used in the player sidebar (Figma node
        878-3525). Three <code>type</code> states drive the leading 24px disc
        (<code>start</code>, <code>current</code>, <code>completed</code>),
        plus an <code>open</code> flag that swaps the chevron and reveals the
        body slot. Closed rows hover to frost; the open header is always
        frost. <code>isNew</code> adds the "New ⭐" eyebrow above the title.
      </p>

      <Label>Closed — default vs forced hover (Start / Current / Completed)</Label>
      <div className="flex gap-6 bg-white">
        <CourseBlock type="start"     timeLabel="22 mins" />
        <CourseBlock type="current"   progress={45} timeLabel="12 mins left" />
        <CourseBlock type="completed" timeLabel="0 mins left" />
      </div>
      <div className="flex gap-6 bg-white">
        <CourseBlock type="start"     hovered timeLabel="22 mins" />
        <CourseBlock type="current"   hovered progress={45} timeLabel="12 mins left" />
        <CourseBlock type="completed" hovered timeLabel="0 mins left" />
      </div>

      <Label>Open — Start / Current / Completed</Label>
      <div className="flex gap-6 items-start bg-white">
        <CourseBlock type="start"     open timeLabel="22 mins">
          {sampleRows}
        </CourseBlock>
        <CourseBlock type="current"   open progress={45} timeLabel="12 mins left">
          {sampleRows}
        </CourseBlock>
        <CourseBlock type="completed" open timeLabel="0 mins left">
          <LearningItem state="completed" title="The impact of racial discrimination" />
          <LearningItem state="completed" title="Facing adversity" />
          <LearningItem state="completed" title="Inclusive language for correct interactions with your team members" />
          <LearningItem state="completed" title="Owning your mistakes" />
          <LearningItem state="completed" title="Quiz" />
        </CourseBlock>
      </div>

      <Label>Open — forced hover (pear header)</Label>
      <div className="flex gap-6 items-start bg-white">
        <CourseBlock type="start"     open hovered timeLabel="22 mins">
          {sampleRows}
        </CourseBlock>
        <CourseBlock type="current"   open hovered progress={45} timeLabel="12 mins left">
          {sampleRows}
        </CourseBlock>
        <CourseBlock type="completed" open hovered timeLabel="0 mins left">
          <LearningItem state="completed" title="The impact of racial discrimination" />
          <LearningItem state="completed" title="Facing adversity" />
          <LearningItem state="completed" title="Inclusive language for correct interactions with your team members" />
          <LearningItem state="completed" title="Owning your mistakes" />
          <LearningItem state="completed" title="Quiz" />
        </CourseBlock>
      </div>

      <Label>New eyebrow — Closed</Label>
      <div className="flex gap-6 bg-white">
        <CourseBlock type="start"     isNew timeLabel="22 mins" />
        <CourseBlock type="current"   isNew progress={45} timeLabel="12 mins left" />
        <CourseBlock type="completed" isNew timeLabel="0 mins left" />
      </div>

      <Label>New eyebrow — Open</Label>
      <div className="flex gap-6 items-start bg-white">
        <CourseBlock type="start"   open isNew timeLabel="22 mins">
          {sampleRows}
        </CourseBlock>
        <CourseBlock type="current" open isNew progress={45} timeLabel="12 mins left">
          {sampleRows}
        </CourseBlock>
      </div>

      <Label>Live (click header to toggle)</Label>
      <CourseBlockLiveDemo />
    </Section>
  )
}

function CourseBlockLiveDemo() {
  const [open, setOpen] = useState(true)
  return (
    <div className="bg-white border border-black-10 w-[316px]">
      <CourseBlock
        type="current"
        progress={45}
        timeLabel="12 mins left"
        open={open}
        onToggle={() => setOpen(o => !o)}
      >
        <LearningItem state="completed" title="The impact of racial discrimination" />
        <LearningItem state="completed" title="Facing adversity" />
        <LearningItem state="playing"   title="Inclusive language for correct interactions with your team members" />
        <LearningItem state="beginning" title="Owning your mistakes" />
        <LearningItem state="beginning" title="Quiz" />
      </CourseBlock>
    </div>
  )
}

function LearningItemSection() {
  return (
    <Section title="Learning item (sidebar row)">
      <p className="text-sm text-black-75 max-w-[820px]">
        Single row in the player's sidebar list (Figma node 866-6145). Three
        states drive the leading icon: <code>beginning</code> (lime play
        circle), <code>playing</code> (ocean play circle + DemiBold title),
        and <code>completed</code> (emerald check). Rows hover to a frost
        background, and the beginning play circle inverts to ocean/lime on
        hover. Long titles wrap automatically inside the 194px column.
      </p>

      <Label>One-line title — default vs forced hover</Label>
      <div className="flex flex-col bg-white">
        <LearningItem state="beginning" />
        <LearningItem state="beginning" hovered />
        <LearningItem state="playing" />
        <LearningItem state="playing" hovered />
        <LearningItem state="completed" />
        <LearningItem state="completed" hovered />
      </div>

      <Label>Wrapping title (2+ lines) — same 6 frames</Label>
      <div className="flex flex-col bg-white">
        <LearningItem state="beginning" title="The impact of racial discrimination" />
        <LearningItem state="beginning" hovered      title="The impact of racial discrimination" />
        <LearningItem state="playing"   title="The impact of racial discrimination" />
        <LearningItem state="playing"   hovered      title="The impact of racial discrimination" />
        <LearningItem state="completed" title="The impact of racial discrimination" />
        <LearningItem state="completed" hovered      title="The impact of racial discrimination" />
      </div>

      <Label>Live (hover to see real transition)</Label>
      <div className="flex flex-col bg-white border border-black-10 w-[316px]">
        <LearningItem state="beginning" title="Intro to inclusive language" />
        <LearningItem state="playing"   title="The impact of racial discrimination" />
        <LearningItem state="completed" title="Allyship in practice" />
        <LearningItem state="beginning" title="Quiz" />
      </div>
    </Section>
  )
}

function PlayerNavToggleLiveDemo() {
  const [open, setOpen] = useState(true)
  return (
    <div className="flex items-start gap-8">
      <PlayerNavToggle
        state={open ? 'open' : 'closed'}
        onToggle={() => setOpen(o => !o)}
      />
    </div>
  )
}

function LogoAnimationTab() {
  return (
    <div className="flex flex-col gap-12">
      <Section title="Leaf — Lottie animation">
        <div className="flex items-center gap-8">
          <LoadSpinner variant="leaf" size={24} />
          <LoadSpinner variant="leaf" size={32} />
          <LoadSpinner variant="leaf" size={40} />
          <LoadSpinner variant="leaf" size={48} />
          <LoadSpinner variant="leaf" size={64} />
        </div>
      </Section>

      <Section title="AI working indicator">
        <p className="text-sm text-black-75 max-w-[820px]">
          Background status row for when the AI is working on a chat reply.
          Pairs the 24×24 leaf Lottie with a streaming label that cycles
          forever: each phrase types in character-by-character using the
          same <code>cara-fade-in</code> gradient as Cara streaming
          (grey → black with a soft blur drift), holds for a beat, then
          fades to blank before the next phrase begins. Defaults to
          &quot;Thinking&quot; → &quot;Fetching data&quot; → &quot;Building dashboard&quot;.
          Font is <code>text-xs</code> Regular black; pass{' '}
          <code>phrases</code>, <code>cps</code>, <code>holdMs</code>, or{' '}
          <code>fadeOutMs</code> to override the cadence.
        </p>

        <Label>Default — Thinking · Fetching data · Building dashboard</Label>
        <AiWorkingIndicator />
      </Section>
    </div>
  )
}

const TABS = [
  { id: 'colours',    label: 'Colours',          Component: ColoursTab },
  { id: 'fonts',      label: 'Fonts',            Component: FontsTab },
  { id: 'icons',      label: 'Icons',            Component: IconsTab },
  { id: 'logo-animation', label: 'Logo animation', Component: LogoAnimationTab },
  { id: 'buttons',    label: 'Buttons',          Component: ButtonsTab },
  { id: 'components', label: 'Small Components', Component: SmallComponentsTab },
  { id: 'dropdown',   label: 'Dropdown',         Component: DropdownTab },
  { id: 'inputs',     label: 'Input Fields',     Component: InputFieldsTab },
  { id: 'calendar',   label: 'Calendar',         Component: CalendarTab },
  { id: 'popups',     label: 'Pop-ups',          Component: PopupsTab },
  { id: 'sidebars',   label: 'Sidebars',         Component: SidebarsTab },
  { id: 'navbar',     label: 'Nav bar',          Component: NavBarTab },
  { id: 'headers',    label: 'Header blocks',    Component: HeaderBlocksTab },
  { id: 'login',      label: 'Login/Onboarding', Component: LoginOnboardingTab },
  { id: 'cara-chat',  label: 'Cara chat',         Component: CaraChatTab },
  { id: 'home',       label: 'Home/Interview performance', Component: HomePageTab },
  { id: 'hire',       label: 'Hire',             Component: HireTab },
  { id: 'interview-plan', label: 'Interview plan', Component: InterviewIntelligenceTab },
  { id: 'interview-assistant', label: 'Interview assistant', Component: InterviewAssistantTab },
  { id: 'interview-assistant-dark', label: 'Interview assistant darkmode', Component: InterviewAssistantDarkTab },
  { id: 'in-person-interview', label: 'In person interview', Component: InPersonInterviewTab },
  { id: 'post-interview-review', label: 'Post interview review', Component: PostInterviewReviewTab },
  { id: 'feedback',   label: 'Feedback',         Component: FeedbackTab },
  { id: 'practice',   label: 'Practice',         Component: PracticeTab },
  { id: 'learn-explore', label: 'Learn / Explore', Component: LearnExploreTab },
  { id: 'player',     label: 'Player page',      Component: PlayerPageTab },
  { id: 'quiz-challenge', label: 'Quiz / Challenge', Component: QuizChallengeTab },
  { id: 'my-pages',   label: 'My pages',         Component: MyPagesTab },
  { id: 'insights',   label: 'Insights',         Component: InsightsTab },
  { id: 'content-info-popup', label: 'Content information pop up', Component: ContentInformationPopupTab },
]

function InsightsTab() {
  return (
    <div className="flex flex-col gap-12">
      <Section title="Icon and block header">
        <p className="text-sm text-black-75 max-w-[820px]">
          Reusable section header for the Insights page (Figma node
          15232-22385). 32px leading icon + 24px gap + 24px DemiBold black H3
          label. Pure composition — pass any{' '}
          <code>Icon</code> as the <code>icon</code> prop and any string as{' '}
          <code>label</code>. Defaults to <code>InterviewingIcon</code> +{' '}
          &quot;Interviewer performance&quot;.
        </p>

        <Label>Default — InterviewingIcon + &quot;Interviewer performance&quot;</Label>
        <IconBlockHeader />
      </Section>

      <Section title="Tool usage block">
        <p className="text-sm text-black-75 max-w-[820px]">
          Lime stat tile for the Insights page (Figma node 15532-23161). 224px
          wide rounded-10 lime card with a 32px ocean icon, a 40px DemiBold
          ocean stat, and a 14px DemiBold ocean caption. Pure presentational
          — pass <code>icon</code>, <code>value</code>, and <code>label</code>{' '}
          for any usage stat. Defaults to <code>HireIcon</code> + 1840000 +{' '}
          &quot;Roles Created&quot;.
        </p>

        <Label>Default — Roles Created</Label>
        <ToolUsageBlock />
      </Section>

      <Section title="Adoption and engagement block — Tool usage section">
        <p className="text-sm text-black-75 max-w-[820px]">
          1280px white rounded-20 card (Figma node 15532-23150) — composes{' '}
          <code>IconBlockHeader</code> + Regular subtitle (indented{' '}
          <code>pl-56</code> under the heading) + a 24px-gap row of{' '}
          <code>ToolUsageBlock</code> tiles. Two variants: Default (Interview
          Intelligence — 5 fixed-width 224px tiles) and non II (learning
          platform — 6 stretch tiles via <code>stretch=true</code>, equal
          widths inside a 1216px row). Pure composition.
        </p>

        <Label>Default — Interview Intelligence (5 fixed tiles)</Label>
        <div className="bg-frost rounded-[20px] p-[20px] w-fit">
          <AdoptionEngagementBlock />
        </div>

        <Label>non II — Learning platform (6 stretch tiles)</Label>
        <div className="bg-frost rounded-[20px] p-[20px] w-fit">
          <AdoptionEngagementBlock
            subtitle="Track how the learning platform has been used"
            stretch
            tiles={[
              { icon: <TeamIcon size={32} />,        value: '2400',   label: 'Active users' },
              { icon: <VideoIcon size={32} />,       value: '7567.2', label: 'Hours of content watched' },
              { icon: <UserIcon size={32} />,        value: '24 min', label: 'Avg. time spent learning/user/week' },
              { icon: <CertificateIcon size={32} />, value: '3400',   label: 'Learning paths completed' },
              { icon: <AiPoweredIcon size={32} />,   value: '6451',   label: 'AI activities completed' },
              { icon: <FaceHappyIcon size={32} />,   value: '94%',    label: 'Happy learners' },
            ]}
          />
        </div>
      </Section>

      <Section title="Bar graph — Hiring criteria / Risky interviews / Candidate talk ratio">
        <p className="text-sm text-black-75 max-w-[820px]">
          Insights bar chart (Figma node 15183-10494, 33 variants = 3 types ×
          11 states). 1216×222 chart with a 5-row Y-axis (100/75/50/25/0%),
          dashed horizontal + vertical gridlines, a solid 0% baseline, and up
          to 12 bars. Each <code>type</code> swaps the bar gradient: Hiring
          criteria → emerald → ocean (Gradient&nbsp;1), Risky interviews →
          dark forest → lime (Gradient&nbsp;3), Candidate talk → moss → lime
          (Gradient&nbsp;5). Hover any bar with a <code>tooltip</code> to
          reveal the multi-line dark tooltip from the existing primitive.
        </p>

        <Label>Hiring criteria — emerald → ocean</Label>
        <BarGraph
          type="hiringCriteria"
          bars={[
            { value: 79, label: 'Software Engineer',    tooltip: 'Hiring criteria coverage: 79%\nRole name: Software Engineer\nCreated by: Tristam@socialtalent.com\nCreated date: 21 Nov 2025\nStatus: Open' },
            { value: 92, label: 'Product Manager',      tooltip: 'Hiring criteria coverage: 92%\nRole name: Product Manager\nCreated by: Tristam@socialtalent.com\nCreated date: 21 Nov 2025\nStatus: Open' },
            { value: 75, label: 'Sales Representative', tooltip: 'Hiring criteria coverage: 75%\nRole name: Sales Representative\nCreated by: Tristam@socialtalent.com\nCreated date: 21 Nov 2025\nStatus: Open' },
            { value: 84, label: 'Product Designer',     tooltip: 'Hiring criteria coverage: 84%\nRole name: Product Designer\nCreated by: Tristam@socialtalent.com\nCreated date: 21 Nov 2025\nStatus: Open' },
            { value: 84, label: 'HR manager',           tooltip: 'Hiring criteria coverage: 84%\nRole name: HR manager\nCreated by: Tristam@socialtalent.com\nCreated date: 21 Nov 2025\nStatus: Open' },
            { value: 92, label: 'Product Designer',     tooltip: 'Hiring criteria coverage: 92%\nRole name: Product Designer\nCreated by: Tristam@socialtalent.com\nCreated date: 21 Nov 2025\nStatus: Open' },
            { value: 75, label: 'Customer Success Rep', tooltip: 'Hiring criteria coverage: 75%\nRole name: Customer Success Rep\nCreated by: Tristam@socialtalent.com\nCreated date: 21 Nov 2025\nStatus: Open' },
            { value: 84, label: 'Front-end Engineer',   tooltip: 'Hiring criteria coverage: 84%\nRole name: Front-end Engineer\nCreated by: Tristam@socialtalent.com\nCreated date: 21 Nov 2025\nStatus: Open' },
          ]}
        />

        <Label>Risky interviews — dark forest → lime</Label>
        <BarGraph
          type="riskyInterviews"
          bars={[
            { value: 5,  label: 'Software Engineer',    tooltip: 'Risky behaviours: 5%\nRole name: Software Engineer' },
            { value: 9,  label: 'Product Manager',      tooltip: 'Risky behaviours: 9%\nRole name: Product Manager' },
            { value: 3,  label: 'Sales Representative', tooltip: 'Risky behaviours: 3%\nRole name: Sales Representative' },
            { value: 5,  label: 'Product Designer',     tooltip: 'Risky behaviours: 5%\nRole name: Product Designer' },
            { value: 2,  label: 'HR manager',           tooltip: 'Risky behaviours: 2%\nRole name: HR manager' },
            { value: 13, label: 'Product Designer',     tooltip: 'Risky behaviours: 13%\nRole name: Product Designer' },
            { value: 2,  label: 'Customer Success Rep', tooltip: 'Risky behaviours: 2%\nRole name: Customer Success Rep' },
            { value: 3,  label: 'Front-end Engineer',   tooltip: 'Risky behaviours: 3%\nRole name: Front-end Engineer' },
          ]}
        />

        <Label>Candidate talk ratio — moss → lime</Label>
        <BarGraph
          type="candidateTalk"
          bars={[
            { value: 43, label: 'Software Engineer',    tooltip: 'Candidate talk ratio: 43%\nRole name: Software Engineer' },
            { value: 60, label: 'Product Manager',      tooltip: 'Candidate talk ratio: 60%\nRole name: Product Manager' },
            { value: 51, label: 'Sales Representative', tooltip: 'Candidate talk ratio: 51%\nRole name: Sales Representative' },
            { value: 47, label: 'Product Designer',     tooltip: 'Candidate talk ratio: 47%\nRole name: Product Designer' },
            { value: 39, label: 'HR manager',           tooltip: 'Candidate talk ratio: 39%\nRole name: HR manager' },
            { value: 68, label: 'Product Designer',     tooltip: 'Candidate talk ratio: 68%\nRole name: Product Designer' },
            { value: 39, label: 'Customer Success Rep', tooltip: 'Candidate talk ratio: 39%\nRole name: Customer Success Rep' },
            { value: 50, label: 'Front-end Engineer',   tooltip: 'Candidate talk ratio: 50%\nRole name: Front-end Engineer' },
          ]}
        />
      </Section>

      <Section title="Histogram — Hiring criteria / Risky interviews / Talk ratio">
        <p className="text-sm text-black-75 max-w-[820px]">
          Insights distribution histogram (Figma node 15591-5006, 19 variants
          = 3 types × Default + per-bar hover tooltips). Outer wrapper stacks
          a rotated Y-axis title (&quot;Number of interviews&quot;), the chart
          itself (1186×222 — 30px narrower than <code>BarGraph</code> to
          make room for the rotated title + 16px gap), and an X-axis title.
          Bars are bin-wide: 5-bin charts use 200px cells × 160px bars
          (close-set chunky bars); 6-bin charts use 120px cells × 120px
          bars. Type swaps the gradient — Hiring criteria → emerald → ocean,
          Risky interviews → dark forest → lime, Talk ratio → moss → lime.
          Hover any bar to reveal its tooltip.
        </p>

        <Label>Hiring criteria — coverage rate distribution</Label>
        <Histogram
          type="hiringCriteria"
          yMax={300}
          yLabels={[300, 225, 150, 75, 0]}
          yAxisTitle="Number of interviews"
          xAxisTitle="Coverage rate"
          bars={[
            { binLabel: '< 40%',    value: 19,  tooltip: '27/612 interviews' },
            { binLabel: '40–55%',   value: 53,  tooltip: '53/612 interviews' },
            { binLabel: '55–70%',   value: 105, tooltip: '105/612 interviews' },
            { binLabel: '70–85%',   value: 116, tooltip: '116/612 interviews' },
            { binLabel: '85–100%',  value: 254, tooltip: '254/612 interviews' },
          ]}
        />

        <Label>Risky interviews — red-flag count distribution</Label>
        <Histogram
          type="riskyInterviews"
          yMax={640}
          yLabels={[640, 480, 320, 160, 0]}
          yAxisTitle="Number of interviews"
          xAxisTitle="Number of red flags"
          bars={[
            { binLabel: '0',   value: 564, tooltip: '564/612 interviews' },
            { binLabel: '1',   value: 33,  tooltip: '33/612 interviews' },
            { binLabel: '2',   value: 21,  tooltip: '21/612 interviews' },
            { binLabel: '3',   value: 12,  tooltip: '12/612 interviews' },
            { binLabel: '4',   value: 9,   tooltip: '9/612 interviews' },
            { binLabel: '5+',  value: 6,   tooltip: '6/612 interviews' },
          ]}
        />

        <Label>Candidate talk ratio — distribution</Label>
        <Histogram
          type="candidateTalk"
          yMax={300}
          yLabels={[300, 225, 150, 75, 0]}
          yAxisTitle="Number of interviews"
          xAxisTitle="Candidate talk ratio"
          bars={[
            { binLabel: '< 40%',    value: 37,  tooltip: '37/612 interviews' },
            { binLabel: '40–55%',   value: 60,  tooltip: '60/612 interviews' },
            { binLabel: '55–70%',   value: 85,  tooltip: '85/612 interviews' },
            { binLabel: '70–85%',   value: 92,  tooltip: '92/612 interviews' },
            { binLabel: '85–100%',  value: 240, tooltip: '240/612 interviews' },
          ]}
        />
      </Section>

      <Section title="Interview metrics — top block nav">
        <p className="text-sm text-black-75 max-w-[820px]">
          Interview metrics top row (Figma node 15536-1326, 4 variants —
          Default + 3 hover states for the per-tile info tooltip). 768px
          row of three 240px pear cards with a 68px percentage progress
          ring, an Info icon with hover tooltip, and a 14px Regular
          caption. Reuses the existing{' '}
          <code>InterviewMetricsBlock size=&quot;long&quot;</code> — the risky
          tile uses <code>tone=&quot;negative&quot;</code> for the red arc.
        </p>

        <Label>Default — hover any info icon to reveal the tooltip</Label>
        <InterviewMetricsBlock
          size="long"
          items={[
            {
              progress: 84,
              label: 'Average hiring plan coverage rate.',
              tooltip: '% of interview guide focus areas covered during an interview on average',
            },
            {
              progress: 7.6,
              tone: 'negative',
              label: 'Interviews with risky behaviours.',
              tooltip: '% of interviews where risky questions were asked or risky behaviours displayed',
            },
            {
              progress: 52,
              label: 'Average candidate talk ratio.',
              tooltip: '% of time candidates talked during an interview on average',
            },
          ]}
        />
      </Section>

      <Section title="Prev / Next row — chart paginator">
        <p className="text-sm text-black-75 max-w-[820px]">
          1216px paginator row used inside <code>InterviewQualityBlock</code>{' '}
          (Figma node 16174-29452, 3 variants).{' '}
          <code>position=&quot;first&quot;</code> → just &quot;Next →&quot;
          right-aligned (justify-end).{' '}
          <code>position=&quot;middle&quot;</code> → &quot;← Prew&quot; left
          + &quot;Next →&quot; right (justify-between).{' '}
          <code>position=&quot;last&quot;</code> → just &quot;← Prew&quot;,
          left-aligned (also justify-between, single child sits at the
          start). Each CTA is a 12px DemiBold black ghost button (px-16 /
          py-8 / rounded-4) with the project arrow icons. Spelling
          (&quot;Prew&quot;) preserved from Figma.
        </p>

        <Label>position=&quot;first&quot; — Next only (right-aligned)</Label>
        <PrevNextRow position="first" />

        <Label>position=&quot;middle&quot; — Prev + Next (justify-between)</Label>
        <PrevNextRow position="middle" />

        <Label>position=&quot;last&quot; — Prev only (left-aligned)</Label>
        <PrevNextRow position="last" />
      </Section>

      <Section title="Interview quality — full performance block (5 variants)">
        <p className="text-sm text-black-75 max-w-[820px]">
          1280px page-section card (Figma node 15183-10922, 5 variants =
          3 types × Toggle on/off). Composes <code>IconBlockHeader</code> +{' '}
          <code>InterviewMetricsBlock size=&quot;long&quot;</code> + 3
          chart sections (each: H4 title + caption + chart). Type{' '}
          <code>roles</code> uses 3 <code>BarGraph</code>s,{' '}
          <code>rolesMore</code> adds a ghost &quot;Next →&quot; link below
          each chart, <code>frequency</code> swaps in 3{' '}
          <code>Histogram</code>s. Setting <code>toggle</code> reveals the
          existing <code>ViewByToggle</code> in the top-right of the header
          (uncontrolled by default; pass <code>toggleValue</code>/
          <code>onToggleChange</code> to control). Pure composition — no new
          primitives.
        </p>

        <Label>Type=Roles, Toggle=No</Label>
        <div className="bg-frost rounded-[20px] p-[20px] w-fit">
          <InterviewQualityBlock type="roles" />
        </div>

        <Label>Type=Roles more, Toggle=No (Next link below each chart)</Label>
        <div className="bg-frost rounded-[20px] p-[20px] w-fit">
          <InterviewQualityBlock type="rolesMore" />
        </div>

        <Label>Type=Frequency, Toggle=Yes (Histograms)</Label>
        <div className="bg-frost rounded-[20px] p-[20px] w-fit">
          <InterviewQualityBlock type="frequency" toggle />
        </div>

        <Label>Type=Roles, Toggle=Yes (BarGraphs + toggle in header)</Label>
        <div className="bg-frost rounded-[20px] p-[20px] w-fit">
          <InterviewQualityBlock type="roles" toggle />
        </div>

        <Label>Type=Roles more, Toggle=Yes</Label>
        <div className="bg-frost rounded-[20px] p-[20px] w-fit">
          <InterviewQualityBlock type="rolesMore" toggle />
        </div>
      </Section>

      <Section title="User performance insights — table row (header / green / grey)">
        <p className="text-sm text-black-75 max-w-[820px]">
          1216px interviewer-performance table row (Figma node 15552-10091
          "UserBlocksInsights", 3 variants: Header / Green / Grey). Reuses
          the canonical <code>InsightsRow</code> shell with seven configurable
          columns (Interviewer / # Interviews / Plan coverage % / Risky
          interviews % / Candidate talk ratio % / Learning minutes /
          Activities completed) plus a 32px trailer slot. The header pairs
          each label with a <code>SortButton</code> except "Candidate talk
          ratio %" per Figma; data rows render a 32px <code>DotsMenu</code>
          in the trailer slot. Green rows bg <code>frost</code>, grey rows
          bg <code>black-5</code>; both use the shared{' '}
          <code>hover:bg-pear</code> / <code>hover:bg-black-10</code>{' '}
          treatment from the existing feedback-table variant.
        </p>

        <div className="flex flex-col gap-[8px] w-[1216px]">
          <InsightsRow
            variant="header"
            cells={[
              'Interviewer',
              '# Interviews',
              'Plan coverage %',
              'Risky interviews %',
              'Candidate talk ratio %',
              'Learning minutes',
              'Activities completed',
            ]}
            columnWidths={[140, 90, 140, 140, 140, 140, 140]}
            sortable={[true, true, true, true, false, true, true]}
            trailerWidth={32}
          />
          <InsightsRow
            colour="green"
            cells={['Andrea Hookmann', '12', '89', '2', '47', '19', '4']}
            columnWidths={[140, 90, 140, 140, 140, 140, 140]}
            trailerWidth={32}
            trailer={
              <DotsMenu
                options={['View profile', 'View interviews', 'Send a message']}
              />
            }
          />
          <InsightsRow
            colour="grey"
            cells={['Andrea Hookmann', '12', '89', '2', '47', '19', '4']}
            columnWidths={[140, 90, 140, 140, 140, 140, 140]}
            trailerWidth={32}
            trailer={
              <DotsMenu
                options={['View profile', 'View interviews', 'Send a message']}
              />
            }
          />
        </div>
      </Section>

      <Section title="Performance metrics block — Interviewer / Team (2 variants)">
        <p className="text-sm text-black-75 max-w-[820px]">
          1280px white rounded-20 page-section card (Figma node 15553-10354
          "InterviewerMetric"). Pure composition over{' '}
          <code>IconBlockHeader</code>, <code>InsightsRow</code>,{' '}
          <code>FilterDropdown</code> (131px Export trigger),{' '}
          <code>DotsMenu</code> (per-row trailer) and — for the interviewer
          variant — <code>ItemsPerPage</code> + <code>Pagination</code>. Two
          variants:{' '}
          <code>variant=&quot;interviewer&quot;</code> (default) uses{' '}
          <code>InterviewingIcon</code> + 10 default rows + footer;{' '}
          <code>variant=&quot;team&quot;</code> swaps in <code>TeamIcon</code>
          {' '}+ 5 default team rows + no footer. Columns and widths match Figma
          1:1; "Candidate talk ratio %" is non-sortable in both variants.
        </p>

        <Label>Variant=Interviewer (default — 10 rows + Items + Pagination)</Label>
        <div className="bg-frost rounded-[20px] p-[20px] w-fit">
          <PerformanceMetricsBlock variant="interviewer" />
        </div>

        <Label>Variant=Team (5 rows, no footer)</Label>
        <div className="bg-frost rounded-[20px] p-[20px] w-fit">
          <PerformanceMetricsBlock variant="team" />
        </div>
      </Section>

      <Section title="Learning graphs — 7 chart types (Figma 15932-42176)">
        <p className="text-sm text-black-75 max-w-[820px]">
          1216px Insights chart used on the Learning surface. One component,
          seven <code>type</code> variants — bar / grouped-bar / line shells
          share a common y-axis + dashed gridline + x-axis label scaffold,
          differing only in bar count, gradient, scale, and the optional
          colour-dot legend below.{' '}
          <code>assigned</code> renders 3 grouped bars per category
          (moss / lime / forest);{' '}
          <code>nonAssigned</code> renders 2;{' '}
          <code>skills</code>, <code>recruiting</code>,{' '}
          <code>hiring</code>, <code>lpMostCompleted</code> render a single
          gradient bar each (4 different gradient palettes per Figma);{' '}
          <code>weeklyEngagement</code> renders a leaf line + leaf-to-pastel
          area fill across 12 weekly date stops. Every data point is
          hoverable — the canonical <code>Tooltip</code> floats above the
          bar / point with the Figma sample copy as the default. Defaults
          seed the Figma sample data for every type; override via{' '}
          <code>categories</code> + <code>data</code>.
        </p>

        <Label>Type=Assigned learning</Label>
        <LearningGraphs type="assigned" />

        <Label>Type=Non assigned</Label>
        <LearningGraphs type="nonAssigned" />

        <Label>Type=Skills</Label>
        <LearningGraphs type="skills" />

        <Label>Type=Recruiting activities</Label>
        <LearningGraphs type="recruiting" />

        <Label>Type=Hiring activities</Label>
        <LearningGraphs type="hiring" />

        <Label>Type=LP most completed</Label>
        <LearningGraphs type="lpMostCompleted" />

        <Label>Type=Weekly engagement (line + area)</Label>
        <LearningGraphs type="weeklyEngagement" />
      </Section>

      <Section title="Sentiment cell — 4-point Likert (Figma 15937-3776)">
        <p className="text-sm text-black-75 max-w-[820px]">
          122 px sentiment-distribution tile (Figma node 15937-3776, 4
          variants for a 4-point Likert scale). Right-aligned 12 px DemiBold
          label inside a flat coloured cell. Variants:{' '}
          <code>stronglyAgree</code> (emerald, white text) /{' '}
          <code>agree</code> (pistache, black text) /{' '}
          <code>disagree</code> (forest, white text) /{' '}
          <code>stronglyDisagree</code> (stop, white text). Pass{' '}
          <code>value</code> to override the percentage; pass a Tailwind
          width class via <code>className</code> to override the default
          122 px when stacking inside a proportional bar.
        </p>

        <Label>4 variants stacked vertically (Figma sample)</Label>
        <div className="flex flex-col w-fit">
          <SentimentCell sentiment="stronglyAgree" value={90} />
          <SentimentCell sentiment="agree" value={90} />
          <SentimentCell sentiment="disagree" value={90} />
          <SentimentCell sentiment="stronglyDisagree" value={90} />
        </div>
      </Section>

      <Section title="Sentiment row — stacked-bar (Figma 15938-3806, 12 variants)">
        <p className="text-sm text-black-75 max-w-[820px]">
          Horizontal stacked-bar sentiment-distribution row composing{' '}
          <code>SentimentCell</code> at varying widths. Two types:{' '}
          <code>lp</code> (597 px wide, 4 cells with the pistache "agree"
          flex-filling the middle) and <code>course</code> (568 px wide,
          3 cells — no "agree", emerald flex-fills the leading space).
          Drive the data via{' '}
          <code>number=&quot;01&quot;…&quot;06&quot;</code> (Figma seed)
          or pass <code>values</code> for proportional widths derived from
          the percentages directly. Bar uses{' '}
          <code>rounded-[10px] overflow-clip</code> so cells clip into the
          rounded silhouette.
        </p>

        <Label>LP variant — 6 sample rows (Figma seed 01–06)</Label>
        <div className="flex flex-col gap-[8px] w-fit">
          {['01', '02', '03', '04', '05', '06'].map((n) => (
            <SentimentRow key={`lp-${n}`} type="lp" number={n} />
          ))}
        </div>

        <Label>Course variant — 6 sample rows (Figma seed 01–06)</Label>
        <div className="flex flex-col gap-[8px] w-fit">
          {['01', '02', '03', '04', '05', '06'].map((n) => (
            <SentimentRow key={`course-${n}`} type="course" number={n} />
          ))}
        </div>
      </Section>

      <Section title="LP feedback block — single LP/course feedback card (Figma 15986-39003)">
        <p className="text-sm text-black-75 max-w-[820px]">
          568 px white card with 1 px pistache border surfacing learner
          feedback for a single learning path / course. Pure composition:
          24 px <code>LearningPathIcon</code> top-left + "View detailed
          feedback" inline CTA top-right + H4 title + 14 px caption +
          3-up sentiment legend (Happy emerald / Neutral forest / Unhappy
          stop face icons) + full-width <code>SentimentRow type=&quot;course&quot;</code>
          stacked bar + Open feedback heading + free-text quote. Pass{' '}
          <code>sentimentNumber</code> ("01"–"06") to swap between the
          Figma seeds, or <code>sentimentValues</code> for custom data.
        </p>

        <Label>Default (Figma seed 01)</Label>
        <LpFeedbackBlock />
      </Section>

      <Section title="Survey results — questions / open feedback (Figma 15939-4067)">
        <p className="text-sm text-black-75 max-w-[820px]">
          Two-variant Insights survey-results panel.{' '}
          <code>variant=&quot;questions&quot;</code> renders an H4 + 6
          question rows (each: 14 px Regular wording above a full-width{' '}
          <code>SentimentRow type=&quot;lp&quot;</code>) + a 4-dot "Survey
          options" legend (emerald / pistache / warning / stop).{' '}
          <code>variant=&quot;openFeedback&quot;</code> is a 597 × 720 px
          column with a scrollable list of dated free-text feedback
          entries and an overlay <code>Scrollbar</code> on the right edge
          driven by a real-scroll <code>useRef</code> + scroll listener.
        </p>

        <Label>Variant=Questions (Figma seed)</Label>
        <SurveyResults variant="questions" />

        <Label>Variant=Open feedback (Figma seed, 720 × 597 scrollable column)</Label>
        <SurveyResults variant="openFeedback" />
      </Section>

      <Section title="Team learning feedback — 1280px LP feedback page card (Figma 15941-4442)">
        <p className="text-sm text-black-75 max-w-[820px]">
          1280 px white rounded-20 page-section card. Header pairs a 32 px{' '}
          <code>LearningPathIcon</code> + H3 title + indented 14 px caption
          ("Completed by N users") with a 24 px close <code>XIcon</code> on
          the right. Body lays the two <code>SurveyResults</code> variants
          side-by-side at <code>gap-24 items-start</code> — questions panel
          on the left drives the intrinsic height, and the openFeedback
          panel uses <code>self-stretch</code> + <code>height={'{null}'}</code>{' '}
          so its scroll viewport fills the same vertical space.
        </p>

        <Label>Default</Label>
        <TeamLearningFeedback />
      </Section>

      <Section title="Learning insight blocks — 4 variants (Figma 16639-6092)">
        <p className="text-sm text-black-75 max-w-[820px]">
          1280 px Insights summary card. Pure composition — same shell
          (32 px padding, 60 px gap, icon + H3 + indented caption header)
          across all variants; body composes existing primitives:{' '}
          <code>learningDetails</code> (3 <code>LearningGraphs</code>:
          assigned, lpMostCompleted, weeklyEngagement),{' '}
          <code>practiceHub</code> (recruiting + hiring),{' '}
          <code>skillsDevelopment</code> (single skills chart),{' '}
          <code>userSentiment</code> (2-up <code>LpFeedbackBlock</code>{' '}
          grid + top-right "View all" link).
        </p>

        <Label>Variant=Learning details (3 charts)</Label>
        <div className="bg-frost rounded-[20px] p-[20px] w-fit">
          <LearningInsightBlocks variant="learningDetails" />
        </div>

        <Label>Variant=Practice hub (2 charts)</Label>
        <div className="bg-frost rounded-[20px] p-[20px] w-fit">
          <LearningInsightBlocks variant="practiceHub" />
        </div>

        <Label>Variant=Skills development (1 chart)</Label>
        <div className="bg-frost rounded-[20px] p-[20px] w-fit">
          <LearningInsightBlocks variant="skillsDevelopment" />
        </div>

        <Label>Variant=User sentiment (2-up LpFeedbackBlock grid + View all)</Label>
        <div className="bg-frost rounded-[20px] p-[20px] w-fit">
          <LearningInsightBlocks variant="userSentiment" />
        </div>

        <Label>Variant=Learning details with `nudge` row (Figma 16639-6171)</Label>
        <div className="bg-frost rounded-[20px] p-[20px] w-fit">
          <LearningInsightBlocks variant="learningDetails" nudge />
        </div>
      </Section>

      <Section title="Nudge blocks — Insights follow-up prompt card">
        <p className="text-sm text-black-75 max-w-[820px]">
          390px snow card (Figma node 17527-48450) that surfaces an
          actionable insight + suggested follow-up. Header pairs a 20px
          icon in a lime tile with a small <code>IconActionButton</code>{' '}
          (X + "Remove" tooltip on hover); body stacks a 14px DemiBold
          title above a 12px Regular description; bottom-right CTA is the
          canonical <code>Button intent="ghost" size="small"</code> with a
          12px leading icon. Pure composition — no new primitives.
        </p>

        <Label>Default — Learners falling behind</Label>
        <NudgeBlocks />
      </Section>
    </div>
  )
}

function MyPagesTab() {
  const [notifTab, setNotifTab] = useState('All')
  return (
    <div className="flex flex-col gap-12">
      <Section title="Notifications tab bar — page header with tab row">
        <p className="text-sm text-black-75 max-w-[820px]">
          Notifications page header (Figma node 644-2871). 1280×51 row pairing
          a 24px DemiBold "Notifications" H3 on the left with three 194×50
          top-rounded tabs (All / My notifications / Colleagues' activity)
          starting 326px from the left, with a 1px black baseline spanning
          the full width below. Composes the canonical{' '}
          <code>TabButton</code> size="small" so frost default / pistache
          hover / forest+white active states stay in sync with the rest of
          the design system.
        </p>

        <Label>Default — "All" active</Label>
        <NotificationsTabBar activeTab={notifTab} onTabChange={setNotifTab} />
      </Section>

      <Section title="My notifications block — single notification row">
        <p className="text-sm text-black-75 max-w-[820px]">
          Single notification row inside the "My notifications" feed (Figma
          node 643-230, 4 variants = <code>type</code> ("New" / "Seen") ×{' '}
          <code>cta</code> presence). 628px-wide rounded-20 card with a 1px
          black inset stroke; <code>bg-pear</code> when New (plus an 8px
          leaf-coloured dot pinned at top-right via absolute positioning),{' '}
          <code>bg-white</code> when Seen. Default leading icon swaps with{' '}
          <code>cta</code>: 36px <code>MissionBadgeIcon</code> for actionable
          notifications, 36px leaf-coloured <code>StIcon</code> (speech
          bubble) for status notifications. Body accepts any ReactNode so
          callers pass inline <code>&lt;strong&gt;</code> spans for emphasis.
          CTA is the canonical <code>Button size="small"</code> with a raw
          play-filled SVG (white circle + emerald triangle) — same two-tone
          override pattern as <code>Trailer</code>.
        </p>

        <div className="flex flex-col gap-[16px] bg-frost rounded-[20px] p-[40px]">
          <Label>1. New + CTA — pear bg, mission badge, Watch CTA, leaf dot</Label>
          <MyNotificationsBlock
            type="New"
            body={
              <>
                The new mission{' '}
                <span className="font-demibold">
                  Inclusion Spotlight: How to build a fair hiring process for
                  transgender and non-binary people
                </span>{' '}
                is now available.
              </>
            }
            cta={{ label: 'Watch', onClick: () => {} }}
          />

          <Label>2. Seen + CTA — white bg, mission badge, Watch CTA</Label>
          <MyNotificationsBlock
            type="Seen"
            body={
              <>
                The new mission{' '}
                <span className="font-demibold">
                  Inclusion Spotlight: How to build a fair hiring process for
                  transgender and non-binary people
                </span>{' '}
                is now available.
              </>
            }
            cta={{ label: 'Watch', onClick: () => {} }}
          />

          <Label>3. Seen — white bg, status icon, no CTA</Label>
          <MyNotificationsBlock
            type="Seen"
            body={
              <>
                Not an easy thing to do, but you've moved up a level. You're
                now a level <span className="font-demibold">6</span>. Keep
                earning points and learning badges, and hit your weekly goals
                to get to level <span className="font-demibold">7</span>.
              </>
            }
          />

          <Label>4. New — pear bg, status icon, leaf dot, no CTA</Label>
          <MyNotificationsBlock
            type="New"
            body={
              <>
                Not an easy thing to do, but you've moved up a level. You're
                now a level <span className="font-demibold">6</span>. Keep
                earning points and learning badges, and hit your weekly goals
                to get to level <span className="font-demibold">7</span>.
              </>
            }
          />
        </div>
      </Section>

      <Section title="Coworkers notification block — colleagues' activity row">
        <p className="text-sm text-black-75 max-w-[820px]">
          Single row inside the "Colleagues' activity" tab (Figma node
          643-265, 3 variants: <code>new</code> / <code>seen</code> /{' '}
          <code>kudosSent</code>). 628px-wide rounded-20 card with a 1px
          black inset stroke; <code>bg-pear</code> + 8px leaf dot for{' '}
          <code>new</code>, <code>bg-white</code> for the rest. 40px{' '}
          <code>Avatar variant="big"</code> at left displaying the
          coworker's initials. Body accepts any ReactNode for inline
          DemiBold spans. Outlined emerald "Send a kudos" CTA (canonical{' '}
          <code>Button variant="secondary" size="small"</code> with{' '}
          <code>ArrowRightIcon</code>) appears for <code>new</code> /{' '}
          <code>seen</code>. <code>kudosSent</code> swaps the CTA for an
          inline meta row: time + 4px black dot separator + "Kudos has been
          sent to {'{name}'}".
        </p>

        <div className="flex flex-col gap-[16px] bg-frost rounded-[20px] p-[40px]">
          <Label>1. New — pear bg, leaf dot, Send a kudos CTA</Label>
          <CoworkersNotificationBlock
            state="new"
            body={
              <>
                <span className="font-demibold">Shane Dooly</span> completed
                the course{' '}
                <span className="font-demibold">
                  Understanding AI Technologies
                </span>
                . Send kudos?
              </>
            }
          />

          <Label>2. Seen — white bg, Send a kudos CTA</Label>
          <CoworkersNotificationBlock
            state="seen"
            body={
              <>
                <span className="font-demibold">Shane Dooly</span> completed
                the course{' '}
                <span className="font-demibold">
                  Understanding AI Technologies
                </span>
                . Send kudos?
              </>
            }
          />

          <Label>3. Kudos sent — white bg, inline confirmation, no CTA</Label>
          <CoworkersNotificationBlock
            state="kudosSent"
            kudosTarget="Shane"
            body={
              <>
                <span className="font-demibold">Shane Dooly</span> completed
                the course{' '}
                <span className="font-demibold">
                  Understanding AI Technologies
                </span>
                . Send kudos?
              </>
            }
          />
        </div>
      </Section>

      <Section title="Achievement block — earned certificate / badge card">
        <p className="text-sm text-black-75 max-w-[820px]">
          Achievement card for the "My pages" learning record (Figma node
          643-142, 2 variants). 302px-wide white card with a 160px gradient
          header — emerald → ocean (Gradient 1) holding a 100px white{' '}
          <code>CertificateIcon</code> for the Certificate variant, forest →
          lime (Gradient 3) holding a 76px white <code>MissionBadgeIcon</code>{' '}
          for the Badge variant. Body: 16px DemiBold title (260px column),
          16px emerald <code>ChecklistCircleIcon</code> + 12px Regular
          "Awarded on …" caption, then a right-aligned row of two{' '}
          <code>IconActionButton</code> triggers (LinkedIn share + Download).
        </p>

        <div className="flex flex-wrap gap-[40px] bg-frost rounded-[20px] p-[40px]">
          <div className="flex flex-col gap-[12px]">
            <Label>Certificate</Label>
            <AchievementBlock type="certificate" />
          </div>
          <div className="flex flex-col gap-[12px]">
            <Label>Badge</Label>
            <AchievementBlock type="badge" />
          </div>
        </div>
      </Section>

      <LeaderboardHeaderSection />
    </div>
  )
}

function LeaderboardHeaderSection() {
  const [metric, setMetric] = useState('Points')
  const [period, setPeriod] = useState('Year to date')

  return (
    <Section title="Leaderboard header — title + sort selectors">
      <p className="text-sm text-black-75 max-w-[820px]">
        Compact 515×169 white panel header (Figma node 1759-1410). 28×28{' '}
        <code>IconActionButton</code> with a right arrow at top-left
        (lime hover + "Hide leaderboard" tooltip), H3 "Leaderboard"
        heading, and a 4px-gap row of two 186px{' '}
        <code>FilterDropdown</code> single-select triggers
        (metric · period). Reuses the canonical filter dropdown so the
        closed white + black-border / open emerald + white-text states
        stay aligned with the rest of the system; the standard frost-row
        popup hangs below the active trigger. Only one panel is open at
        a time.
      </p>

      <Label>Interactive — metric: <span className="font-demibold text-black">{metric}</span> · period: <span className="font-demibold text-black">{period}</span></Label>
      <div className="bg-frost rounded-[20px] p-[40px] w-fit">
        <LeaderboardHeader
          metric={metric}
          onMetricChange={setMetric}
          period={period}
          onPeriodChange={setPeriod}
          onHide={() => {}}
        />
      </div>

      <h2 className="text-h3 font-demibold text-black pt-8">Leaderboard block — entry row</h2>
      <p className="text-sm text-black-75 max-w-[820px]">
        Single 60px-tall leaderboard row (Figma node 1719-2533, 12 variants
        = 4 types × 3 states). The state drives the border colour, rank
        colour, and trend indicator: <span className="font-demibold text-emerald">Up</span> = emerald +{' '}
        <code>ArrowUpIcon</code>, <span className="font-demibold text-stop">Down</span> = stop +{' '}
        <code>ArrowDownIcon</code>, Neutral = black + 16px{' '}
        <code>bg-black-10</code> filled disc. The four types swap the
        left cluster: <code>home</code> (27px circle + 154px wrapping
        name), <code>fullBoard</code> (411px wide, justify-between,
        nowrap name), <code>myProgress</code> (270px left column with
        231px name), <code>emailReport</code> (no circle — bold 44px
        rank + 263px Regular name). Points stay Montserrat Medium 12px
        black across every variant.
      </p>

      <div className="grid grid-cols-[max-content_max-content_max-content_max-content] gap-x-[24px] gap-y-[16px] w-fit">
        <Label>Home</Label>
        <Label>Full board</Label>
        <Label>My progress</Label>
        <Label>Email report</Label>

        <LeaderboardBlock type="home" state="up" />
        <LeaderboardBlock type="fullBoard" state="up" />
        <LeaderboardBlock type="myProgress" state="up" />
        <LeaderboardBlock type="emailReport" state="up" />

        <LeaderboardBlock type="home" state="down" />
        <LeaderboardBlock type="fullBoard" state="down" />
        <LeaderboardBlock type="myProgress" state="down" />
        <LeaderboardBlock type="emailReport" state="down" />

        <LeaderboardBlock type="home" state="neutral" />
        <LeaderboardBlock type="fullBoard" state="neutral" />
        <LeaderboardBlock type="myProgress" state="neutral" />
        <LeaderboardBlock type="emailReport" state="neutral" />
      </div>

      <h2 className="text-h3 font-demibold text-black pt-8">Leaderboard card — My progress widget</h2>
      <p className="text-sm text-black-75 max-w-[820px]">
        411×461 leaderboard widget for the My progress page (Figma node
        1789-2384, 2 variants: Default / dropdown open). Composes the
        H4 "Leaderboard" heading + 186px <code>FilterDropdown</code>{' '}
        period selector at the top, a stack of 5{' '}
        <code>LeaderboardBlock</code> rows
        (<code>type="myProgress"</code>) with 8px gaps, and a bottom-right
        "Full leaderboard" link in <code>text-link</code> blue. The
        FilterDropdown's right edge aligns with the row-stack right
        edge (the H4 sits 6px inset further from the left, matching
        the Figma <code>+3px</code> centring shift on the header row).
      </p>

      <Label>Default — period: Year to date</Label>
      <div className="bg-frost rounded-[20px] p-[40px] w-fit">
        <LeaderboardCard onViewFull={() => {}} />
      </div>

      <h2 className="text-h3 font-demibold text-black pt-8">Next level progress block</h2>
      <p className="text-sm text-black-75 max-w-[820px]">
        411×580 white "Next level progress" widget (Figma node 1808-2343,
        2 variants: Default / Co branding 616px). H4 heading + a top frost
        panel with a 16px fully-rounded <code>ProgressBar</code> +
        emerald 56×36 level badge (white <code>StIcon</code> + level
        number) + caption. Below: "To reach Level N you need to:" sub-
        heading and a stack of 3 frost task panels (Badges / Points /
        Weekly Goals) — each with a 16px progress bar, optional 36px
        trailing icon (<code>MissionBadgeIcon</code> /{' '}
        <code>GoalIcon</code>), and a 12px caption. Points caption uses
        Montserrat Bold per Figma. Bottom-right blue "More info" link.
      </p>

      <div className="flex flex-wrap gap-[40px] bg-frost rounded-[20px] p-[40px] w-fit">
        <div className="flex flex-col gap-[12px]">
          <Label>Default · 411×580</Label>
          <NextLevelProgressBlock onMoreInfo={() => {}} />
        </div>
        <div className="flex flex-col gap-[12px]">
          <Label>Co branding · 411×616</Label>
          <NextLevelProgressBlock coBranding onMoreInfo={() => {}} />
        </div>
      </div>

      <LeaderboardSlideInSection />

      <h2 className="text-h3 font-demibold text-black pt-8">Skills point block — title + improve CTA</h2>
      <p className="text-sm text-black-75 max-w-[820px]">
        Compact skill / point summary block (Figma node 1808-2557).
        16px DemiBold title + 1px-gap 12px DemiBold subtitle (e.g.
        "0 total points") + 12px gap + outlined emerald{' '}
        <code>Button variant="secondary" size="small"</code> with{' '}
        <code>ArrowRightIcon</code> — matches the Figma CTA 1:1 (12px
        text / 12px gap / 12px arrow / 4px radius / emerald ring).
      </p>

      <div className="flex flex-wrap gap-[40px] bg-frost rounded-[20px] p-[40px] w-fit">
        <SkillsPointBlock onImprove={() => {}} />
        <SkillsPointBlock title="Communication" subtitle="120 total points" onImprove={() => {}} />
        <SkillsPointBlock title="Critical thinking" subtitle="2.4k total points" onImprove={() => {}} />
      </div>

      <h2 className="text-h3 font-demibold text-black pt-8">Skills progress bar block — bar segment</h2>
      <p className="text-sm text-black-75 max-w-[820px]">
        30×212 segment of a skills progress bar (Figma node 1811-2643,
        4 variants: 2 colours × 2 end-shapes). Default <code>moss</code>{' '}
        fill (Figma's <code>#659A7E</code>, hard-coded — see component
        notes for the discrepancy with the global <code>moss</code>{' '}
        token); <code>hover</code> swaps to <code>pistache</code>;{' '}
        <code>rounded</code> applies a 15px right-end radius for the
        last segment in a stack.
      </p>

      <div className="flex flex-col gap-[8px] bg-white rounded-[20px] p-[40px] w-fit">
        <Label>1. Default — moss + square</Label>
        <SkillsProgressBarBlock />
        <Label>2. Hover — pistache + square</Label>
        <SkillsProgressBarBlock hover />
        <Label>3. Rounded — moss + 15px right radius</Label>
        <SkillsProgressBarBlock rounded />
        <Label>4. Rounded hover — pistache + 15px right radius</Label>
        <SkillsProgressBarBlock hover rounded />
      </div>

      <h2 className="text-h3 font-demibold text-black pt-8">My progress info block — Skill Points panel</h2>
      <p className="text-sm text-black-75 max-w-[820px]">
        845×761 "Skill Points" panel for the My-progress page (Figma
        node 1822-2206). Composes the H4 + <code>InfoIcon</code>{' '}
        header, 5 <code>SkillsPointBlock</code> entries on the left
        (Career Mobility / DEI / Hiring / Leadership / Onboarding),
        and a horizontal stacked bar chart on the right —{' '}
        <code>SkillsProgressBarBlock</code> segments separated by
        explicit 2px white dividers, last segment in every row{' '}
        <code>rounded</code>. 6 vertical 1px <code>black-25</code>{' '}
        gridlines span the full chart with 10px DemiBold axis labels
        below (0 / 660 / 1320 / 1980 / 2640 / 3300).
      </p>

      <Label>Default</Label>
      <div className="bg-frost rounded-[20px] p-[40px] w-fit">
        <MyProgressInfoBlock onImprove={() => {}} />
      </div>

      <h2 className="text-h3 font-demibold text-black pt-8">Assigned learning info block — Home (18 variants)</h2>
      <p className="text-sm text-black-75 max-w-[820px]">
        413px self-contained metadata + progress block (Figma node
        1724-3179). Covers all 18 variants: <code>type</code>{' '}
        (<code>learningPath</code> / <code>program</code>) ×{' '}
        <code>state</code> (<code>start</code> /{' '}
        <code>ongoing</code> / <code>complete</code>) × modifier
        (default / <code>beta</code> / <code>brand</code>). Composes
        the canonical <code>ProgressBar</code>,{' '}
        <code>ClockIcon</code>, <code>MissionBadgeIcon</code> /{' '}
        <code>LearningPathIcon</code>, <code>BetaIcon</code>, and{' '}
        <code>PresentedByBadge</code> — no new visual primitives. The
        <code>brand</code> variant swaps the eyebrow into the
        co-brand layout (PresentedByBadge + 40px vertical divider +
        2-line eyebrow above the H4 title).
      </p>

      <div className="grid grid-cols-2 gap-x-[60px] gap-y-[48px] w-fit">
        <div className="flex flex-col gap-[12px]"><Label>LP · Start · Default</Label>
          <AssignedLearningInfoBlock /></div>
        <div className="flex flex-col gap-[12px]"><Label>Program · Start · Default</Label>
          <AssignedLearningInfoBlock type="program" timeLeft="7 hr 45 mins left" /></div>

        <div className="flex flex-col gap-[12px]"><Label>LP · Ongoing · Default</Label>
          <AssignedLearningInfoBlock state="ongoing" /></div>
        <div className="flex flex-col gap-[12px]"><Label>Program · Ongoing · Default</Label>
          <AssignedLearningInfoBlock type="program" state="ongoing" timeLeft="3 hr 50 mins left" /></div>

        <div className="flex flex-col gap-[12px]"><Label>LP · Complete · Default</Label>
          <AssignedLearningInfoBlock state="complete" /></div>
        <div className="flex flex-col gap-[12px]"><Label>Program · Complete · Default</Label>
          <AssignedLearningInfoBlock type="program" state="complete" /></div>

        <div className="flex flex-col gap-[12px]"><Label>LP · Start · Beta</Label>
          <AssignedLearningInfoBlock beta title="Licensed Interviewer: AI-Powered Exercises" timeLeft="45 mins left" /></div>
        <div className="flex flex-col gap-[12px]"><Label>Program · Start · Beta</Label>
          <AssignedLearningInfoBlock type="program" beta title="Licensed Interviewer: AI-Powered Exercises" timeLeft="45 mins left" /></div>

        <div className="flex flex-col gap-[12px]"><Label>LP · Start · Brand (Ericsson)</Label>
          <AssignedLearningInfoBlock brand="ericsson" timeLeft="45 mins left" /></div>
        <div className="flex flex-col gap-[12px]"><Label>Program · Complete · Brand (Accenture)</Label>
          <AssignedLearningInfoBlock type="program" state="complete" brand="accenture" /></div>
      </div>

      <h2 className="text-h3 font-demibold text-black pt-8">My learning progress block — assigned-learning card</h2>
      <p className="text-sm text-black-75 max-w-[820px]">
        845px white card (Figma node 1788-5903) wrapping the
        metadata-only <code>AssignedLearningInfoBlock</code> on the
        left + a vertical column of two CTAs on the right: ghost
        "More info" pinned top-right and primary emerald "Resume my
        learning" pinned bottom-right (white-circle/emerald-triangle
        play glyph — same two-tone override as <code>Trailer</code>{' '}
        and <code>MyNotificationsBlock</code>). All info-block props
        are forwarded so callers can configure the metadata without
        piercing past this wrapper.
      </p>

      <div className="flex flex-col gap-[24px] bg-frost rounded-[20px] p-[40px] w-fit">
        <Label>Default · Start · Learning path</Label>
        <MyLearningProgressBlock onMoreInfo={() => {}} onResume={() => {}} />

        <Label>Ongoing · Learning path</Label>
        <MyLearningProgressBlock state="ongoing" onMoreInfo={() => {}} onResume={() => {}} />
      </div>

      <h2 className="text-h3 font-demibold text-black pt-8">Latest achievements block — gallery card</h2>
      <p className="text-sm text-black-75 max-w-[820px]">
        1280px white card (Figma node 1871-28489) wrapping a 6-up
        responsive grid of <code>AchievementBlock</code> cards
        (Certificate / Badge alternating per the Figma sample). Each
        card carries a 5px diffuse "Drop-1" shadow so they lift off
        the white surface. Header pairs an H4 + <code>InfoIcon</code>{' '}
        on the left with a 186px <code>FilterDropdown</code>{' '}
        ("All") on the right; bottom-right footer CTA is an outlined
        ocean <code>Button</code> ("More Badges, Certificates" with{' '}
        <code>ArrowRightIcon</code>).
      </p>

      <Label>Default — All filter, 6 sample achievements</Label>
      <div className="bg-frost rounded-[20px] p-[40px] w-fit">
        <LatestAchievementsBlock onMoreClick={() => {}} />
      </div>
    </Section>
  )
}

function LeaderboardSlideInSection() {
  const [metric, setMetric] = useState('Points')
  const [period, setPeriod] = useState('Year to date')

  return (
    <>
      <h2 className="text-h3 font-demibold text-black pt-8">Leaderboard slide-in — full leaderboard fold-out</h2>
      <p className="text-sm text-black-75 max-w-[820px]">
        515px-wide right-side slide-in (Figma node 1759-2758). In
        production the panel uses <code>position: fixed</code> with{' '}
        <code>h-screen</code> and slides in from the right edge
        (Escape / right-arrow closes); for this design-system
        showcase we render it inline via the <code>embedded</code>{' '}
        prop at <code>h-[840px]</code> so it can sit alongside other
        components. Composes the existing{' '}
        <code>LeaderboardHeader</code> at the top + a scrollable
        column of <code>LeaderboardBlock type="fullBoard"</code> rows
        + an overlay <code>Scrollbar</code>.
      </p>

      <Label>Embedded preview — metric: <span className="font-demibold text-black">{metric}</span> · period: <span className="font-demibold text-black">{period}</span></Label>
      <LeaderboardSlideIn
        embedded
        className="h-[840px]"
        metric={metric}
        onMetricChange={setMetric}
        period={period}
        onPeriodChange={setPeriod}
      />
    </>
  )
}

function QuizChallengeTab() {
  return (
    <div className="flex flex-col gap-12">
      <Section title="Intro card — Quiz / Challenge">
        <p className="text-sm text-black-75 max-w-[820px]">
          Quiz / Challenge intro card (Figma node 1932-12967, 2
          variants). 519×390 rounded-10 card with a static frost → lime
          143° gradient, a centred 100px <code>QuizIcon</code> /{' '}
          <code>ChallengeIcon</code>, and a Montserrat Bold 18px caption
          stacked 40px below. Lead-in card before the actual quiz or
          challenge step (use <code>QuizChallengeBackground</code> if
          you want the moving gradient instead).
        </p>

        <Label>Quiz</Label>
        <IntroQuizChallenge type="quiz" />

        <Label>Challenge</Label>
        <IntroQuizChallenge type="challenge" />
      </Section>

      <QuizAnswerOptionSection />

      <QuizQuestionResultSection />

      <QuizMaxedOutMessageSection />
    </div>
  )
}

function QuizMaxedOutMessageSection() {
  return (
    <Section title="Maxed-out attempts notice">
      <p className="text-sm text-black-75 max-w-[820px]">
        "Maxed out attempts" notice for quiz / challenge (Figma node
        1929-12388). 628×100 white card with a 1px stop-red stroke
        drawn inside via <code>ring-inset</code>; centred Montserrat
        Bold 16/20 message inside a 548px text column matching Figma.
        Pure presentational — no actions.
      </p>

      <Label>Default — Figma copy</Label>
      <QuizMaxedOutMessage />
    </Section>
  )
}

function QuizQuestionResultSection() {
  const QUESTION = 'The best outcome from developing an employer brand is an increased number of candidates in your recruitment funnel.'
  return (
    <Section title="Question result — quiz review card">
      <p className="text-sm text-black-75 max-w-[820px]">
        Quiz review card showing a question + its answer status (Figma
        node 1925-11800, 3 variants). 1062px-wide rounded-5 card with a
        1px stroke drawn inside via <code>ring-inset</code>; emerald
        when correct, stop red when incorrect. Header pairs a 24px
        status icon with "Question N" + "Correct" / "Incorrect"
        Montserrat Bold labels. Optional answer breakdown stacks
        1016px-wide answer cards composing the canonical{' '}
        <code>RadioButton</code> (size="big"); the user's wrong pick
        swaps the radio for a stop-coloured <code>FailFilled</code>{' '}
        glyph and appends "(Your answer)", while the correct answer
        gets an emerald ring + checked radio + "(Correct answer)" suffix.
      </p>

      <Label>1. Incorrect — compact (header + body only)</Label>
      <QuizQuestionResult status="incorrect" question={QUESTION} />

      <Label>2. Correct — with answer breakdown (selected = correct)</Label>
      <QuizQuestionResult
        status="correct"
        question={QUESTION}
        options={[
          { label: 'True',     state: 'default' },
          { label: 'False',    state: 'selected' },
          { label: 'Maybe',    state: 'default' },
          { label: 'Could be', state: 'default' },
        ]}
      />

      <Label>3. Incorrect — with answer breakdown (correct vs. user pick)</Label>
      <QuizQuestionResult
        status="incorrect"
        question={QUESTION}
        options={[
          { label: 'True',     state: 'default' },
          { label: 'False',    state: 'correct-answer' },
          { label: 'Maybe',    state: 'default' },
          { label: 'Could be', state: 'user-wrong' },
        ]}
      />
    </Section>
  )
}

function QuizAnswerOptionSection() {
  const options = [
    'Because it’s important to maintain appearances of diversity',
    'Because diverse perspectives lead to better decisions and innovation',
    'Because regulations require it',
    'Because it improves company image only',
  ]
  const [selected, setSelected] = useState(options[0])
  return (
    <Section title="Answer option — quiz radio card">
      <p className="text-sm text-black-75 max-w-[820px]">
        Selectable quiz answer card (Figma node 1904-7276, 2 variants).
        1062×wide rounded card with a 1px black stroke drawn inside via
        <code> ring-inset</code>; selected state swaps the white
        background for a soft 176° pistache → pastel vertical gradient
        (Gradient 2). Composes the canonical <code>RadioButton</code>
        (size="big") so radio styling stays in sync with the rest of
        the design system. Click anywhere on the card to toggle.
      </p>

      <Label>Single-select group (click to change)</Label>
      <div className="flex flex-col gap-[12px]">
        {options.map((opt) => (
          <QuizAnswerOption
            key={opt}
            label={opt}
            name="quiz-q1"
            value={opt}
            checked={selected === opt}
            onChange={() => setSelected(opt)}
          />
        ))}
      </div>
    </Section>
  )
}

function ContentInformationPopupTab() {
  return (
    <div className="flex flex-col gap-12">
      <Section title="Presenter">
        <p className="text-sm text-black-75 max-w-[820px]">
          Presenter row for the content-information pop up (Figma node
          9423-13322). 60px circular photo (<code>PresenterImageCircle</code>{' '}
          size=&quot;big&quot;) + 24px gap + a stacked column with the
          presenter&apos;s name (<code>text-accent</code> DemiBold 16/20) on
          top and their role (<code>text-sm</code> Regular 14/18, wraps inside
          a 376px column) underneath, 8px apart.
        </p>

        <Label>Default — Holly Fawcett / SocialTalent Expert</Label>
        <Presenter src={hollyImg} alt="Holly Fawcett" />
      </Section>

      <Section title="CSAT Score">
        <p className="text-sm text-black-75 max-w-[820px]">
          &quot;Loved this content&quot; CSAT score (Figma node 9440-15233).
          60px emerald <code>HeartFilledIcon</code> with a centred white
          percentage (<code>text-accent</code> DemiBold 16/20) + 12px gap +{' '}
          <code>text-h4</code> DemiBold caption to the right. <code>value</code>{' '}
          accepts a number (auto-suffixed with <code>%</code>) or a custom
          string; <code>label</code> overrides the caption.
        </p>

        <Label>Default — 100% of learners loved this content</Label>
        <CsatScore />
      </Section>

      <Section title="Level">
        <p className="text-sm text-black-75 max-w-[820px]">
          Difficulty-level chip (Figma node 9444-1307) — 4 variants ramping
          through the <code>black-*</code> scale (<code>fundamentals</code>{' '}
          → <code>black-5</code>, <code>intermediate</code> →{' '}
          <code>black-10</code>, <code>advanced</code> → <code>black-25</code>,
          <code>expert</code> → <code>black-75</code> + white text). Pairs a{' '}
          <code>text-body</code> Regular 16/20 label with the 16px{' '}
          <code>Level*Icon</code> that already lives in the icon library.
        </p>

        <Label>All four levels</Label>
        <div className="flex flex-col items-start gap-[16px]">
          <LevelLabel level="fundamentals" />
          <LevelLabel level="intermediate" />
          <LevelLabel level="advanced" />
          <LevelLabel level="expert" />
        </div>
      </Section>

      <Section title="Special tagging">
        <p className="text-sm text-black-75 max-w-[820px]">
          Special-tag rows (Figma node 9499-24704) — 9 variants in one
          component: 3 leading tags (<code>coBranding</code> /{' '}
          <code>new</code> / <code>beta</code>) × 3 content types
          (<code>lp</code> / <code>mission</code> / <code>course</code>).
          Composes <code>PresentedByBadge</code> / <code>InfoBar</code> /{' '}
          <code>BetaIcon</code> as the leading chip + a vertical hairline
          divider (40px for co-branding, 24px for new / beta) +{' '}
          <code>ContentMetaRow</code> with the AI badge + activity count on
          the right. Defaults seed the Figma sample copy per content type.
        </p>

        <Label>Co-branding</Label>
        <div className="flex flex-col items-start gap-[16px]">
          <SpecialTagRow type="coBranding" contentType="lp" />
          <SpecialTagRow type="coBranding" contentType="mission" />
          <SpecialTagRow type="coBranding" contentType="course" />
        </div>

        <Label>New tag</Label>
        <div className="flex flex-col items-start gap-[16px]">
          <SpecialTagRow type="new" contentType="lp" />
          <SpecialTagRow type="new" contentType="mission" />
          <SpecialTagRow type="new" contentType="course" />
        </div>

        <Label>Beta</Label>
        <div className="flex flex-col items-start gap-[16px]">
          <SpecialTagRow type="beta" contentType="lp" />
          <SpecialTagRow type="beta" contentType="mission" />
          <SpecialTagRow type="beta" contentType="course" />
        </div>
      </Section>

      <Section title="Course details block">
        <p className="text-sm text-black-75 max-w-[820px]">
          Collapsible course-details accordion row (Figma node 9423-13142, 8
          variants = 2 <code>type</code> × 2 <code>open</code> × 2{' '}
          <code>newTag</code>). Closed renders the eyebrow meta + title +
          arrow-down; open expands an 80px-gap body row with description, a
          &quot;Skills covered&quot; pistache pill cloud, and a
          &quot;Presenters include&quot; column composing <code>Presenter</code>.
          Two 1px black hairline rules span the full outer width above and
          below the row. Click the arrow to toggle (controlled via{' '}
          <code>open</code> / <code>onToggle</code>, or uncontrolled via{' '}
          <code>defaultOpen</code>).
        </p>

        <Label>Big — closed (no new tag)</Label>
        <CourseDetailsBlock type="big" />

        <Label>Big — closed (new tag)</Label>
        <CourseDetailsBlock type="big" newTag />

        <Label>Big — open (no new tag)</Label>
        <CourseDetailsBlock
          type="big"
          defaultOpen
          presenter={{ src: hollyImg, alt: 'Holly Fawcett' }}
        />

        <Label>Big — open (new tag)</Label>
        <CourseDetailsBlock
          type="big"
          newTag
          defaultOpen
          presenter={{ src: hollyImg, alt: 'Holly Fawcett' }}
        />

        <Label>Inside mission — closed (no new tag)</Label>
        <CourseDetailsBlock type="insideMission" />

        <Label>Inside mission — closed (new tag)</Label>
        <CourseDetailsBlock type="insideMission" newTag />

        <Label>Inside mission — open (no new tag)</Label>
        <CourseDetailsBlock
          type="insideMission"
          defaultOpen
          presenter={{ src: hollyImg, alt: 'Holly Fawcett' }}
        />

        <Label>Inside mission — open (new tag)</Label>
        <CourseDetailsBlock
          type="insideMission"
          newTag
          defaultOpen
          presenter={{ src: hollyImg, alt: 'Holly Fawcett' }}
        />
      </Section>

      <Section title="Mission details block">
        <p className="text-sm text-black-75 max-w-[820px]">
          1280px collapsible mission-details accordion (Figma node 9420-12731,
          6 variants = 3 <code>type</code> × 2 <code>open</code>). Closed
          renders the eyebrow meta + H4 title + arrow-down. Open expands a
          80px-gap body row (description + Skills covered + &quot;This mission
          contains N courses&quot; caption + Presenters include column) and
          a nested stack of <code>CourseDetailsBlock type=&quot;insideMission&quot;</code>{' '}
          cards. Legacy eyebrow (<code>type=&quot;default&quot;</code>) uses
          Montserrat Medium values and shows Mission N, courses, points and AI
          activities; <code>new</code> / <code>refreshed</code> swap to the
          small <code>InfoBar</code> + divider + canonical TT Hoves Pro meta
          (no points).
        </p>

        {(() => {
          const presenters = [
            { name: 'Glen Cathey', role: 'SVP, Consulting Principal, Talent Advisory and Digital Strategy', src: glenImg, alt: 'Glen Cathey' },
            { name: 'Holly Fawcett', role: 'SocialTalent Expert', src: hollyImg, alt: 'Holly Fawcett' },
          ]
          const courses = [
            { title: 'Introduction to sourcing and recruiting analytics' },
            { title: 'Holding Career Conversations with Your Direct Reports to advance faster within your organisation' },
          ]
          return (
            <>
              <Label>Default — closed</Label>
              <MissionDetailsBlock type="default" />

              <Label>New — closed</Label>
              <MissionDetailsBlock type="new" />

              <Label>Refreshed — closed</Label>
              <MissionDetailsBlock type="refreshed" />

              <Label>Default — open</Label>
              <MissionDetailsBlock type="default" defaultOpen presenters={presenters} courses={courses} />

              <Label>New — open</Label>
              <MissionDetailsBlock type="new" defaultOpen presenters={presenters} courses={courses} />

              <Label>Refreshed — open (first course has newTag)</Label>
              <MissionDetailsBlock
                type="refreshed"
                defaultOpen
                presenters={presenters}
                courses={[
                  { ...courses[0], newTag: true },
                  courses[1],
                ]}
              />
            </>
          )
        })()}
      </Section>

      <Section title="Content page — top block">
        <p className="text-sm text-black-75 max-w-[820px]">
          1280px top section of the content-information pop up (Figma node
          9795-42737, 16 variants = 4 <code>type</code> × 2{' '}
          <code>newTag</code> × 2 <code>coBranding</code> × 2 <code>beta</code>).
          Two-column layout (519 px left / 628 px right, 133 px gap)
          composing the eyebrow meta + H2 title + description + Level +
          progress badges + Target roles + Skills + &quot;What you&apos;ll
          learn&quot; bullets on the left, and the hero image + Play CTA
          (Admin variant adds an outlined &quot;Assign to learners&quot;
          CTA) + <code>CsatScore</code> + Presenters list on the right.
          Tagging axes mirror <code>SpecialTagRow</code>: combinations of{' '}
          <code>coBranding</code> / <code>newTag</code> / <code>beta</code>{' '}
          prepend chips and a vertical hairline divider before the canonical
          meta row.
        </p>

        {(() => {
          const presenters = [
            { name: 'Maisha Cannon', role: 'SocialTalent Expert', src: aimeeImg, alt: 'Maisha Cannon' },
            { name: 'Glen Cathey',  role: 'SVP, Consulting Principal, Talent Advisory and Digital Strategy', src: glenImg, alt: 'Glen Cathey' },
            { name: 'Holly Fawcett', role: 'SocialTalent Expert', src: hollyImg, alt: 'Holly Fawcett' },
            { name: 'Maisha Cannon', role: 'SocialTalent Expert', src: aimeeImg, alt: 'Maisha Cannon' },
            { name: 'Lisa Luxx', role: 'SocialTalent Expert', src: lianneImg, alt: 'Lisa Luxx' },
          ]
          return (
            <div className="flex flex-col gap-[80px]">
              <div className="flex flex-col gap-[20px]">
                <Label>LP — default</Label>
                <ContentPageTopBlock heroSrc={glenImg} heroAlt="Glen Cathey" presenters={presenters} onPlay={() => {}} />
              </div>

              <div className="flex flex-col gap-[20px]">
                <Label>LP admin — default (with Assign to learners CTA)</Label>
                <ContentPageTopBlock
                  type="lpAdmin"
                  heroSrc={glenImg}
                  heroAlt="Glen Cathey"
                  presenters={presenters}
                  onPlay={() => {}}
                  onAssignToLearners={() => {}}
                />
              </div>

              <div className="flex flex-col gap-[20px]">
                <Label>Mission — default</Label>
                <ContentPageTopBlock type="mission" heroSrc={glenImg} heroAlt="Glen Cathey" onPlay={() => {}} />
              </div>

              <div className="flex flex-col gap-[20px]">
                <Label>Course — default</Label>
                <ContentPageTopBlock type="course" heroSrc={glenImg} heroAlt="Glen Cathey" onPlay={() => {}} />
              </div>

              <div className="flex flex-col gap-[20px]">
                <Label>LP — new tag</Label>
                <ContentPageTopBlock newTag heroSrc={glenImg} heroAlt="Glen Cathey" presenters={presenters} onPlay={() => {}} />
              </div>

              <div className="flex flex-col gap-[20px]">
                <Label>LP admin — new tag</Label>
                <ContentPageTopBlock type="lpAdmin" newTag heroSrc={glenImg} heroAlt="Glen Cathey" presenters={presenters} onPlay={() => {}} onAssignToLearners={() => {}} />
              </div>

              <div className="flex flex-col gap-[20px]">
                <Label>Mission — new tag</Label>
                <ContentPageTopBlock type="mission" newTag heroSrc={glenImg} heroAlt="Glen Cathey" onPlay={() => {}} />
              </div>

              <div className="flex flex-col gap-[20px]">
                <Label>Course — new tag</Label>
                <ContentPageTopBlock type="course" newTag heroSrc={glenImg} heroAlt="Glen Cathey" onPlay={() => {}} />
              </div>

              <div className="flex flex-col gap-[20px]">
                <Label>LP — co-branding</Label>
                <ContentPageTopBlock coBranding presenters={presenters} onPlay={() => {}} />
              </div>

              <div className="flex flex-col gap-[20px]">
                <Label>LP admin — co-branding</Label>
                <ContentPageTopBlock type="lpAdmin" coBranding presenters={presenters} onPlay={() => {}} onAssignToLearners={() => {}} />
              </div>

              <div className="flex flex-col gap-[20px]">
                <Label>Mission — co-branding</Label>
                <ContentPageTopBlock type="mission" coBranding onPlay={() => {}} />
              </div>

              <div className="flex flex-col gap-[20px]">
                <Label>Course — co-branding</Label>
                <ContentPageTopBlock type="course" coBranding onPlay={() => {}} />
              </div>

              <div className="flex flex-col gap-[20px]">
                <Label>LP — new tag + beta</Label>
                <ContentPageTopBlock newTag beta heroSrc={glenImg} heroAlt="Glen Cathey" presenters={presenters} onPlay={() => {}} />
              </div>

              <div className="flex flex-col gap-[20px]">
                <Label>LP admin — new tag + beta</Label>
                <ContentPageTopBlock type="lpAdmin" newTag beta heroSrc={glenImg} heroAlt="Glen Cathey" presenters={presenters} onPlay={() => {}} onAssignToLearners={() => {}} />
              </div>

              <div className="flex flex-col gap-[20px]">
                <Label>Mission — new tag + beta</Label>
                <ContentPageTopBlock type="mission" newTag beta heroSrc={glenImg} heroAlt="Glen Cathey" onPlay={() => {}} />
              </div>

              <div className="flex flex-col gap-[20px]">
                <Label>Course — new tag + beta</Label>
                <ContentPageTopBlock type="course" newTag beta heroSrc={glenImg} heroAlt="Glen Cathey" onPlay={() => {}} />
              </div>
            </div>
          )
        })()}
      </Section>

      <Section title="Content info pop up">
        <p className="text-sm text-black-75 max-w-[820px]">
          1444 × 886 white rounded-20 modal shell (Figma node 17648-13319, 4
          variants: LP admin / LP / Mission / Course). Composes{' '}
          <code>ContentPageTopBlock</code> at the top + an optional
          &quot;This learning path includes N missions&quot; section with a
          stack of closed <code>MissionDetailsBlock</code>s (LP variants
          only). Right column hosts a 32 px close <code>XIcon</code> button +
          a live overlay <code>Scrollbar</code> that tracks the scrollable
          content column.
        </p>

        {(() => {
          const sharedTopProps = {
            title: 'Licensed Inclusive Leader',
            heroSrc: glenImg,
            heroAlt: 'Glen Cathey',
            onPlay: () => {},
          }
          return (
            <div className="flex flex-col gap-[80px]">
              <div className="flex flex-col gap-[20px]">
                <Label>Learning path</Label>
                <div className="bg-frost rounded-[20px] p-[20px] w-fit">
                  <ContentInfoPopup {...sharedTopProps} type="lp" onClose={() => {}} />
                </div>
              </div>
              <div className="flex flex-col gap-[20px]">
                <Label>Learning path — admin</Label>
                <div className="bg-frost rounded-[20px] p-[20px] w-fit">
                  <ContentInfoPopup {...sharedTopProps} type="lpAdmin" onClose={() => {}} onAssignToLearners={() => {}} />
                </div>
              </div>
              <div className="flex flex-col gap-[20px]">
                <Label>Mission</Label>
                <div className="bg-frost rounded-[20px] p-[20px] w-fit">
                  <ContentInfoPopup {...sharedTopProps} type="mission" onClose={() => {}} />
                </div>
              </div>
              <div className="flex flex-col gap-[20px]">
                <Label>Course</Label>
                <div className="bg-frost rounded-[20px] p-[20px] w-fit">
                  <ContentInfoPopup {...sharedTopProps} type="course" onClose={() => {}} />
                </div>
              </div>
            </div>
          )
        })()}
      </Section>
    </div>
  )
}

export default function App() {
  const [tab, setTab] = useState('colours')
  const active = TABS.find((t) => t.id === tab) ?? TABS[0]
  const ActiveComponent = active.Component

  return (
    <div className="min-h-screen bg-white flex">
      {/* Left-hand navigation — aiChat-style text rows (no icons),
          same 273px column as `AiChatSidebar`. `sticky top-0 h-screen`
          keeps the column pinned while the main content scrolls. */}
      <aside
        aria-label="Design system sections"
        className="w-[273px] shrink-0 border-r border-black-10 sticky top-0 h-screen overflow-y-auto pt-[40px] px-[17px]"
      >
        <nav className="flex flex-col items-start w-[240px]">
          {TABS.map(({ id, label }) => (
            <SidebarOption
              key={id}
              variant="aiChat"
              label={label}
              selected={tab === id}
              onClick={() => setTab(id)}
            />
          ))}
        </nav>
      </aside>

      {/* Main content column. Max width 1440px (1280px content area
          + 80px padding on each side) — constrained so the showcase
          stays readable on wide monitors. */}
      <main className="flex-1 min-w-0">
        <div className="max-w-[1440px] px-[80px] py-10">
          <h1 className="text-h1 font-demibold text-black leading-none mb-10">
            {active.label}
          </h1>
          <ActiveComponent />
        </div>
      </main>
    </div>
  )
}
