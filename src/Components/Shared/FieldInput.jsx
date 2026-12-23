// FILE: src/Components/Shared/FieldInput.jsx   renders ONE schema field (every input type of the system)
import { useRef, useState } from "react";
import { FiUpload, FiX, FiPlus, FiPaperclip, FiImage } from "react-icons/fi";
import { OPTIONS } from "../constants/options";
import { getEntity } from "../constants/schema";
import { useCollection } from "../hooks/useCollection";
import {
  imageToDataUrl,
  readFileAsDataUrl,
  MAX_FILE_BYTES,
} from "../utils/files";
import { useToast } from "../hooks/useToast";
import { resolveOptions } from "../utils/schemaUtils";
import Modal from "./Modal";
import EntityForm from "./EntityForm";

export function refLabel(entityKey, rec) {
  const e = getEntity(entityKey);
  if (!rec) return "";
  return (
    (e?.display ? e.display(rec) : rec.name || rec[e?.titleField] || rec.id) ||
    rec.id
  );
}

export function RefSelect({
  field,
  value,
  onChange,
  values,
  disabled,
  invalid,
}) {
  const refKey =
    typeof field.refDynamic === "function"
      ? field.refDynamic(values || {})
      : field.ref;
  const { records } = useCollection(refKey);
  const [quick, setQuick] = useState(false);
  const ent = getEntity(refKey);
  const list = records
    .filter((r) => (field.refFilter ? field.refFilter(r) : true))
    .map((r) => ({ id: r.id, label: refLabel(refKey, r) }))
    .sort((a, b) => a.label.localeCompare(b.label));
  return (
    <>
      <div className="flex gap-1.5">
        <select
          className={`input ${invalid ? "input-error" : ""}`}
          value={value || ""}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
        >
          <option value=""> Select {ent?.label || ""} </option>
          {list.map((o) => (
            <option key={o.id} value={o.id}>
              {o.label}
            </option>
          ))}
        </select>
        {field.quick && ent?.quick !== false && !disabled && (
          <button
            type="button"
            className="btn btn-primary btn-sm shrink-0 px-2.5"
            title={`Add new ${ent?.label}`}
            onClick={() => setQuick(true)}
          >
            <FiPlus />
          </button>
        )}
      </div>
      {quick && (
        <Modal
          open
          onClose={() => setQuick(false)}
          title={`Quick add   ${ent?.label}`}
          size="lg"
        >
          <EntityForm
            entityKey={refKey}
            embedded
            onCancel={() => setQuick(false)}
            onSaved={(rec) => {
              setQuick(false);
              onChange(rec.id);
            }}
          />
        </Modal>
      )}
    </>
  );
}

function ImageField({ value, onChange, disabled }) {
  const ref = useRef();
  const { push } = useToast();
  const pick = async (f) => {
    if (!f) return;
    if (!/^image\//.test(f.type))
      return push("Please choose an image file.", "warning");
    onChange(await imageToDataUrl(f));
  };
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-lg border border-dashed border-ink-200 bg-ink-50 text-ink-300">
        {value ? (
          <img src={value} alt="" className="h-full w-full object-cover" />
        ) : (
          <FiImage size={24} />
        )}
      </div>
      {!disabled && (
        <div className="flex flex-col gap-1.5">
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => ref.current.click()}
          >
            <FiUpload /> {value ? "Change" : "Upload"}
          </button>
          {value && (
            <button
              type="button"
              className="btn btn-ghost btn-sm text-rose-600"
              onClick={() => onChange("")}
            >
              <FiX /> Remove
            </button>
          )}
          <input
            ref={ref}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              pick(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </div>
      )}
    </div>
  );
}

