import { LoadingSpinner } from "@/shared/ui/loading-spinner";

export default function MarketingLoading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <LoadingSpinner size="lg" />
    </div>
  );
}
