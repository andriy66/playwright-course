import { UserRole } from "../types/user-role";
import {test as base} from "@playwright/test"
import {Pages} from "../fixtures/pages.fixture"

type Options = {
  userRole: UserRole;
}
export const test = base.extend<Options & Pages>({
  userRole: ['customer', {option: true}],

  //...
},
)