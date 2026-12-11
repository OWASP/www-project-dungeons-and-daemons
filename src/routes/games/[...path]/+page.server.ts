import { FileSystemHelper } from "$lib/filesystem/fileSystemHelper.js";

export async function load({ params }) {
  const { folders, content } = FileSystemHelper.getRouteData(`./games/${params.path}`);

  return {
    files: [],
    folders: folders.filter((folder) => folder !== "assets"),
    content,
    path: params.path,
    timestamp: new Date().toUTCString(),
  };
}