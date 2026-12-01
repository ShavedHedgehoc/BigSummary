import { AddHistoryButton, AddHistoryForm } from '@/features/add-history-godmode';
import { CancelHistoryButton } from '@/features/history-cancellation';
import { TApplicationBoilReportItem, TApplicationDocDetailRowItem } from '@repo/schemas';
import { TSidePanelContext } from '../ui/side-panel';
import { THistoryMode } from '@/entities/history';

interface IHistoryModeConfig {
  getTitle: (isAction: boolean) => string | null;
  hasSubheader: boolean;
  getActionButton: (
    props: TSidePanelContext,
    isAction: boolean,
    setIsAction: (v: boolean) => void,
  ) => React.ReactNode;
  getActionForm: (props: TSidePanelContext, setIsAction: (v: boolean) => void) => React.ReactNode;
}

export const HISTORY_PANEL_CONFIG: Record<
  Exclude<THistoryMode, 'upload_doc' | 'admin_users' | 'conveyors' | 'employees'>,
  IHistoryModeConfig
> = {
  planner: {
    getTitle: (isAction) => (isAction ? 'Добавление статуса' : 'История статусов'),
    hasSubheader: true,
    getActionButton: (props, isAction, setIsAction) => (
      <AddHistoryButton {...props} isAction={isAction} setIsAction={setIsAction} />
    ),
    getActionForm: (props, setIsAction) => (
      <AddHistoryForm
        mode="product"
        row={props.row as TApplicationDocDetailRowItem}
        onSuccess={() => {
          setIsAction(false);
          props.clearSelected?.();
        }}
      />
    ),
  },
  laboratory_boils: {
    getTitle: () => 'История статусов',
    hasSubheader: true,
    getActionButton: (props) => <CancelHistoryButton {...props} />,
    getActionForm: () => null,
  },
  report_boils: {
    getTitle: () => 'История статусов',
    hasSubheader: true,
    getActionButton: () => null,
    getActionForm: () => null,
  },
  admin_update_bases: {
    getTitle: (isAction) => (isAction ? 'Добавление статуса' : 'История статусов'),
    hasSubheader: true,
    getActionButton: (props, isAction, setIsAction) => (
      <AddHistoryButton {...props} isAction={isAction} setIsAction={setIsAction} />
    ),
    getActionForm: (props, setIsAction) => (
      <AddHistoryForm
        mode="boil"
        row={props.row as TApplicationBoilReportItem}
        onSuccess={() => {
          setIsAction(false);
          props.clearSelected?.();
        }}
      />
    ),
  },
  laboratory_products: {
    getTitle: () => 'История статусов',
    hasSubheader: true,
    getActionButton: (props) => <CancelHistoryButton {...props} />,
    getActionForm: () => null,
  },
  report_products: {
    getTitle: () => 'История статусов',
    hasSubheader: true,
    getActionButton: () => null,
    getActionForm: () => null,
  },
  foreman: {
    getTitle: () => 'История статусов',
    hasSubheader: false,
    getActionButton: (props) => <CancelHistoryButton {...props} />,
    getActionForm: () => null,
  },
  dash: {
    getTitle: () => 'История статусов',
    hasSubheader: true,
    getActionButton: (props, isAction, setIsAction) => (
      <AddHistoryButton {...props} isAction={isAction} setIsAction={setIsAction} />
    ),
    getActionForm: (props, setIsAction) => (
      <AddHistoryForm
        mode="product"
        row={props.row as TApplicationDocDetailRowItem}
        onSuccess={() => {
          setIsAction(false);
          props.clearSelected?.();
        }}
      />
    ),
  },
  can_dash: {
    getTitle: () => 'История статусов',
    hasSubheader: true,
    getActionButton: () => null,
    getActionForm: () => null,
  },
  wght_report: {
    getTitle: () => null,
    hasSubheader: true,
    getActionButton: () => null,
    getActionForm: () => null,
  },
  productivity: {
    getTitle: () => null,
    hasSubheader: true,
    getActionButton: () => null,
    getActionForm: () => null,
  },
};
