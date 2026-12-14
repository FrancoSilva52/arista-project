"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getClientYear = () => new Date().getFullYear();
const getServerYear = () => null;

export default function CurrentYear() {
  return useSyncExternalStore(subscribe, getClientYear, getServerYear);
}
