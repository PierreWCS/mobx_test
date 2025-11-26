import { observer } from "mobx-react-lite";
import { useUserStore } from "../hooks/useUserStore";

export const EditUser = observer(() => {
  const { changeFirstname, changeLastname, changeAge, user } = useUserStore();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 12,
      }}
    >
      <div>
        <p>Firstname:</p>
        <input type="text" onChange={(e) => changeFirstname(e.target.value)} />
      </div>
      <div>
        <p>Lastname:</p>
        <input type="text" onChange={(e) => changeLastname(e.target.value)} />
      </div>

      <button onClick={() => user.age > 0 && changeAge(user.age - 1)}>
        -1
      </button>
      <button onClick={() => changeAge(user.age + 1)}>+1</button>
    </div>
  );
});
