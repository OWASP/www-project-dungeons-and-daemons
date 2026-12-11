import { FileSystemHelper } from "$lib/filesystem/fileSystemHelper.js";

export async function load({ params }) {
  const { folders, content } = FileSystemHelper.getRouteData(`./cheatsheets/${params.path}`);

  return {
    files: [],
    folders,
    content,
    path: params.path,
    timestamp: new Date().toUTCString(),
  };
}