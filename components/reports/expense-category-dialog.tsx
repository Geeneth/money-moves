"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatCents } from "@/lib/formatting/money";
import { formatDateShort } from "@/lib/formatting/dates";
import type { ExpenseLineItem } from "@/lib/services/reports";

const TYPE_LABEL: Record<string, string> = {
  expense: "Expense",
  bill_payment: "Bill",
  refund: "Refund",
};

export interface ExpenseCategoryDialogProps {
  categoryName: string | null;
  transactions: ExpenseLineItem[];
  currency: string;
  onOpenChange: (open: boolean) => void;
}

export function ExpenseCategoryDialog({
  categoryName,
  transactions,
  currency,
  onOpenChange,
}: ExpenseCategoryDialogProps): React.JSX.Element {
  const total = transactions.reduce((sum, t) => sum + t.amount, 0);

  return (
    <Dialog open={categoryName !== null} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[80vh] max-w-md overflow-hidden">
        <DialogHeader>
          <DialogTitle>{categoryName}</DialogTitle>
          <DialogDescription>
            {transactions.length} transaction{transactions.length === 1 ? "" : "s"} · Total{" "}
            {formatCents(total, currency)}
          </DialogDescription>
        </DialogHeader>

        <div className="-mx-6 max-h-[55vh] overflow-y-auto px-6">
          {transactions.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">
              No transactions for this category in this range.
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {transactions.map((t) => (
                <li key={t.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{t.description}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDateShort(t.date)}
                      {t.type !== "expense" ? ` · ${TYPE_LABEL[t.type] ?? t.type}` : ""}
                    </p>
                    {t.notes ? (
                      <p className="mt-0.5 truncate text-xs italic text-muted-foreground">
                        {t.notes}
                      </p>
                    ) : null}
                  </div>
                  <span
                    className={
                      t.amount < 0
                        ? "shrink-0 text-sm font-medium text-emerald-600"
                        : "shrink-0 text-sm font-medium"
                    }
                  >
                    {formatCents(t.amount, currency, { showSign: t.amount < 0 })}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
