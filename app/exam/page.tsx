import { Suspense } from 'react';
import { HousingWorkspace } from '@/components/housing/workspace';

export default function ExamPage() {
  return <Suspense fallback={<p role="status" className="p-6">Открываем список жилья…</p>}>
    <HousingWorkspace />
  </Suspense>;
}
