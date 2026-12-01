import { Injectable } from '@nestjs/common';
import { mssqlPrisma, Prisma } from '@repo/db-mssql';
import {
  TApplicationTraceProductivityDetailListInput,
  TApplicationTraceProductivityDetailListResponse,
  TApplicationTraceProductivityDetailListRowItem,
  TApplicationTraceProductivityListInput,
  TApplicationTraceProductivityListResponse,
  TApplicationTraceProductivityListRowItem,
} from '@repo/schemas';
import { IApplicationTraceProductivityService } from '@repo/trpc';

@Injectable()
export class ApplicationTraceProductivityService implements IApplicationTraceProductivityService {
  async getProductivityList(
    input: TApplicationTraceProductivityListInput,
  ): Promise<TApplicationTraceProductivityListResponse> {
    const { startDate, endDate, authorName, plants, limit, page } = input;
    const skip = (page - 1) * limit;

    const trimmedAuthor = authorName?.trim() || undefined;
    const plantFilter = plants?.length ? plants[0] : undefined;

    const rawStartDate = new Date(startDate);
    const rawEndDate = new Date(endDate);
    const startOfDay = new Date(
      Date.UTC(
        rawStartDate.getUTCFullYear(),
        rawStartDate.getUTCMonth(),
        rawStartDate.getUTCDate(),
      ),
    );
    const endOfDay = new Date(
      Date.UTC(rawEndDate.getUTCFullYear(), rawEndDate.getUTCMonth(), rawEndDate.getUTCDate() + 1),
    );

    const nextDayEndDate = new Date(endDate);
    nextDayEndDate.setDate(nextDayEndDate.getDate() + 1);

    const where: Prisma.vw_WeightingDepartmentRawWhereInput = {
      CreateDate: {
        gte: startOfDay,
        lt: endOfDay,
      },
      ...(trimmedAuthor && {
        AuthorName: { contains: trimmedAuthor },
      }),
      ...(plantFilter && {
        PlantAlias: plantFilter,
      }),
    };

    const grouped = await mssqlPrisma.vw_WeightingDepartmentRaw.groupBy({
      by: ['AuthorPK', 'AuthorName'],
      where,
      _count: {
        WeightingsPK: true,
      },
      _sum: {
        Quantity: true,
      },
      _min: {
        CreateDate: true,
      },
      _max: {
        CreateDate: true,
      },
      orderBy: {
        AuthorName: 'asc',
      },
    });

    const total = grouped.length;
    const totalPages = Math.ceil(total / limit);
    const paginatedGroups = grouped.slice(skip, skip + limit);

    const rows: TApplicationTraceProductivityListRowItem[] = paginatedGroups.map((row) => ({
      authorId: row.AuthorPK,
      authorName: row.AuthorName,
      totalRows: row._count.WeightingsPK,
      totalWeight: row._sum.Quantity ?? 0,
      startDate: row._min.CreateDate ?? null,
      endDate: row._max.CreateDate ?? null,
    }));

    return {
      rows,
      total,
      totalPages,
    };
  }

  async getProductivityDetailList(
    input: TApplicationTraceProductivityDetailListInput,
  ): Promise<TApplicationTraceProductivityDetailListResponse> {
    const { startDate, endDate, authorId, limit, page } = input;
    const skip = limit * (page - 1);

    const rawStartDate = new Date(startDate);
    const rawEndDate = new Date(endDate);
    const startOfDay = new Date(
      Date.UTC(
        rawStartDate.getUTCFullYear(),
        rawStartDate.getUTCMonth(),
        rawStartDate.getUTCDate(),
      ),
    );
    const endOfDay = new Date(
      Date.UTC(rawEndDate.getUTCFullYear(), rawEndDate.getUTCMonth(), rawEndDate.getUTCDate() + 1),
    );

    const nextDayEndDate = new Date(endDate);
    nextDayEndDate.setDate(nextDayEndDate.getDate() + 1);

    const where: Prisma.vw_WeightingDepartmentDetailWhereInput = {
      AuthorPK: authorId,
      CreateDate: {
        gte: startOfDay,
        lt: endOfDay,
      },
    };

    const [total, rawRows] = await Promise.all([
      mssqlPrisma.vw_WeightingDepartmentDetail.count({
        where,
      }),
      mssqlPrisma.vw_WeightingDepartmentDetail.findMany({
        where,
        orderBy: [{ CreateDate: 'asc' }, { WeightingsPK: 'asc' }],
        skip,
        take: limit,
      }),
    ]);

    const totalPages = Math.ceil(total / limit);

    const rows: TApplicationTraceProductivityDetailListRowItem[] = rawRows.map((row) => ({
      id: row.WeightingsPK,
      date: row.CreateDate ?? null,
      batchName: row.BatchName,
      productId: row.ProductId,
      productName: row.ProductName,
      lotName: row.LotName,
      quantity: row.Quantity,
    }));

    return {
      rows,
      total,
      totalPages,
    };
  }
}
