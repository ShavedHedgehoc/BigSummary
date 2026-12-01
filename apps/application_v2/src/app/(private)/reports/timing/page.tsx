// 'use server';

// import { ReportProductList } from '@/widgets/report-product-list';

// type PageProps = {
//   searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
// };
// export default async function ReportTimingPage({ searchParams }: PageProps) {
//   return <ReportProductList searchParams={searchParams} />;
// }

import { ReportProductList } from '@/widgets/report-product-list';

export default function ReportTimingPage() {
  return <ReportProductList />;
}
