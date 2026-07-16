import { CalendarDays } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CalendarPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-800">Calendar</h2>
        <p className="text-sm text-gray-500 mt-0.5">View appointments in calendar format</p>
      </div>
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base text-gray-700">Monthly View</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <CalendarDays className="w-12 h-12 text-teal-200 mb-3" />
            <p className="text-gray-500 font-medium">Calendar coming soon</p>
            <p className="text-sm text-gray-400 mt-1">Full calendar view will be available in the next update</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
