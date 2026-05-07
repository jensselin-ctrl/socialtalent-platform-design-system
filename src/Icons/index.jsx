// icons/index.jsx
//
// SINGLE SOURCE OF TRUTH for all icons and logos.
// To update an icon: replace the .svg file in /src/icons/svg/ — it updates everywhere.
// To add a new icon: drop the .svg in the folder, import it below, and export a component.
//
// USAGE:
//   import { HomeIcon, HeartIcon, LogoHorizontal } from '../icons';
//   <HomeIcon size={24} color="#147D5C" />
//   <LogoHorizontal width={180} />

// ─── SVG Imports ──────────────────────────────────────────────────────────────

// Brand
import StIconSvg           from './svg/st-icon.svg?react';
import LogoHorizontalSvg   from './svg/logo-horizontal.svg?react';
import LogoTextUnderSvg    from './svg/logo-text-under.svg?react';

// Content types
import MissionBadgeSvg     from './svg/mission-badge.svg?react';
import LearningPathSvg     from './svg/learning-path.svg?react';
import CourseSvg           from './svg/course.svg?react';
import CertificateSvg      from './svg/certificate.svg?react';

// Navigation
import HomeSvg             from './svg/home.svg?react';
import AdminSvg            from './svg/admin.svg?react';
import ExploreSvg          from './svg/explore.svg?react';
import ReportsSvg          from './svg/reports.svg?react';
import NotificationsSvg    from './svg/notifications.svg?react';
import MySettingsSvg       from './svg/my-settings.svg?react';
import LogOutSvg           from './svg/log-out.svg?react';
import ProgramSvg          from './svg/program.svg?react';
import SidebarSvg          from './svg/sidebar.svg?react';
import MyProgressSvg       from './svg/my-progress.svg?react';
import InsightsSvg         from './svg/insights.svg?react';
import TeamSvg             from './svg/team.svg?react';
import RecommendSvg        from './svg/recommend.svg?react';
import AchievementSvg      from './svg/achievement.svg?react';

// Arrows & direction
import ArrowRightSvg         from './svg/arrow-right.svg?react';
import ArrowLeftSvg          from './svg/arrow-left.svg?react';
import ArrowUpSvg            from './svg/arrow-up.svg?react';
import ArrowDownSvg          from './svg/arrow-down.svg?react';
import DropdownArrowDownSvg  from './svg/dropdown-arrow-down.svg?react';
import DropdownArrowUpSvg    from './svg/dropdown-arrow-up.svg?react';
import DropdownArrowLeftSvg  from './svg/dropdown-arrow-left.svg?react';
import DropdownArrowRightSvg from './svg/dropdown-arrow-right.svg?react';
import SlideLeftSvg          from './svg/slide-left.svg?react';
import SlideRightSvg         from './svg/slide-right.svg?react';
import FoldLeftSvg           from './svg/fold-left.svg?react';
import FoldRightSvg          from './svg/fold-right.svg?react';


// Actions
import AddSvg              from './svg/add.svg?react';
import LessSvg             from './svg/less.svg?react';
import RemoveSvg           from './svg/remove.svg?react';
import CheckSvg            from './svg/check.svg?react';
import XSvg                from './svg/x.svg?react';
import EditPencilSvg       from './svg/edit-pencil.svg?react';
import SaveSvg             from './svg/save.svg?react';
import DownloadSvg         from './svg/download.svg?react';
import CopyLinkSvg         from './svg/copy-link.svg?react';
import OpenInNewWindowSvg  from './svg/open-in-new-window.svg?react';
import FilterSvg           from './svg/filter.svg?react';
import DragSvg             from './svg/drag.svg?react';
import ReorderSvg          from './svg/reorder.svg?react';
import ResetSvg            from './svg/reset.svg?react';
import EraseSvg            from './svg/erase.svg?react';
import DotsHorizontalSvg   from './svg/dots-horizontal.svg?react';
import DotsVerticalSvg     from './svg/dots-vertical.svg?react';
import SearchSvg           from './svg/search.svg?react';
import SubmitSvg           from './svg/submit.svg?react';

