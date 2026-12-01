// import { boilListParamsCache } from '@/entities/boil';
// import ReportBoilListView from './report-boil-list-view';

// type ReportBoilListProps = {
//   searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
// };
// export async function ReportBoilList({ searchParams }: ReportBoilListProps) {
//   await boilListParamsCache.parse(searchParams);
//   return <ReportBoilListView />;
// }

import ReportBoilListView from './report-boil-list-view';

export function ReportBoilList() {
  return <ReportBoilListView />;
}
