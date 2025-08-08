/// <reference types="vite/client" />
/// <reference types="vite/types/importMeta.d.ts" />

declare module "*.css?url" {
  const url: string;
  export default url;
}
