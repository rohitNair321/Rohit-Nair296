import { defineMiButton } from './button/mi-button.js';
import { defineMiInput } from './input/mi-input.js';
import { defineMiTextarea } from './textarea/mi-textarea.js';
import { defineMiCheckbox } from './checkbox/mi-checkbox.js';
import { defineMiSwitch } from './switch/mi-switch.js';
import { defineMiRadioGroup } from './radio/mi-radio-group.js';
import { defineMiSelect } from './select/mi-select.js';
import { defineMiCard } from './card/mi-card.js';
import { defineMiBadge } from './badge/mi-badge.js';
import { defineMiAccordion } from './accordion/mi-accordion.js';
import { defineMiTabs } from './tabs/mi-tabs.js';
import { defineMiTooltip } from './tooltip/mi-tooltip.js';
import { defineMiSpinner } from './spinner/mi-spinner.js';
import { defineMiSkeleton } from './skeleton/mi-skeleton.js';
import { defineMiDialog } from './dialog/mi-dialog.js';
import { defineMiAlert } from './alert/mi-alert.js';
import { defineMiToast } from './toast/mi-toast.js';
import { defineMiTable } from './table/mi-table.js';
import { defineMiDrawer } from './drawer/mi-drawer.js';
import { defineMiHoverCard } from './hover-card/mi-hover-card.js';
import { defineMiBannerAlert } from './banner-alert/mi-banner-alert.js';
import { defineMiPagination } from './pagination/mi-pagination.js';
import { defineMiIcon } from './icon/mi-icon.js';
import { defineMiAvatar } from './avatar/mi-avatar.js';
import { defineMiOtpInput } from './otp-input/mi-otp-input.js';
import { defineMiPasswordInput } from './password-input/mi-password-input.js';
import { defineMiSlider } from './slider/mi-slider.js';
import { defineMiFileUpload } from './file-upload/mi-file-upload.js';
import { defineMiTagInput } from './tag-input/mi-tag-input.js';
import { defineMiButtonGroup } from './button-group/mi-button-group.js';
import { defineMiPopover } from './popover/mi-popover.js';
import { defineMiDropdownMenu } from './dropdown-menu/mi-dropdown-menu.js';
import { defineMiContextMenu } from './context-menu/mi-context-menu.js';
import { defineMiBreadcrumb } from './breadcrumb/mi-breadcrumb.js';
import { defineMiStepper } from './stepper/mi-stepper.js';
import { defineMiProgress } from './progress/mi-progress.js';
import { defineMiCommandPalette } from './command-palette/mi-command-palette.js';
import { defineMiNavMenu } from './nav-menu/mi-nav-menu.js';
import { defineMiCalendar } from './calendar/mi-calendar.js';
import { defineMiDatePicker } from './date-picker/mi-date-picker.js';
import { defineMiTaskList } from './task-list/mi-task-list.js';
import { defineMiQuestionCard } from './question-card/mi-question-card.js';
import { defineMiConversation } from './conversation/mi-conversation.js';
import { defineMiAiComposer } from './ai-composer/mi-ai-composer.js';
import { defineMiAiEditor } from './ai-editor/mi-ai-editor.js';
import { defineMiQrCode } from './qr-code/mi-qr-code.js';
import { defineMiSignaturePad } from './signature-pad/mi-signature-pad.js';
import { defineMiKanban } from './kanban/mi-kanban.js';
import { defineMiKbd } from './kbd/mi-kbd.js';
import { defineMiCopyButton } from './copy-button/mi-copy-button.js';
import { defineMiEmptyState } from './empty-state/mi-empty-state.js';
import { defineMiStatCard } from './stat-card/mi-stat-card.js';
import { defineMiTimeline } from './timeline/mi-timeline.js';
import { defineMiSplitPane } from './split-pane/mi-split-pane.js';
import { defineMiDiffViewer } from './diff-viewer/mi-diff-viewer.js';
import { defineMiTimer } from './timer/mi-timer.js';
import { defineMiIndicator } from './indicator/mi-indicator.js';
import { defineMiSidebar } from './sidebar/mi-sidebar.js';

