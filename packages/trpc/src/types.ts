import type {
  TRegisteredUser,
  TGetWorkstationEmployeeByBarcodeInput,
  TWorkstationEmployeeByBarcodeOutput,
  TGetWorkstationConveyorByBarcodeInput,
  TWorkstationConveyorByBarcodeOutput,
  TGetPlantByValueInput,
  TPlantByValueOutput,
  TDocDetailResponse,
  TGetDashDocRowInput,
  TRecordDetailResponse,
  TGetDashDocDataCurentInput,
  TGetDashDocDataCurentAppInput,
  TGetBoilListInput,
  TBoilListResponse,
  TTracePlantListResponse,
  TTraceCanStateListResponse,
  TGetDashTraceCanDataListInput,
  TDashTraceCanDataListResponse,
  TDashTraceCanVolumeListResponse,
  TDashTraceCanRecordListResponse,
  TGetDashTraceCanRecordListInput,
  THealthCheckOutput,
  TGetWorkstationHistoryListInput,
  TWorkstationHistoryListResponse,
  TWorkstationRelatedRecordListInput,
  TWorkstationRelatedRecordListResponse,
  TCreateHistoryInput,
  TCreateHistoryResponse,
  TLoginInput,
  TLoginResponse,
  TRegisterInput,
  TGetApplicationDocListInput,
  TApplicationDocListResponse,
  TApplicationPlantListResponse,
  TApplicationDeleteDocInput,
  TApplicationDeleteDocResponse,
  TApplicationUploadDocInput,
  TApplicationUploadDocResponse,
  TApplicationDocStatsResponse,
  TApplicationGetDocStatsInput,
  TApplicationGetDocDetailInput,
  TApplicationDocDetailResponse,
  TApplicationDeleteDocRowResponse,
  TApplicationDeleteDocRowInput,
  TApplicationHistoryTypeListResponse,
  TApplicationDeleteHistoryInput,
  TApplicationDeleteHistoryResponse,
  TApplicationUpdateDocRowResponse,
  TApplicationUpdateDocRowInput,
  TGetApplicationLabBoilListInput,
  TApplicationBoilListResponse,
  TApplicationGetCurrentDocInput,
  TApplicationRoleListResponse,
  TApplicationUserListResponse,
  TGetApplicationUserListInput,
  TApplicationUpdateUserInput,
  TApplicationUpdateUserResponse,
  TApplicationChangeUserAccessInput,
  TApplicationChangeUserAccessResponse,
  TApplicationResetUserPasswordInput,
  TApplicationResetUserPasswordResponse,
  TApplicationChangeUserPasswordResponse,
  TApplicationChangeUserPasswordInput,
  TApplicationDeleteUserInput,
  TApplicationDeleteUserResponse,
  TApplicationUpdateUserRolesInput,
  TApplicationUpdateUserRolesResponse,
  TGetApplicationConveyorListInput,
  TApplicationConveyorListResponse,
  TApplicationUpdateConveyorInput,
  TApplicationDeleteConveyorInput,
  TApplicationUpdateConveyorResponse,
  TApplicationDeleteConveyorResponse,
  TGetApplicationTraceCanDataListInput,
  TApplicationTraceCanDataListResponse,
  TApplicationTraceCanVolumeListResponse,
  TApplicationTraceCanLocationDataListResponse,
  TApplicationGetTraceInventoryListInput,
  TApplicationTraceInventoryListResponse,
  TApplicationGetTraceInventoryDetailInput,
  TApplicationTraceInventoryDetailResponse,
  TApplicationDeleteTraceInventoryResponse,
  TApplicationDeleteTraceInventoryInput,
  TApplicationUploadTraceBoilInput,
  TApplicationUploadTraceBoilResponse,
  TApplicationDeleteTraceWeightingInput,
  TApplicationDeleteTraceWeightingResponse,
  TApplicationTraceWeightingListInput,
  TApplicationTraceWeightingListResponse,
  TApplicationUpdateBaseInput,
  TApplicationUpdateBaseResponse,
  TApplicationOccupationListResponse,
  TGetApplicationEmployeeListInput,
  TApplicationEmployeeListResponse,
  TApplicationUpdateEmployeeInput,
  TApplicationUpdateEmployeeResponse,
  TApplicationDeleteEmployeeInput,
  TApplicationDeleteEmployeeResponse,
  TApplicationCreateEmployeeInput,
  TApplicationCreateEmployeeResponse,
  TApplicationTraceProductivityListInput,
  TApplicationTraceProductivityListResponse,
  TApplicationTraceProductivityDetailListInput,
  TApplicationTraceProductivityDetailListResponse,
  TApplicationTraceWeightingDetailListResponse,
  TApplicationTraceWeightingDetailListInput,
  TApplicationBoilReportListResponse,
  TApplicationGetDocReportInput,
  TApplicationDocReportResponse,
  TMobileLoginTrpcResponse,
} from '@repo/schemas';

