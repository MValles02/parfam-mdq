import type { Metadata } from "next";
import { NotFoundContent } from "@/components/store/not-found-content";
import * as copy from "@/lib/copy/es";

// `absolute` skips the root title template.
export const metadata: Metadata = {
  title: { absolute: copy.pages.notFound.title },
};

/** Inside `(store)/layout.tsx`, which already provides the chrome. */
export default NotFoundContent;
