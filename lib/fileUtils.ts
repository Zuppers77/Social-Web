/**
 * Converts a base64 encoded data URL back into a File object.
 * Useful for restoring image files from persisted base64 strings (like drafts).
 *
 * @param dataurl The base64 data URL string
 * @param filename The desired filename for the resulted File object
 * @returns A File object constructed from the base64 data
 */
export function dataURLtoFile(dataurl: string, filename: string): File {
  const arr = dataurl.split(',');
  const mimeMatch = arr[0].match(/:(.*?);/);
  const mime = mimeMatch ? mimeMatch[1] : 'image/jpeg';
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  
  return new File([u8arr], filename, { type: mime });
}
