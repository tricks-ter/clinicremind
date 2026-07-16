import { Calendar, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function AppointmentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Appointments</h2>
          <p className="text-sm text-gray-500 mt-0.5">Manage all patient appointments</p>
        </div>
        <Button className="bg-teal-600 hover:bg-teal-700 text-white gap-2">
          <Plus className="w-4 h-4" />
          New Appointment
        </Button>
      </div>
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base text-gray-700">All Appointments</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Calendar className="w-12 h-12 text-teal-200 mb-3" />
            <p className="text-gray-500 font-medium">No appointments yet</p>
            <p className="text-sm text-gray-400 mt-1">Create your first appointment to get started</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
