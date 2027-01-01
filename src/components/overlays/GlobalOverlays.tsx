"use client";

import { AccountDrawer } from "./AccountDrawer";
import { BagDrawer } from "./BagDrawer";
import { PolicyDrawer } from "./PolicyDrawer";
import { ProductDrawer } from "./ProductDrawer";
import { SearchDrawer } from "./SearchDrawer";

export function GlobalOverlays() {
  return (
    <>
      <SearchDrawer />
      <AccountDrawer />
      <BagDrawer />
      <ProductDrawer />
      <PolicyDrawer />
    </>
  );
}
