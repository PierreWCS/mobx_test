import { makeAutoObservable } from "mobx";

type User = {
  firstname: string;
  lastname: string;
  age: number;
};
export class UserStore {
  user: User = {
    firstname: "Jean",
    lastname: "Dupuis",
    age: 27,
  };

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  changeFirstname(newValue: string) {
    this.user.firstname = newValue;
  }
  changeLastname(newValue: string) {
    this.user.lastname = newValue;
  }
  changeAge(newValue: number) {
    this.user.age = newValue;
  }
}

export const userStore = new UserStore();

export type TUserStore = UserStore;
