export type Status = "applied" | "interview" | "rejected" | "ghosted";

export type Candidates = {
  id: number;
  name: string;
  age: BigInteger;
  position: string;
  status: Status;
};
