import type { authenticatedUser } from "../user/user.types.ts";

declare global {
    namespace Express { // express me Express name ke under 
        interface Request {
            // request interface present haii and uske andr user name ki field add hogi jiska type authenticated user set kiya hai  
            user?:authenticatedUser
        }
    }
}


export {};