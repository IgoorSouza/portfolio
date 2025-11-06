import * as developerRepository from "../repositories/developer-repository";
import { Developer } from "../types/developer";

export async function getDeveloper() {
  return await developerRepository.findFirst();
}

export async function createDeveloper(developerData: Developer) {
  return await developerRepository.create(developerData);
}
