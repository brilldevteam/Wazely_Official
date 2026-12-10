"use client";

import { useRef } from "react";

import { dangerButton, Icon } from "./ui";

/** Place inside the delete <form>. Opens a confirmation dialog before the form can submit. */
export function DeleteButton({ title }: { title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button type="button" onClick={() => dialog.current?.showModal()} className={`${dangerButton} w-full`}>
        <Icon name="trash" />
        Delete post
      </button>
      <dialog
        ref={dialog}
        aria-labelledby="delete-title"
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current?.close();
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl p-0 shadow-2xl backdrop:bg-slate-900/50 backdrop:backdrop-blur-[2px]"
      >
        <div className="p-6">
          <span className="grid size-11 place-items-center rounded-full bg-red-50 text-red-600">
            <Icon name="trash" className="size-5" />
          </span>
          <h2 id="delete-title" className="mt-4 text-lg font-semibold text-slate-900">
            Delete this post?
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            “{title}” will be removed from the website and permanently deleted. This cannot be undone.
          </p>
        </div>
        <div className="flex justify-end gap-2 rounded-b-2xl border-t border-slate-200 bg-slate-50 px-6 py-4">
          <button
            type="button"
            autoFocus
            onClick={() => dialog.current?.close()}
            className="inline-flex h-10 items-center rounded-lg border border-slate-300 bg-white px-4 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex h-10 items-center rounded-lg bg-red-600 px-4 text-sm font-semibold text-white hover:bg-red-700"
          >
            Delete permanently
          </button>
        </div>
      </dialog>
    </>
  );
}
