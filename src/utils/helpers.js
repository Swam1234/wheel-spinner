import { BASE_URL, USER_ID } from "./constants";

export const configUrl = function (type) {
  return `${BASE_URL}/${type}/${USER_ID}`;
};
