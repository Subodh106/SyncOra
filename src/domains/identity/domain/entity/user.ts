export interface User {
  id: string;
  email: string;
  username: string;
}

export interface NewUser {
  email: string;
  username: string;
  passwordHash: string;
}
