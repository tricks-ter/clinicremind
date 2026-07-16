"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { UserRound, Plus, Pencil, UserX, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { DoctorModal, type DoctorFormData } from "./DoctorModal";

type DoctorItem = DoctorFormData & { id: string; isActive: boolean };

function DoctorCardSkeleton() {
  return (
    <Card className="border-0 shadow-sm">
      <CardContent className="p-5">
        <div className="flex items-center gap-4">
          <Skeleton className="w-12 h-12 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-5 w-40" />
            <Skeleton className="h-4 w-28" />
            <Skeleton className="h-4 w-36" />
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-9 w-16 rounded-lg" />
            <Skeleton className="h-9 w-24 rounded-lg" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function EmptyDoctors({ onAdd }: { onAdd: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-20 h-20 bg-teal-50 rounded-full flex items-center justify-center mb-4">
        <Users className="w-10 h-10 text-teal-300" />
      </div>
      <h3 className="text-base font-semibold text-gray-700 mb-1">
        No Doctors Added Yet
      </h3>
      <p className="text-sm text-gray-400 mb-5">
        কোনো ডাক্তার যোগ করা হয়নি। প্রথম ডাক্তার যোগ করুন।
      </p>
      <Button
        onClick={onAdd}
        className="bg-teal-600 hover:bg-teal-700 text-white gap-2 min-h-[44px]"
      >
        <Plus className="w-4 h-4" />
        Add First Doctor
      </Button>
    </div>
  );
}

export function DoctorsTab() {
  const [loading, setLoading] = useState(true);
  const [doctors, setDoctors] = useState<DoctorItem[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState<DoctorItem | null>(null);

  useEffect(() => {
    fetchDoctors();
  }, []);

  async function fetchDoctors() {
    try {
      const res = await fetch("/api/doctors");
      if (res.ok) {
        const data = await res.json();
        setDoctors(data);
      }
    } catch {
      toast.error("Failed to load doctors");
    } finally {
      setLoading(false);
    }
  }

  function handleOpenAdd() {
    setEditingDoctor(null);
    setModalOpen(true);
  }

  function handleOpenEdit(doctor: DoctorItem) {
    setEditingDoctor(doctor);
    setModalOpen(true);
  }

  function handleDoctorSaved(saved: DoctorItem) {
    setDoctors((prev) => {
      const idx = prev.findIndex((d) => d.id === saved.id);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = saved;
        return next;
      }
      return [...prev, saved];
    });
  }

  async function handleDeactivate(doctor: DoctorItem) {
    try {
      const res = await fetch(`/api/doctors/${doctor.id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error();
      setDoctors((prev) =>
        prev.map((d) => (d.id === doctor.id ? { ...d, isActive: false } : d))
      );
      toast.success(`${doctor.name} deactivated`);
    } catch {
      toast.error("Failed to deactivate doctor");
    }
  }

  async function handleReactivate(doctor: DoctorItem) {
    try {
      const res = await fetch(`/api/doctors/${doctor.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...doctor, isActive: true }),
      });
      if (!res.ok) throw new Error();
      setDoctors((prev) =>
        prev.map((d) => (d.id === doctor.id ? { ...d, isActive: true } : d))
      );
      toast.success(`${doctor.name} reactivated`);
    } catch {
      toast.error("Failed to reactivate doctor");
    }
  }

  if (loading) {
    return (
      <div className="space-y-4 max-w-2xl">
        {[1, 2].map((i) => (
          <DoctorCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  const activeDoctors = doctors.filter((d) => d.isActive);
  const inactiveDoctors = doctors.filter((d) => !d.isActive);

  return (
    <div className="space-y-4 max-w-2xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">
            {activeDoctors.length} active doctor
            {activeDoctors.length !== 1 ? "s" : ""}
          </p>
        </div>
        <Button
          onClick={handleOpenAdd}
          className="bg-teal-600 hover:bg-teal-700 text-white gap-2 min-h-[44px]"
        >
          <Plus className="w-4 h-4" />
          Add New Doctor
        </Button>
      </div>

      {/* Empty state */}
      {doctors.length === 0 && <EmptyDoctors onAdd={handleOpenAdd} />}

      {/* Active doctors */}
      {activeDoctors.map((doctor) => (
        <Card
          key={doctor.id}
          className="border-0 shadow-sm hover:shadow-md transition-shadow"
        >
          <CardContent className="p-5">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex items-center gap-4 flex-1">
                {/* Avatar with color */}
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 text-white font-bold text-base"
                  style={{ backgroundColor: doctor.colorCode }}
                >
                  {doctor.name
                    .split(" ")
                    .slice(-1)[0]
                    ?.charAt(0)
                    .toUpperCase() ?? "D"}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-semibold text-gray-800">{doctor.name}</p>
                    <span className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />
                  </div>
                  {doctor.specialization && (
                    <p className="text-sm text-gray-500 mt-0.5">
                      {doctor.specialization}
                    </p>
                  )}
                  {doctor.phone && (
                    <p className="text-xs text-gray-400 mt-0.5">
                      {doctor.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex gap-2 sm:flex-shrink-0">
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1.5 min-h-[40px]"
                  onClick={() => handleOpenEdit(doctor)}
                >
                  <Pencil className="w-3.5 h-3.5" />
                  Edit
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1.5 text-red-500 border-red-200 hover:bg-red-50 min-h-[40px]"
                  onClick={() => handleDeactivate(doctor)}
                >
                  <UserX className="w-3.5 h-3.5" />
                  Deactivate
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Inactive doctors */}
      {inactiveDoctors.length > 0 && (
        <div>
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-3">
            Inactive Doctors
          </p>
          {inactiveDoctors.map((doctor) => (
            <Card
              key={doctor.id}
              className="border-0 shadow-sm opacity-60 mb-3"
            >
              <CardContent className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0">
                      <UserRound className="w-6 h-6 text-gray-400" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-gray-600">
                          {doctor.name}
                        </p>
                        <Badge className="bg-gray-100 text-gray-500 text-xs">
                          Inactive
                        </Badge>
                      </div>
                      {doctor.specialization && (
                        <p className="text-sm text-gray-400">
                          {doctor.specialization}
                        </p>
                      )}
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="min-h-[40px]"
                    onClick={() => handleReactivate(doctor)}
                  >
                    Reactivate
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Doctor modal */}
      <DoctorModal
        doctor={editingDoctor}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={(saved) => handleDoctorSaved(saved as DoctorItem)}
      />
    </div>
  );
}
