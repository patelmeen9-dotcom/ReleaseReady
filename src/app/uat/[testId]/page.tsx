import { notFound } from "next/navigation";
import { UatCaseDetail } from "@/components/uat-case-detail";
import { uatCases } from "@/lib/mock-data";

export default async function UatDetailPage({ params }: { params: Promise<{ testId: string }> }) {
  const { testId } = await params;
  if (!uatCases.some((testCase) => testCase.id === testId)) notFound();
  return <UatCaseDetail testId={testId} />;
}