// Content / media
import ArticleSvg          from './svg/article.svg?react';
import VideoSvg            from './svg/video.svg?react';
import ExternalVideoSvg    from './svg/external-video.svg?react';
import PodcastSvg          from './svg/podcast.svg?react';
import QuizSvg             from './svg/quiz.svg?react';
import PresentationSvg     from './svg/presentation.svg?react';
import DocumentSvg         from './svg/document.svg?react';
import ImageIconSvg        from './svg/image.svg?react';
import ContentSvg          from './svg/content.svg?react';
import DocumentUploadSvg   from './svg/document-upload.svg?react';
import RecentlyWatchedSvg  from './svg/recently-watched.svg?react';
import TemplateSvg         from './svg/template.svg?react';

// Status / feedback
import InfoSvg             from './svg/info.svg?react';
import WarningSvg          from './svg/warning.svg?react';
import HeartSvg            from './svg/heart.svg?react';
import StarSvg             from './svg/star.svg?react';
import LockSvg             from './svg/lock.svg?react';
import ReportIssueSvg      from './svg/report-issue.svg?react';
import CommentSvg          from './svg/comment.svg?react';
import InterviewingSvg     from './svg/interviewing.svg?react';
import Hire1Svg            from './svg/Hire1.svg?react';
import OrganisationSvg     from './svg/Organisation.svg?react';
import HideSvg             from './svg/hide.svg?react';
import ShowSvg             from './svg/show.svg?react';
import FlagSvg             from './svg/flag.svg?react';
import GoalSvg             from './svg/goal.svg?react';
import FeedbackSvg         from './svg/feedback.svg?react';
import ClockSvg            from './svg/clock.svg?react';
import CalenderSvg         from './svg/calender.svg?react';
import GridSvg             from './svg/grid.svg?react';
import GlobeSvg            from './svg/globe.svg?react';
import EmailSvg            from './svg/email.svg?react';
import LinkedinSvg         from './svg/linkedin.svg?react';
import LoadSpinSvg         from './svg/load-spin.svg?react';
import AiPoweredSvg        from './svg/ai-powered.svg?react';
import AiEditSvg           from './svg/ai-edit.svg?react';
import SoundOnSvg          from './svg/sound-on.svg?react';
import SoundOffSvg         from './svg/sound-off.svg?react';
import ExpandSvg           from './svg/expand.svg?react';
import MinimizeSvg         from './svg/minimize.svg?react';
import CcOnSvg             from './svg/cc-on.svg?react';
import CcOffSvg            from './svg/cc-off.svg?react';
import UserSvg             from './svg/user.svg?react';
import AccessKeySvg        from './svg/access-key.svg?react';
import LanguagesSvg        from './svg/languages.svg?react';
import IntegrationsSvg     from './svg/integrations.svg?react';
import InternetConnectedSvg    from './svg/internet-connected.svg?react';
import InternetNotConnectedSvg from './svg/internet-not-connected.svg?react';
import VoiceExperienceSvg  from './svg/voice-experience.svg?react';
import ReflectionSvg       from './svg/reflection.svg?react';
import MoreQuestionsSvg    from './svg/more-questions.svg?react';
import CoachStSvg          from './svg/coach-st.svg?react';
import HelpCentreSvg       from './svg/help-centre.svg?react';
import PlatformSvg         from './svg/platform.svg?react';
import TagSvg              from './svg/tag.svg?react';

// Filled / solid icons
import HeartFilledSvg      from './svg/heart-filled.svg?react';
import SaveFilledSvg       from './svg/save-filled.svg?react';
import WarningFilledSvg    from './svg/warning-filled.svg?react';
import InfoFilledSvg       from './svg/info-filled.svg?react';
import ChecklistCircleSvg  from './svg/checklist-circle.svg?react';
import CheckedFilledSvg    from './svg/checked-filled.svg?react';
import ChallengeSvg        from './svg/challenge.svg?react';
import PlayFilledSvg       from './svg/play-filled.svg?react';
import FailFilledSvg       from './svg/fail-filled.svg?react';
import StarFilledSvg       from './svg/star-filled.svg?react';
import RetiringContentSvg  from './svg/retiring-content.svg?react';
import LinkCopiedSvg       from './svg/link-copied.svg?react';
import CertifiedSvg        from './svg/certified.svg?react';
import PlaySvg             from './svg/play.svg?react';
import PauseSvg            from './svg/pause.svg?react';
import RecSvg              from './svg/rec.svg?react';
import MoveLeftSvg         from './svg/move-left.svg?react';
import MoveRightSvg        from './svg/move-right.svg?react';
import PauseFilledSvg      from './svg/pause-filled.svg?react';
import RecFilledSvg        from './svg/rec-filled.svg?react';

