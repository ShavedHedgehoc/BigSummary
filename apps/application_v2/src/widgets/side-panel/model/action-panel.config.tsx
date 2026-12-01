import { FormSubheader } from '@/entities/history';
import {
  TApplicationDocDetailRowItem,
  TApplicationBoilItem,
  TApplicationPlantListResponse,
  TApplicationUserItem,
  TApplicationConveyorItem,
  TApplicationEmployeeItem,
} from '@repo/schemas';
import { EditDocRowForm } from '@/features/edit-doc-row';
import { UploadDocForm } from '@/features/upload-doc';
import { ChangeStateForm } from '@/features/change-state-form';
import { DeleteDocRowButton } from '@/features/delete-doc-row';
import { CancelHistoryButton } from '@/features/history-cancellation';
import { TSidePanelContext } from '../ui/side-panel';
import { DeleteUserButton } from '@/features/delete-user';
import { ProcessUserTabs } from '@/features/process-user';
import { UserFormSubheader } from '@/entities/user/index.client';
import { DeleteConveyorButton } from '@/features/delete-conveyor';
import { EditConveyorForm } from '@/features/edit-conveyor';
import { UploadTraceBoilForm } from '@/features/upload-boils';
import { UpdateBasesForm } from '@/features/update-bases';
import { DeleteEmployeeButton } from '@/features/delete-employee';
import { EmployeeForm } from '@/features/process-employee';
import { RecordCard } from '@/entities/record';

interface IActionModeConfig {
  requiresRow: boolean;
  canRenderWithoutRow?: boolean;
  headerTitle: string | null;
  getSubheader: (props: TSidePanelContext) => React.ReactNode;
  renderForm: (
    props: TSidePanelContext,
    plantData: TApplicationPlantListResponse,
  ) => React.ReactNode;
  renderButton: (props: TSidePanelContext) => React.ReactNode;
}

export const ACTION_PANEL_CONFIG: Record<TSidePanelContext['mode'], IActionModeConfig> = {
  upload_doc: {
    requiresRow: false,
    headerTitle: null,
    getSubheader: () => null,
    renderForm: (_, plantData) => <UploadDocForm plantData={plantData} />,
    renderButton: () => null,
  },
  productivity: {
    requiresRow: true,
    headerTitle: null,
    getSubheader: () => null,
    renderForm: () => null,
    renderButton: () => null,
  },
  wght_report: {
    requiresRow: true,
    headerTitle: null,
    getSubheader: () => null,
    renderForm: () => <UploadTraceBoilForm />,
    renderButton: () => null,
    canRenderWithoutRow: true,
  },
  admin_users: {
    requiresRow: true,
    headerTitle: null,
    getSubheader: (props) =>
      props.row ? <UserFormSubheader row={props.row as TApplicationUserItem} /> : null,
    renderForm: (props) => <ProcessUserTabs row={props.row as TApplicationUserItem} />,
    renderButton: (props) => (
      <DeleteUserButton row={props.row as TApplicationUserItem} onSuccess={props.clearSelected} />
    ),
  },
  employees: {
    requiresRow: true,
    headerTitle: null,
    getSubheader: () => null,
    renderForm: (props) => (
      <EmployeeForm row={props.row as TApplicationEmployeeItem} mode={'edit'} />
    ),
    renderButton: (props) => (
      <DeleteEmployeeButton
        row={props.row as TApplicationEmployeeItem}
        onSuccess={props.clearSelected}
      />
    ),
  },
  admin_update_bases: {
    requiresRow: true,
    headerTitle: null,
    getSubheader: () => null,
    renderForm: () => <UpdateBasesForm />,
    renderButton: () => null,
    canRenderWithoutRow: true,
  },
  conveyors: {
    requiresRow: true,
    headerTitle: 'Редактирование конвейера',
    getSubheader: () => null,
    renderForm: (props) => <EditConveyorForm row={props.row as TApplicationConveyorItem} />,
    renderButton: (props) => (
      <DeleteConveyorButton
        row={props.row as TApplicationConveyorItem}
        onSuccess={props.clearSelected}
      />
    ),
  },
  planner: {
    requiresRow: true,
    headerTitle: 'Редактирование строки',
    getSubheader: (props) =>
      props.row ? <FormSubheader row={props.row as TApplicationDocDetailRowItem} /> : null,
    renderForm: (props) => <EditDocRowForm row={props.row as TApplicationDocDetailRowItem} />,
    renderButton: (props) => (
      <DeleteDocRowButton
        row={props.row as TApplicationDocDetailRowItem}
        onSuccess={props.clearSelected}
      />
    ),
  },
  foreman: {
    requiresRow: true,
    headerTitle: 'Управление фасовкой',
    getSubheader: (props) =>
      props.row ? <FormSubheader row={props.row as TApplicationDocDetailRowItem} /> : null,
    renderForm: (props) => <ChangeStateForm {...props} />,
    renderButton: (props) => <CancelHistoryButton {...props} />,
  },
  laboratory_boils: {
    requiresRow: true,
    headerTitle: 'Решение лаборатории',
    getSubheader: (props) =>
      props.row ? <FormSubheader row={props.row as TApplicationBoilItem} /> : null,
    renderForm: (props) => <ChangeStateForm {...props} />,
    renderButton: (props) => <CancelHistoryButton {...props} />,
  },
  laboratory_products: {
    requiresRow: true,
    headerTitle: 'Решение лаборатории',
    getSubheader: (props) =>
      props.row ? <FormSubheader row={props.row as TApplicationDocDetailRowItem} /> : null,
    renderForm: (props) => <ChangeStateForm {...props} />,
    renderButton: (props) => <CancelHistoryButton {...props} />,
  },
  report_products: {
    requiresRow: true,
    headerTitle: null,
    getSubheader: () => null,
    renderForm: () => <UpdateBasesForm />,
    renderButton: () => null,
    canRenderWithoutRow: true,
  },
  dash: {
    requiresRow: false,
    headerTitle: null,
    getSubheader: () => null,
    renderForm: () => null,
    renderButton: () => null,
  },
  report_boils: {
    requiresRow: false,
    headerTitle: null,
    getSubheader: () => null,
    renderForm: () => null,
    renderButton: () => null,
  },
  can_dash: {
    requiresRow: false,
    headerTitle: null,
    getSubheader: () => null,
    renderForm: () => null,
    renderButton: () => null,
  },
};
