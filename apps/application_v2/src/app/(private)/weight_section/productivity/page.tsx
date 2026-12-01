// 'use server';

// import { ProductivityList } from '@/widgets/productivity-list';

// type PageProps = {
//   searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
// };

// export default async function WeightSectionProductivityPage({ searchParams }: PageProps) {
//   return <ProductivityList searchParams={searchParams} />;
// }

import { ProductivityList } from '@/widgets/productivity-list';

export default function WeightSectionProductivityPage() {
  return <ProductivityList />;
}
