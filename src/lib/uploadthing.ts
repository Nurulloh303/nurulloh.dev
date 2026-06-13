import { createUploadthing, type FileRouter } from "uploadthing/next";

const f = createUploadthing();

export const uploadRouter = {
  mediaUploader: f({
    image: { maxFileSize: "8MB", maxFileCount: 8 },
    video: { maxFileSize: "256MB", maxFileCount: 1 },
  }).onUploadComplete(async ({ file }) => {
    return { name: file.name, url: file.ufsUrl };
  }),
} satisfies FileRouter;

export type UploadRouter = typeof uploadRouter;
