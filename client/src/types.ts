export interface MenuItem {
  id: number;
  name: string;
  price: number;
}
export type SortMode = "none" | "asc" | "desc";
export type MenuState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; items: MenuItem[] };