export { MiButtonElement, defineMiButton, type MiButtonVariant, type MiButtonSize, type MiButtonType } from './button/mi-button.js';
export { MiInputElement, defineMiInput, type MiInputType, type MiInputSize } from './input/mi-input.js';
export { MiTextareaElement, defineMiTextarea, type MiTextareaResize } from './textarea/mi-textarea.js';
export { MiCheckboxElement, defineMiCheckbox, type MiCheckboxSize } from './checkbox/mi-checkbox.js';
export { MiSwitchElement, defineMiSwitch, type MiSwitchSize, type MiSwitchLabelPosition } from './switch/mi-switch.js';
export { MiRadioGroupElement, defineMiRadioGroup, type MiRadioOption, type MiRadioOrientation, type MiRadioVariant } from './radio/mi-radio-group.js';
export { MiSelectElement, defineMiSelect, type MiSelectOption, type MiSelectSize, type MiSelectValuesChangeDetail } from './select/mi-select.js';
export { MiCardElement, defineMiCard, type MiCardVariant, type MiCardPadding } from './card/mi-card.js';
export { MiBadgeElement, defineMiBadge, type MiBadgeVariant, type MiBadgeAppearance, type MiBadgeSize } from './badge/mi-badge.js';
export { MiAccordionElement, defineMiAccordion, type MiAccordionItem, type MiAccordionVariant } from './accordion/mi-accordion.js';
export { MiTabsElement, defineMiTabs, type MiTabItem, type MiTabsVariant } from './tabs/mi-tabs.js';
export { MiTooltipElement, defineMiTooltip, type MiTooltipPlacement } from './tooltip/mi-tooltip.js';
export { MiSpinnerElement, defineMiSpinner, type MiSpinnerSize, type MiSpinnerVariant, type MiSpinnerType } from './spinner/mi-spinner.js';
export { MiSkeletonElement, defineMiSkeleton, type MiSkeletonShape, type MiSkeletonPreset } from './skeleton/mi-skeleton.js';
export { MiDialogElement, defineMiDialog, type MiDialogSize, type MiDialogPlacement } from './dialog/mi-dialog.js';
export { MiAlertElement, defineMiAlert, miAlert, type MiAlertVariant, type MiAlertConfirmVariant, type MiAlertOptions } from './alert/mi-alert.js';
export {
  MiToastContainerElement,
  defineMiToast,
  miToast,
  type MiToastVariant,
  type MiToastPosition,
  type MiToastOptions,
  type MiToastAction,
  type MiToastPromiseMessages,
} from './toast/mi-toast.js';
export {
  MiTableElement,
  defineMiTable,
  type MiTableColumn,
  type MiTableColumnType,
  type MiTableBadgeTone,
  type MiTableAggregateOp,
  type MiTablePriority,
  type MiTableAvatarCell,
  type MiTableGroupMeta,
  type MiTableRowAction,
  type MiTableRowActionDetail,
  type MiTableQueryDetail,
  type MiTableSelectionDetail,
  type MiTableRowClickDetail,
} from './table/mi-table.js';
export { MiDrawerElement, defineMiDrawer, type MiDrawerSide, type MiDrawerSize } from './drawer/mi-drawer.js';
export { MiHoverCardElement, defineMiHoverCard, type MiHoverCardPlacement } from './hover-card/mi-hover-card.js';
export { MiBannerAlertElement, defineMiBannerAlert, type MiBannerAlertVariant, type MiBannerAlertAppearance } from './banner-alert/mi-banner-alert.js';
export {
  MiPaginationElement,
  defineMiPagination,
  type MiPaginationSize,
  type MiPaginationShape,
  type MiPaginationInfoFormat,
  type MiPaginationInfoPosition,
  type MiPaginationItemStatus,
  type MiPaginationChangeDetail,
} from './pagination/mi-pagination.js';
export { MiIconElement, defineMiIcon, MI_ICON_NAMES, type MiIconName } from './icon/mi-icon.js';
export { MiAvatarElement, defineMiAvatar, type MiAvatarSize, type MiAvatarShape, type MiAvatarStatus } from './avatar/mi-avatar.js';
export { MiOtpInputElement, defineMiOtpInput } from './otp-input/mi-otp-input.js';
export { MiPasswordInputElement, defineMiPasswordInput, type MiPasswordStrength } from './password-input/mi-password-input.js';
export { MiSliderElement, defineMiSlider } from './slider/mi-slider.js';
export { MiFileUploadElement, defineMiFileUpload, type MiUploadedFileItem } from './file-upload/mi-file-upload.js';
export { MiTagInputElement, defineMiTagInput } from './tag-input/mi-tag-input.js';
export { MiButtonGroupElement, defineMiButtonGroup, type MiButtonGroupOrientation } from './button-group/mi-button-group.js';
export { MiPopoverElement, defineMiPopover, type MiPopoverPlacement } from './popover/mi-popover.js';
export { MiDropdownMenuElement, defineMiDropdownMenu, type MiMenuItem, type MiMenuSelectDetail } from './dropdown-menu/mi-dropdown-menu.js';
export { MiContextMenuElement, defineMiContextMenu } from './context-menu/mi-context-menu.js';
export { MiBreadcrumbElement, defineMiBreadcrumb, type MiBreadcrumbItem, type MiBreadcrumbClickDetail } from './breadcrumb/mi-breadcrumb.js';
export { MiStepperElement, defineMiStepper, type MiStepItem, type MiStepStatus, type MiStepperOrientation, type MiStepClickDetail } from './stepper/mi-stepper.js';
export { MiProgressElement, defineMiProgress, type MiProgressVariant, type MiProgressTone, type MiProgressSize } from './progress/mi-progress.js';
export { MiCommandPaletteElement, defineMiCommandPalette, type MiCommandItem, type MiCommandSelectDetail } from './command-palette/mi-command-palette.js';
export { MiNavMenuElement, defineMiNavMenu, type MiNavLinkItem, type MiNavSection, type MiNavSelectDetail } from './nav-menu/mi-nav-menu.js';
export {
  MiCalendarElement,
  defineMiCalendar,
  type MiCalendarMode,
  type MiCalendarChangeDetail,
  type MiCalendarRangeChangeDetail,
} from './calendar/mi-calendar.js';
export {
  MiDatePickerElement,
  defineMiDatePicker,
  type MiDatePreset,
  type MiDatePickerChangeDetail,
} from './date-picker/mi-date-picker.js';
export {
  MiTaskListElement,
  defineMiTaskList,
  type MiTaskStatus,
  type MiTaskItem,
  type MiTaskClickDetail,
} from './task-list/mi-task-list.js';
export {
  MiQuestionCardElement,
  defineMiQuestionCard,
  type MiQuestionOption,
  type MiQuestionChangeDetail,
} from './question-card/mi-question-card.js';
export {
  MiConversationElement,
  defineMiConversation,
  type MiConversationRole,
  type MiToolCallStatus,
  type MiConversationToolCall,
  type MiConversationMessage,
  type MiConversationActionDetail,
} from './conversation/mi-conversation.js';
export {
  MiAiComposerElement,
  defineMiAiComposer,
  type MiAiSuggestion,
  type MiAiModelOption,
  type MiAiComposerSubmitDetail,
} from './ai-composer/mi-ai-composer.js';
export {
  MiAiEditorElement,
  defineMiAiEditor,
  type MiAiEditorFormat,
  type MiAiEditorChangeDetail,
  type MiAiEditorRequestDetail,
} from './ai-editor/mi-ai-editor.js';
export {
  MiQrCodeElement,
  defineMiQrCode,
  type MiQrCodeVariant,
  type MiQrCodeEcLevel,
  type MiQrCodeDownloadDetail,
} from './qr-code/mi-qr-code.js';
export {
  MiSignaturePadElement,
  defineMiSignaturePad,
  type MiSignaturePoint,
  type MiSignatureStroke,
  type MiSignatureMode,
  type MiSignatureChangeDetail,
  type MiSignatureApproveDetail,
} from './signature-pad/mi-signature-pad.js';
export {
  MiKanbanElement,
  defineMiKanban,
  type MiKanbanPriority,
  type MiKanbanTagTone,
  type MiKanbanMobileView,
  type MiKanbanTag,
  type MiKanbanAssignee,
  type MiKanbanColumn,
  type MiKanbanCard,
  type MiKanbanMoveDetail,
  type MiKanbanCardClickDetail,
  type MiKanbanAddClickDetail,
} from './kanban/mi-kanban.js';
export {
  MiKbdElement,
  defineMiKbd,
  type MiKbdSize,
  type MiKbdVariant,
} from './kbd/mi-kbd.js';
export {
  MiCopyButtonElement,
  defineMiCopyButton,
  type MiCopyButtonVariant,
  type MiCopyButtonSize,
  type MiCopyDetail,
} from './copy-button/mi-copy-button.js';
export {
  MiEmptyStateElement,
  defineMiEmptyState,
  type MiEmptyStateIcon,
  type MiEmptyStateSize,
  type MiEmptyStateVariant,
} from './empty-state/mi-empty-state.js';
export {
  MiStatCardElement,
  defineMiStatCard,
  type MiStatTrend,
  type MiStatCardVariant,
} from './stat-card/mi-stat-card.js';
export {
  MiTimelineElement,
  defineMiTimeline,
  type MiTimelineStatus,
  type MiTimelineAlign,
  type MiTimelineItem,
  type MiTimelineItemClickDetail,
} from './timeline/mi-timeline.js';
export {
  MiSplitPaneElement,
  defineMiSplitPane,
  type MiSplitOrientation,
  type MiSplitResizeDetail,
} from './split-pane/mi-split-pane.js';
export {
  MiDiffViewerElement,
  defineMiDiffViewer,
  type MiDiffMode,
} from './diff-viewer/mi-diff-viewer.js';
export {
  MiTimerElement,
  defineMiTimer,
  formatTimerSeconds,
  type MiTimerMode,
  type MiTimerVariant,
  type MiTimerSize,
  type MiTimerTone,
  type MiTimerState,
  type MiTimerUrgency,
  type MiTimerTickDetail,
  type MiTimerStateChangeDetail,
} from './timer/mi-timer.js';
export {
  MiIndicatorElement,
  defineMiIndicator,
  type MiIndicatorVariant,
  type MiIndicatorPosition,
  type MiIndicatorSize,
} from './indicator/mi-indicator.js';
export {
  MiSidebarElement,
  defineMiSidebar,
  type MiSidebarBadgeVariant,
  type MiSidebarItem,
  type MiSidebarSection,
  type MiSidebarSelectDetail,
} from './sidebar/mi-sidebar.js';
export type { MiMenuItemType } from './internal/menu-core.js';
export type { MiFloatingPlacement } from './internal/floating.js';