export interface IHealthService {
  check: () => Promise<THealthCheckOutput | null>;
}

export interface IAuthService {
  login: (input: TLoginInput) => Promise<TLoginResponse>;
  register: (input: TRegisterInput) => Promise<TLoginResponse>;
  me: (userId: number) => Promise<TLoginResponse['user']>;
  logout: (refreshToken: string) => Promise<{ success: boolean }>;
  refresh: (refreshToken: string) => Promise<TLoginResponse>;
}

export interface IMobileAuthService {
  login: (input: TLoginInput) => Promise<TMobileLoginTrpcResponse>;
  // register: (input: TRegisterInput) => Promise<TLoginResponse>;
  me: (userId: number) => Promise<TLoginResponse['user']>;
  // logout: (refreshToken: string) => Promise<{ success: boolean }>;
  // refresh: (refreshToken: string) => Promise<TLoginResponse>;
}
// workstation
export interface IWorkstationEmployeeService {
  getEmployeeByBarcode: (
    input: TGetWorkstationEmployeeByBarcodeInput,
  ) => Promise<TWorkstationEmployeeByBarcodeOutput | null>;
}

export interface IWorkstationConveyorService {
  getConveyorByBarcode: (
    input: TGetWorkstationConveyorByBarcodeInput,
  ) => Promise<TWorkstationConveyorByBarcodeOutput | null>;
}

export interface IWorkstationPlantService {
  getPlantByValue: (input: TGetPlantByValueInput) => Promise<TPlantByValueOutput | null>;
}
export interface IWorkstationHistoryService {
  getLastEmployeeHistoriesByPlantId: (
    input: TGetWorkstationHistoryListInput,
  ) => Promise<TWorkstationHistoryListResponse | null>;
  createHistory: (input: TCreateHistoryInput) => Promise<TCreateHistoryResponse | null>;
}

export interface IWorkstationRecordService {
  getRelatedRecords: (
    input: TWorkstationRelatedRecordListInput,
  ) => Promise<TWorkstationRelatedRecordListResponse | null>;
}

// dash
export interface IDashPlantService {
  getPlantByValue: (input: TGetPlantByValueInput) => Promise<TPlantByValueOutput | null>;
}

export interface IDashTracePlantService {
  getAllPlants: () => Promise<TTracePlantListResponse | null>;
}

export interface IDashBoilService {
  getBoilList: (input: TGetBoilListInput) => Promise<TBoilListResponse | null>;
}

export interface IDashDocService {
  getDocDataCurrent: (input: TGetDashDocDataCurentInput) => Promise<TDocDetailResponse | null>;
  getDocDataCurrentApp: (
    input: TGetDashDocDataCurentAppInput,
  ) => Promise<TDocDetailResponse | null>;
  getDocRecord: (input: TGetDashDocRowInput) => Promise<TRecordDetailResponse | null>;
}

export interface IDashTraceCanStateService {
  getAllCanStates: () => Promise<TTraceCanStateListResponse | null>;
}

export interface IDashTraceCanRecordService {
  getLastCanRecordListByCanId: (
    input: TGetDashTraceCanRecordListInput,
  ) => Promise<TDashTraceCanRecordListResponse | null>;
}

export interface IDashTraceCanService {
  getCanVolumesList: () => Promise<TDashTraceCanVolumeListResponse | null>;
  getCanDataList: (
    input: TGetDashTraceCanDataListInput,
  ) => Promise<TDashTraceCanDataListResponse | null>;
}

// application

export interface IApplicationTraceBoilService {
  uploadTraceBoils: (
    input: TApplicationUploadTraceBoilInput,
  ) => Promise<TApplicationUploadTraceBoilResponse>;
}

export interface IApplicationTraceCanStateService {
  getAllCanStates: () => Promise<TTraceCanStateListResponse | null>;
}

