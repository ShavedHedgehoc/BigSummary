// 'use server';

// import { UserList } from '@/widgets/user-list';

// type PageProps = {
//   searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
// };

// export default async function AdminUserListPage({ searchParams }: PageProps) {
//   return <UserList searchParams={searchParams} />;
// }

import { UserList } from '@/widgets/user-list';

export default function AdminUserListPage() {
  return <UserList />;
}
