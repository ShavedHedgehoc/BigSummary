// import { recordReportListParamsCache } from '@/entities/record';
// import ReportProductListView from './report-product-list-view';

// type ReportProductListProps = {
//   searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
// };
// export async function ReportProductList({ searchParams }: ReportProductListProps) {
//   await recordReportListParamsCache.parse(searchParams);
//   return <ReportProductListView />;
// }

import ReportProductListView from './report-product-list-view';

export function ReportProductList() {
  return <ReportProductListView />;
}