export function registerMimasElements(): void {
  defineMiButton();
  defineMiInput();
  defineMiTextarea();
  defineMiCheckbox();
  defineMiSwitch();
  defineMiRadioGroup();
  defineMiSelect();
  defineMiCard();
  defineMiBadge();
  defineMiAccordion();
  defineMiTabs();
  defineMiTooltip();
  defineMiSpinner();
  defineMiSkeleton();
  defineMiDialog();
  defineMiAlert();
  defineMiToast();
  defineMiTable();
  defineMiDrawer();
  defineMiHoverCard();
  defineMiBannerAlert();
  defineMiPagination();
  defineMiIcon();
  defineMiAvatar();
  defineMiOtpInput();
  defineMiPasswordInput();
  defineMiSlider();
  defineMiFileUpload();
  defineMiTagInput();
  defineMiButtonGroup();
  defineMiPopover();
  defineMiDropdownMenu();
  defineMiContextMenu();
  defineMiBreadcrumb();
  defineMiStepper();
  defineMiProgress();
  defineMiCommandPalette();
  defineMiNavMenu();
  defineMiCalendar();
  defineMiDatePicker();
  defineMiTaskList();
  defineMiQuestionCard();
  defineMiConversation();
  defineMiAiComposer();
  defineMiAiEditor();
  defineMiQrCode();
  defineMiSignaturePad();
  defineMiKanban();
  defineMiKbd();
  defineMiCopyButton();
  defineMiEmptyState();
  defineMiStatCard();
  defineMiTimeline();
  defineMiSplitPane();
  defineMiDiffViewer();
  defineMiTimer();
  defineMiIndicator();
  defineMiSidebar();
}
