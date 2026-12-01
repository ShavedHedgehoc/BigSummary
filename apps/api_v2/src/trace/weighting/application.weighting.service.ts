import {
  Injectable,
  // Logger
} from '@nestjs/common';
import { mssqlPrisma, Prisma } from '@repo/db-mssql';
import {
  TApplicationDeleteTraceWeightingInput,
  TApplicationDeleteTraceWeightingResponse,
  TApplicationTraceWeightingDetailItem,
  TApplicationTraceWeightingDetailListInput,
  TApplicationTraceWeightingDetailListResponse,
  TApplicationTraceWeightingListInput,
  TApplicationTraceWeightingListResponse,
  TApplicationTraceWeightingListRowItem,
} from '@repo/schemas';
import { IApplicationTraceWeightingService } from '@repo/trpc';
import { TRPCError } from '@trpc/server';

const WeightingWithContainerCounts = {
  Containers: {
    select: {
      ContainerPK: true,
      _count: {
        select: {
          Weightings: true,
          Loads: true,
        },
      },
    },
  },
} satisfies Prisma.WeightingsInclude;

@Injectable()
export class ApplicationTraceWeightingService implements IApplicationTraceWeightingService {
  //   private readonly logger = new Logger(ApplicationTraceWeightingService.name);

  async deleteWeighting(
    input: TApplicationDeleteTraceWeightingInput,
  ): Promise<TApplicationDeleteTraceWeightingResponse> {
    try {
      return await mssqlPrisma.$transaction(async (tx) => {
        const weighting = await tx.weightings.findUnique({
          where: { WeightingsPK: input.id },
          include: WeightingWithContainerCounts,
        });

        if (!weighting) {
          throw new TRPCError({
            code: 'NOT_FOUND',
            message: 'Строка для удаления не найдена',
          });
        }

        const container = weighting.Containers;

        if (container._count.Loads > 0) {
          throw new TRPCError({
            code: 'BAD_REQUEST',
            message: 'Удаление невозможно: контейнер уже загружен в аппарат!',
          });
        }

        await tx.weightings.delete({
          where: { WeightingsPK: input.id },
        });

        if (container._count.Weightings === 1) {
          await tx.containers.delete({
            where: { ContainerPK: container.ContainerPK },
          });
        }

        return { success: true, id: input.id };
      });
    } catch (error) {
      if (error instanceof TRPCError) {
        throw error;
      }

      //   this.logger.error(
      //     `Ошибка при удалении взвешивания ID ${input.id}`,
      //     error instanceof Error ? error.stack : String(error),
      //   );

      throw new TRPCError({
        code: 'INTERNAL_SERVER_ERROR',
        message: 'Неизвестная ошибка!',
      });
    }
  }

  async getWeightingList(
    input: TApplicationTraceWeightingListInput,
  ): Promise<TApplicationTraceWeightingListResponse> {
    const { batchDate, batchName, productId, plants, compare, excludeProductIds } = input;

    const normalizedExcludeIds = excludeProductIds?.length
      ? Array.from(new Set(excludeProductIds.map((id) => id.trim()).filter(Boolean)))
      : [];

    const rawDate = new Date(batchDate);
    const startOfDay = new Date(
      Date.UTC(rawDate.getUTCFullYear(), rawDate.getUTCMonth(), rawDate.getUTCDate()),
    );
    const endOfDay = new Date(
      Date.UTC(rawDate.getUTCFullYear(), rawDate.getUTCMonth(), rawDate.getUTCDate() + 1),
    );

    const andConditions: Prisma.vw_FinalBatchStatusWhereInput[] = [
      { BatchDate: { gte: startOfDay, lt: endOfDay } },
    ];

    if (batchName) {
      andConditions.push({ BatchName: { contains: batchName } });
    }
    if (plants?.length) {
      andConditions.push({ Plant: { in: plants } });
    }
    if (productId) {
      andConditions.push({ ProductId: { contains: productId } });
    }
    if (normalizedExcludeIds.length > 0) {
      andConditions.push({
        ProductId: { notIn: normalizedExcludeIds },
      });
    }
    if (compare) {
      andConditions.push({
        ProblemStatus: { in: ['WEIGHT_MISMATCH', 'BOTH_MISMATCH'] },
      });
    }

    const [viewRows, allPlants, allProducts] = await Promise.all([
      mssqlPrisma.vw_FinalBatchStatus.findMany({
        where: { AND: andConditions },
      }),
      mssqlPrisma.plants.findMany({
        select: { PlantAlias: true, PlantName: true },
      }),
      mssqlPrisma.products.findMany({
        select: { ProductId: true, ProductName: true },
      }),
    ]);

    const plantMap = new Map(allPlants.map((p) => [p.PlantAlias, p.PlantName]));
    const productMap = new Map(allProducts.map((p) => [p.ProductId.trim(), p.ProductName ?? '']));

    const rows: TApplicationTraceWeightingListRowItem[] = viewRows.map((v) => {
      const trimmedProductId = v.ProductId.trim();
      const rawMaterialName = productMap.get(trimmedProductId) || v.ProductName || '';

      return {
        batchId: v.BatchPK,
        batchName: v.BatchName,
        plantName: v.Plant ? (plantMap.get(v.Plant) ?? null) : null,
        batchDate: v.BatchDate ?? null,
        productId: v.ProductId,
        productName: rawMaterialName,
        planQuantity: Number(v.TotalPlanned ?? 0),
        factQuantity: Number(v.TotalWeighting ?? 0),
        batchYear: v.BatchYear ?? 0,
        batchMonth: v.BatchMonth ?? '',
        batchNumber: v.BatchNumber ?? 0,
      };
    });

    rows.sort(
      (a, b) =>
        a.productName.localeCompare(b.productName, 'ru') ||
        a.batchYear - b.batchYear ||
        a.batchMonth.localeCompare(b.batchMonth) ||
        a.batchNumber - b.batchNumber,
    );

    return {
      rows,
      total: rows.length,
      totalPages: rows.length > 0 ? 1 : 0,
    };
  }

  async getWeightingDetailList(
    input: TApplicationTraceWeightingDetailListInput,
  ): Promise<TApplicationTraceWeightingDetailListResponse> {
    const { batchId, productId } = input;

    const rawRows = await mssqlPrisma.vw_WeightingDetails.findMany({
      where: {
        BatchId: batchId,
        ProductId: productId.trim(),
      },
      orderBy: [{ WeightingDate: 'asc' }, { WeightingId: 'asc' }],
    });

    const rows: TApplicationTraceWeightingDetailItem[] = rawRows.map((row) => ({
      weightingId: row.WeightingId,
      batchId: row.BatchId,
      containerId: row.ContainerId,
      productId: row.ProductId,
      productName: row.ProductName ?? '',
      lotName: row.LotName ?? null,
      quantity: row.Quantity,
      authorName: row.AuthorName ?? null,
      weightingDate: row.WeightingDate ?? null,
      containerRecordsCount: row.ContainerRecordsCount,
      loadingDate: row.LoadingDate ?? null,
    }));

    return {
      rows,
      total: rows.length,
    };
  }
}
