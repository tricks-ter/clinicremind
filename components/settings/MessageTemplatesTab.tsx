"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { MessageSquare, Pencil, CheckCircle, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { TemplateEditModal } from "./TemplateEditModal";

interface Template {
  id?: string;
  templateName: string;
  reminderType: string;
  messageBody: string;
  language: "EN" | "BN";
  hasConfirmButton: boolean;
  hasCancelButton: boolean;
  hasRescheduleButton: boolean;
  hasCallButton: boolean;
  isActive: boolean;
}

const TYPE_LABELS: Record<string, string> = {
  DAY_BEFORE: "Day Before Reminder",
  HOURS_BEFORE: "Hours Before Reminder",
  FOLLOW_UP: "Follow-Up Reminder",
  HOURS_48: "48 Hours Reminder",
  HOURS_24: "24 Hours Reminder",
  HOURS_2: "2 Hours Reminder",
  CUSTOM: "Custom Reminder",
};

function TemplateCardSkeleton() {
  return (
    <Card className="border-0 shadow-sm">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div className="space-y-2 flex-1">
            <Skeleton className="h-5 w-48" />
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-24" />
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-9 w-20 rounded-lg" />
            <Skeleton className="h-9 w-16 rounded-lg" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function MessageTemplatesTab() {
  const [loading, setLoading] = useState(true);
  const [templates, setTemplates] = useState<Template[]>([]);
  const [isDefault, setIsDefault] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<Template | null>(null);
  const [previewTemplate, setPreviewTemplate] = useState<Template | null>(null);

  useEffect(() => {
    fetchTemplates();
  }, []);

  async function fetchTemplates() {
    try {
      const res = await fetch("/api/settings/templates");
      if (res.ok) {
        const data = await res.json();
        setTemplates(data.templates);
        setIsDefault(data.isDefault);
      }
    } catch {
      toast.error("Failed to load templates");
    } finally {
      setLoading(false);
    }
  }

  function handleTemplateSaved(updated: Template) {
    setTemplates((prev) => {
      const idx = prev.findIndex(
        (t) =>
          (updated.id && t.id === updated.id) ||
          t.reminderType === updated.reminderType
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = updated;
        return next;
      }
      return [...prev, updated];
    });
    setIsDefault(false);
  }

  if (loading) {
    return (
      <div className="space-y-4 max-w-2xl">
        {[1, 2, 3].map((i) => (
          <TemplateCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  const displayTemplates =
    templates.length > 0
      ? templates
      : [
          { reminderType: "DAY_BEFORE", templateName: "Day Before Reminder" },
          {
            reminderType: "HOURS_BEFORE",
            templateName: "Hours Before Reminder",
          },
          { reminderType: "FOLLOW_UP", templateName: "Follow-Up Reminder" },
        ].map((t) => ({
          ...t,
          messageBody: "",
          language: "EN" as const,
          hasConfirmButton: true,
          hasCancelButton: true,
          hasRescheduleButton: false,
          hasCallButton: false,
          isActive: true,
        }));

  return (
    <div className="space-y-4 max-w-2xl">
      {isDefault && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 text-sm text-amber-800">
          Using default templates. Edit any template to customize it for your
          clinic.
        </div>
      )}

      {displayTemplates.map((template) => (
        <Card
          key={template.reminderType}
          className="border-0 shadow-sm hover:shadow-md transition-shadow"
        >
          <CardContent className="p-5">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex items-start gap-3 flex-1">
                <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-5 h-5 text-teal-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-semibold text-gray-800">
                      {TYPE_LABELS[template.reminderType] ??
                        template.templateName}
                    </p>
                    {template.isActive && (
                      <Badge className="bg-green-100 text-green-700 text-xs gap-1">
                        <CheckCircle className="w-3 h-3" />
                        Active
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Language:{" "}
                    <span className="font-medium">
                      {template.language === "EN" ? "English" : "বাংলা"}
                    </span>
                  </p>
                  {template.messageBody && (
                    <p className="text-xs text-gray-400 mt-1 line-clamp-1">
                      {template.messageBody.slice(0, 80)}...
                    </p>
                  )}
                </div>
              </div>

              <div className="flex gap-2 sm:flex-shrink-0">
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1.5 min-h-[40px]"
                  onClick={() => setPreviewTemplate(template)}
                >
                  <Eye className="w-3.5 h-3.5" />
                  Preview
                </Button>
                <Button
                  size="sm"
                  className="bg-teal-600 hover:bg-teal-700 text-white gap-1.5 min-h-[40px]"
                  onClick={() => setEditingTemplate(template)}
                >
                  <Pencil className="w-3.5 h-3.5" />
                  Edit
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Edit modal */}
      {editingTemplate && (
        <TemplateEditModal
          template={editingTemplate}
          open={true}
          onClose={() => setEditingTemplate(null)}
          onSave={handleTemplateSaved}
        />
      )}

      {/* Preview modal */}
      {previewTemplate && (
        <TemplateEditModal
          template={previewTemplate}
          open={true}
          onClose={() => setPreviewTemplate(null)}
          onSave={handleTemplateSaved}
        />
      )}
    </div>
  );
}
