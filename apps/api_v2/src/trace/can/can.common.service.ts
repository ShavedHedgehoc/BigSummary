import { Injectable } from '@nestjs/common';
import {
  TApplicationTraceCanDataItem,
  TApplicationTraceCanDataListResponse,
  TDashTraceCanDataItem,
  TDashTraceCanDataListResponse,
  TGetTraceCanDataListInput,
  TTraceCanVolumeListResponse,
} from '@repo/schemas';
import { mssqlPrisma } from '@repo/db-mssql';

const TWO_MINUTES_MS = 1000 * 60 * 2;

@Injectable()
export class TraceCanCommonService {
  async getCanDataList(
    input: TGetTraceCanDataListInput & { includeRecords: true },
  ): Promise<TApplicationTraceCanDataListResponse>;
  async getCanDataList(
    input: TGetTraceCanDataListInput & { includeRecords?: false },
  ): Promise<TDashTraceCanDataListResponse>;
  async getCanDataList(
    input: TGetTraceCanDataListInput & { includeRecords?: boolean },
  ): Promise<TApplicationTraceCanDataListResponse | TDashTraceCanDataListResponse> {
    const { can, states, plants, volumes, transit, includeRecords = false } = input;

    const rawCans = await mssqlPrisma.vw_CanCurrentState.findMany({
      where: {
        ...(can?.trim() && { name: { contains: can.trim() } }),
        ...(volumes?.length && { volume: { in: volumes } }),
        ...(states?.length && { stateId: { in: states } }),
        ...(plants?.length && { plantId: { in: plants } }),
        ...(typeof transit === 'boolean' && { transit }),
      },
      orderBy: {
        orderValue: 'asc',
      },
    });

    if (rawCans.length === 0) {
      return { rows: [], total: 0 };
    }

    const nowTime = Date.now();

    const baseRows: TDashTraceCanDataItem[] = rawCans.map((row) => {
      const isUpdated = row.stateTime
        ? nowTime - new Date(row.stateTime).getTime() < TWO_MINUTES_MS
        : false;

      return {
        id: row.id,
        name: row.name,
        volume: row.volume !== null ? Number(row.volume) : 0,
        baseContain: row.baseContain,
        baseContainMarking: row.baseContainMarking,
        stateValue: row.stateValue,
        state: row.state,
        stateTime: row.stateTime,
        author: row.author,
        isUpdated,
        transit: row.transit !== null ? Boolean(row.transit) : null,
        plant: row.plant,
      };
    });

    if (!includeRecords) {
      return { rows: baseRows, total: baseRows.length };
    }

    const canIds = baseRows.map((row) => row.id);

    const rawRecords = await mssqlPrisma.vw_CanRecordHistory.findMany({
      where: {
        canId: { in: canIds },
      },
      orderBy: [{ canId: 'asc' }, { rn: 'asc' }],
    });

    const recordsByCanId = new Map<number, TApplicationTraceCanDataItem['states']>();
    for (const rec of rawRecords) {
      const list = recordsByCanId.get(rec.canId) ?? [];
      list.push({
        state: rec.state,
        stateValue: rec.stateValue,
        stateTime: rec.stateTime,
        author: rec.author,
        baseContain: rec.baseContain,
        baseContainMarking: rec.baseContainMarking,
      });
      recordsByCanId.set(rec.canId, list);
    }

    const detailedRows: TApplicationTraceCanDataItem[] = baseRows.map((row) => ({
      ...row,
      states: recordsByCanId.get(row.id) ?? [],
    }));

    return { rows: detailedRows, total: detailedRows.length };
  }

  async getCanVolumesList(): Promise<TTraceCanVolumeListResponse> {
    const volumes = await mssqlPrisma.cans.findMany({
      where: {
        CanVolume: { not: null },
      },
      select: {
        CanVolume: true,
      },
      distinct: ['CanVolume'],
      orderBy: {
        CanVolume: 'asc',
      },
    });

    return volumes.map((item) => ({
      volume: Number(item.CanVolume),
    }));
  }
}
