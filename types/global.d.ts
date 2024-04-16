export type {};

declare global {
  interface Customer {
    [key: string]: string | number | null;
    CustomerId: number;
    CompanyName: string;
    ContactName: string | null;
  }
}
