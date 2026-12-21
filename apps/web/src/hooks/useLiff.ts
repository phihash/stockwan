import { useEffect, useState } from "react";

const liffId = import.meta.env.VITE_LIFF_ID?.trim();

async function connectLine() {
  if (!liffId) return;

  const { default: liff } = await import("@line/liff");
  await liff.init({ liffId });
  if (!liff.isInClient()) return;

  const { state } = await liff.permission.query("profile");
  if (state === "unavailable") return;
  if (state === "prompt") {
    await liff.permission.requestAll();
    if ((await liff.permission.query("profile")).state !== "granted") {
      throw new Error("LINE連携が許可されませんでした");
    }
  }
  return liff;
}

// StrictModeでEffectが再実行されても、初期化と許可要求は一度だけ行う。
let connection: ReturnType<typeof connectLine> | undefined;

function getConnection() {
  return (connection ??= connectLine());
}

export function useLiff() {
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );

  useEffect(() => {
    let active = true;
    getConnection().then(
      () => {
        if (active) setStatus("ready");
      },
      () => {
        if (active) setStatus("error");
      },
    );
    return () => {
      active = false;
    };
  }, []);

  return status;
}

export function useProfilePicture() {
  const [pictureUrl, setPictureUrl] = useState<string>();

  useEffect(() => {
    let active = true;
    getConnection()
      .then(async (liff) => {
        if (!active || !liff) return;
        const profile = await liff.getProfile();
        if (active) setPictureUrl(profile.pictureUrl);
      })
      .catch(() => console.warn("LINEのプロフィール画像を取得できませんでした"));
    return () => {
      active = false;
    };
  }, []);

  return pictureUrl;
}
