import { TPermission, TUserRole } from "@/app/atom/user.types";

export interface AccessTokenPayload {
  sub: string;
  role: TUserRole;
  permissions: TPermission[];
  type: "access";
}