export interface IApplicationTraceInventoryService {
  getInventoryList: (
    input: TApplicationGetTraceInventoryListInput,
  ) => Promise<TApplicationTraceInventoryListResponse | null>;
  getInventoryDetail: (
    input: TApplicationGetTraceInventoryDetailInput,
  ) => Promise<TApplicationTraceInventoryDetailResponse | null>;
  deleteInventory: (
    input: TApplicationDeleteTraceInventoryInput,
  ) => Promise<TApplicationDeleteTraceInventoryResponse>;
}

export interface IApplicationTraceProductivityService {
  getProductivityList: (
    input: TApplicationTraceProductivityListInput,
  ) => Promise<TApplicationTraceProductivityListResponse | null>;
  getProductivityDetailList: (
    input: TApplicationTraceProductivityDetailListInput,
  ) => Promise<TApplicationTraceProductivityDetailListResponse | null>;
}

export interface IApplicationTraceCanService {
  getCanVolumesList: () => Promise<TApplicationTraceCanVolumeListResponse | null>;
  getCanDataList: (
    input: TGetApplicationTraceCanDataListInput,
  ) => Promise<TApplicationTraceCanDataListResponse | null>;
  getCanLocationDataList: () => Promise<TApplicationTraceCanLocationDataListResponse | null>;
}

export interface IApplicationTracePlantService {
  getAllPlants: () => Promise<TTracePlantListResponse | null>;
}

export interface IApplicationTraceWeightingService {
  getWeightingList: (
    input: TApplicationTraceWeightingListInput,
  ) => Promise<TApplicationTraceWeightingListResponse | null>;
  getWeightingDetailList: (
    input: TApplicationTraceWeightingDetailListInput,
  ) => Promise<TApplicationTraceWeightingDetailListResponse | null>;

  deleteWeighting: (
    input: TApplicationDeleteTraceWeightingInput,
  ) => Promise<TApplicationDeleteTraceWeightingResponse>;
}

export interface IApplicationBaseService {
  bulkUpdateBases: (input: TApplicationUpdateBaseInput) => Promise<TApplicationUpdateBaseResponse>;
}

export interface IApplicationBoilService {
  getBoilList: (
    input: TGetApplicationLabBoilListInput,
  ) => Promise<TApplicationBoilListResponse | null>;
  getBoilReportList: (
    input: TGetApplicationLabBoilListInput,
  ) => Promise<TApplicationBoilReportListResponse | null>;
}

export interface IApplicationConveyorService {
  getConveyorList: (
    input: TGetApplicationConveyorListInput,
  ) => Promise<TApplicationConveyorListResponse | null>;
  updateConveyor: (
    input: TApplicationUpdateConveyorInput,
  ) => Promise<TApplicationUpdateConveyorResponse>;
  deleteConveyor: (
    input: TApplicationDeleteConveyorInput,
  ) => Promise<TApplicationDeleteConveyorResponse>;
}

export interface IApplicationDocService {
  getDocList: (input: TGetApplicationDocListInput) => Promise<TApplicationDocListResponse | null>;
  getDocReport: (
    input: TApplicationGetDocReportInput,
  ) => Promise<TApplicationDocReportResponse | null>;
  deleteDoc: (input: TApplicationDeleteDocInput) => Promise<TApplicationDeleteDocResponse>;
  deleteDocRow: (input: TApplicationDeleteDocRowInput) => Promise<TApplicationDeleteDocRowResponse>;
  updateDocRow: (input: TApplicationUpdateDocRowInput) => Promise<TApplicationUpdateDocRowResponse>;
  uploadData: (input: TApplicationUploadDocInput) => Promise<TApplicationUploadDocResponse>;
  getStats: (input: TApplicationGetDocStatsInput) => Promise<TApplicationDocStatsResponse | null>;
  getDetails: (
    input: TApplicationGetDocDetailInput,
  ) => Promise<TApplicationDocDetailResponse | null>;
  getCurrentDoc: (
    input: TApplicationGetCurrentDocInput,
  ) => Promise<TApplicationDocDetailResponse | null>;
}

export interface IApplicationOccupationService {
  getOccupationList: () => Promise<TApplicationOccupationListResponse | null>;
}

export interface IApplicationPlantService {
  getPlantList: () => Promise<TApplicationPlantListResponse | null>;
}

