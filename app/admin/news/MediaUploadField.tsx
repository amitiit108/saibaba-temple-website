"use client";

import { useId, useRef, useState, type ChangeEvent, type DragEvent } from "react";
import { LuImagePlus, LuUpload, LuVideo, LuX } from "react-icons/lu";
import styles from "../workspace.module.css";

type Props = {
  name: string;
  label: string;
  buttonLabel: string;
  hint: string;
  accept: string;
  multiple?: boolean;
  kind: "cover" | "photo" | "video";
};

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function MediaUploadField({ name, label, buttonLabel, hint, accept, multiple, kind }: Props) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [dragging, setDragging] = useState(false);

  const Icon = kind === "video" ? LuVideo : kind === "photo" ? LuImagePlus : LuUpload;

  function syncFiles(list: FileList | null) {
    setFiles(list ? Array.from(list) : []);
  }

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    syncFiles(event.currentTarget.files);
  }

  function handleDragOver(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(true);
  }

  function handleDragLeave() {
    setDragging(false);
  }

  function handleDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
    const input = inputRef.current;
    if (!input || event.dataTransfer.files.length === 0) return;
    const transfer = new DataTransfer();
    const dropped = Array.from(event.dataTransfer.files);
    for (const file of multiple ? dropped : dropped.slice(0, 1)) {
      transfer.items.add(file);
    }
    input.files = transfer.files;
    syncFiles(input.files);
  }

  function clearSelection() {
    const input = inputRef.current;
    if (input) input.value = "";
    setFiles([]);
  }

  return (
    <div className={styles.uploadField}>
      <span className={styles.uploadLabel}>{label}</span>
      <div
        className={styles.dropzone}
        data-dragging={dragging}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input
          ref={inputRef}
          id={id}
          name={name}
          type="file"
          accept={accept}
          multiple={multiple}
          className={styles.fileInputHidden}
          onChange={handleChange}
        />
        <span className={styles.dropzoneIcon} aria-hidden="true">
          <Icon size={20} />
        </span>
        <div className={styles.dropzoneCopy}>
          <strong>{files.length > 0 ? `${files.length} file${files.length === 1 ? "" : "s"} selected` : hint}</strong>
          <small>Drag and drop here, or click the button to browse.</small>
        </div>
        <label htmlFor={id} className={styles.uploadButton}>
          <LuUpload size={16} aria-hidden="true" />
          <span>{buttonLabel}</span>
        </label>
      </div>
      {files.length > 0 && (
        <div className={styles.selectedFiles}>
          <ul>
            {files.map((file, index) => (
              <li key={`${file.name}-${file.size}-${index}`}>
                <span className={styles.fileName}>{file.name}</span>
                <span className={styles.fileSize}>{formatBytes(file.size)}</span>
              </li>
            ))}
          </ul>
          <button type="button" className={styles.clearFilesBtn} onClick={clearSelection}>
            <LuX size={14} aria-hidden="true" /> Clear selection
          </button>
        </div>
      )}
    </div>
  );
}