// Levels
import LevelFundamentalsSvg  from './svg/level-fundamentals.svg?react';
import LevelIntermediateSvg  from './svg/level-intermediate.svg?react';
import LevelAdvancedSvg      from './svg/level-advanced.svg?react';
import LevelExpertSvg        from './svg/level-expert.svg?react';

// NPS face icons
import FaceHappySvg          from './svg/face-happy.svg?react';
import FaceNeutralSvg        from './svg/face-neutral.svg?react';
import FaceSadSvg            from './svg/face-sad.svg?react';
import FaceSomewhatHappySvg  from './svg/face-somewhat-happy.svg?react';
import FaceSomewhatSadSvg    from './svg/face-somewhat-sad.svg?react';

// Third party logos
import GoogleLogoSvg         from './svg/logo-google.svg?react';
import MicrosoftLogoSvg      from './svg/logo-microsoft.svg?react';
import MicrosoftTeamsLogoSvg from './svg/logo-microsoft-teams.svg?react';
import ZoomLogoSvg           from './svg/logo-zoom.svg?react';
import FirefoxLogoSvg        from './svg/logo-firefox.svg?react';
import ChromeLogoSvg         from './svg/logo-chrome.svg?react';
import SafariLogoSvg         from './svg/logo-safari.svg?react';
import EdgeLogoSvg           from './svg/logo-edge.svg?react';
import AppStoreSvg           from './svg/logo-appstore.svg?react';
import GooglePlaySvg         from './svg/logo-googleplay.svg?react';

// ─── Icon wrapper ─────────────────────────────────────────────────────────────
// Applies size, color and className consistently to every icon.

function wrap(Svg) {
  return function Icon({ size = 24, color = "currentColor", className = "" }) {
    return (
      <Svg
        width={size}
        height={size}
        style={{ color }}
        className={`[&_path]:fill-current [&_circle]:fill-current [&_rect]:fill-current [&_polygon]:fill-current [&_ellipse]:fill-current ${className}`.trim()}
        aria-hidden="true"
      />
    );
  };
}

// For self-contained two-tone icons (black outer + white inner).
// Only controls size — never overrides fill colours baked into the SVG.
function wrapFixed(Svg) {
  return function Icon({ size = 24, className = "" }) {
    return (
      <Svg
        width={size}
        height={size}
        className={className}
        aria-hidden="true"
      />
    );
  };
}

// ─── Brand ───────────────────────────────────────────────────────────────────
export const StIcon = wrap(StIconSvg);

export function LogoHorizontal({ width = 200, className = "" }) {
  return <LogoHorizontalSvg width={width} height="auto" className={className} aria-label="SocialTalent" />;
}
export function LogoTextUnder({ width = 160, className = "" }) {
  return <LogoTextUnderSvg width={width} height="auto" className={className} aria-label="SocialTalent" />;
}

// ─── Content types ────────────────────────────────────────────────────────────
export const MissionBadgeIcon  = wrapFixed(MissionBadgeSvg);
export const LearningPathIcon  = wrap(LearningPathSvg);
export const CourseIcon        = wrapFixed(CourseSvg);
export const CertificateIcon   = wrap(CertificateSvg);

// ─── Navigation ───────────────────────────────────────────────────────────────
export const HomeIcon          = wrap(HomeSvg);
export const AdminIcon         = wrap(AdminSvg);
export const ExploreIcon       = wrap(ExploreSvg);
export const ReportsIcon       = wrap(ReportsSvg);
export const NotificationsIcon = wrap(NotificationsSvg);
export const MySettingsIcon    = wrap(MySettingsSvg);
export const LogOutIcon        = wrap(LogOutSvg);
export const ProgramIcon       = wrap(ProgramSvg);
export const SidebarIcon       = wrap(SidebarSvg);
export const MyProgressIcon    = wrap(MyProgressSvg);
export const InsightsIcon      = wrap(InsightsSvg);
export const TeamIcon          = wrap(TeamSvg);
export const RecommendIcon     = wrap(RecommendSvg);
export const AchievementIcon   = wrap(AchievementSvg);

