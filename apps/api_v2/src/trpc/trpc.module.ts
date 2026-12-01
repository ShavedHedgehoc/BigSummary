import { Module } from '@nestjs/common';
import { TrpcService } from './trpc.service';
import { TrpcController } from './trpc.controller';
import { EmployeeModule } from '../main/employee/employee.module';
import { ConveyorModule } from '../main/conveyor/conveyor.module';
import { PlantModule } from '../main/plant/plant.module';
import { DocModule } from '../main/doc/doc.module';
import { BoilModule } from '../main/boil/boil.module';
import { TracePlantModule } from '../trace/plant/trace-plant.module';
import { TraceCanStateModule } from '../trace/can-state/can-state.module';
import { TraceCanModule } from '../trace/can/can.module';
import { TraceCanRecordModule } from '../trace/can-record/can-record.module';
import { HealthModule } from '../health/health.module';
import { HistoryModule } from '../main/history/history.module';
import { RecordModule } from '../main/record/record.module';
import { AuthModule } from '../auth/auth.module';
import { HistoryTypeModule } from '../main/history-type/history-type.module';
import { UserModule } from '../main/user/user.module';
import { RoleModule } from '../main/role/role.module';
import { TraceInventoryModule } from '../trace/inventory/inventory.module';
import { TraceBoilModule } from '../trace/boil/boil.module';
import { TraceWeightingModule } from '../trace/weighting/weighting.module';
import { BaseModule } from '../main/base/base.module';
import { OccupationModule } from '../main/occupation/occupation.module';
import { TraceProductivityModule } from 'src/trace/productivity/productivity.module';

@Module({
  imports: [
    AuthModule,
    HealthModule,
    EmployeeModule,
    HistoryModule,
    HistoryTypeModule,
    ConveyorModule,
    OccupationModule,
    PlantModule,
    DocModule,
    BoilModule,
    BaseModule,
    RecordModule,
    RoleModule,
    UserModule,
    TraceBoilModule,
    TracePlantModule,
    TraceCanModule,
    TraceCanStateModule,
    TraceCanRecordModule,
    TraceInventoryModule,
    TraceWeightingModule,
    TraceProductivityModule,
  ],
  providers: [
    {
      provide: 'TRPC_SERVICE',
      useClass: TrpcService,
    },
  ],
  controllers: [TrpcController],
})
export class TrpcModule {}