export interface IApplicationHistoryTypeService {
  getAllHistoryTypeList: () => Promise<TApplicationHistoryTypeListResponse | null>;
  getProductHistoryTypeList: () => Promise<TApplicationHistoryTypeListResponse | null>;
  getBoilHistoryTypeList: () => Promise<TApplicationHistoryTypeListResponse | null>;
}

export interface IApplicationHistoryService {
  createHistory: (input: TCreateHistoryInput) => Promise<TCreateHistoryResponse | null>;
  directCreateHistory: (input: TCreateHistoryInput) => Promise<TCreateHistoryResponse | null>;
  deleteHistory: (
    input: TApplicationDeleteHistoryInput,
  ) => Promise<TApplicationDeleteHistoryResponse>;
}

export interface IApplicationRoleService {
  getRoleList: () => Promise<TApplicationRoleListResponse | null>;
}

export interface IApplicationUserService {
  getUserList: (
    input: TGetApplicationUserListInput,
  ) => Promise<TApplicationUserListResponse | null>;
  updateUser: (input: TApplicationUpdateUserInput) => Promise<TApplicationUpdateUserResponse>;
  changeUserAccess: (
    input: TApplicationChangeUserAccessInput,
  ) => Promise<TApplicationChangeUserAccessResponse>;
  resetUserPassword: (
    input: TApplicationResetUserPasswordInput,
  ) => Promise<TApplicationResetUserPasswordResponse>;
  changeUserPassword: (
    input: TApplicationChangeUserPasswordInput,
  ) => Promise<TApplicationChangeUserPasswordResponse>;
  deleteUser: (input: TApplicationDeleteUserInput) => Promise<TApplicationDeleteUserResponse>;
  updateUserRoles: (
    input: TApplicationUpdateUserRolesInput,
  ) => Promise<TApplicationUpdateUserRolesResponse>;
}
export interface IApplicationEmployeeService {
  getEmployeeList: (
    input: TGetApplicationEmployeeListInput,
  ) => Promise<TApplicationEmployeeListResponse | null>;
  updateEmployee: (
    input: TApplicationUpdateEmployeeInput,
  ) => Promise<TApplicationUpdateEmployeeResponse>;
  createEmployee: (
    input: TApplicationCreateEmployeeInput,
  ) => Promise<TApplicationCreateEmployeeResponse>;
  deleteEmployee: (
    input: TApplicationDeleteEmployeeInput,
  ) => Promise<TApplicationDeleteEmployeeResponse>;
}

export interface ITrpcContext {
  applicationTraceBoilService: IApplicationTraceBoilService;
  applicationTraceInventoryService: IApplicationTraceInventoryService;
  applicationTraceCanStateService: IApplicationTraceCanStateService;
  applicationTraceCanService: IApplicationTraceCanService;
  applicationTracePlantService: IApplicationTracePlantService;
  applicationTraceProductivityService: IApplicationTraceProductivityService;
  applicationTraceWeightingService: IApplicationTraceWeightingService;
  applicationBaseService: IApplicationBaseService;
  applicationBoilService: IApplicationBoilService;
  applicationConveyorService: IApplicationConveyorService;
  applicationDocService: IApplicationDocService;
  applicationOccupationService: IApplicationOccupationService;
  applicationPlantService: IApplicationPlantService;
  applicationHistoryService: IApplicationHistoryService;
  applicationHistoryTypeService: IApplicationHistoryTypeService;
  applicationRoleService: IApplicationRoleService;
  applicationUserService: IApplicationUserService;
  applicationEmployeeService: IApplicationEmployeeService;
  workstationEmployeeService: IWorkstationEmployeeService;
  workstationConveyorService: IWorkstationConveyorService;
  dashPlantService: IDashPlantService;
  workstationPlantService: IDashPlantService;
  workstationHistoryService: IWorkstationHistoryService;
  workstationRecordService: IWorkstationRecordService;
  dashTracePlantService: IDashTracePlantService;
  dashTraceCanService: IDashTraceCanService;
  dashTraceCanStateService: IDashTraceCanStateService;
  dashTraceCanRecordService: IDashTraceCanRecordService;
  dashDocService: IDashDocService;
  dashBoilService: IDashBoilService;
  healthService: IHealthService;
  authService: IAuthService;
  mobileAuthService: IMobileAuthService;
  res: any;
  req: any;
  user: TRegisteredUser | null;
}