// ─── Arrows & direction ───────────────────────────────────────────────────────
export const ArrowRightIcon         = wrap(ArrowRightSvg);
export const ArrowLeftIcon          = wrap(ArrowLeftSvg);
export const ArrowUpIcon            = wrap(ArrowUpSvg);
export const ArrowDownIcon          = wrap(ArrowDownSvg);
export const DropdownArrowDownIcon  = wrap(DropdownArrowDownSvg);
export const DropdownArrowUpIcon    = wrap(DropdownArrowUpSvg);
export const DropdownArrowLeftIcon  = wrap(DropdownArrowLeftSvg);
export const DropdownArrowRightIcon = wrap(DropdownArrowRightSvg);
export const SlideLeftIcon          = wrapFixed(SlideLeftSvg);
export const SlideRightIcon         = wrapFixed(SlideRightSvg);
export const FoldLeftIcon           = wrap(FoldLeftSvg);
export const FoldRightIcon          = wrap(FoldRightSvg);

// ─── Actions ──────────────────────────────────────────────────────────────────
export const AddIcon            = wrap(AddSvg);
export const LessIcon           = wrap(LessSvg);
export const RemoveIcon         = wrap(RemoveSvg);
export const CheckIcon          = wrap(CheckSvg);
export const XIcon              = wrap(XSvg);
export const EditPencilIcon     = wrap(EditPencilSvg);
export const SaveIcon           = wrap(SaveSvg);
export const DownloadIcon       = wrap(DownloadSvg);
export const CopyLinkIcon       = wrap(CopyLinkSvg);
export const OpenInNewWindowIcon= wrap(OpenInNewWindowSvg);
export const FilterIcon         = wrap(FilterSvg);
export const DragIcon           = wrap(DragSvg);
export const ReorderIcon        = wrap(ReorderSvg);
export const ResetIcon          = wrap(ResetSvg);
export const EraseIcon          = wrap(EraseSvg);
export const DotsHorizontalIcon = wrap(DotsHorizontalSvg);
export const DotsVerticalIcon   = wrap(DotsVerticalSvg);
export const SearchIcon         = wrap(SearchSvg);
export const SubmitIcon         = wrap(SubmitSvg);

// ─── Content / media ──────────────────────────────────────────────────────────
export const ArticleIcon        = wrap(ArticleSvg);
export const VideoIcon          = wrap(VideoSvg);
export const ExternalVideoIcon  = wrap(ExternalVideoSvg);
export const PodcastIcon        = wrap(PodcastSvg);
export const QuizIcon           = wrap(QuizSvg);
export const PresentationIcon   = wrap(PresentationSvg);
export const DocumentIcon       = wrap(DocumentSvg);
export const ImageIcon          = wrap(ImageIconSvg);
export const ContentIcon        = wrap(ContentSvg);
export const DocumentUploadIcon = wrap(DocumentUploadSvg);
export const RecentlyWatchedIcon= wrap(RecentlyWatchedSvg);
export const TemplateIcon       = wrap(TemplateSvg);

// ─── Status / feedback ────────────────────────────────────────────────────────
export const InfoIcon               = wrap(InfoSvg);
export const WarningIcon            = wrapFixed(WarningSvg);
export const HeartIcon              = wrap(HeartSvg);
export const StarIcon               = wrap(StarSvg);
export const LockIcon               = wrap(LockSvg);
export const ReportIssueIcon        = wrap(ReportIssueSvg);
export const CommentIcon            = wrap(CommentSvg);
export const InterviewingIcon       = wrap(InterviewingSvg);
export const Hire1Icon              = wrap(Hire1Svg);
export const OrganisationIcon       = wrap(OrganisationSvg);
export const HideIcon               = wrap(HideSvg);
export const ShowIcon               = wrap(ShowSvg);
export const FlagIcon               = wrapFixed(FlagSvg);
export const GoalIcon               = wrap(GoalSvg);
export const FeedbackIcon           = wrap(FeedbackSvg);
export const ClockIcon              = wrap(ClockSvg);
export const CalenderIcon           = wrap(CalenderSvg);
export const GridIcon               = wrap(GridSvg);
export const GlobeIcon              = wrap(GlobeSvg);
export const EmailIcon              = wrap(EmailSvg);
export const LinkedinIcon           = wrap(LinkedinSvg);
export const LoadSpinIcon           = wrap(LoadSpinSvg);
export const AiPoweredIcon          = wrap(AiPoweredSvg);
export const AiEditIcon             = wrap(AiEditSvg);
export const SoundOnIcon            = wrap(SoundOnSvg);
export const SoundOffIcon           = wrap(SoundOffSvg);
export const ExpandIcon             = wrap(ExpandSvg);
export const MinimizeIcon           = wrap(MinimizeSvg);
export const CcOnIcon               = wrap(CcOnSvg);
export const CcOffIcon              = wrap(CcOffSvg);
export const UserIcon               = wrap(UserSvg);
export const AccessKeyIcon          = wrap(AccessKeySvg);
export const LanguagesIcon          = wrap(LanguagesSvg);
export const IntegrationsIcon       = wrap(IntegrationsSvg);
export const InternetConnectedIcon  = wrap(InternetConnectedSvg);
export const InternetNotConnectedIcon = wrap(InternetNotConnectedSvg);
export const VoiceExperienceIcon    = wrap(VoiceExperienceSvg);
export const ReflectionIcon         = wrap(ReflectionSvg);
export const MoreQuestionsIcon      = wrap(MoreQuestionsSvg);
export const CoachStIcon            = wrap(CoachStSvg);
export const HelpCentreIcon         = wrap(HelpCentreSvg);
export const PlatformIcon           = wrap(PlatformSvg);
export const TagIcon                = wrapFixed(TagSvg);

