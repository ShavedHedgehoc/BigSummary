import { forwardRef, Inject, Injectable } from '@nestjs/common';
import {
  IBoilListFilter,
  TApplicationBoilListResponse,
  TApplicationBoilReportListResponse,
  TGetApplicationLabBoilListInput,
  TGetBoilListInput,
} from '@repo/schemas';
import { IApplicationBoilService } from '@repo/trpc';
import { BoilCommonService } from './boil.common.service';

@Injectable()
export class ApplicationBoilService implements IApplicationBoilService {
  constructor(
    @Inject(forwardRef(() => BoilCommonService))
    private boilCommonService: BoilCommonService,
  ) {}

  async getBoilList(input: TGetApplicationLabBoilListInput): Promise<TApplicationBoilListResponse> {
    const { baseCode, boil, marking, boilAsc, states, plants, isOnlyEmptyMarking, limit, page } =
      input;
    const numericStates = states ? states.map(Number).filter((val) => !isNaN(val)) : [];
    const numericPlants = plants ? plants.map(Number).filter((val) => !isNaN(val)) : [];
    const filter: IBoilListFilter = {
      baseCode,
      boil,
      marking,
      isOnlyEmptyMarking,
      haveRecord: false,
      boilAsc,
      states: numericStates,
      plants: numericPlants,
    };
    const coersedInput: TGetBoilListInput = {
      filter,
      limit,
      page,
    };
    const result = await this.boilCommonService.getBoilList({
      ...coersedInput,
      includeHistories: true,
    });
    return result;
  }

  async getBoilReportList(
    input: TGetApplicationLabBoilListInput,
  ): Promise<TApplicationBoilReportListResponse> {
    const { baseCode, boil, marking, boilAsc, states, plants, isOnlyEmptyMarking, limit, page } =
      input;
    const numericStates = states ? states.map(Number).filter((val) => !isNaN(val)) : [];
    const numericPlants = plants ? plants.map(Number).filter((val) => !isNaN(val)) : [];
    const filter: IBoilListFilter = {
      baseCode,
      boil,
      marking,
      isOnlyEmptyMarking,
      haveRecord: false,
      boilAsc,
      states: numericStates,
      plants: numericPlants,
    };
    const coersedInput: TGetBoilListInput = {
      filter,
      limit,
      page,
    };
    const result = await this.boilCommonService.getBoilList({
      ...coersedInput,
      includeHistories: true,
    });
    const { rows, total, totalPages } = result;

    // 2. Вычисляем 3 временные метки из уже загруженного массива row.histories
    const reportRows = rows.map((row) => {
      let firstBaseCheckTime: Date | null = null;
      let lastBaseCheckTime: Date | null = null;
      let lastPlugPassTime: Date | null = null;

      for (const h of row.histories) {
        // Подставьте ваши точные значения h.value (например, 'base_check' / 'plug_pass')
        if (h.value === 'base_check') {
          if (!firstBaseCheckTime || h.createdAt < firstBaseCheckTime) {
            firstBaseCheckTime = h.createdAt;
          }
          if (!lastBaseCheckTime || h.createdAt > lastBaseCheckTime) {
            lastBaseCheckTime = h.createdAt;
          }
        }

        if (h.value === 'plug_pass') {
          if (!lastPlugPassTime || h.createdAt > lastPlugPassTime) {
            lastPlugPassTime = h.createdAt;
          }
        }
      }

      return {
        ...row,
        firstBaseCheckTime,
        lastBaseCheckTime,
        lastPlugPassTime,
      };
    });

    return {
      rows: reportRows,
      total,
      totalPages,
    };
  }
}
