import { execFile } from "node:child_process";
import { promisify } from "node:util";

export async function scanFixtureHostKey() {
  const { stdout } = await promisify(execFile)("ssh-keyscan", [
    "-p",
    "22222",
    "-t",
    "ed25519",
    "127.0.0.1",
  ]);
  // Some OpenSSH versions write banner comments to stdout along with the key.
  const key = /^\S+[ \t]+(ssh-ed25519 \S+)$/m.exec(stdout)?.[1];
  if (!key) throw new Error("SSH fixture did not return an Ed25519 host key");
  return key;
}