// ─── Filled / solid ───────────────────────────────────────────────────────────
export const HeartFilledIcon     = wrap(HeartFilledSvg);
export const SaveFilledIcon      = wrap(SaveFilledSvg);
export const WarningFilledIcon   = wrap(WarningFilledSvg);
export const InfoFilledIcon      = wrapFixed(InfoFilledSvg);
export const ChecklistCircleIcon = wrapFixed(ChecklistCircleSvg);
export const CheckedFilledIcon   = wrapFixed(CheckedFilledSvg);
export const ChallengeIcon       = wrap(ChallengeSvg);
export const PlayFilledIcon      = wrapFixed(PlayFilledSvg);
export const FailFilledIcon      = wrapFixed(FailFilledSvg);
export const StarFilledIcon      = wrap(StarFilledSvg);
export const RetiringContentIcon = wrapFixed(RetiringContentSvg);
export const LinkCopiedIcon      = wrap(LinkCopiedSvg);
export const CertifiedIcon       = wrapFixed(CertifiedSvg);
export const PlayIcon            = wrap(PlaySvg);
export const PauseIcon           = wrap(PauseSvg);
export const RecIcon             = wrap(RecSvg);
export const MoveLeftIcon        = wrap(MoveLeftSvg);
export const MoveRightIcon       = wrap(MoveRightSvg);
export const PauseFilledIcon     = wrapFixed(PauseFilledSvg);
export const RecFilledIcon       = wrapFixed(RecFilledSvg);

// ─── Levels ───────────────────────────────────────────────────────────────────
export const LevelFundamentalsIcon = wrap(LevelFundamentalsSvg);
export const LevelIntermediateIcon = wrap(LevelIntermediateSvg);
export const LevelAdvancedIcon     = wrap(LevelAdvancedSvg);
export const LevelExpertIcon       = wrap(LevelExpertSvg);

// ─── Third party logos ────────────────────────────────────────────────────────
export const GoogleLogo          = wrapFixed(GoogleLogoSvg);
export const MicrosoftLogo       = wrapFixed(MicrosoftLogoSvg);
export const MicrosoftTeamsLogo  = wrapFixed(MicrosoftTeamsLogoSvg);
export const ZoomLogo            = wrapFixed(ZoomLogoSvg);
export const FirefoxLogo         = wrapFixed(FirefoxLogoSvg);
export const ChromeLogo          = wrapFixed(ChromeLogoSvg);
export const SafariLogo          = wrapFixed(SafariLogoSvg);
export const EdgeLogo            = wrapFixed(EdgeLogoSvg);
export function AppStoreLogo({ width = 120, className = "" }) {
  return <AppStoreSvg width={width} className={className} aria-hidden="true" />;
}
export function GooglePlayLogo({ width = 120, className = "" }) {
  return <GooglePlaySvg width={width} className={className} aria-hidden="true" />;
}

// ─── NPS faces ────────────────────────────────────────────────────────────────
export const FaceHappyIcon         = wrap(FaceHappySvg);
export const FaceNeutralIcon       = wrap(FaceNeutralSvg);
export const FaceSadIcon           = wrap(FaceSadSvg);
export const FaceSomewhatHappyIcon = wrap(FaceSomewhatHappySvg);
export const FaceSomewhatSadIcon   = wrap(FaceSomewhatSadSvg);

// ─── Beta badge ───────────────────────────────────────────────────────────────
export function BetaIcon({ className = "" }) {
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded border border-black text-black text-xs font-bold tracking-widest font-sans ${className}`}>
      BETA
    </span>
  );
}