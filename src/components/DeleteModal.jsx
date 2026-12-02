import { AlertTriangle, Trash2, X } from "lucide-react";

export default function DeleteModal({
  student,
  onClose,
  onConfirm,
}) {
  if (!student) return null;

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-[#193A30]/50 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[420px] rounded-3xl bg-white p-7 shadow-2xl">

        {/* HEADER */}

        <div className="mb-5 flex items-start justify-between">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF0F0] text-[#CE7777]">
            <AlertTriangle size={27} />
          </div>

          <button
            onClick={onClose}
            className="rounded-xl p-2 text-[#858F88] transition hover:bg-[#F0F5F0]"
          >
            <X size={20} />
          </button>
        </div>

        {/* CONTENT */}

        <h2 className="text-xl font-extrabold text-[#28352E]">
          Delete Student?
        </h2>

        <p className="mt-3 text-sm leading-6 text-[#858F88]">
          Are you sure you want to delete{" "}
          <span className="font-bold text-[#28352E]">
            {student.name}
          </span>
          ? This action cannot be undone.
        </p>

        {/* WARNING */}

        <div className="mt-5 rounded-xl border border-[#F5E3E3] bg-[#FFF8F8] p-4">
          <p className="text-xs leading-5 text-[#B76B6B]">
            All student information associated with this record will be
            removed from the student directory.
          </p>
        </div>

        {/* ACTIONS */}

        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            onClick={onClose}
            className="rounded-xl border border-[#E5ECE5] px-5 py-3 text-sm font-semibold text-[#68766C] transition hover:bg-[#F7F8F4]"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="flex items-center justify-center gap-2 rounded-xl bg-[#C96F6F] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#B85C5C]"
          >
            <Trash2 size={16} />
            Delete Student
          </button>
        </div>
      </div>
    </div>
  );
}