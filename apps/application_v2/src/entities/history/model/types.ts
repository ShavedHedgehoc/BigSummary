import {
  TApplicationBoilItem,
  TApplicationTraceCanDataItem,
  TApplicationConveyorItem,
  TApplicationDocDetailRowItem,
  TApplicationUserItem,
  TApplicationTraceWeightingListRowItem,
  TApplicationEmployeeItem,
  TApplicationTraceProductivityListRowItem,
  TApplicationDocReportRowItem,
} from '@repo/schemas';

type TBoilHistoryType = 'base_continue' | 'base_correct' | 'plug_pass' | 'base_fail' | 'base_check';
type TProductHistoryType = 'product_pass' | 'product_fail' | 'product_check';
type TForemanHistoryType = 'product_in_progress' | 'product_finished';
type TPlannerHistoryType = 'product_in_progress' | 'product_finished';

export type THistoryMutationContextProps =
  | {
      mode: 'dash';
      row: TApplicationDocDetailRowItem | undefined;
      onChange?: never;
    }
  | {
      mode: 'can_dash';
      row: TApplicationTraceCanDataItem | undefined;
      onChange?: never;
    }
  | {
      mode: 'planner';
      row: TApplicationDocDetailRowItem | undefined;
      onChange?: (value: TPlannerHistoryType) => void;
    }
  | {
      mode: 'upload_doc';
      row?: never;
      onChange?: never;
    }
  | {
      mode: 'wght_report';
      row?: TApplicationTraceWeightingListRowItem | undefined;
      onChange?: never;
    }
  | {
      mode: 'productivity';
      row?: TApplicationTraceProductivityListRowItem | undefined;
      onChange?: never;
    }
  | {
      mode: 'admin_users';
      row: TApplicationUserItem | undefined;
      onChange?: never;
    }
  | {
      mode: 'employees';
      row: TApplicationEmployeeItem | undefined;
      onChange?: never;
    }
  | {
      mode: 'admin_update_bases';
      row: TApplicationBoilItem | undefined;
      onChange?: never;
    }
  | {
      mode: 'conveyors';
      row: TApplicationConveyorItem | undefined;
      onChange?: never;
    }
  | {
      mode: 'laboratory_boils';
      row: TApplicationBoilItem | undefined;
      onChange?: (value: TBoilHistoryType) => void;
    }
  | {
      mode: 'report_boils';
      row: TApplicationBoilItem | undefined;
      onChange?: (value: TBoilHistoryType) => void;
    }
  | {
      mode: 'laboratory_products';
      row: TApplicationDocDetailRowItem | undefined;
      onChange?: (value: TProductHistoryType) => void;
    }
  | {
      mode: 'report_products';
      row: TApplicationDocReportRowItem | undefined;
      onChange?: never;
    }
  | {
      mode: 'foreman';
      row: TApplicationDocDetailRowItem | undefined;
      onChange?: (value: TForemanHistoryType) => void;
    };

export type THistoryMode = Extract<THistoryMutationContextProps, { mode: string }>['mode'];