function FileField({ value, onChange, disabled }) {
  const ref = useRef();
  const { push } = useToast();
  const pick = async (f) => {
    if (!f) return;
    const meta = { name: f.name, size: f.size, type: f.type };
    if (f.size <= MAX_FILE_BYTES) meta.data = await readFileAsDataUrl(f);
    else
      push(
        "File is large   only its name is stored in this demo build (the backend will store the real file).",
        "info",
      );
    onChange(meta);
  };
  return (
    <div className="flex items-center gap-2">
      <FiPaperclip className="shrink-0 text-ink-400" />
      <span className="min-w-0 flex-1 truncate text-sm text-ink-700">
        {value?.name || <span className="text-ink-300">No file chosen</span>}
      </span>
      {!disabled && (
        <>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => ref.current.click()}
          >
            <FiUpload /> Choose
          </button>
          {value && (
            <button
              type="button"
              className="btn-icon"
              onClick={() => onChange("")}
              aria-label="Remove file"
            >
              <FiX />
            </button>
          )}
          <input
            ref={ref}
            type="file"
            className="hidden"
            onChange={(e) => {
              pick(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </>
      )}
    </div>
  );
}

export default function FieldInput({
  field,
  value,
  onChange,
  values = {},
  error,
  disabled,
}) {
  const ro = disabled || field.readOnly || !!field.compute;
  const cls = `input ${error ? "input-error" : ""} ${field.auto ? "input-auto" : ""}`;
  const id = `f-${field.key}`;
  switch (field.type) {
    case "textarea":
      return (
        <textarea
          id={id}
          rows={3}
          className={cls}
          value={value ?? ""}
          disabled={ro}
          placeholder={field.placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      );
    case "select":
      return (
        <select
          id={id}
          className={cls}
          value={value ?? ""}
          disabled={ro}
          onChange={(e) => onChange(e.target.value)}
        >
          <option value=""> Select </option>
          {resolveOptions(field.options, OPTIONS).map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      );
    case "ref":
      return (
        <RefSelect
          field={field}
          value={value}
          onChange={onChange}
          values={values}
          disabled={ro}
          invalid={!!error}
        />
      );
    case "toggle":
      return (
        <button
          id={id}
          type="button"
          role="switch"
          aria-checked={!!value}
          disabled={ro}
          onClick={() => onChange(!value)}
          className="flex items-center gap-2.5 py-1.5"
        >
          <span
            className={`relative h-6 w-11 rounded-full transition-colors duration-300 ${value ? "bg-brand-600" : "bg-ink-200"}`}
          >
            <span
              className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all duration-300 ${value ? "left-[22px]" : "left-0.5"}`}
            />
          </span>
          <span className="text-sm text-ink-600">{value ? "Yes" : "No"}</span>
        </button>
      );
    case "image":
      return <ImageField value={value} onChange={onChange} disabled={ro} />;
    case "file":
      return <FileField value={value} onChange={onChange} disabled={ro} />;
    case "number":
    case "money":
    case "percent":
      return (
        <div className="relative">
          {field.type === "money" && (
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-ink-400">
              $
            </span>
          )}
          <input
            id={id}
            type="number"
            step="any"
            inputMode="decimal"
            className={`${cls} ${field.type === "money" ? "pl-7" : ""} ${field.type === "percent" ? "pr-8" : ""} ${field.compute ? "bg-ink-50 font-semibold" : ""}`}
            value={value ?? ""}
            disabled={ro}
            placeholder={field.placeholder}
            onChange={(e) => onChange(e.target.value)}
          />
          {field.type === "percent" && (
            <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-ink-400">
              %
            </span>
          )}
        </div>
      );
    case "date":
      return (
        <input
          id={id}
          type="date"
          className={cls}
          value={value ?? ""}
          disabled={ro}
          onChange={(e) => onChange(e.target.value)}
        />
      );
    case "email":
      return (
        <input
          id={id}
          type="email"
          autoComplete="off"
          className={cls}
          value={value ?? ""}
          disabled={ro}
          placeholder={field.placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      );
    case "tel":
      return (
        <input
          id={id}
          type="tel"
          className={cls}
          value={value ?? ""}
          disabled={ro}
          placeholder={field.placeholder}
          maxLength={20}
          onChange={(e) => onChange(e.target.value)}
        />
      );
    case "password":
      return (
        <input
          id={id}
          type="password"
          autoComplete="new-password"
          className={cls}
          value={value ?? ""}
          disabled={ro}
          placeholder={field.placeholder}
          maxLength={128}
          onChange={(e) => onChange(e.target.value)}
        />
      );
    default:
      return (
        <input
          id={id}
          type="text"
          className={cls}
          value={value ?? ""}
          disabled={ro}
          placeholder={field.placeholder}
          maxLength={300}
          onChange={(e) => onChange(e.target.value)}
        />
      );
  }
}
