import { ChevronDown } from "lucide-react";

const PAKISTAN_PROVINCES = [
  "Khyber Pakhtunkhwa",
  "Punjab",
  "Sindh",
  "Balochistan",
  "Azad Kashmir",
  "Gilgit-Baltistan",
  "Islamabad",
];

function Field({ label, required, children }) {
  return (
    <div className="space-y-1.5">
      <label className="text-sm font-medium text-gray-800">
        {label}
        {required && <span className="text-red-600"> *</span>}
      </label>
      {children}
    </div>
  );
}

function Input({ type = "text", value, onChange, placeholder }) {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm
                 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500
                 transition"
    />
  );
}

function Select({ value, onChange, options, placeholder }) {
  return (
    <div className="relative w-full">
      <select
        value={value}
        onChange={onChange}
        className="w-full border border-gray-300 rounded-md px-3 pr-10 py-2.5 text-sm
                   bg-white appearance-none
                   focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500
                   transition"
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>

      <ChevronDown
        size={16}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"
      />
    </div>
  );
}

export default function BillingForm({ formData, setFormData }) {
  const set = (key) => (e) =>
    setFormData((p) => ({ ...p, [key]: e.target.value }));

  return (
    <div className="bg-white p-6 md:p-8 border border-gray-200 rounded-lg shadow-sm space-y-6">

      <h2 className="text-xl font-bold text-gray-900">BILLING DETAILS</h2>

      {/* First + Last name */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
        <Field label="First name" required>
          <Input value={formData.firstName} onChange={set("firstName")} />
        </Field>

        <Field label="Last name" required>
          <Input value={formData.lastName} onChange={set("lastName")} />
        </Field>
      </div>

      {/* Company */}
      <Field label="Company name (optional)">
        <Input value={formData.company} onChange={set("company")} />
      </Field>

      {/* Country */}
      <Field label="Country / Region" required>
        <Select
          value={formData.country}
          onChange={set("country")}
          options={["Pakistan"]}
        />
      </Field>

      {/* Street Address */}
      <Field label="Street address" required>
        <div className="space-y-3">
          <Input
            placeholder="House number and street name"
            value={formData.street1}
            onChange={set("street1")}
          />
          <Input
            placeholder="Apartment, suite, unit, etc. (optional)"
            value={formData.street2}
            onChange={set("street2")}
          />
        </div>
      </Field>

      {/* City + State */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
        <Field label="Town / City" required>
          <Input value={formData.city} onChange={set("city")} />
        </Field>

        <Field label="State / County" required>
          <Select
            value={formData.state}
            onChange={set("state")}
            options={PAKISTAN_PROVINCES}
            placeholder="Select a state"
          />
        </Field>
      </div>

      {/* Postcode + Phone */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
        <Field label="Postcode / ZIP" required>
          <Input value={formData.postcode} onChange={set("postcode")} />
        </Field>

        <Field label="Phone" required>
          <Input type="tel" value={formData.phone} onChange={set("phone")} />
        </Field>
      </div>

      {/* Email */}
      <Field label="Email address" required>
        <Input type="email" value={formData.email} onChange={set("email")} />
      </Field>

      {/* Ship to different address */}
      <div className="flex items-center gap-2 pt-2">
        <input
          type="checkbox"
          checked={formData.shipToDifferent}
          onChange={(e) =>
            setFormData((p) => ({ ...p, shipToDifferent: e.target.checked }))
          }
          className="w-4 h-4 accent-red-600 cursor-pointer"
        />
        <span className="text-sm text-gray-700">Ship to a different address?</span>
      </div>

      {/* Order Notes */}
      <Field label="Order notes (optional)">
        <textarea
          rows={5}
          placeholder="Notes about your order, e.g. special notes for delivery."
          value={formData.notes}
          onChange={set("notes")}
          className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm
                     focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
        />
      </Field>

    </div>
  );
}