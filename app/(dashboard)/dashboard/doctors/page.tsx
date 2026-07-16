import { UserRound, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DoctorsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Doctors</h2>
          <p className="text-sm text-gray-500 mt-0.5">Manage your clinic's medical staff</p>
        </div>
        <Button className="bg-teal-600 hover:bg-teal-700 text-white gap-2">
          <UserPlus className="w-4 h-4" />
          Add Doctor
        </Button>
      </div>
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base text-gray-700">Medical Staff</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <UserRound className="w-12 h-12 text-teal-200 mb-3" />
            <p className="text-gray-500 font-medium">No doctors added yet</p>
            <p className="text-sm text-gray-400 mt-1">Add your clinic doctors to start scheduling appointments</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
