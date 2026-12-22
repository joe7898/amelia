import { CharStatus } from "../../lib/statuses";

type Props = {
  status: CharStatus;
};

export const MiniCell = ({ status }: Props) => {
  return <div className={`wd-tile wd-tile--${status}`} style={{ width: 32, height: 32, fontSize: 14 }} />;
};
