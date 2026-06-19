import base from "./baseRequest";
import type { Position } from "./interfaces/positionInterfaces";
import type { CreatePositionRequest } from "./interfaces/positionInterfaces";
import type { CreatePositionResponse } from "./interfaces/positionInterfaces";

const getPositionList = async (
  page: number = 1,
  size: number = 10,
): Promise<Record<"positions", Position[]>> => {
  const path = "/position/position_list";
  return await base.get(path, { page, size });
};

const createPosition = async (
  data: CreatePositionRequest,
): Promise<CreatePositionResponse> => {
  const path = `/position/create_position`;
  return await base.post(path, data);
};

const deletePosition = async (positionId: string): Promise<void> => {
  const path = `/position/delete_position`;
  await base.delete(path, positionId);
};

export default { getPositionList, createPosition, deletePosition };
