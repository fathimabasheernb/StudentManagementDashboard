import { useEffect, useMemo, useState } from "react";
import {
  Wallet,
  IndianRupee,
  CircleCheck,
  Clock,
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
  Download,
  CalendarDays,
  CreditCard,
  UserRound,
  Receipt,
} from "lucide-react";

const today = new Date().toISOString().split("T")[0];

const emptyForm = {
  studentId: "",
  studentName: "",
  course: "",
  totalFee: "",
  paidAmount: "",
  paymentDate: today,
  paymentMethod: "Cash",
  notes: "",
};

const initialFees = [];

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number(amount) || 0);

const getPaymentStatus = (total, paid) => {
  if (Number(paid) <= 0) return "Pending";
  if (Number(paid) >= Number(total)) return "Paid";
  return "Partially Paid";
};

const statusStyles = {
  Paid: "bg-green-100 text-green-700",
  Pending: "bg-red-100 text-red-700",
  "Partially Paid": "bg-amber-100 text-amber-700",
};

function FeeModal({ students, editingFee, onClose, onSave }) {
  const [form, setForm] = useState(
    editingFee || emptyForm
  );

  const [error, setError] = useState("");

  const updateField = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleStudentChange = (studentId) => {
    const student = students.find(
      (item) => String(item.id) === studentId
    );

    setForm((previous) => ({
      ...previous,
      studentId,
      studentName: student?.name || "",
      course: student?.course || "",
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const total = Number(form.totalFee);
    const paid = Number(form.paidAmount);

    if (!form.studentId || !form.studentName) {
      setError("Please select a student.");
      return;
    }

    if (!form.totalFee || total <= 0) {
      setError("Please enter a valid total fee.");
      return;
    }

    if (form.paidAmount === "" || paid < 0 || paid > total) {
      setError("Paid amount must be between ₹0 and the total fee.");
      return;
    }

    if (!form.paymentDate) {
      setError("Please select a payment date.");
      return;
    }

    onSave({
      ...form,
      totalFee: total,
      paidAmount: paid,
      balance: total - paid,
      status: getPaymentStatus(total, paid),
    });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-gray-100 p-5">
          <div>
            <h2 className="text-xl font-bold text-[#28352E]">
              {editingFee ? "Edit Fee Record" : "Add Fee Record"}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Enter student fee and payment information.
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Select Student *
            </label>

            <select
              value={form.studentId}
              onChange={(event) =>
                handleStudentChange(event.target.value)
              }
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#477D68]"
            >
              <option value="">Choose a student</option>

              {students.map((student) => (
                <option key={student.id} value={student.id}>
                  {student.name} - #{student.id}
                </option>
              ))}
            </select>

            {students.length === 0 && (
              <p className="mt-2 text-xs text-amber-600">
                Add students before creating fee records.
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Student Name
              </label>

              <input
                value={form.studentName}
                readOnly
                placeholder="Automatically filled"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Course
              </label>

              <input
                value={form.course}
                readOnly
                placeholder="Automatically filled"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Total Fee (₹) *
              </label>

              <input
                type="number"
                min="1"
                value={form.totalFee}
                onChange={(event) =>
                  updateField("totalFee", event.target.value)
                }
                placeholder="e.g. 25000"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#477D68]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Amount Paid (₹) *
              </label>

              <input
                type="number"
                min="0"
                value={form.paidAmount}
                onChange={(event) =>
                  updateField("paidAmount", event.target.value)
                }
                placeholder="e.g. 10000"
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#477D68]"
              />
            </div>
          </div>

          {form.totalFee !== "" && form.paidAmount !== "" && (
            <div className="rounded-xl bg-[#EAF2EC] p-4">
              <p className="text-xs text-[#315B4B]">
                Remaining Balance
              </p>

              <p className="mt-1 text-xl font-bold text-[#244B3D]">
                {formatCurrency(
                  Math.max(
                    0,
                    Number(form.totalFee) - Number(form.paidAmount)
                  )
                )}
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Payment Date *
              </label>

              <input
                type="date"
                value={form.paymentDate}
                onChange={(event) =>
                  updateField("paymentDate", event.target.value)
                }
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#477D68]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Payment Method
              </label>

              <select
                value={form.paymentMethod}
                onChange={(event) =>
                  updateField("paymentMethod", event.target.value)
                }
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#477D68]"
              >
                <option>Cash</option>
                <option>UPI</option>
                <option>Bank Transfer</option>
                <option>Credit Card</option>
                <option>Debit Card</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Notes
            </label>

            <textarea
              value={form.notes}
              onChange={(event) =>
                updateField("notes", event.target.value)
              }
              rows="3"
              placeholder="Additional payment information..."
              className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#477D68]"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <div className="flex flex-wrap justify-end gap-3 border-t border-gray-100 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-xl bg-[#315B4B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#244B3D]"
            >
              {editingFee ? "Save Changes" : "Add Fee Record"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Fees() {
  const [students, setStudents] = useState([]);
  const [fees, setFees] = useState(initialFees);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingFee, setEditingFee] = useState(null);

  useEffect(() => {
    try {
      const savedStudents = JSON.parse(
        localStorage.getItem("edumanage_students") || "[]"
      );

      const savedFees = JSON.parse(
        localStorage.getItem("edumanage_fees") || "[]"
      );

      setStudents(Array.isArray(savedStudents) ? savedStudents : []);
      setFees(Array.isArray(savedFees) ? savedFees : []);
    } catch {
      setStudents([]);
      setFees([]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("edumanage_fees", JSON.stringify(fees));
  }, [fees]);

  const totalFees = fees.reduce(
    (sum, fee) => sum + Number(fee.totalFee || 0),
    0
  );

  const totalPaid = fees.reduce(
    (sum, fee) => sum + Number(fee.paidAmount || 0),
    0
  );

  const totalPending = totalFees - totalPaid;

  const paidCount = fees.filter(
    (fee) => fee.status === "Paid"
  ).length;

  const filteredFees = useMemo(() => {
    return fees.filter((fee) => {
      const matchesSearch =
        fee.studentName?.toLowerCase().includes(search.toLowerCase()) ||
        fee.course?.toLowerCase().includes(search.toLowerCase()) ||
        String(fee.studentId).includes(search);

      const matchesFilter =
        filter === "All" || fee.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [fees, search, filter]);

  const handleSave = (form) => {
    if (editingFee) {
      setFees((previous) =>
        previous.map((fee) =>
          fee.id === editingFee.id
            ? { ...form, id: editingFee.id }
            : fee
        )
      );
    } else {
      setFees((previous) => [
        {
          ...form,
          id: Date.now(),
          createdAt: today,
        },
        ...previous,
      ]);
    }

    closeModal();
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingFee(null);
  };

  const handleEdit = (fee) => {
    setEditingFee(fee);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this fee record?")) {
      setFees((previous) =>
        previous.filter((fee) => fee.id !== id)
      );
    }
  };

  const exportCSV = () => {
    const rows = [
      [
        "Record ID",
        "Student ID",
        "Student Name",
        "Course",
        "Total Fee",
        "Paid Amount",
        "Balance",
        "Payment Date",
        "Payment Method",
        "Status",
      ],
      ...filteredFees.map((fee) => [
        fee.id,
        fee.studentId,
        fee.studentName,
        fee.course,
        fee.totalFee,
        fee.paidAmount,
        fee.balance,
        fee.paymentDate,
        fee.paymentMethod,
        fee.status,
      ]),
    ];

    const csv = rows
      .map((row) =>
        row
          .map((value) =>
            `"${String(value ?? "").replace(/"/g, '""')}"`
          )
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "edumanage-fees.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const summaryCards = [
    {
      title: "Total Fees",
      value: formatCurrency(totalFees),
      icon: Wallet,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Total Collected",
      value: formatCurrency(totalPaid),
      icon: CircleCheck,
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Pending Amount",
      value: formatCurrency(totalPending),
      icon: Clock,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "Fully Paid",
      value: `${paidCount} Records`,
      icon: Receipt,
      color: "bg-purple-50 text-purple-600",
    },
  ];

  return (
    <div className="dashboard-content space-y-6">
      {/* Page Heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>Dashboard</span>
            <span>/</span>
            <span className="text-[#315B4B]">Fees</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold text-[#28352E]">
            Fees & Payment Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage student fee records and track payments.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={exportCSV}
            disabled={filteredFees.length === 0}
            className="flex items-center gap-2 rounded-xl border border-[#315B4B] px-4 py-3 text-sm font-semibold text-[#315B4B] hover:bg-[#EAF2EC] disabled:opacity-50"
          >
            <Download size={17} />
            Export CSV
          </button>

          <button
            onClick={() => {
              setEditingFee(null);
              setShowModal(true);
            }}
            className="flex items-center gap-2 rounded-xl bg-[#315B4B] px-4 py-3 text-sm font-semibold text-white hover:bg-[#244B3D]"
          >
            <Plus size={18} />
            Add Fee Record
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-2xl border border-[#E5EAE5] bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm text-gray-500">
                    {card.title}
                  </p>

                  <h2 className="mt-2 text-2xl font-bold text-[#28352E]">
                    {card.value}
                  </h2>
                </div>

                <div className={`rounded-xl p-3 ${card.color}`}>
                  <Icon size={23} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Collection Progress */}
      <div className="rounded-2xl border border-[#E5EAE5] bg-white p-5 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-semibold text-[#28352E]">
              Fee Collection Progress
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Total collected compared to total fees.
            </p>
          </div>

          <span className="text-sm font-bold text-[#315B4B]">
            {totalFees > 0
              ? Math.round((totalPaid / totalFees) * 100)
              : 0}
            % Collected
          </span>
        </div>

        <div className="h-3 overflow-hidden rounded-full bg-gray-100">
          <div
            className="h-full rounded-full bg-[#477D68] transition-all"
            style={{
              width: `${
                totalFees > 0
                  ? Math.min((totalPaid / totalFees) * 100, 100)
                  : 0
              }%`,
            }}
          />
        </div>

        <div className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-gray-500">
          <span>Collected: {formatCurrency(totalPaid)}</span>
          <span>Remaining: {formatCurrency(totalPending)}</span>
        </div>
      </div>

      {/* Fee Records */}
      <div className="overflow-hidden rounded-2xl border border-[#E5EAE5] bg-white shadow-sm">
        <div className="border-b border-gray-100 p-5">
          <h2 className="font-semibold text-[#28352E]">
            Fee Records
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            View and manage all student payments.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col gap-3 p-5 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by student, ID or course..."
              className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-[#477D68]"
            />
          </div>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#477D68]"
          >
            <option value="All">All Payments</option>
            <option value="Paid">Paid</option>
            <option value="Pending">Pending</option>
            <option value="Partially Paid">Partially Paid</option>
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-[#F7F8F4] text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-5 py-4">Student</th>
                <th className="px-5 py-4">Course</th>
                <th className="px-5 py-4">Total Fee</th>
                <th className="px-5 py-4">Paid</th>
                <th className="px-5 py-4">Balance</th>
                <th className="px-5 py-4">Payment Date</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredFees.map((fee) => (
                <tr
                  key={fee.id}
                  className="transition hover:bg-[#FAFCFA]"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF2EC] text-[#315B4B]">
                        <UserRound size={19} />
                      </div>

                      <div>
                        <p className="font-semibold text-[#28352E]">
                          {fee.studentName}
                        </p>
                        <p className="text-xs text-gray-500">
                          #{fee.studentId}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {fee.course || "Not assigned"}
                  </td>

                  <td className="px-5 py-4 text-sm font-medium text-gray-700">
                    {formatCurrency(fee.totalFee)}
                  </td>

                  <td className="px-5 py-4 text-sm font-semibold text-green-700">
                    {formatCurrency(fee.paidAmount)}
                  </td>

                  <td className="px-5 py-4 text-sm font-semibold text-amber-700">
                    {formatCurrency(fee.balance)}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {fee.paymentDate
                      ? new Date(
                          `${fee.paymentDate}T00:00:00`
                        ).toLocaleDateString("en-IN")
                      : "-"}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[fee.status] || statusStyles.Pending}`}
                    >
                      {fee.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEdit(fee)}
                        title="Edit record"
                        className="rounded-lg bg-[#EAF2EC] p-2 text-[#315B4B] hover:bg-[#DCE9DF]"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() => handleDelete(fee.id)}
                        title="Delete record"
                        className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredFees.length === 0 && (
                <tr>
                  <td
                    colSpan="8"
                    className="px-5 py-14 text-center"
                  >
                    <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF2EC] text-[#315B4B]">
                      <Receipt size={25} />
                    </div>

                    <p className="font-semibold text-[#28352E]">
                      No fee records found
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      Add a fee record to start tracking payments.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-100 px-5 py-4 text-sm text-gray-500">
          Showing {filteredFees.length} of {fees.length} records
        </div>
      </div>

      {/* Add / Edit Modal */}
      {showModal && (
        <FeeModal
          students={students}
          editingFee={editingFee}
          onClose={closeModal}
          onSave={handleSave}
        />
      )}
    </div>
  );
}