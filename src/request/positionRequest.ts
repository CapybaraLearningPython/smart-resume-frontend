import base from "./baseRequest";
import type { Position } from "./interfaces/positionInterfaces";

const getPositionList = async (
  page: number = 1,
  size: number = 10,
): Promise<Record<"positions", Position[]>> => {
  const path = "/position/position_list";
  return await base.get(path, { page, size });
};

export default { getPositionList };
