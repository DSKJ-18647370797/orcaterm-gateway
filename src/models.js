export const UPSTREAM = "https://lightai.cloud.tencent.com";
export const ASSISTANT_NAME = "orcaterm";
export const ASSISTANT_MODE = "0";

export const MODELS = [
  // ---- OrcaTerm 当前在售列表（2026-11，均标注限时免费）----
  { id: "TokenHub/deepseek-v4.1-flash", owned_by: "deepseek" },
  { id: "TokenHub/deepseek-v4-flash", owned_by: "deepseek" },
  { id: "TokenHub/deepseek-v4-pro", owned_by: "deepseek" },
  { id: "TokenHub/kimi-k3", owned_by: "moonshot" },
  { id: "TokenHub/glm-5.3", owned_by: "zhipu" },
  { id: "TokenHub/glm-5.3-flash", owned_by: "zhipu" },
  { id: "TokenHub/glm-5.2", owned_by: "zhipu" },
  { id: "Hunyuan3/hy3", owned_by: "tencent" },
  { id: "Hunyuan3/hy4-preview", owned_by: "tencent" },
  // ---- 旧版（仍可用，保留兼容）----
  { id: "deepseek-chat-latest", owned_by: "deepseek" },
  { id: "deepseek-chat", owned_by: "deepseek" },
  { id: "deepseek-reasoner", owned_by: "deepseek" },
  { id: "qwen3", owned_by: "qwen" },
  { id: "kimi-latest", owned_by: "moonshot" },
  { id: "kimi-k2", owned_by: "moonshot" },
  { id: "kimi-k2-thinking", owned_by: "moonshot" },
  { id: "kimi-k2.5", owned_by: "moonshot" },
  { id: "kimi-k2.5-thinking", owned_by: "moonshot" },
  { id: "hunyuan-t1", owned_by: "tencent" },
  { id: "hunyuan-turbos", owned_by: "tencent" },
  { id: "hunyuan-standard", owned_by: "tencent" },
  { id: "hunyuan-lite", owned_by: "tencent" },
  { id: "hunyuan-a13b", owned_by: "tencent" },
  { id: "hy3-preview", owned_by: "tencent" },
  { id: "hy3", owned_by: "tencent" },
  { id: "glm-4.7", owned_by: "zhipu" },
  { id: "glm-4.7-thinking", owned_by: "zhipu" },
];

export const DEFAULT_MODEL = "deepseek-chat-latest";

/**
 * 本地客户端用的别名 → 上游真实模型名。
 * 客户端侧用 orca- 前缀是为了避免和它自带的内置模型重名。
 */
export const MODEL_ALIASES = {
  // ---- OrcaTerm 当前列表 ----
  "orca-deepseek-v4.1-flash": "TokenHub/deepseek-v4.1-flash",
  "orca-deepseek-v4-flash": "TokenHub/deepseek-v4-flash",
  "orca-deepseek-v4-pro": "TokenHub/deepseek-v4-pro",
  "orca-kimi-k3": "TokenHub/kimi-k3",
  "orca-glm-5.3": "TokenHub/glm-5.3",
  "orca-glm-5.3-flash": "TokenHub/glm-5.3-flash",
  "orca-glm-5.2": "TokenHub/glm-5.2",
  "orca-hy3": "Hunyuan3/hy3",
  "orca-hy4-preview": "Hunyuan3/hy4-preview",
  // ---- 旧版 ----
  "orca-deepseek-chat": "deepseek-chat-latest",
  "orca-kimi-k2.5": "kimi-k2.5",
  "orca-kimi-k2.5-thinking": "kimi-k2.5-thinking",
  "orca-glm-4.7": "glm-4.7",
  "orca-glm-4.7-thinking": "glm-4.7-thinking",
  "orca-hunyuan-turbos": "hunyuan-turbos",
  "orca-hunyuan-t1": "hunyuan-t1",
  "orca-kimi-latest": "kimi-latest",
  "orca-deepseek-reasoner": "deepseek-reasoner",
};

export function resolveModel(id) {
  let name = String(id || "").trim();
  // WorkBuddy 在 CustomModelIdPrefix 特性开启时会给自定义模型 id 套前缀，
  // 上游只认裸 id，这里统一剥掉。
  name = name.replace(/^custom-local:/i, "").replace(/^custom:/i, "").trim();
  if (MODEL_ALIASES[name]) return MODEL_ALIASES[name];
  const lower = name.toLowerCase();
  const hit = Object.keys(MODEL_ALIASES).find((key) => key.toLowerCase() === lower);
  return hit ? MODEL_ALIASES[hit] : name;
}
