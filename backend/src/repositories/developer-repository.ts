import prisma from "../lib/prisma";
import { Developer } from "../types/developer";

export async function findFirst() {
  return await prisma.developer.findFirst();
}

export async function create(data: Developer) {
  return await prisma.developer.create({
    data,
  });
}
