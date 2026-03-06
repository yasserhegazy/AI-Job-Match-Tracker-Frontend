import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/shared/ui/card";
import { Sparkles } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <Card className="max-w-lg text-center">
        <CardHeader>
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10">
            <Sparkles className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-2xl">Welcome to JobMatchAI</CardTitle>
          <CardDescription>
            Your career intelligence dashboard is coming soon. In the next sprint, you&apos;ll be able to upload
            your resume, track jobs, and get AI-powered match scores.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted">Sprint 2 will bring the full dashboard experience.</p>
        </CardContent>
      </Card>
    </div>
  );
}
