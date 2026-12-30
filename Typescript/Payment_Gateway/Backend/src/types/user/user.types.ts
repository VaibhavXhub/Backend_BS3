import type { userSchema } from "../../models/user.schema.ts";

export type storedUser = userSchema; //alias for type of the user stored in the database

export type publicUserFields = "passwordHash" | "createdAt" | "updatedAt";

export type authenticatedUser = Omit<storedUser, publicUserFields | "_id">; // stored user me se public fields ko hataya hai yaha par

export type createUserInput = Omit<storedUser, "createdAt" | "updatedAt" | "_id"> &
  Partial<Pick<storedUser, "id">>; // user input jo request me aata hai usme user schema me se name,email,passwordHash timestamps ki need nahi and id optional hai

export type tokenPayload = Pick<storedUser, "email" | "name"> & {
  sub: storedUser["id"]; //sub name ki property add oh ri hai jiska type storedUser ke "id" ke type ke equal hoga that emans String hoga 
};

export type userPatch = Partial<
  Omit<storedUser, "id" | "createdAt" | "updatedAt">
>;

export type RegisterRequestBody = {
  name?: string;
  email?: string;
  password?: string;
};

export type LoginRequestBody = {
  name?: string;
  password?: string;
};
