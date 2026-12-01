import { Module } from '@nestjs/common';
import { ApplicationTraceProductivityService } from './application.productivity.service';

@Module({
  providers: [ApplicationTraceProductivityService],
  exports: [ApplicationTraceProductivityService],
})
export class TraceProductivityModule {}
