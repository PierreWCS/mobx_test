import { observer } from "mobx-react-lite";
import { useUserStore } from "../hooks/useUserStore";

export const UserOverview = observer(() => {
  const { user } = useUserStore();

  return (
    <div>
      <p>
        Name: {user.firstname} {user.lastname}
      </p>
      <p>Age: {user.age}</p>
    </div>
  );
});
